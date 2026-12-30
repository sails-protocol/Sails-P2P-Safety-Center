---
title: Unexpected payment recipient
---
# Unexpected payment recipient

**Scenario:** your bank, payment provider, or wallet shows a recipient or destination different from the payment method and details previously registered or agreed for the trade.

**Before sending:** do not confirm impulsively. Compare the original instructions, check for changes, and pause the payment if you cannot resolve the mismatch through a trusted channel.

**If already sent:** keep the transaction record, record the time, promptly contact the relevant bank, payment provider, or wallet service about available procedures, and follow the trade's support or dispute process.

Do not rely solely on screenshots, QR codes, or messages outside the agreed flow.

**Status:** general guidance. Crypto escrow does not automatically reverse payments made through external payment methods.

## Cryptographic destination checks

Sails Protocol has integrated the core of TradeCommitmentV2 and PaymentDestinationDigestV1 into its repository ([PR #832](https://github.com/sails-protocol/Sails-Protocol/pull/832), [specification #816](https://github.com/sails-protocol/Sails-Protocol/pull/816)). The design binds a salted digest of payment instructions to signed trade terms. A matching digest verifies consistency with the committed destination, not account ownership or payment receipt. The reference repository now contains authenticated bilateral commitment routes and an SDK destination verification function. The [E25 API contract](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/E25_COMMITMENT_PAIR_API.md) also describes encrypted delivery of payment instructions without a clear-text fallback. These observations do not establish complete confirmation or dispute integration, homologation, or availability in your application.

## If payment details are not visible

Do not treat missing instructions as permission to use an old recipient or accept a substitute sent by chat. Check the current trade and escrow state through the official application before proceeding. If you cannot verify the destination, pause and use the documented support or dispute process.

In the reference repository, [#1011](https://github.com/sails-protocol/Sails-Protocol/pull/1011) restricts when the other party can read the offer's payment details according to trade and escrow status. It also restricts new payment-account endorsements to qualifying counterparties of completed, undisputed trades. An endorsement still does not establish account ownership or payment receipt. This is integrated code, not proof of production availability.
