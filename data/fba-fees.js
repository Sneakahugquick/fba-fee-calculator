(function attachFbaFeeData(global) {
  "use strict";

  global.FBA_FEE_DATA = Object.freeze({
    schemaVersion: 1,
    market: "US",
    currency: "USD",
    version: "2026-us-fba-peak-v1",
    verifiedAt: "2026-09-01",
    monitorCadenceHours: 24,
    fallbackPeriod: "nonPeak2026",
    periodDefinitions: [
      {
        id: "nonPeak2026",
        label: "2026 非旺季",
        effectiveFrom: "2026-01-15",
        effectiveThrough: "2026-10-14"
      },
      {
        id: "peak2026",
        label: "2026 旺季",
        effectiveFrom: "2026-10-15",
        effectiveThrough: "2027-01-14",
        derivation: "2026 non-peak rate plus the same per-unit peak increase used in 2025"
      }
    ],
    surcharge: {
      rate: 0.035,
      effectiveFrom: "2026-04-17",
      label: "燃油与物流附加费"
    },
    sources: [
      {
        id: "annual-2026",
        label: "2026 US Referral and FBA fee update",
        url: "https://sellingpartners.aboutamazon.com/update-to-u-s-referral-and-fulfillment-by-amazon-fees-for-2026"
      },
      {
        id: "fuel-surcharge",
        label: "US FBA fuel and logistics-related surcharge",
        url: "https://sellercentral.amazon.com/seller-forums/discussions/t/7cbc0233-ee5b-4359-978a-dee7cad5c6f4"
      },
      {
        id: "peak-2026",
        label: "2026 holiday peak fulfillment fees",
        url: "https://sellercentral.amazon.com/seller-forums/discussions/t/3e31fbb7-04e0-4ed4-873e-f74b1052e2ff"
      },
      {
        id: "official-fee-rates",
        label: "Amazon FBA fee rates",
        url: "https://sellercentral.amazon.com/gp/help/GABBX6GZPA8MSZGW"
      }
    ],
    labels: {
      general: "普货",
      apparel: "服装",
      dangerous: "危险品/带电",
      nonPeak2026: "2026 非旺季",
      peak2026: "2026 旺季",
      peak2025: "2025 旺季",
      nonPeak2025: "2025 非旺季"
    },
    tierLabels: {
      smallStandard: "小号标准",
      largeStandard: "大号标准",
      smallBulky: "小号大件",
      largeBulky: "大号大件",
      extra050: "超大件：0 至 50 磅",
      extra5070: "超大件：50 至 70 磅",
      extra70150: "超大件：70 至 150 磅",
      extra150: "超大件：150 磅以上"
    },
    standardRows: {
      general: {
        smallStandard: [
          { maxOz: 2, fees: { nonPeak2025: 2.29, nonPeak2026: 2.43, peak2025: 2.48 }, label: "不超过 2 盎司" },
          { maxOz: 4, fees: { nonPeak2025: 2.38, nonPeak2026: 2.49, peak2025: 2.57 }, label: "2 至 4 盎司" },
          { maxOz: 6, fees: { nonPeak2025: 2.47, nonPeak2026: 2.56, peak2025: 2.67 }, label: "4 至 6 盎司" },
          { maxOz: 8, fees: { nonPeak2025: 2.56, nonPeak2026: 2.66, peak2025: 2.76 }, label: "6 至 8 盎司" },
          { maxOz: 10, fees: { nonPeak2025: 2.66, nonPeak2026: 2.77, peak2025: 2.87 }, label: "8 至 10 盎司" },
          { maxOz: 12, fees: { nonPeak2025: 2.76, nonPeak2026: 2.82, peak2025: 2.97 }, label: "10 至 12 盎司" },
          { maxOz: 14, fees: { nonPeak2025: 2.83, nonPeak2026: 2.92, peak2025: 3.05 }, label: "12 至 14 盎司" },
          { maxOz: 16, fees: { nonPeak2025: 2.88, nonPeak2026: 2.95, peak2025: 3.10 }, label: "14 至 16 盎司" }
        ],
        largeStandard: [
          { maxLb: 0.25, fees: { nonPeak2025: 2.91, nonPeak2026: 2.91, peak2025: 3.15 }, label: "不超过 4 盎司" },
          { maxLb: 0.5, fees: { nonPeak2025: 3.13, nonPeak2026: 3.13, peak2025: 3.39 }, label: "4 至 8 盎司" },
          { maxLb: 0.75, fees: { nonPeak2025: 3.38, nonPeak2026: 3.38, peak2025: 3.66 }, label: "8 至 12 盎司" },
          { maxLb: 1, fees: { nonPeak2025: 3.78, nonPeak2026: 3.78, peak2025: 4.07 }, label: "12 至 16 盎司" },
          { maxLb: 1.25, fees: { nonPeak2025: 4.22, nonPeak2026: 4.22, peak2025: 4.52 }, label: "1 至 1.25 磅" },
          { maxLb: 1.5, fees: { nonPeak2025: 4.60, nonPeak2026: 4.60, peak2025: 4.91 }, label: "1.25 至 1.5 磅" },
          { maxLb: 1.75, fees: { nonPeak2025: 4.75, nonPeak2026: 4.75, peak2025: 5.07 }, label: "1.5 至 1.75 磅" },
          { maxLb: 2, fees: { nonPeak2025: 5.00, nonPeak2026: 5.00, peak2025: 5.33 }, label: "1.75 至 2 磅" },
          { maxLb: 2.25, fees: { nonPeak2025: 5.10, nonPeak2026: 5.10, peak2025: 5.47 }, label: "2 至 2.25 磅" },
          { maxLb: 2.5, fees: { nonPeak2025: 5.28, nonPeak2026: 5.28, peak2025: 5.67 }, label: "2.25 至 2.5 磅" },
          { maxLb: 2.75, fees: { nonPeak2025: 5.44, nonPeak2026: 5.44, peak2025: 5.84 }, label: "2.5 至 2.75 磅" },
          { maxLb: 3, fees: { nonPeak2025: 5.85, nonPeak2026: 5.85, peak2025: 6.26 }, label: "2.75 至 3 磅" }
        ],
        over3: { base: { nonPeak2025: 6.15, nonPeak2026: 6.15, peak2025: 6.69 }, intervalLb: 0.25, add: 0.08, label: "3 至 20 磅" }
      },
      apparel: {
        smallStandard: [
          { maxOz: 2, fees: { nonPeak2025: 2.50, nonPeak2026: 2.62, peak2025: 2.73 }, label: "不超过 2 盎司" },
          { maxOz: 4, fees: { nonPeak2025: 2.50, nonPeak2026: 2.64, peak2025: 2.73 }, label: "2 至 4 盎司" },
          { maxOz: 6, fees: { nonPeak2025: 2.65, nonPeak2026: 2.68, peak2025: 2.90 }, label: "4 至 6 盎司" },
          { maxOz: 8, fees: { nonPeak2025: 2.65, nonPeak2026: 2.81, peak2025: 2.90 }, label: "6 至 8 盎司" },
          { maxOz: 10, fees: { nonPeak2025: 2.95, nonPeak2026: 3.00, peak2025: 3.22 }, label: "8 至 10 盎司" },
          { maxOz: 12, fees: { nonPeak2025: 2.95, nonPeak2026: 3.10, peak2025: 3.22 }, label: "10 至 12 盎司" },
          { maxOz: 14, fees: { nonPeak2025: 3.21, nonPeak2026: 3.20, peak2025: 3.50 }, label: "12 至 14 盎司" },
          { maxOz: 16, fees: { nonPeak2025: 3.21, nonPeak2026: 3.30, peak2025: 3.50 }, label: "14 至 16 盎司" }
        ],
        largeStandard: [
          { maxLb: 0.25, fees: { nonPeak2025: 3.48, nonPeak2026: 3.48, peak2025: 3.79 }, label: "不超过 4 盎司" },
          { maxLb: 0.5, fees: { nonPeak2025: 3.68, nonPeak2026: 3.68, peak2025: 4.00 }, label: "4 至 8 盎司" },
          { maxLb: 0.75, fees: { nonPeak2025: 3.90, nonPeak2026: 3.90, peak2025: 4.23 }, label: "8 至 12 盎司" },
          { maxLb: 1, fees: { nonPeak2025: 4.35, nonPeak2026: 4.35, peak2025: 4.69 }, label: "12 至 16 盎司" },
          { maxLb: 1.25, fees: { nonPeak2025: 5.13, nonPeak2026: 5.05, peak2025: 5.50 }, label: "1 至 1.25 磅" },
          { maxLb: 1.5, fees: { nonPeak2025: 5.13, nonPeak2026: 5.22, peak2025: 5.50 }, label: "1.25 至 1.5 磅" },
          { maxLb: 1.75, fees: { nonPeak2025: 5.37, nonPeak2026: 5.32, peak2025: 5.76 }, label: "1.5 至 1.75 磅" },
          { maxLb: 2, fees: { nonPeak2025: 5.37, nonPeak2026: 5.43, peak2025: 5.76 }, label: "1.75 至 2 磅" },
          { maxLb: 2.25, fees: { nonPeak2025: 5.83, nonPeak2026: 5.78, peak2025: 6.27 }, label: "2 至 2.25 磅" },
          { maxLb: 2.5, fees: { nonPeak2025: 5.83, nonPeak2026: 5.90, peak2025: 6.27 }, label: "2.25 至 2.5 磅" },
          { maxLb: 2.75, fees: { nonPeak2025: 6.04, nonPeak2026: 5.95, peak2025: 6.50 }, label: "2.5 至 2.75 磅" },
          { maxLb: 3, fees: { nonPeak2025: 6.04, nonPeak2026: 6.08, peak2025: 6.50 }, label: "2.75 至 3 磅" }
        ],
        over3: { base: { nonPeak2025: 6.15, nonPeak2026: 6.15, peak2025: 6.82 }, intervalLb: 0.5, add: 0.16, label: "3 至 20 磅" }
      },
      dangerous: {
        smallStandard: [
          { maxOz: 2, fees: { nonPeak2025: 3.26, nonPeak2026: 3.40, peak2025: 3.60 }, label: "不超过 2 盎司" },
          { maxOz: 4, fees: { nonPeak2025: 3.32, nonPeak2026: 3.43, peak2025: 3.69 }, label: "2 至 4 盎司" },
          { maxOz: 6, fees: { nonPeak2025: 3.39, nonPeak2026: 3.48, peak2025: 3.79 }, label: "4 至 6 盎司" },
          { maxOz: 8, fees: { nonPeak2025: 3.45, nonPeak2026: 3.55, peak2025: 3.88 }, label: "6 至 8 盎司" },
          { maxOz: 10, fees: { nonPeak2025: 3.53, nonPeak2026: 3.64, peak2025: 3.99 }, label: "8 至 10 盎司" },
          { maxOz: 12, fees: { nonPeak2025: 3.59, nonPeak2026: 3.65, peak2025: 4.08 }, label: "10 至 12 盎司" },
          { maxOz: 14, fees: { nonPeak2025: 3.64, nonPeak2026: 3.73, peak2025: 4.16 }, label: "12 至 14 盎司" },
          { maxOz: 16, fees: { nonPeak2025: 3.70, nonPeak2026: 3.77, peak2025: 4.25 }, label: "14 至 16 盎司" }
        ],
        largeStandard: [
          { maxLb: 0.25, fees: { nonPeak2025: 3.73, nonPeak2026: 3.73, peak2025: 4.32 }, label: "不超过 4 盎司" },
          { maxLb: 0.5, fees: { nonPeak2025: 3.94, nonPeak2026: 3.94, peak2025: 4.56 }, label: "4 至 8 盎司" },
          { maxLb: 0.75, fees: { nonPeak2025: 4.17, nonPeak2026: 4.17, peak2025: 4.82 }, label: "8 至 12 盎司" },
          { maxLb: 1, fees: { nonPeak2025: 4.37, nonPeak2026: 4.37, peak2025: 5.04 }, label: "12 至 16 盎司" },
          { maxLb: 1.25, fees: { nonPeak2025: 4.82, nonPeak2026: 4.82, peak2025: 5.51 }, label: "1 至 1.25 磅" },
          { maxLb: 1.5, fees: { nonPeak2025: 5.20, nonPeak2026: 5.20, peak2025: 5.91 }, label: "1.25 至 1.5 磅" },
          { maxLb: 1.75, fees: { nonPeak2025: 5.35, nonPeak2026: 5.35, peak2025: 6.08 }, label: "1.5 至 1.75 磅" },
          { maxLb: 2, fees: { nonPeak2025: 5.49, nonPeak2026: 5.49, peak2025: 6.24 }, label: "1.75 至 2 磅" },
          { maxLb: 2.25, fees: { nonPeak2025: 5.56, nonPeak2026: 5.56, peak2025: 6.33 }, label: "2 至 2.25 磅" },
          { maxLb: 2.5, fees: { nonPeak2025: 5.74, nonPeak2026: 5.74, peak2025: 6.53 }, label: "2.25 至 2.5 磅" },
          { maxLb: 2.75, fees: { nonPeak2025: 5.90, nonPeak2026: 5.90, peak2025: 6.70 }, label: "2.5 至 2.75 磅" },
          { maxLb: 3, fees: { nonPeak2025: 6.31, nonPeak2026: 6.31, peak2025: 7.12 }, label: "2.75 至 3 磅" }
        ],
        over3: { base: { nonPeak2025: 6.61, nonPeak2026: 6.61, peak2025: 7.51 }, intervalLb: 0.25, add: 0.08, label: "3 至 20 磅" }
      }
    },
    bulkyRates: {
      general: {
        smallBulky: { base: { nonPeak2025: 8.84, nonPeak2026: 6.78, peak2025: 9.88 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        largeBulky: { base: { nonPeak2025: 8.84, nonPeak2026: 8.58, peak2025: 9.88 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        extra050: { base: { nonPeak2025: 25.56, nonPeak2026: 25.56, peak2025: 28.29 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        extra5070: { base: { nonPeak2025: 39.35, nonPeak2026: 36.55, peak2025: 42.16 }, over: 51, stepLb: 1, add: 0.75, range: "50 至 70 磅" },
        extra70150: { base: { nonPeak2025: 54.04, nonPeak2026: 50.55, peak2025: 58.46 }, over: 71, stepLb: 1, add: 0.75, range: "70 至 150 磅" },
        extra150: { base: { nonPeak2025: 194.18, nonPeak2026: 194.18, peak2025: 202.69 }, over: 151, stepLb: 1, add: 0.19, range: "150 磅以上" }
      },
      apparel: {
        smallBulky: { base: { nonPeak2025: 8.84, nonPeak2026: 6.78, peak2025: 9.88 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        largeBulky: { base: { nonPeak2025: 8.84, nonPeak2026: 8.58, peak2025: 9.88 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        extra050: { base: { nonPeak2025: 25.56, nonPeak2026: 25.56, peak2025: 28.29 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        extra5070: { base: { nonPeak2025: 39.35, nonPeak2026: 36.55, peak2025: 42.16 }, over: 51, stepLb: 1, add: 0.75, range: "50 至 70 磅" },
        extra70150: { base: { nonPeak2025: 54.04, nonPeak2026: 50.55, peak2025: 58.46 }, over: 71, stepLb: 1, add: 0.75, range: "70 至 150 磅" },
        extra150: { base: { nonPeak2025: 194.18, nonPeak2026: 194.18, peak2025: 202.69 }, over: 151, stepLb: 1, add: 0.19, range: "150 磅以上" }
      },
      dangerous: {
        smallBulky: { base: { nonPeak2025: 9.56, nonPeak2026: 7.50, peak2025: 11.12 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        largeBulky: { base: { nonPeak2025: 9.56, nonPeak2026: 9.30, peak2025: 11.12 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        extra050: { base: { nonPeak2025: 27.67, nonPeak2026: 27.67, peak2025: 31.71 }, over: 1, stepLb: 1, add: 0.38, range: "0 至 50 磅" },
        extra5070: { base: { nonPeak2025: 42.56, nonPeak2026: 39.76, peak2025: 46.66 }, over: 51, stepLb: 1, add: 0.75, range: "50 至 70 磅" },
        extra70150: { base: { nonPeak2025: 61.17, nonPeak2026: 57.68, peak2025: 67.53 }, over: 71, stepLb: 1, add: 0.75, range: "70 至 150 磅" },
        extra150: { base: { nonPeak2025: 218.76, nonPeak2026: 218.76, peak2025: 230.84 }, over: 151, stepLb: 1, add: 0.19, range: "150 磅以上" }
      }
    },
    priceBandLabels: {
      low: "低价商品：售价 < $10",
      mid: "标准商品：$10 至 $50",
      high: "高价商品：售价 > $50"
    },
    standardPriceFees: {
      general: {
        smallStandard: {
          mid: [3.32, 3.42, 3.45, 3.54, 3.68, 3.78, 3.91, 3.96],
          high: [3.58, 3.68, 3.71, 3.80, 3.94, 4.04, 4.17, 4.22]
        },
        largeStandard: {
          mid: [3.73, 3.95, 4.20, 4.60, 5.04, 5.42, 5.57, 5.82, 5.92, 6.10, 6.26, 6.67],
          high: [3.99, 4.21, 4.46, 4.86, 5.30, 5.68, 5.83, 6.08, 6.18, 6.36, 6.52, 6.93]
        },
        over3: { mid: 6.97, high: 7.23 }
      },
      apparel: {
        smallStandard: {
          mid: [3.51, 3.54, 3.59, 3.69, 3.91, 4.09, 4.20, 4.25],
          high: [3.77, 3.80, 3.85, 3.95, 4.17, 4.35, 4.46, 4.51]
        },
        largeStandard: {
          mid: [4.30, 4.50, 4.72, 5.17, 5.87, 6.04, 6.14, 6.25, 6.60, 6.72, 6.77, 6.90],
          high: [4.56, 4.76, 4.98, 5.43, 6.13, 6.30, 6.40, 6.51, 6.86, 6.98, 7.03, 7.16]
        },
        over3: { mid: 6.97, high: 7.23 }
      },
      dangerous: {
        smallStandard: {
          mid: [4.29, 4.36, 4.37, 4.43, 4.55, 4.61, 4.72, 4.78],
          high: [4.55, 4.62, 4.63, 4.69, 4.81, 4.87, 4.98, 5.04]
        },
        largeStandard: {
          mid: [4.55, 4.76, 4.99, 5.19, 5.64, 6.02, 6.17, 6.31, 6.38, 6.56, 6.72, 7.13],
          high: [4.81, 5.02, 5.25, 5.45, 5.90, 6.28, 6.43, 6.57, 6.64, 6.82, 6.98, 7.39]
        },
        over3: { mid: 7.43, high: 7.69 }
      }
    },
    bulkyPriceBases: {
      general: {
        smallBulky: { mid: 7.55, high: 7.55 },
        largeBulky: { mid: 9.35, high: 9.35 },
        extra050: { mid: 26.33, high: 26.33 },
        extra5070: { mid: 37.32, high: 37.32 },
        extra70150: { mid: 51.32, high: 51.32 },
        extra150: { mid: 194.95, high: 194.95 }
      },
      apparel: {
        smallBulky: { mid: 7.55, high: 7.55 },
        largeBulky: { mid: 9.35, high: 9.35 },
        extra050: { mid: 26.33, high: 26.33 },
        extra5070: { mid: 37.32, high: 37.32 },
        extra70150: { mid: 51.32, high: 51.32 },
        extra150: { mid: 194.95, high: 194.95 }
      },
      dangerous: {
        smallBulky: { mid: 8.27, high: 8.27 },
        largeBulky: { mid: 10.07, high: 10.07 },
        extra050: { mid: 28.44, high: 28.44 },
        extra5070: { mid: 40.53, high: 40.53 },
        extra70150: { mid: 58.45, high: 58.45 },
        extra150: { mid: 219.53, high: 219.53 }
      }
    }
  });
})(window);
