---
title: Vorgänge mit unbekanntem Ergebnis
---
# Vorgänge mit unbekanntem Ergebnis

**Szenario:** Eine Anwendung verliert die Verbindung oder zeigt einen Fehler an, nachdem du einen Vorgang bestätigt hast. Daraus allein weißt du nicht, ob die Zahlung gesendet, bestätigt oder abgelehnt wurde.

## Eine sichere Reihenfolge vor einem neuen Versuch

<SafetyFlow>

1. **Pausieren** Eine Fehlermeldung beweist nicht, dass der Vorgang fehlgeschlagen ist.
2. **Festhalten** Notiere Zeitpunkt, Referenz und Fehlermeldung.
3. **Prüfen** Frage beim ursprünglichen Anbieter nach und vergleiche den Status des Trades.
4. **Klären** Bleibt das Ergebnis unklar, nutze den offiziellen Support, bevor du erneut überweist.

</SafetyFlow>

## Vor einem neuen Versuch

1. Notiere Zeitpunkt, Trade-Kennung und Fehlermeldung. Gib keine Zugangsdaten weiter.
2. Prüfe den Verlauf bei der genutzten Bank, Wallet oder dem Anbieter. Suche nach der Referenz des ursprünglichen Vorgangs.
3. Bei Blockchain-Transaktionen prüfe die Kennung im richtigen Netzwerk über den Explorer-Link der Wallet oder einen anderen vertrauenswürdigen Zugang. Bei Bankzahlungen nutze deine Bank.
4. Vergleiche das Ergebnis mit dem Status des Trades. Widersprechen sich Angaben oder fehlen sie, kontaktiere den offiziellen Support, bevor du eine weitere Überweisung anlegst.

Wird eine Transaktion bei einer Abfrage nicht gefunden, beweist das keinen Fehlschlag. Aktualisierungen können verzögert, das Netzwerk falsch oder die Angaben unvollständig sein. Ausstehend bedeutet nicht abgelehnt.

## Die wirtschaftliche Handlung nicht wiederholen

Wiederhole keine Zahlung, damit der Bildschirm weitergeht. Brich einen Trade nicht ab, um ihn neu zu eröffnen, in der Annahme, die bisherigen Wirkungen seien verschwunden. Funktionen zum Ersetzen, Beschleunigen und Abbrechen unterscheiden sich je nach Netzwerk und Wallet: Folge der Dokumentation des Dienstes, statt technische Parameter zu improvisieren.

**Fiktives Beispiel:** Nach der Bestätigung einer Überweisung erscheint ein Verbindungsfehler. Halte den Versuch fest und prüfe den Verlauf, bevor du erneut sendest; eine zweite Überweisung könnte eine zweite Zahlung auslösen.

## Grenzen

Klärungswege und Dauer hängen vom Anbieter ab. Dieser Leitfaden verspricht weder Rückbuchung noch Wiedererlangung und behauptet nicht, dass Sails unbekannte Ergebnisse automatisch abgleicht. Teile Referenzen nur über Kanäle, die für den Fall nötig sind.

**Einordnung der Aussage:** allgemeine Aufklärungshinweise. Die zitierte technische Untersuchung dokumentiert Nachweise und Einschränkungen, sie ist kein Beweis für eine Wiederherstellung in der Produktion.

## Verwandte Leitfäden

- [Reaktion auf Vorfälle](./resposta-a-incidentes.md)
- [Zahlungsabgleich](./conciliacao-de-pagamentos.md)
- [Prüfungen vor dem Senden](../negociacoes/conferir-envio.md)

**Quelle:** [Untersuchung zu unbekannten Ergebnissen und sicheren Wiederholungen](https://github.com/sails-protocol/Sails-Protocol/blob/be6d3bc2ddfc384cfafa4276e01b8aacc096d421/docs/WDK_UNKNOWN_OUTCOME_RETRY_SAFETY.md).

**Redaktionelle Prüfung:** 2026-10-10.
