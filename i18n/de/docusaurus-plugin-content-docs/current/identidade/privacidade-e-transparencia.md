---
title: "Datenschutz und Datentransparenz"
---

# Datenschutz und Datentransparenz

Dieser Leitfaden erläutert die am 2026-12-05 untersuchte Referenzimplementierung. Er dient der Aufklärung und ist weder eine wirksame Datenschutzerklärung noch ein Beleg für eine produktiv laufende Konfiguration.

## Wohin deine Daten gelangen

1. **Dein Gerät:** Der Referenz-Browser verschlüsselt seine privaten Identitäts- und Escrow-Schlüssel lokal. Schütze die Passphrase und verifizierte Sicherungen. Ein entsperrtes oder kompromittiertes Gerät kann Geheimnisse offenlegen; andere Wallets können die Speicherung anders umsetzen.
2. **Der Node:** Öffentliche Identität, Reputation, Angebote, Trades, Zahlungsanweisungen, Nachrichten, Nachweise und Betriebsaufzeichnungen können zur Koordination nötig sein. Eine Identität auf Basis öffentlicher Schlüssel ist pseudonym, nicht anonym.
3. **Andere Parteien und externe Dienste:** Gegenparteien, autorisierte Prüfer von Streitfällen, Netzwerkdienste und Speicher für Nachweise können relevante Daten erhalten. Öffentliche Blockchain-Einträge können kopiert und mit anderen Daten verknüpft werden. Unabhängige Nodes haben eigene Praktiken.

<PrivacyDataFlow />

## Nachrichten und Zahlungen

Im untersuchten Client ist die Nachrichtenverschlüsselung optional und standardmäßig ausgeschaltet. Ist die Verschlüsselung nicht verfügbar oder deaktiviert, wird lesbarer Text gesendet; befugte Node-Betreiber mit Zugriff auf gespeicherte Daten können ihn möglicherweise lesen. Das Aktivieren der Verschlüsselung schützt Nachrichten nicht rückwirkend. Vermeide sensible Angaben im Chat. Ein PIX-Schlüssel in Zahlungsanweisungen kann eine Steuerkennung, Telefonnummer oder E-Mail-Adresse offenlegen; gehe nicht davon aus, dass ein Hash des Zahlungskontos andere Felder anonym macht.

## Externe Verbindungen und KI

Der untersuchte Browser lädt Google Fonts, wodurch IP-Adresse und Browser-Metadaten offengelegt werden können. Optionale externe Bilder, Blockchain-Dienste und Speicher hängen von der Konfiguration ab. Ein Node kann die lokale KI-Analyse lesbarer Inhalte aktivieren; auch eine lokale Verarbeitung ist eine Verarbeitung personenbezogener Daten. Gehe nicht davon aus, dass optionale Funktionen aktiv sind oder ein automatischer Vorschlag eine endgültige Entscheidung ist.

## Aufbewahrung und Rechte

Aufzeichnungen dienen unterschiedlichen Zwecken: Teilnahme, Abgleich von Trades, Klärung von Streitfällen, Sicherheit und Wiederherstellung. Der untersuchte Quellcode sieht weder eine automatische Kontolöschung noch eine allgemeine Datenbereinigung vor. Eine per Hash verkettete Ereignishistorie kann Kopien bewahren; öffentliche Blockchain-Daten kann ein Node nicht einseitig löschen. Tatsächliche Fristen, Rechtsgrundlagen und ein erprobter Kontakt für Betroffenenrechte müssen noch bestätigt werden. Sende keine sensiblen Nachweise an einen nicht verifizierten Kontakt.

## So schützt du dich

Teile nur die notwendigen Zahlungsdaten mit der vorgesehenen Gegenpartei. Prüfe vor dem Senden den Verschlüsselungsstatus, beschränke Nachweise auf das Nötige und schwärze nicht betroffene Angaben Dritter, ohne relevante Belege zu verändern. Sichere deine Schlüssel sorgfältig und gib niemals private Schlüssel oder Wiederherstellungsphrasen weiter. Die vorgeschlagene rechtliche Information findest du im [Entwurf der Datenschutzerklärung](../../privacy-policy); er ist nicht in Kraft.

Quellenstand: [Referenz-Client und Protokoll, db234582](https://github.com/sails-protocol/Sails-Protocol/tree/db234582434039c4e568d114ad9735879378680b). Nur Prüfung des Quellcodes; Prüfung der Bereitstellung und rechtliche Prüfung stehen aus.
