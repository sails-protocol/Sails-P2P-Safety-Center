---
title: Gefälschte Zahlungsbelege und falsche Bestätigungen
---
# Gefälschte Zahlungsbelege und falsche Bestätigungen

**Szenario:** Eine Gegenpartei schickt einen Screenshot, ein PDF oder eine Nachricht mit der Behauptung, die Zahlung sei erfolgt, und bittet dich, die Kryptowährung freizugeben, bevor du den Geldeingang selbst überprüfen kannst.

## Warnzeichen
- Der Beleg ist der einzige Nachweis der Zahlung; deine eigene Bank oder dein Anbieter zeigt keine gutgeschriebenen Mittel.
- Betrag, Empfänger, Zeitstempel oder Transaktionskennung weichen von den vereinbarten Anweisungen ab.
- Die Gegenpartei behauptet, es gebe eine dringende Frist, oder verlangt, dass du dich auf die Nachricht eines angeblichen Bankmitarbeiters verlässt.

## Was du tun solltest
1. Prüfe die Transaktion direkt in der App deiner eigenen Bank oder deines Zahlungsanbieters über einen vertrauenswürdigen Zugang.
2. Verifiziere Betrag, Empfänger, Verwendungszweck und die tatsächliche Verfügbarkeit des Geldes.
3. Gib im Escrow hinterlegte Assets nicht allein aufgrund eines Screenshots oder der Bestätigung eines Dritten frei.
4. Wenn sich Angaben widersprechen, pausiere den Trade und sichere die originalen Nachrichten und Zahlungsreferenzen für das autorisierte Streitfallverfahren.

## Wenn ein Beleg erneut auftaucht

Ein Beleg aus einem früheren Trade kann als neue Zahlung vorgelegt werden. Vergleiche die Transaktionskennung mit deinen Aufzeichnungen, ebenso Betrag, Zeitpunkt und Empfänger. Zwei Zahlungen über denselben Betrag sind nicht zwingend dieselbe Transaktion.

Stimmen die Angaben überein, sichere die Originaldateien und die Reihenfolge der Nachrichten. Schließe nicht allein aus den Bildern auf Betrug: Prüfe deine Kontobewegungen selbst und melde die Abweichung über das verfügbare Streitfallverfahren.

## Dateiintegrität bestätigt keine Zahlung

Ein Hash kann den exakten Inhalt von Dateien vergleichen. Er belegt nicht, dass ein Dokument echt ist oder dass Geld eingegangen ist. Ein zugeschnittenes Bild oder eine in ein anderes Format umgewandelte Datei kann einen anderen Hash haben und trotzdem denselben Beleg zeigen.

## Grenzen
Auch ein überzeugendes Dokument kann gefälscht sein. Ein Bankbeleg beweist für sich allein weder die endgültige Abwicklung noch, dass eine Überweisung nicht angefochten oder rückgängig gemacht werden kann. Veröffentliche niemals ungeschwärzte Finanzunterlagen.

**Einordnung der Aussage:** allgemeine Sicherheitshinweise. Gehe nicht davon aus, dass das Sails Protocol gefälschte Belege automatisch erkennt. Das Bedrohungsregister des Protokolls unterscheidet zwischen der geplanten Bildanalyse für PIX/Fiat und der implementierten, konfigurationsabhängigen Bewertung von Nachweisen.

**Protokollreferenzen:** [Bedrohungsmodell](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/THREAT_MODEL.md), [RFC-021](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-021-market-based-arbitration-and-payment-trust.md).

**Quellen dieser Überarbeitung:** [Operative P2P-Anforderungen](https://github.com/sails-protocol/Sails-Protocol/blob/be6d3bc2ddfc384cfafa4276e01b8aacc096d421/docs/rfcs/RFC-007-real-world-p2p-requirements.md); [Zentralbank von Brasilien: PIX-Betrug](https://www.bcb.gov.br/meubc/faqs/p/vitima-fez-um-pix-e-caiu-em-um-golpe).

**Redaktionelle Prüfung:** 2026-10-10.
