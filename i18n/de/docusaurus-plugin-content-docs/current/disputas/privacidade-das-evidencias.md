---
title: Datenschutz beim Teilen von Nachweisen im Streitfall
---
# Datenschutz beim Teilen von Nachweisen im Streitfall

**Szenario:** Du musst in einem Streitfall Nachrichten oder Belege einreichen, aber die Dateien enthalten auch persönliche Angaben, Bankdaten oder andere Trades.

## Vor dem Senden

Überprüfe, wer das Material anfordert, über welchen Kanal und zu welchem Zweck. Die Kenntnis von Einzelheiten des Trades beweist nicht, dass eine Nachricht vom Support stammt. Öffne den Support über einen bekannten Zugang und überprüfe die Anfrage im Dienst selbst.

Hinterfrage Anfragen nach vollständigen Kontoauszügen, Ausweisdokumenten oder kompletten Chatexporten, wenn nicht erklärt wird, warum sie nötig sind. Reiche niemals eine Wiederherstellungsphrase, einen privaten Schlüssel, ein Passwort oder einen Authentifizierungscode als Nachweis ein.

## Original sichern und eine Kopie vorbereiten

1. Bewahre die Originaldatei ohne Zuschneiden, Überschreiben oder inhaltliche Änderungen an einem Ort mit beschränktem Zugriff auf.
2. Bestimme, welchen Trade und welche Abweichung das Dokument erklären hilft.
3. Bereite eine Kopie zum Teilen vor, sofern die autorisierte empfangende Stelle eine solche akzeptiert. Verberge Kontostände, nicht betroffene Transaktionen und unnötige persönliche Angaben.
4. Behalte die Angaben bei, die zur Überprüfung der Zahlung oder zum Verständnis des Ablaufs nötig sind. Im Zweifel frage den Support, welche Felder sichtbar bleiben müssen und welcher sichere Kanal verfügbar ist.
5. Kennzeichne die Kopie als geschwärzt und halte fest, wann, an wen und über welchen Kanal sie gesendet wurde.

**Fiktives Beispiel:** Ein Kontoauszug zeigt die strittige Zahlung neben Einkäufen, die nichts damit zu tun haben. Eine Kopie kann diese Einkäufe verbergen und die zur Überprüfung der Transaktion nötigen Felder behalten. Bewahre das Original getrennt auf.

## Die Schwärzung prüfen

Ein über Text gezeichneter Kasten in einem PDF oder Dokument kann den darunterliegenden Inhalt auswählbar oder wiederherstellbar lassen. Verwende auf der Kopie eine geeignete Schwärzungsfunktion und kontrolliere die exportierte Datei. Prüfe auch Dateiname, Kommentare, zusätzliche Seiten und Standortdaten, die Bildern beiliegen können.

Vermeide öffentliche Links und offene Ordner. Beschränke Empfänger und Berechtigungen, wo der Dienst diese Einstellungen bietet. Sende Nachweise nicht an Gruppen, soziale Netzwerke oder KI-Werkzeuge, wenn es dafür keine Notwendigkeit gibt und du nicht weißt, wie sie mit den Daten umgehen.

## Aufbewahrung und Grenzen

Lösche Originale nicht, solange sie für das Verfahren oder für geltende Aufbewahrungspflichten benötigt werden. Befolge danach die maßgeblichen Aufbewahrungs- und Zugriffsregeln; dieser Leitfaden legt keine allgemeingültige Frist fest. Frage den Dienst, wer auf Dateien zugreifen kann und welche Speicher- und Löschrichtlinien gelten.

**Einordnung der Aussage:** allgemeine Aufklärungshinweise; keine Garantie für die Zulässigkeit als Beweismittel, absolute Vertraulichkeit, Verschlüsselung oder Löschfristen und keine Garantie eines implementierten Sails-Dienstes zur Speicherung von Nachweisen.

## Verwandte Leitfäden

- [Nachweise sichern](./preservar-evidencias.md)
- [Verwaltung von Nachweisen für Betreiber](../operacoes/gestao-de-evidencias.md)
- [Falscher Support und Druck im Schiedsverfahren](../fraudes/falsa-arbitragem.md)

**Quellen:** [Sails-Verzeichnis zur Datenaufbewahrung](https://github.com/sails-protocol/Sails-Protocol/blob/be6d3bc2ddfc384cfafa4276e01b8aacc096d421/docs/DATA_RETENTION_INVENTORY.md) — die Entscheidungen unterscheiden sich je nach Datenart und legen keine allgemeingültige Frist fest; [CERT.br: Datenschutz](https://cartilha.cert.br/fasciculos/privacidade/fasciculo-privacidade.pdf).

[Adobe: vertrauliche Inhalte und verborgene Daten entfernen](https://helpx.adobe.com/acrobat/desktop/protect-documents/redact-pdfs/redact.html).

**Redaktionelle Prüfung:** 2026-10-10.

## Zugriff auf Nachweise eines Trades

Der Endpunkt der Referenzimplementierung für das Nachweispaket eines einzelnen Trades verlangt einen authentifizierten Teilnehmer des Trades, wie in [PR #800](https://github.com/sails-protocol/Sails-Protocol/pull/800) klargestellt. Dies ist eine bestimmte Zugriffsgrenze, keine Garantie der Vertraulichkeit für jeden Nachweis-Endpunkt, Speicheranbieter oder jede bereitgestellte Anwendung. Teile weiterhin so wenig Daten wie möglich.
