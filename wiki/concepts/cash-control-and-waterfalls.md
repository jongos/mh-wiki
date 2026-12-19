---
title: Cash Control and Waterfalls
type: concept
status: current
updated: 2026-12-19
source_count: 6
publish: true
description: Learn how payment directions, collection accounts, account control, contractual waterfalls and reconciliation turn proceeds into prioritized loan repayment.
tags:
  - mediahedge
  - collections
  - cama
  - account-control
---

# Cash Control and Waterfalls

Who receives a buyer’s payment and who gets paid first? Follow the payment instructions to the collection account, check who controls it and compare actual transfers with the agreed payment order, called the waterfall.

![[assets/diagrams/cash-control-flow.svg|Conceptual cash-control flow from payment sources through controlled accounts and the waterfall]]

*Conceptual diagram: payment directions, administration under a [[wiki/glossary|collection account management agreement (CAMA)]], account control, the waterfall and reconciliation remain distinct controls.*

## Components Are Distinct

| Component | Primary function |
| --- | --- |
| Notice of assignment / payment direction | Tells each obligor where to pay and may establish notice and cure mechanics |
| CAMA | Appoints the collection account manager and governs receipt allocation and distribution |
| Deposit-account control agreement | Establishes the secured-party relationship with the bank for control/perfection purposes |
| Waterfall | Defines permitted deductions and payment priority |
| Reconciliation | Matches contracts, invoices, bank cash, allocations, distributions and the loan subledger |

No one component substitutes for the others.

## Operating Architecture

1. Build a source-to-account matrix by obligor, contract, territory, currency and expected date, distinguishing assigned [[wiki/concepts/pre-sales-collateral|pre-sale receivables]] from future [[wiki/concepts/gap-collateral|unsold-rights proceeds]].
2. Obtain acknowledged directions and restrict unilateral account or instruction changes.
3. Align collection-manager and bank duties with the loan and interparty documents.
4. Model deductions, reserves, payment frequency, senior priority, shortfalls and junior blockers.
5. Distinguish invoiced, received, cleared, allocated and distributed amounts in reconciliation.
6. Escalate mismatches, aging, chargebacks, unauthorized changes and broadly defined deductions.

## Financier Rights

Define the financing partner’s distribution and control rights in the waterfall and control documents or through an agent/collateral-agent structure. Reserved matters commonly include account changes, payment instructions, waterfall amendments, manager replacement, extraordinary deductions, collateral releases and junior distributions during stress.

## Analysis and Inference

Test intermediary continuity. Map who holds money at each stage, what evidence distinguishes client receipts from the intermediary’s own funds, and how a replacement manager obtains records and continues collections. Ask counsel to verify the effect of insolvency under the actual account and agency documents; the presence of a CAMA alone does not establish protection from every intermediary failure.

Test access to bank statements, reconciliation data, payer contacts and replacement instructions before an interruption occurs.

## Who Gets the Next Dollar

These invented amounts illustrate payment order only. Assume a separate agreement for a fictional $100 deposit. The [[wiki/glossary|holdback]] stays in the account until a dispute is resolved.

| Step | Amount Set Aside or Paid | Still Available |
| --- | ---: | ---: |
| Reserve the disputed amount | $12 | $88 |
| Repay senior principal | $70 | $18 |
| Pay senior interest | $6 | $12 |
| Pay administration fees | $4 | $8 |
| Release the balance to investors | $8 | $0 |

The bank still holds $12. If the full holdback is released to investors later, their total becomes $20. If the dispute consumes it, they keep $8. No earlier tier gets paid twice. The [[wiki/syntheses/film-finance-worked-example|worked model]] uses a different fee order.

## Failure Modes

Obligors may retain setoff, withholding or deduction rights. Manager exculpation, bank liens, FX, sanctions screening, chargebacks, cyber events and dormant-account rules can delay cash. A CAMA does not automatically create Article 9 control, and legal control without correct payer onboarding does not ensure that money enters the account. Broad senior deductions or third-party claims can leak value before debt service.

## Connections

Cash control puts into practice the [[wiki/concepts/security-package|Security Package]], supplies evidence to [[wiki/concepts/monitoring-and-servicing|Servicing]], and preserves recoveries during [[wiki/concepts/defaults-workouts-and-recoveries|Workout]]. It also provides the dated ledger needed for [[wiki/concepts/financier-return-economics|Return Economics]].

The [[wiki/syntheses/film-finance-worked-example|Worked Example]] carries collections through senior principal, capital return, a preference and profit participation. Read [[wiki/concepts/equity-financing-and-recoupment|Equity Recoupment]] for the negotiated terms behind those tiers.

## Continue Exploring

[[wiki/syntheses/one-film-from-term-sheet-to-final-payment#Who Controls What|Who Controls What]] · [[MediaHedge Knowledgebase|Home]] · [[wiki/syntheses/financier-diligence-route|Financier’s Guide]] · [[wiki/syntheses/credit-lifecycle|Credit Lifecycle]] · [[wiki/syntheses/site-navigator|Site Navigator]]

<!--
## Source Basis

- Primary: [[wiki/sources/cama-account-control-and-collection-waterfalls]].
- Related: [[wiki/sources/mediahedge-security-package]], [[wiki/sources/monitoring-and-servicing-after-closing]], [[wiki/sources/where-the-financiers-return-comes-from]], [[wiki/sources/pre-sales-as-collateral-crash-course]] and [[wiki/sources/sales-estimates-and-gap-as-collateral-crash-course]].
-->
