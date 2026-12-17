---
title: "Risk disclosure — Sails-operated interfaces"
---

**REVIEW PREVIEW — NOT EFFECTIVE. Public draft for information and review only; not binding terms or an operative privacy notice. No acceptance is requested. Legal review and operator details remain pending.**

**Review candidate v0.7 — not effective.** Applies only to services actually offered by the identified operator. This document supplements, and does not replace, the Terms of Use, Privacy Policy or mandatory legal protections.

## Before trading

Check the asset, network, amount, destination, payment instructions, fees, settlement model, required signatures and dispute procedure. Do not proceed if the interface cannot establish these facts. Never send real funds to a test environment.

## Material risks

- **Counterparty and payment:** fraud, impersonation, delayed payment, forged evidence, reversals and chargebacks may cause loss. An attestation or reputation indicator does not guarantee a counterparty or prove every payment.
- **Keys and recovery:** loss or compromise of credentials may prevent recovery or permit unauthorized action. Never share private keys or recovery phrases with support. Recovery depends on the actual wallet and settlement design.
- **Escrow and arbitration:** signature thresholds and key holders vary by provider. A ruling is distinct from confirmed settlement. Disputes, missing signatures or unavailable participants may delay or prevent settlement. No guaranteed refund or resolution deadline.
- **Network and software:** congestion, fees, reorganizations, incorrect destinations, software defects and infrastructure failures can delay or prevent transactions. Transfers may be irreversible.
- **Asset and liquidity:** volatility, stablecoin depegging, issuer restrictions and insufficient liquidity may cause losses or prevent execution.
- **Privacy:** public blockchain records and pseudonymous identifiers can be correlated; message metadata and dispute evidence may expose personal information. Not every message type is necessarily encrypted. See the Privacy Policy for deployment-specific disclosures.
- **Legal and external services:** restrictions, provider terms, verification requirements and applicable laws vary by jurisdiction. Open-source software and technical non-custody labels do not establish a regulatory exemption.

## Gen-2 arbitration risks (design under review)

In the Gen-2 design, one designated person decides the dispute; execution requires the favored party and at least two of three execution signers. The signers verify the decision and destination, not the merits of the dispute. One unavailable signer need not prevent execution if all other required signatures are obtained, but missing required signatures may delay or prevent settlement. This arrangement does not correct an incorrect or malicious decision. Signer independence has not yet been demonstrated. Gen-2 is not available in production; the current Bitcoin escrow flow is separate.

## Understanding settlement uncertainty



<LegalSettlementFlow />

**Text alternative:** First, the parties commit to a trade, verify funding, and proceed with payment and evidence. If a dispute arises, obtain the applicable dispute decision. Whether or not there is a dispute, the required settlement authorization must be obtained before verifying whether settlement is confirmed. If confirmed, the outcome is confirmed. If not confirmed or unknown, the outcome remains pending, in recovery or unresolved; reconcile available evidence before taking further action.

Illustrative conceptual diagram, not the normative protocol state machine or a promise that every rail supports every path. Do not infer a confirmed transfer from a recorded decision or pending submission.

## Your rights and assistance

If a trade is unresolved, follow the applicable dispute and recovery instructions and preserve relevant evidence. Do not repeat a transfer solely because its status is uncertain. Use the operator's verified support channel for complaints. This disclosure does not waive statutory rights or exclude liability that cannot lawfully be excluded.

Operator contact and effective date: [pending confirmation].
