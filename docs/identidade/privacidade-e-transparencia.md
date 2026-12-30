---
title: "Privacy and data transparency"
---

# Privacy and data transparency

This guide explains the reference implementation inspected on 2026-12-05. It is educational, not an effective privacy notice or proof of a live configuration.

## Where your information goes

1. **Your device:** check where and how your wallet stores and uses your keys. Protect your access credentials and verified backups, keep your device secure, and remember that an unlocked or compromised device can expose secrets. Do not assume key storage, protection and recovery work the same way across wallets and escrow designs.
2. **The node:** public identity, reputation, offers, trades, payment instructions, messages, evidence and operational records may be needed for coordination. Public-key identity is pseudonymous, not anonymous.
3. **Other parties and external services:** counterparties, authorized dispute reviewers, network services and evidence storage may receive relevant information. Public blockchain records can be copied and linked to other data. Independent nodes have their own practices.

<PrivacyDataFlow />

## Messages and payments

In the inspected client, message encryption is optional and off by default. If encryption is unavailable or disabled, readable text is sent; authorized node operators with access to stored data may read it. Enabling encryption does not retroactively protect messages. Avoid sensitive details in chat. A PIX key in payment instructions can disclose a tax identifier, phone or email; do not assume a payment-account hash makes other fields anonymous.

## External connections and AI

The inspected browser imports Google Fonts, which may disclose IP and browser metadata. Optional external images, blockchain services and storage depend on configuration. Local AI analysis of readable content may be enabled by a node; local processing is still processing of personal information. Do not assume optional features are active or that an automated suggestion is a final decision.

## Retention and rights

Records serve different purposes: participation, trade reconciliation, dispute resolution, security and recovery. The inspected source does not establish automatic account erasure or a general purge. Hash-linked event history may preserve copies; public blockchain data is outside a node's unilateral deletion control. Actual periods, legal bases and a tested rights contact remain to be confirmed. Do not send sensitive evidence to an unverified contact.

## Protect yourself

Share only necessary payment information with the intended counterparty. Check encryption status before sending, minimize evidence and redact unrelated third-party details without altering relevant proof. Back up keys securely and never share private keys or recovery phrases. Consult the [draft Privacy Policy](../../privacy-policy) for the proposed legal disclosure; it is not effective.

Source baseline: [reference client and protocol, db234582](https://github.com/sails-protocol/Sails-Protocol/tree/db234582434039c4e568d114ad9735879378680b). Source inspection only; deployment and legal review pending.
