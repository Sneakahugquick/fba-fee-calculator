# US FBA Fee Calculator

Static calculator for estimating US Amazon FBA fulfillment fees from packaged dimensions, weight, product type, and sale price. It also includes referral-fee and profit scenarios.

## Fee data behavior

- `data/fba-fees.js` is the versioned fee-data source used by the page.
- The default period is selected automatically from the local date.
- The verified schedule currently covers 2026 non-peak and the October 15, 2026 through January 14, 2027 holiday peak period.
- The 2026 holiday peak rows are derived from the official statement that the per-unit increase over non-peak rates is the same as the prior year.
- The 3.5% US fuel and logistics-related surcharge is represented separately and can be toggled in the calculator.
- `data/source-status.json` controls the visible verified/review-required state.

Open `index.html` directly for offline use or publish the repository with GitHub Pages. Offline mode uses the last verified local data and cannot read the hosted monitor status.

## Daily official-source monitor

`.github/workflows/check-amazon-fees.yml` runs once every 24 hours at 01:17 UTC and can also be started manually.

The monitor checks stable facts from official Amazon sources:

- Annual US referral and FBA fee effective date and average change.
- US fuel and logistics surcharge effective date and rate.
- Holiday peak effective dates, average increase, and derivation statement.
- The latest annual fee-update year listed by Amazon Selling Partners.

If those facts remain unchanged, the workflow exits without modifying the repository. If a fact changes, it:

1. Marks `data/source-status.json` as `review_required`.
2. Publishes that warning to GitHub Pages.
3. Opens one GitHub issue for review.
4. Fails the workflow visibly so a fee change cannot pass silently.

Amazon does not expose a public rate-card-change webhook or a structured rate-card API for arbitrary dimensions. The Product Fees API requires seller authorization and an ASIN or SKU. For that reason, structural rate-table changes require validation before the structured fee data is updated.

## Validation

Run:

```powershell
node scripts/validate-fee-data.mjs
node scripts/check-amazon-fee-sources.mjs
```

The second command requires internet access.

## Official sources

- https://sellingpartners.aboutamazon.com/update-to-u-s-referral-and-fulfillment-by-amazon-fees-for-2026
- https://sellercentral.amazon.com/seller-forums/discussions/t/7cbc0233-ee5b-4359-978a-dee7cad5c6f4
- https://sellercentral.amazon.com/seller-forums/discussions/t/3e31fbb7-04e0-4ed4-873e-f74b1052e2ff
- https://sellercentral.amazon.com/gp/help/GABBX6GZPA8MSZGW
