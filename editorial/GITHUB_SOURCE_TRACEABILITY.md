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

## Evidence refresh — 2026-12-15 (draft, publication HOLD)

- CTO financial wording approval supplied on 2026-12-12: designated decision maker; favored party plus at least two of three execution signers; no vote on merits; no demonstrated independence or production availability. Classification: approved editorial description of design, not homologation. Primary repository authority still requires reconciliation against ADR-003, ADR-005 and RFC-021; no source SHA claimed for this approval.
- Draft coverage: arbitration safety, escrow limits and dispute evidence preservation (EN/PT-BR/ES). Current Bitcoin escrow flow remains separate. Editorial validation and public index verification pending; FR/DE excluded from publication.

## Evidence refresh — 2026-12-17 (draft, publication HOLD)

- Consolidated coverage: arbitration safety, escrow limits, dispute evidence, protocol FAQ and risk disclosure (EN/PT-BR/ES). Risk disclosure remains review candidate v0.7, not effective; legal review and operator details remain pending. No change to legal status, URLs or interactive components.
- Source: CTO financial wording approval recorded above and CTO editorial instruction supplied 2026-12-17. Risk wording preserves the approved decision/execution distinction, availability limits, residual malicious-decision risk and unproven signer independence. No new protocol implementation or production claim. Repository authority reconciliation and independent editorial validation remain pending.
- Publication HOLD remains in force. PR #44 is a separate priority; no merge or deployment authorized by this draft. Generated and public indexes must be checked after authorized build/deploy.

## Evidence refresh — 2026-12-30 (draft, publication HOLD)

- Protocol main observed at [`5c35a2e6`](https://github.com/sails-protocol/Sails-Protocol/commit/5c35a2e662a448eee651f56b34cb3d80e5d85dc2). [#1015](https://github.com/sails-protocol/Sails-Protocol/pull/1015), merge `6773bcdab636216054644b204072921fc9d83077`: distinct participant identities enforced at applicable pre-deposit steps. This is not evidence of independent real-world operators. Arbitration guide updated EN/PT-BR/ES, preserving the approved distinction between decision and execution.
- [#1013](https://github.com/sails-protocol/Sails-Protocol/pull/1013), merge `4a90524d8490204bdc03c1922112d5fb29d88ea4`: separate signer repository artifact and scoped regtest/Chromium evidence. [#1016](https://github.com/sails-protocol/Sails-Protocol/pull/1016), merge `feef01636e62c6e39d49a4ceb8bf78f87d883e45`: rehearsal Market and signer journeys for release/refund/dispute opening and unreadable deposits. The PR explicitly excludes arbiter-screen decisions, release-build journeys, real funds and other networks from demonstrated claims; the release build cannot initiate these policy escrows. Escrow limits article updated in three locales, distinguishing unknown deposit status from absence. Classification: integrated code and scoped rehearsal evidence only, not production homologation.
- [#1007](https://github.com/sails-protocol/Sails-Protocol/pull/1007), merge `ee3b817a3fcb1654c414490202c485199522cd8c`: deposit/cancellation handling reinforces the general rule not to send again when status is unknown. No claims about universal refunds or cancellation.
- #45 changed privacy guidance on Safety Center main; these draft files remain separate. Reconcile with current main and #44 before any new PR. No change to legal text, publication status or Gen-2 activation. Independent review and exact-head generated-output CI still required.
