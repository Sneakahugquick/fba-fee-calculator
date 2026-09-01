import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..");
const baselinePath = path.join(repoRoot, "data", "source-baseline.json");
const statusPath = path.join(repoRoot, "data", "source-status.json");
const shouldUpdateStatus = process.argv.includes("--update-status");
const debug = process.argv.includes("--debug");

const sourceUrls = {
  annualUpdate: "https://sellingpartners.aboutamazon.com/update-to-u-s-referral-and-fulfillment-by-amazon-fees-for-2026",
  annualIndex: "https://sellingpartners.aboutamazon.com/data-insights",
  fuelSurcharge: "https://sellercentral.amazon.com/seller-forums/discussions/t/7cbc0233-ee5b-4359-978a-dee7cad5c6f4",
  holidayPeak: "https://sellercentral.amazon.com/seller-forums/discussions/t/3e31fbb7-04e0-4ed4-873e-f74b1052e2ff"
};

const monthNumbers = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12"
};

function decodeHtml(text) {
  return text
    .replace(/&#(\d+);/g, (_, value) => String.fromCodePoint(Number(value)))
    .replace(/&#x([0-9a-f]+);/gi, (_, value) => String.fromCodePoint(Number.parseInt(value, 16)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function visibleText(html) {
  return decodeHtml(html)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isoDate(monthName, day, year) {
  const month = monthNumbers[String(monthName).toLowerCase()];
  if (!month) throw new Error(`Unknown month: ${monthName}`);
  return `${year}-${month}-${String(day).padStart(2, "0")}`;
}

function requiredMatch(text, pattern, label) {
  const match = text.match(pattern);
  if (!match) throw new Error(`Could not extract ${label}`);
  return match;
}

function extractAnnualUpdate(text, indexText) {
  const date = requiredMatch(
    text,
    /effective\s+(?:starting\s+)?(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(20\d{2})/i,
    "annual fee effective date"
  );
  const increase = requiredMatch(
    text,
    /(?:increase by an average of|about)\s*\$([0-9]+(?:\.[0-9]+)?)\s+per unit/i,
    "annual average increase"
  );
  const years = [...indexText.matchAll(/Referral and Fulfillment by Amazon fees for (20\d{2})/gi)]
    .map(match => Number(match[1]));
  const latestYear = years.length ? Math.max(...years) : Number(date[3]);

  return {
    latestYear,
    effectiveFrom: isoDate(date[1], date[2], date[3]),
    averagePerUnitIncreaseUsd: Number(increase[1])
  };
}

function extractFuelSurcharge(text) {
  const match = requiredMatch(
    text,
    /Starting\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(20\d{2}),\s+a\s+([0-9]+(?:\.[0-9]+)?)%\s+fuel and logistics-related surcharge/i,
    "fuel surcharge"
  );
  return {
    effectiveFrom: isoDate(match[1], match[2], match[3]),
    rate: Number(match[4]) / 100
  };
}

function extractHolidayPeak(text) {
  const dates = requiredMatch(
    text,
    /from\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})\s*,\s*(20\d{2})\s*,\s*to\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})\s*,\s*(20\d{2})/i,
    "holiday peak dates"
  );
  const increase = requiredMatch(
    text,
    /averaging\s+\$([0-9]+(?:\.[0-9]+)?)\s+per unit/i,
    "holiday peak average increase"
  );
  const sameIncreaseAsPriorYear = /same per unit increase over non-peak rates as last year/i.test(text);
  if (!sameIncreaseAsPriorYear) throw new Error("Holiday peak derivation statement changed");

  return {
    effectiveFrom: isoDate(dates[1], dates[2], dates[3]),
    effectiveThrough: isoDate(dates[4], dates[5], dates[6]),
    averagePerUnitIncreaseUsd: Number(increase[1]),
    sameIncreaseAsPriorYear
  };
}

async function fetchText(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        accept: "text/html,application/xhtml+xml",
        "user-agent": "fba-fee-calculator-source-monitor/1.0 (+https://github.com/Sneakahugquick/fba-fee-calculator)"
      }
    });
    if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
    return visibleText(await response.text());
  } finally {
    clearTimeout(timeout);
  }
}

function stableJson(value) {
  return JSON.stringify(value, Object.keys(value).sort());
}

function writeGithubOutput(key, value) {
  const outputPath = process.env.GITHUB_OUTPUT;
  if (!outputPath) return;
  fs.appendFileSync(outputPath, `${key}=${String(value).replace(/\r?\n/g, " ")}\n`, "utf8");
}

function markReviewRequired(changes) {
  if (!shouldUpdateStatus) return;
  const status = JSON.parse(fs.readFileSync(statusPath, "utf8"));
  const changedSources = changes.map(change => ({
    id: change.id,
    expected: change.expected,
    observed: change.observed
  }));
  if (status.status === "review_required" && JSON.stringify(status.changedSources) === JSON.stringify(changedSources)) {
    return;
  }
  const nextStatus = {
    ...status,
    status: "review_required",
    detectedAt: new Date().toISOString(),
    message: `亚马逊官方来源发生变化：${changes.map(change => change.id).join("、")}。当前费率继续显示最后已验证版本，但需要人工复核后才能更新。`,
    changedSources
  };
  fs.writeFileSync(statusPath, `${JSON.stringify(nextStatus, null, 2)}\n`, "utf8");
}

async function main() {
  const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
  const [annualText, annualIndexText, surchargeText, peakText] = await Promise.all([
    fetchText(sourceUrls.annualUpdate),
    fetchText(sourceUrls.annualIndex),
    fetchText(sourceUrls.fuelSurcharge),
    fetchText(sourceUrls.holidayPeak)
  ]);

  const observed = {
    annualUpdate: extractAnnualUpdate(annualText, annualIndexText),
    fuelSurcharge: extractFuelSurcharge(surchargeText),
    holidayPeak: null
  };
  if (debug) {
    const marker = peakText.search(/Holiday Peak Fulfillment Fees/i);
    const from = Math.max(0, marker - 100);
    console.log(JSON.stringify({ peakTextLength: peakText.length, peakExcerpt: peakText.slice(from, from + 1200) }));
  }
  observed.holidayPeak = extractHolidayPeak(peakText);

  const changes = Object.keys(observed)
    .filter(id => stableJson(observed[id]) !== stableJson(baseline[id]))
    .map(id => ({ id, expected: baseline[id], observed: observed[id] }));

  if (changes.length) {
    markReviewRequired(changes);
    writeGithubOutput("result", "changed");
    writeGithubOutput("changed_sources", changes.map(change => change.id).join(","));
    console.log(JSON.stringify({ ok: false, result: "changed", changes }));
    process.exitCode = 2;
    return;
  }

  writeGithubOutput("result", "ok");
  writeGithubOutput("changed_sources", "");
  console.log(JSON.stringify({ ok: true, result: "ok", observed }));
}

main().catch(error => {
  writeGithubOutput("result", "error");
  writeGithubOutput("error_message", error.message);
  console.error(JSON.stringify({ ok: false, result: "error", error: error.message }));
  process.exitCode = 1;
});
