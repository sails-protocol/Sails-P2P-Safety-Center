---
title: What escrow does and does not protect
---
# What escrow does and does not protect

Escrow may establish conditions for moving cryptoassets during a trade. **It does not control external banks, payment providers, or wallets used by the parties.**

## Do not assume escrow means
- Verification of the actual owner or controller of an external payment account or destination.
- Automatic confirmation that an external payment has settled finally.
- Elimination of fraud, coercion, chargebacks, or disputes.
- Guaranteed recovery of money sent to third parties.

## Before trading
Confirm trade terms and payment instructions through authorized channels. Stop when details conflict and preserve evidence while protecting privacy.

**Status:** conceptual explanation. Any specific claim about Sails Protocol mechanisms requires verified implementation evidence.

## Gen-2 design (not available in production)

Recording a dispute decision does not itself move funds. In the Gen-2 design, execution requires the favored party and at least two of three execution signers. This is not the current Bitcoin escrow flow. See [arbitration safety](../disputas/seguranca-arbitragem.md) for the limits of this design.
