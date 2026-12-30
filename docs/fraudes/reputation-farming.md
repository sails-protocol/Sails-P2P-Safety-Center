---
title: Reputation farming and exit scams
---
# Reputation farming and exit scams

**Scenario:** a trader builds a reassuring history with small transactions, then proposes a much larger or unusual transaction that exposes the counterparty to greater loss.

## Warning signs
- Many small, repetitive trades followed by a sudden request for a much larger amount.
- An account's positive history is concentrated among a few counterparties.
- Pressure to bypass limits, change payment instructions, or transact outside the agreed flow.

## What to do
1. Evaluate the specific trade amount, payment method, account details, and settlement risk, not just a reputation score.
2. Keep the transaction within the applicable platform limits and documented protections.
3. Treat unusually favorable terms and requests for exceptions as reasons to verify, not proof of fraud.
4. Pause when the trade's risk differs materially from the history you relied on.

## Limits
Reputation is a risk signal, not an identity guarantee. Colluding accounts may manufacture apparent activity, and a legitimate account may later be compromised. Neither high trade volume nor a signed payment account eliminates loss risk.

A Vouch is a participant's endorsement, not a guarantee of identity or payment. The reference code reduces the endorser's reputation when a Vouch is burned. This does not establish that the mechanism is enabled in your application. [Source](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/src/modules/open-reputation/vouch.service.ts).

**Claim status:** general safety guidance. The protocol's anti-Sybil graph analysis, time decay, and counterparty-diversity scoring are described as planned, not universally deployed controls.

**Protocol references:** [Sybil mitigation strategy](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/security/SYBIL_MITIGATION.md), [RFC-021](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-021-market-based-arbitration-and-payment-trust.md).

## How to read dispute statistics

Look at the number of disputed trades and the size of the history together. One disputed trade out of two and fifty out of a hundred both give 50%, but the sample sizes differ. A missing figure or a history with no eligible trades is not evidence of a clean record. A dispute is not itself proof of fraud or a ruling against the participant.

The Sails reference repository adds a per-trade measure in [#1020](https://github.com/sails-protocol/Sails-Protocol/pull/1020), counting each eligible completed or disputed trade once per participant. The reusable SDK badge shows the counts with the rate when available ([#1024](https://github.com/sails-protocol/Sails-Protocol/pull/1024)); older nodes may omit the new fields. This is integrated code, not a production-readiness or universal availability claim.

## Continue reading

- [Pressure and threats over trade ratings](./pressao-por-avaliacao.md)
