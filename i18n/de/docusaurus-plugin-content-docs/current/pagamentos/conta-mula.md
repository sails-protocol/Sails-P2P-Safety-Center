---
title: Mule-Konten und kompromittierte Zahlungsdaten
---
# Mule-Konten und kompromittierte Zahlungsdaten

**Szenario:** Die Zahlungsdaten gehören einer unerwarteten Person oder zu einem Konto, das möglicherweise von jemand anderem als dem scheinbaren Trader kontrolliert wird.

## Warnzeichen
- Eine plötzliche Änderung von Empfänger, Ziel oder Daten einer Zahlungsmethode, die zuvor hinterlegt oder für den Trade vereinbart war.
- Die Erklärung, ein Freund, Mitarbeiter oder unbeteiligtes Unternehmen müsse das Geld empfangen oder erstatten.
- Ein zuvor vereinbartes Zahlungsziel wird unmittelbar vor der Abwicklung ersetzt.

## Was du tun solltest
1. Vergleiche den tatsächlichen Zahlungsempfänger mit den vereinbarten Anweisungen, bevor du Geld sendest.
2. Überprüfe Änderungen über den autorisierten Trade-Kanal der Anwendung, nicht über einen weitergeleiteten Screenshot oder externen Chat.
3. Brich ab und nutze das zuständige Support- oder Streitfallverfahren, wenn Inhaberschaft oder Anweisungen unklar bleiben.
4. Sichere nur die notwendigen Aufzeichnungen und vermeide es, persönliche oder Bankdaten öffentlich preiszugeben.

## Grenzen
Ein Konto eines Dritten oder ein Geschäftskonto ist nicht automatisch betrügerisch. Eine lange Kontohistorie, eine Kontosignatur oder die Reputation eines Traders können nicht abschließend beweisen, wer ein Konto jetzt kontrolliert. Zahlungsrückbuchungen und bankseitige Untersuchungen liegen außerhalb des Krypto-Escrows.

**Einordnung der Aussage:** allgemeine Sicherheitshinweise. Der schrittweise Vertrauensaufbau für Zahlungskonten ist in RFC-021 beschrieben, doch sein Vorhandensein garantiert keinen Schutz vor Mule-Konten oder Kontoübernahmen.

**Protokollreferenzen:** [RFC-021, Vertrauen in Zahlungskonten](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-021-market-based-arbitration-and-payment-trust.md), [Bedrohungsmodell](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/THREAT_MODEL.md).
