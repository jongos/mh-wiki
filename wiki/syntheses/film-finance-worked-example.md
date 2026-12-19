---
title: "Film Finance Worked Example and Model"
type: synthesis
status: current
updated: 2026-12-19
as_of: 2026-11-15
source_count: 6
publish: true
description: "Follow a hypothetical film from gross funding and weekly production cash through distribution, senior repayment, equity recoupment and downside analysis."
tags:
  - mediahedge
  - film-finance
---

# Film Finance Worked Example and Model

This hypothetical USD example extends [[wiki/concepts/full-financing|Full Financing]] from closing through investor distributions. The workbook follows one production through its finance plan, cash schedule and waterfall. A separate example below compares three ways to borrow against a film’s future receipts.

Read [[wiki/syntheses/one-film-from-term-sheet-to-final-payment|One Film from Term Sheet to Final Payment]] for the story behind the base case, including who checks delivery and releases each payment.

## Download and Use the Model

[Download the Excel worked model](https://raw.githubusercontent.com/jongos/mh-wiki/main/assets/downloads/film-finance-worked-model.xlsx). Open it in Excel and edit the blue input cells on **Assumptions**. Select **1** for Base or **2** for Downside. Results, the 24-week production cash schedule and recoupment calculations update from the same inputs.

The model contains four sheets: Results, Assumptions, Production Cash and Recoupment. Amounts and commercial terms are teaching assumptions. It models aggregate post-delivery collections and a cash multiple; it does not calculate dated investor IRR, tax benefits, guild residuals or added borrowing costs from a delay. Add those schedules for a transaction.

Edit the blue inputs, not the adjacent validated-input formulas. Missing or invalid inputs show `#N/A` in the affected calculations. An incomplete inactive case does not block the selected case. **Active input status** checks the selected drivers; **Production funding status** separately identifies a cash shortfall.

## Fund Production Once

| Source | Gross Funding | Fees | Interest Reserve | Net Production Cash |
| --- | ---: | ---: | ---: | ---: |
| Equity | $400,000 | $0 | $0 | $400,000 |
| Presale loan | $450,000 | $30,000 | $30,000 | $390,000 |
| Incentive loan | $250,000 | $20,000 | $20,000 | $210,000 |
| **Total** | **$1,100,000** | **$50,000** | **$50,000** | **$1,000,000** |

The $1 million production uses comprise $900,000 of production and delivery costs and $100,000 of contingency, all assumed spent. Fees and reserves account for the remaining $100,000 of gross uses. The funded interest reserves pay all interest assumed in this example; do not deduct that interest again from collections.

Equity arrives in week 1, the presale loan in week 9 and the incentive loan in week 17. Spending totals $250,000 in weeks 1–8, $450,000 in weeks 9–16 and $300,000 in weeks 17–24, spread evenly within each phase. Funds arrive before that week’s spending. Closing cash stays nonnegative and ends at zero.

## Collect and Apply the Cash

Assume conforming delivery, accepted contracts and collectible proceeds. Presales pay $500,000 and the incentive pays $300,000. These receipts repay financing; they are not a second source of production cash. New sales cover different rights from those presold.

| Cash Bridge | Base | Downside |
| --- | ---: | ---: |
| New sales receipts after buyer/platform shares | $800,000 | $400,000 |
| Distribution fee at assumed 25% | ($200,000) | ($100,000) |
| Approved distribution expenses | ($100,000) | ($100,000) |
| Net new sales receipts | $500,000 | $200,000 |
| Presale receipts | $500,000 | $500,000 |
| Incentive receipts | $300,000 | $300,000 |
| Total producer receipts | $1,300,000 | $1,000,000 |
| Collection fee at assumed 1% | ($13,000) | ($10,000) |
| Senior principal repaid | ($700,000) | ($700,000) |
| **Cash available for equity** | **$587,000** | **$290,000** |

This agreement pools receipts for senior repayment. Actual deals must implement their asset-specific priorities. The distributor’s expenses recover only to the extent receipts after its fee permit; the model displays any unrecovered balance.

If edited funding or spending leaves positive production cash at week 24, the model releases that surplus into the waterfall after completion. It applies no collection fee to that release. Reconcile the release conditions and fee base to the actual agreement before using this assumption. A negative ending balance remains a funding need, not a receipt.

## Apply the Equity Waterfall

The assumed terms return investor capital first, then a flat 10% preference on the original $400,000 contribution, followed by a 50/50 split of remaining profit between investor and producer pools.

| Allocation | Base | Downside |
| --- | ---: | ---: |
| Equity capital returned | $400,000 | $290,000 |
| Unreturned equity capital | $0 | $110,000 |
| Preference paid | $40,000 | $0 |
| Investor share of remaining profit | $73,500 | $0 |
| **Total investor distribution** | **$513,500** | **$290,000** |
| Equity cash multiple | 1.28375x | 0.725x |
| Producer profit participation | $73,500 | $0 |

The base allocation reconciles: $13,000 collection fee + $700,000 principal + $513,500 investor distribution + $73,500 producer participation = $1,300,000. The preference is a flat premium, not a 10% annual return. Producer fees already included in production costs are separate from this profit participation.

## Analysis and Inference

The downside also delays the $210,000 incentive loan draw from week 17 to week 21. Production cash falls to negative $60,000 at the end of week 20. A balanced total budget therefore still needs $60,000 of temporary funding or a documented change in spending. The model flags that need without assuming a bridge exists. Any bridge cost further reduces economics.

Both waterfalls assume the production reaches delivery. The downside’s $290,000 investor distribution is conditional on resolving its funding shortfall; it is not a return forecast for an unfinished production. Keep approved commitments, executed facilities, actual advances and collected repayments in separate ledgers when replacing the teaching inputs with transaction records. Reconcile gross loan principal to fees, reserves and net production cash, and split each repayment between principal, interest and other charges before calculating realized returns.

Read [[wiki/concepts/equity-financing-and-recoupment|Equity Recoupment]] and [[wiki/concepts/distribution-economics|Distribution Economics]] alongside the workbook. Verify the negotiated deduction order, cash dates and investor terms before adapting it.

Links checked: 2026-11-15.

## When the Money Moves

This calendar uses the workbook’s base case. The months after production are illustrative additions. Assume each receipt clears at the start of the stated month, the collection manager deducts 1% on receipt and equity waits for a final reconciliation.

| When | Cash Event | Balance After the Event |
| --- | --- | --- |
| Weeks 1–8 | $400,000 equity funds $250,000 of spending | $150,000 production cash |
| Weeks 9–16 | $390,000 net pre-sale draw and $450,000 spending | $90,000 production cash |
| Weeks 17–24 | $210,000 net incentive draw and $300,000 spending | $0 production cash and $700,000 senior principal outstanding |
| Month 7 | Buyer accepts delivery | $700,000 still outstanding |
| Month 8 | $500,000 pre-sale less $5,000 collection fee repays $495,000 | $205,000 senior principal remains |
| Month 10 | $500,000 net new sales less $5,000 fee pays the last $205,000 of principal | $290,000 held for distribution |
| Month 14 | $300,000 incentive less $3,000 fee adds $297,000 | $587,000 held for distribution |
| Final reconciliation | Pay investors $513,500 and producers $73,500 | $0 unallocated |

If the incentive slips three months, senior principal in this example is already paid. The delay still matters to investors because the assumed hold keeps their cash in the account. Check whether interim distributions are permitted before forecasting a payment date.

## Three Loans on a Separate Film

This second example uses a $10 million budget and sits outside the Excel model. All amounts, rates and dates are invented for teaching. Each loan relies on a different source of repayment.

| Funding | Calculation | Commitment |
| --- | --- | ---: |
| [[wiki/concepts/pre-sales-collateral#Worked Example\|Pre-sales]] | $3 million eligible contracts × 85% | $2,550,000 |
| [[wiki/concepts/tax-credit-collateral#Worked Example\|Incentive bridge]] | $6 million eligible costs × 30% benefit × 80% advance | $1,440,000 |
| [[wiki/concepts/gap-collateral#Worked Example\|Gap]] | $2.5 million net low estimate for unsold rights × 50% | $1,250,000 |
| Equity | Balance after $5.24 million of loans | $4,760,000 |
| **Total** | **$9 million production and delivery + $600,000 contingency + $400,000 financing costs and reserves** | **$10,000,000** |

**Week 6.** Assume all equity has arrived and the producer has drawn $1 million against pre-sales. Other draws are still conditional. With $6 million due to date, including financing costs and reserves, the production is $240,000 short. It needs an earlier draw, additional cash or an agreed change to the payment schedule.

**Months 9 to 18.** Assume buyer acceptance in month 9 and payment in month 10. The plan targets collections on newly sold rights in month 15 and a refund in month 18. A sale can fall through and a refund can arrive late. Check each receipt against its own loan balance and due date. Counting those receipts again as production funding would double count the loans they repay.

## Continue Exploring

[[MediaHedge Knowledgebase|Home]] · [[wiki/syntheses/producer-financing-route|Producer’s Guide]] · [[wiki/syntheses/financier-diligence-route|Financier’s Guide]] · [[wiki/syntheses/credit-lifecycle|Credit Lifecycle]] · [[wiki/syntheses/site-navigator|Site Navigator]]

<!--
## Source Basis

The second illustration applies the mechanics in [[wiki/sources/pre-sales-as-collateral-crash-course]], [[wiki/sources/tax-credit-receivables-as-collateral]] and [[wiki/sources/sales-estimates-and-gap-as-collateral-crash-course]]. Its assumptions are fictional.

[[wiki/sources/why-a-production-must-be-fully-financed]] · [[wiki/sources/cama-account-control-and-collection-waterfalls]] · [[wiki/sources/where-the-financiers-return-comes-from]]
-->
