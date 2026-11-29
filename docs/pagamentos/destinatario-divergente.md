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

Sails Protocol has integrated the core of TradeCommitmentV2 and PaymentDestinationDigestV1 into its repository ([PR #832](https://github.com/sails-protocol/Sails-Protocol/pull/832), [specification #816](https://github.com/sails-protocol/Sails-Protocol/pull/816)). The design binds a salted digest of payment instructions to signed trade terms. A matching digest verifies consistency with the committed destination, not account ownership or payment receipt. Pair signing, confirmation, dispute integration and encrypted delivery of instructions remain incomplete; do not assume this protection is available in your application.
