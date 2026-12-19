# GitHub source traceability — Safety Center Day 0

**Purpose:** lightweight editorial dependency map. This file is not a protocol specification, a new backlog, or a production-approval record.

**Normative source:** [Sails Protocol](https://github.com/sails-protocol/Sails-Protocol). **Execution/evidence authority:** [Day 0 gate issue #105](https://github.com/sails-protocol/Sails-Protocol/issues/105), current `docs/BACKLOG.md`, applicable accepted ADRs/RFCs, Gatekeeper verdicts and exact integrated implementation evidence. Check the **current** sources when revising; links to `main` are moving pointers, not immutable proof.

**Audit baseline:** Safety Center main `7ebbe23d7ea55095a32db47ba58dea40d8d4d10f`; Sails Protocol main tree `14940054e0e2d6955167fa917b666960adec5608` (2026-11-03 review). Historical statements in the master backlog must be reconciled with its later corrections and live gate evidence.

| Subject | Existing public coverage | Source of truth / watch points | Publication rule |
| --- | --- | --- | --- |
| Escrow and release | `docs/negociacoes/limites-do-escrow.md`, `docs/negociacoes/conferir-envio.md` | [Protocol specification](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/PROTOCOL_SPECIFICATION.md), [RFC-015](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-015-dual-authorization-escrow-release.md), [ADR-005](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-005-ruling-generation-economic-disposition-authority.md) | Explain conceptual limits; do not assert universal release authority, recovery or finality. |
| Disputes, evidence, recovery | `docs/disputas/`, `docs/operacoes/resultado-desconhecido.md`, `docs/operacoes/resposta-a-incidentes.md` | [RFC-021](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-021-market-based-arbitration-and-payment-trust.md), [ADR-005](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-005-ruling-generation-economic-disposition-authority.md), [Issue #105](https://github.com/sails-protocol/Sails-Protocol/issues/105) | No universal deadlines, appeals, node failover, arbitration or recovery guarantee without accepted evidence. |
| Arbitrator authority and economic rulings | `docs/disputas/seguranca-arbitragem.md`, `docs/fraudes/falsa-arbitragem.md` | [ADR-003](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-003-rail-scoped-arbitration-policy.md), [ADR-005](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-005-ruling-generation-economic-disposition-authority.md), [RFC-021](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-021-market-based-arbitration-and-payment-trust.md) | ADR-003 was marked “Proposed for CTO Gate” and RFC-021 “Proposed” at audit. No market-arbitration/slashing production claim. |
| Reputation and vouch | `docs/fraudes/reputation-farming.md`, `docs/fraudes/pressao-por-avaliacao.md` | [Sybil mitigation](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/security/SYBIL_MITIGATION.md), [RFC-021](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-021-market-based-arbitration-and-payment-trust.md), [RFC-022](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-022-lightning-substrate-reputation.md) | Vouch is not a guarantee of trust; RFC-022 remains Draft; no claim of globally portable or arbiterless deployed reputation. |
| Decentralized identity | `docs/identidade/conta-comprometida.md` | [RFC-001](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-001-participant-model.md), [ADR-001](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-001-day0-multi-operator-network.md), [Issue #105](https://github.com/sails-protocol/Sails-Protocol/issues/105) | Economic identity, participant transport identity, operational node identity and economic recipient are distinct. No universal identity/recovery claims. |
| Networks, settlement and payment instructions | `docs/pagamentos/`, `docs/operacoes/conciliacao-de-pagamentos.md` | [ADR-002](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-002-asset-settlement-rail-adapter-provider-architecture.md), [RFC-019](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-019-settlement-custody-reference-vs-normative.md), [Issue #105](https://github.com/sails-protocol/Sails-Protocol/issues/105) | Asset ≠ network/rail ≠ provider; roadmap ≠ SDK representability ≠ beta enabled ≠ production. |
| Protocol overview / modules | `docs/intro.md`, `docs/operacoes/entendendo-o-protocolo.md` (educational overview, not a developer API reference) | [README](https://github.com/sails-protocol/Sails-Protocol/blob/main/README.md), [Protocol specification](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/PROTOCOL_SPECIFICATION.md), [Issue #105](https://github.com/sails-protocol/Sails-Protocol/issues/105) | Defer detailed module claims until evidence and editorial scope are approved; avoid turning Safety Center into a duplicate developer reference. |

## Minimal review trigger

1. On a **relevant merged PR to Sails Protocol `main`**, identify the affected SPEC/RFC/ADR and subjects above. A draft/open PR is context only.
2. Read the exact merged diff, its authority status, linked issue and Gatekeeper/release evidence. Classify each claim: **conceptual guidance / approved design / implemented in repository / homologated for beta / authorized for production**. These states must not be collapsed.
3. If public guidance is materially wrong or incomplete, update **the existing article first** in EN/PT-BR/ES. Preserve slugs, navigation, design and safety caveats; create a new guide only for a distinct user need.
4. In the Safety Center PR, record source URLs, source SHA, affected pages, claim status, and tests. Check generated knowledge indexes, localized routes, search, links and accessibility automation.
5. Never auto-publish a technical claim just because CI is green. Merge/deploy only with authorization, then verify exact main deployment and public smoke.
6. Record unresolved protocol decisions **in their existing Sails Protocol issue / Project #3**, not here. Editorial issues in this repository may track only article corrections and review evidence.

## Explicit pending dependencies at audit

- [PR #576](https://github.com/sails-protocol/Sails-Protocol/pull/576) (Lote 2 composition): **open**, not a public feature.
- [PR #577](https://github.com/sails-protocol/Sails-Protocol/pull/577) (ADR-005 disputed escrow guard): **open**, not a homologated feature.
- [Issue #105](https://github.com/sails-protocol/Sails-Protocol/issues/105): **open** multi-operator/partner-beta evidence gate. A merged change does not close this gate.
- [Safety Center issue #21](https://github.com/sails-protocol/Sails-P2P-Safety-Center/issues/21): human keyboard/screen-reader sign-off remains separate from automated tests.

**No automatic synchronization or production deploy is introduced.**

## Evidence refresh — 2026-11-29

- #816/#832: destination digest specification and core merged; pair, confirmation, dispute and encrypted delivery integration incomplete. Updated recipient mismatch guide.
- #800: authenticated trade participant boundary for per-trade evidence bundle; documentation correction, not a new security fix. Updated evidence privacy guide.
- #794: signed fee policy groundwork merged, not activated. Updated transfer checklist.
- #798: SDK documentation reconciliation; no runtime or release change. Updated evidence preservation guide.

All four guides updated in EN/PT-BR/ES. No new production capability claim.

## Evidence refresh — 2026-12-04

- [Safety Center PR #39](https://github.com/sails-protocol/Sails-P2P-Safety-Center/pull/39), merged as [`13d2529`](https://github.com/sails-protocol/Sails-P2P-Safety-Center/commit/13d2529fd78d0a306b7c0c5d0f23aad4858a7874): arbitration safety guidance updated in EN/PT-BR/ES. The recorded ruling, required signatures and completed transfer must be checked separately; missing confirmation alone is not grounds for duplicate payment. Classification: conceptual safety guidance, not new protocol implementation, beta homologation or production authorization. Applicable authority references remain ADR-003, ADR-005 and RFC-021 above; their current acceptance status requires separate verification.
- Protocol main observed at [`a125c10`](https://github.com/sails-protocol/Sails-Protocol/commit/a125c10da22115fe76f0d7604369b0c1402e4454). This observation does not certify the Day 0 gate or supersede the historical audit baseline.
- Knowledge-index synchronization and human accessibility sign-off (#21) remain unverified by this evidence refresh.

## Evidence refresh — 2026-12-17 (reputation/recovery draft)

- Protocol main inspected at [bc834bee](https://github.com/sails-protocol/Sails-Protocol/tree/bc834bee153c05bca51ceb1f97ba1daa93fe9a12). Vouch burn penalty observed in reference code (`src/modules/open-reputation/vouch.service.ts`, `reputation.service.ts`); Sybil strategy distinguishes this implementation from planned graph analysis, decay and diversity. No deployment or homologation claim.
- WDK unknown-outcome investigation records bounded remediation and restart convergence; WDK_USDT_EVM remains production-ineligible. User guidance against duplicate transfers unchanged.
- Updated reputation farming and unknown-outcome guides in EN/PT-BR/ES; no URL or component changes. Independent review, CI and public indexes pending. Keep separate from #44 and Gen-2 draft.

- Additional audit: accepted RFC-016 at the same protocol SHA establishes the QVAC fiat/banking boundary. Updated AI warnings in EN/PT-BR/ES; architectural rule only, not agent availability or authorization to move assets. Reviewed incident response, phishing, pre-trade checklist, evidence privacy, third-party payments and mule-account guides; existing general guidance remains appropriate in this pass. Retention inventory remains analysis, not an operative deletion policy. Session revocation and current client privacy behavior require separate source inspection.

- Destination audit at protocol main `bc834bee153c05bca51ceb1f97ba1daa93fe9a12`: authenticated commitment pair routes and SDK verifyPaymentDestination observed; E25 API contract describes encrypted delivery. Updated recipient mismatch guide in EN/PT-BR/ES; confirmation/dispute integration and release status not certified. Reviewed fake receipts, impersonation, rating coercion, reversals and amount mismatches; general guidance retained. External references and localized parity still require final QA.

- Offer capacity audit at protocol main `bc834bee153c05bca51ceb1f97ba1daa93fe9a12`: E25 API and commitment-pair.service.ts show revision-bound declaration checks and capacity reservation at COMMITTED; no proof of wallet balance or production readiness. Updated fake liquidity guide in three locales. Reviewed dispute delays, reconciliation, quick decision checklist, protocol boundaries and evidence handling; retained general guidance. ADR-004 distinguishes grant revocation from already committed execution authorization; further user-facing reconciliation pending.

## Initial inventory closure — 2026-12-17

- Inspected remaining main guides: intro, evidence preservation, arbitration safety, sending checks and escrow limits. General safety guidance retained; overlapping changes remain in #44 and Gen-2 draft, not duplicated here. Signed fee policy activation and integration wording requires reconciliation against current implementation before publication.
- Knowledge generator (`scripts/generate-knowledge.cjs`) walks localized docs Markdown only, not `src/pages` or localized content-pages. Risk disclosure is outside this catalogue by construction; legal draft status must be preserved. Review indexing policy before changing generator or exposing draft legal material. Public index freshness not verified.
- Initial English inventory inspection complete (28 guides); localized parity, external links, current session revocation, permission semantics, fee-policy evidence and independent QA remain open. No merge/deploy authorization inferred.

- Permission audit 2026-12-18: ADR-004 at protocol main `bc834bee153c05bca51ceb1f97ba1daa93fe9a12`, accepted/frozen with implementation note. Updated compromised-account guide in EN/PT-BR/ES to distinguish pre-commit grant revocation, alternate valid grants and durable execution authorization. No claim of session revocation or production homologation. Independent QA pending.

## Evidence refresh — 2026-12-18 (session safety and historical deployment)

- [Protocol PR #838](https://github.com/sails-protocol/Sails-Protocol/pull/838), merged as [`7bcb162d`](https://github.com/sails-protocol/Sails-Protocol/commit/7bcb162df46b56ed978d3e5a7fd72ee30a86dcea); its [exact API documentation](https://github.com/sails-protocol/Sails-Protocol/blob/7bcb162df46b56ed978d3e5a7fd72ee30a86dcea/docs/API_REFERENCE.md#websocket-authentication) explicitly excludes termination of open sockets on session end. Current main `bc834bee153c05bca51ceb1f97ba1daa93fe9a12` retains the documented admission change. A rolling-update review finding remains subject to technical disposition; do not assert universal ticket rejection, full server revocation or production readiness. Canonical [issue #312](https://github.com/sails-protocol/Sails-Protocol/issues/312) remains open; [PR #333](https://github.com/sails-protocol/Sails-Protocol/pull/333) was closed without merge. Updated compromised-account guide in EN/PT-BR/ES with general safety guidance and the documented limit. Classification: educational guidance plus bounded repository implementation, not homologation or production capability.
- Historical [Safety Center PR #35](https://github.com/sails-protocol/Sails-P2P-Safety-Center/pull/35), merge `c1986e71d73ed53fcc0a946f64e4b9271f9a7eec`: [build/deploy 46285929188](https://github.com/sails-protocol/Sails-P2P-Safety-Center/actions/runs/46285929188), [Chromium 46285929218](https://github.com/sails-protocol/Sails-P2P-Safety-Center/actions/runs/46285929218) and [live smoke 46286035427](https://github.com/sails-protocol/Sails-P2P-Safety-Center/actions/runs/46286035427) all succeeded for that commit. This closes historical CI evidence verification, not current live index inspection.
- Current public baseline `28f4dd1761f71f203f60e1f9f2e637be450df7fe`: CI build/deploy 48101669488, Chromium 48101669423 and live smoke 48103925771 succeeded. Human accessibility #21 remains open. PR #44 remains unchanged and on HOLD for independent review and separate merge authorization; this branch is staging only. Generated index and current public index content require separate verification.
