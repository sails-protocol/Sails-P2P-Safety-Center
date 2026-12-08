---
title: Unerwarteter Zahlungsempfänger
---
# Unerwarteter Zahlungsempfänger

**Szenario:** Deine Bank, dein Zahlungsanbieter oder deine Wallet zeigt einen Empfänger oder ein Ziel an, das von der zuvor hinterlegten oder für den Trade vereinbarten Zahlungsmethode und deren Daten abweicht.

**Vor dem Senden:** Bestätige nicht vorschnell. Vergleiche die ursprünglichen Anweisungen, prüfe auf Änderungen und pausiere die Zahlung, wenn du die Abweichung nicht über einen vertrauenswürdigen Kanal klären kannst.

**Wenn bereits gesendet:** Bewahre den Transaktionsnachweis auf, notiere den Zeitpunkt, frage umgehend bei der betreffenden Bank, dem Zahlungsanbieter oder Wallet-Dienst nach den verfügbaren Verfahren und folge dem Support- oder Streitfallprozess des Trades.

Verlasse dich nicht allein auf Screenshots, QR-Codes oder Nachrichten außerhalb des vereinbarten Ablaufs.

**Status:** allgemeine Hinweise. Krypto-Escrow macht Zahlungen über externe Zahlungsmethoden nicht automatisch rückgängig.

## Kryptografische Prüfung des Zahlungsziels

Das Sails Protocol hat den Kern von TradeCommitmentV2 und PaymentDestinationDigestV1 in sein Repository integriert ([PR #832](https://github.com/sails-protocol/Sails-Protocol/pull/832), [Spezifikation #816](https://github.com/sails-protocol/Sails-Protocol/pull/816)). Der Entwurf bindet einen gesalzenen Digest der Zahlungsanweisungen an die signierten Handelsbedingungen. Ein übereinstimmender Digest bestätigt die Übereinstimmung mit dem verbindlich festgelegten Ziel, nicht die Kontoinhaberschaft oder den Zahlungseingang. Die Signatur durch beide Seiten, die Bestätigung, die Einbindung in Streitfälle und die verschlüsselte Übermittlung der Anweisungen sind noch unvollständig; gehe nicht davon aus, dass dieser Schutz in deiner Anwendung verfügbar ist.
