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
