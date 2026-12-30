---
title: Check asset, network, address and fees
---
# Check asset, network, address and fees

**Scenario:** you are about to send crypto. An asset name or apparently correct address alone does not establish that the recipient accepts payment on your selected network.

## Before funding an escrow

Connecting a wallet does not prove that it can sign the transactions required by an escrow or recover access later. Check the documented signing and recovery requirements before depositing. Keep your recovery phrase private and outside the Market; never enter it into the Market or send it to support. If compatibility or recovery is uncertain, do not deposit.

[UX-024 (PR #941)](https://github.com/sails-protocol/Sails-Protocol/pull/941) records acceptance requirements, not proof of production availability.

## Before confirming

1. Verify the exact asset, sending network and network accepted at the destination using authenticated trade and receiving-service instructions.
2. Compare the full address on the confirmation screen. Do not rely only on its beginning and end or on changed instructions in a message.
3. If the destination requires a memo, tag or other reference, verify it in official instructions. Do not invent a value or assume every destination requires the same field.
4. Review the amount sent, fees and expected amount at the destination. Check sufficient balance for the wallet's required fees.
5. Check the service's limits and confirmation requirements. Do not apply one universal confirmation count to all networks and trades.

## After sending

Keep the transaction reference and check its status on the corresponding network. Network confirmation and the credit shown by a service are different checks. If the destination does not show the funds, seek clarification before sending again.

## If something is wrong

Stop new transfers and consult official wallet or service support. Do not give recovery phrases to supposed recovery agents. Correction depends on the network, destination and control of keys; recovery is not guaranteed.

**Claim status:** general educational checklist, not a list of Sails-supported networks or a guarantee of automatic validation. Verify fee and confirmation rules with your actual wallet and provider.

## Related guides

- [Unknown outcomes](../operacoes/resultado-desconhecido.md)
- [Escrow limits](./limites-do-escrow.md)

**Sources:** [MetaMask: wrong network or address](https://support.metamask.io/manage-crypto/move-crypto/send/funds-sent-on-wrong-network) — wallet-specific reference; [Bitcoin.org: precautions and confirmations](https://bitcoin.org/en/you-need-to-know) — Bitcoin-specific reference.

**Editorial review:** 2026-10-10.

## Signed fee policies

The repository contains preparatory signed fee-policy and SDK pre-sign verification code ([PR #794](https://github.com/sails-protocol/Sails-Protocol/pull/794)). It is not activated; authority keys and integration remain pending. Do not assume your wallet performs these checks automatically. Review the actual outputs, fee amounts and recipients before signing.
