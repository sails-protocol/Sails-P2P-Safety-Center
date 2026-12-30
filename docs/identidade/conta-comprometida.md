---
title: Suspected account compromise
---
# Suspected account compromise

**Scenario:** you notice changes to details, payment methods, or messages you do not recognize.

## First steps
1. Stop suspicious activity if it is safe to do so.
2. Access the service through a known address or app, not links in messages.
3. Revoke compromised sessions and credentials using controls actually provided by the application.
4. Secure your wallet and financial accounts using each provider's official procedures.
5. Preserve relevant evidence without publishing personal data or authentication secrets.

**Caution:** removing a payment method from the interface does not necessarily revoke existing permissions or change ongoing trade terms. Verify the service's actual guarantees.

**Status:** general guidance; no cross-app revocation capability is claimed as implemented.

## Revoking permissions is not reversing a transaction

Under the accepted capability policy, a revoked or expired grant cannot authorize a new execution commitment. Another independently valid grant may still authorize the unchanged operation. Revocation after durable execution authorization does not automatically cancel that operation or reverse a transfer. Check the actual operation status before attempting another payment. The reference implementation has a conditional execution gate; this does not establish production availability or universal session revocation. [ADR-004](https://github.com/sails-protocol/Sails-Protocol/blob/bc834bee153c05bca51ceb1f97ba1daa93fe9a12/docs/adr/ADR-004-capability-grant-temporal-authority.md).

## Signing out is not proof of revocation

Closing the app, clearing local data or signing out on one device does not by itself prove that the server invalidated the compromised session or ended connections that were already open. Use the application's documented session-revocation controls if available, confirm the result, and contact the service through an official channel if you cannot verify revocation. From a trusted device, check active sessions and ongoing trades where those controls exist. Do not share session tokens, passwords or wallet recovery phrases with anyone.

**Limit in the Sails reference implementation:** the merged [PR #838](https://github.com/sails-protocol/Sails-Protocol/pull/838) addresses admission of new WebSocket connections; it does not close an already-open connection when the underlying session ends. Server-side revocation and its remaining safeguards are tracked in [issue #312](https://github.com/sails-protocol/Sails-Protocol/issues/312). This is not evidence of production availability or account-wide revocation.

## Identity recovery is not recovery of funds

Keep the recovery materials for your identity, wallet and escrow signer separate. Verify the documented recovery process before committing funds; do not assume that signing in again restores your wallet balance or the keys required for an open escrow. Keep recovery materials offline or otherwise securely under your control and never disclose them to support or AI services.

The accepted [ADR-008 addendum](https://github.com/sails-protocol/Sails-Protocol/blob/8605bf13d5e7b2e0ec0c0c7f4038ee1a7034e7a4/docs/adr/ADR-008-portable-identity-market-ownership.md) describes restoring the same participant identity and reputation from a tested user-held reserve. It explicitly separates that reserve from wallet and escrow recovery, and says its absence must not prevent an exit from an existing escrow. This is an accepted design, not implemented or homologated functionality. Follow the recovery options actually provided by your application.
