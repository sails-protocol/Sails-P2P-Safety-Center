---
id: seguranca-arbitragem
slug: /seguranca-arbitragem
title: "Arbitration safety: what an arbitrator can and cannot guarantee"
sidebar_position: 10
---

# Arbitration safety: what an arbitrator can and cannot guarantee

An arbitrator helps assess a dispute; they do not automatically verify bank settlement, reverse a transfer, or guarantee that funds will be recovered.

## Before accepting arbitration
- Confirm the dispute channel and identity through the platform's official interface, not an unsolicited direct message.
- Understand which evidence you are authorized to view and which decision powers actually exist.
- Never promise a guaranteed outcome or request payment to an unrelated account.

## During a dispute
- Preserve original transaction records and timestamps; redact unrelated personal information.
- Separate independently verifiable facts from screenshots, claims and interpretations.
- Disclose conflicts of interest and avoid private arrangements with either party.

## A decision is not a completed settlement
- Check the recorded decision and the actual settlement status separately in the official interface.
- A ruling does not by itself prove that the required signatures were collected or that a transfer was completed.
- If execution remains uncertain, use the documented support or reconciliation process. Do not assume failure or authorize a duplicate payment solely because confirmation is missing.

## Gen-2 design — decision and execution

In the Gen-2 design, a designated person decides the dispute. Recording the decision does not, by itself, move funds. To execute it, the favored party and at least two of the three execution signers must sign. These signers verify the decision and the destination of the funds but do not vote on which party is right.

The process can proceed if one signer is unavailable, provided all other required signatures are obtained. This does not correct an incorrect or malicious decision. The independence of the signers has not yet been demonstrated. Gen-2 is not available in production.

This design is separate from the current Bitcoin escrow flow.

## Role separation and current evidence

The reference implementation now checks for distinct participant identities among the buyer, seller, ruling-key holder and escrow operators at the applicable pre-deposit steps ([#1015](https://github.com/sails-protocol/Sails-Protocol/pull/1015)). Different registered identities are not proof that different people or organizations control them. The Gen-2 rehearsal documented in [#1016](https://github.com/sails-protocol/Sails-Protocol/pull/1016) includes opening disputes and test-driven rulings; deciding the dispute through the arbitrator's own screen was not demonstrated. These are bounded repository and regtest results, not a live arbitration service.

## If an arbitrator acts in bad faith
Record the event through the platform's documented escalation path. Do not assume an arbitrator's bond, election, slashing or withdrawal process is live unless the deployed protocol explicitly documents and proves it.

## Limits and privacy
This is general educational guidance, not an operational specification for Sails Protocol arbitration. Escrow control over cryptoassets does not establish fiat finality or the authenticity of payment evidence.

**Claim classification:** General guidance. No implemented arbitrator selection, collateral or penalty mechanism is asserted.
