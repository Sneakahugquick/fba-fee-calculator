import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..");
const feeDataPath = path.join(repoRoot, "data", "fba-fees.js");
const statusPath = path.join(repoRoot, "data", "source-status.json");
const indexPath = path.join(repoRoot, "index.html");

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(feeDataPath, "utf8"), sandbox, { filename: feeDataPath });
const data = sandbox.window.FBA_FEE_DATA;
const status = JSON.parse(fs.readFileSync(statusPath, "utf8"));
const indexHtml = fs.readFileSync(indexPath, "utf8");

assert.equal(data.schemaVersion, 1);
assert.equal(data.market, "US");
assert.equal(data.currency, "USD");
assert.equal(data.monitorCadenceHours, 24);
assert.equal(status.schemaVersion, 1);
assert.equal(status.dataVersion, data.version);
assert.match(indexHtml, /src="data\/fba-fees\.js"/);
assert.match(indexHtml, /option value="auto"/);
assert.match(indexHtml, /option value="peak2026"/);

const roundCents = value => Math.round((value + Number.EPSILON) * 100) / 100;
const peakIncrease = rateMap => rateMap.peak2025 - rateMap.nonPeak2025;
const periodRate = (rateMap, period) => period === "peak2026"
  ? roundCents(rateMap.nonPeak2026 + peakIncrease(rateMap))
  : rateMap[period];
const priceBandRate = (nonPeakRate, historicalRateMap, period) => period === "peak2026"
  ? roundCents(nonPeakRate + peakIncrease(historicalRateMap))
  : nonPeakRate;

for (const category of ["general", "apparel", "dangerous"]) {
  for (const tier of ["smallStandard", "largeStandard"]) {
    const rows = data.standardRows[category][tier];
    const bandData = data.standardPriceFees[category][tier];
    assert.equal(rows.length, bandData.mid.length, `${category}.${tier}.mid row count`);
    assert.equal(rows.length, bandData.high.length, `${category}.${tier}.high row count`);
    for (const [index, row] of rows.entries()) {
      for (const key of ["nonPeak2025", "peak2025", "nonPeak2026"]) {
        assert.ok(Number.isFinite(row.fees[key]), `${category}.${tier}[${index}].fees.${key}`);
      }
      assert.ok(periodRate(row.fees, "peak2026") > 0);
      assert.ok(priceBandRate(bandData.mid[index], row.fees, "peak2026") > 0);
      assert.ok(priceBandRate(bandData.high[index], row.fees, "peak2026") > 0);
    }
  }

  for (const tier of ["smallBulky", "largeBulky", "extra050", "extra5070", "extra70150", "extra150"]) {
    const rate = data.bulkyRates[category][tier];
    assert.ok(periodRate(rate.base, "peak2026") > 0, `${category}.${tier}.peak2026`);
    assert.ok(priceBandRate(data.bulkyPriceBases[category][tier].mid, rate.base, "peak2026") > 0);
  }
}

const generalSmall2Oz = data.standardRows.general.smallStandard[0];
assert.equal(periodRate(generalSmall2Oz.fees, "nonPeak2026"), 2.43);
assert.equal(periodRate(generalSmall2Oz.fees, "peak2026"), 2.62);
assert.equal(priceBandRate(data.standardPriceFees.general.smallStandard.mid[0], generalSmall2Oz.fees, "peak2026"), 3.51);
assert.equal(priceBandRate(data.standardPriceFees.general.smallStandard.high[0], generalSmall2Oz.fees, "peak2026"), 3.77);

const generalSmallBulky = data.bulkyRates.general.smallBulky;
assert.equal(periodRate(generalSmallBulky.base, "peak2026"), 7.82);
assert.equal(priceBandRate(data.bulkyPriceBases.general.smallBulky.mid, generalSmallBulky.base, "peak2026"), 8.59);

console.log(JSON.stringify({
  ok: true,
  dataVersion: data.version,
  cadenceHours: data.monitorCadenceHours,
  verifiedStandardRows: 60,
  verifiedBulkyTiers: 18
}));
