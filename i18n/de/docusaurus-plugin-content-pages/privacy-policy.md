---
title: "Datenschutzerklärung — von Sails betriebene Oberflächen"
---

**VORSCHAU ZUR PRÜFUNG — NICHT IN KRAFT. Öffentlicher Entwurf ausschließlich zur Information und Prüfung; keine verbindlichen Bedingungen und keine wirksame Datenschutzerklärung. Es wird keine Zustimmung verlangt. Die rechtliche Prüfung und die Angaben zum Betreiber stehen noch aus.**

**Prüfkandidat v0.7 — nicht in Kraft.** Verantwortlicher: [eingetragener Firmenname, Anschrift, Gerichtsbarkeit und Datenschutzkontakt ausstehend]. Datum des Inkrafttretens: [ausstehend]. Diese Erklärung muss vor dem Inkrafttreten mit der tatsächlichen Bereitstellung abgeglichen werden.

## 1. Geltungsbereich und Verantwortung
Diese Erklärung beschreibt die personenbezogenen Daten, die im Zusammenhang mit den vom benannten Verantwortlichen betriebenen Diensten verarbeitet werden. Unabhängige Wallets, Nodes, Schiedspersonen und Zahlungsanbieter können eigene Verantwortlichkeiten und Datenschutzhinweise haben. Ihre Rolle hängt von ihren tatsächlichen Tätigkeiten ab. Diese Erklärung gilt nicht für alle Bereitstellungen der quelloffenen Sails-Software und nicht für alle unabhängig geführten Blockchain-Einträge.

## 2. Daten und Quellen
Je nach aktivierten Diensten können die Daten Folgendes umfassen:
- Von dir bereitgestellte Daten: öffentliche Identitätsangaben, Angebote, Zahlungsanweisungen, Kommunikation, Support-Anfragen und Nachweise in Streitfällen.
- Bei der Nutzung erzeugte Daten: Teilnehmer- und Peer-Kennungen, Authentifizierungs- und Sicherheitsprotokolle, Trade- und Escrow-Status, Signaturen, Hashes von Zahlungskonten, Zeitstempel sowie Reputations- oder Attestierungsindikatoren.
- Daten von Gegenparteien, Anbietern und öffentlichen Netzwerken: Zahlungs- oder Abwicklungsinformationen, öffentliche Adressen, Transaktionskennungen und öffentliche Blockchain-Einträge.

Die öffentliche Identitätsansicht der Referenzimplementierung umfasst eine Teilnehmer-ID, einen öffentlichen Schlüssel, einen Anzeigenamen, eine Peer-ID und den Verifizierungsstatus. Ihre Ansicht zu Zahlungskonten kann einen deterministischen Konto-Hash, die Methode, den Attestierungsstatus und Zeitstempel, abgeschlossene Trades, Rückbuchungen (Chargebacks) und das berechnete Handelslimit enthalten. Solche Kennungen und Hashes können sich Personen zuordnen lassen und sind nicht zwingend anonym. Aktivierte Endpunkte sowie Pflicht- und optionale Felder sind vor dem Inkrafttreten zu bestätigen.

## 3. Zwecke und Rechtsgrundlagen
Die Daten werden verwendet, soweit dies erforderlich ist, um die jeweiligen Dienste bereitzustellen und abzusichern, Transaktionen zu koordinieren, Teilnehmer zu authentifizieren, die Beilegung von Streitfällen zu unterstützen, Anfragen zu beantworten und geltende rechtliche Pflichten zu erfüllen. Wo das Gesetz es verlangt, muss die Verarbeitung eine geeignete Rechtsgrundlage haben, etwa Erforderlichkeit zur Vertragserfüllung, rechtliche Verpflichtung, berechtigte Interessen nach Abwägung oder eine wirksame Einwilligung für bestimmte Zwecke. Der Verantwortliche muss die Grundlage für jeden tatsächlichen Zweck bestätigen; die Annahme dieser Erklärung ist keine pauschale Einwilligung.

## 4. Kommunikation und Nachweise in Streitfällen
Nachrichten zu Trades können mit zugehörigen Angaben zu Absender, Trade, Typ und Zeit gespeichert und weitergeleitet werden. In der untersuchten Referenz-Oberfläche ist verschlüsselter Text optional und standardmäßig deaktiviert; die Verschlüsselung der Inhalte verbirgt nicht alle Metadaten. Gehe nicht davon aus, dass jede Nachricht oder jeder Anhang Ende-zu-Ende-verschlüsselt ist. Der untersuchte Endpunkt für den Chatverlauf prüft die Teilnahme am Trade, während der Endpunkt für Streitfalldetails die Parteien und die zugewiesene Schiedsperson zulässt. Diese Kontrollen garantieren keine umfassende Vertraulichkeit. Reiche nur relevante Nachweise ein und vermeide unnötige sensible Daten oder Daten Dritter.

## 5. Speicherung auf dem Gerät und Authentifizierung
Die Referenz-Oberfläche im Browser schützt lokal gespeicherte Identitätsschlüssel mit einer aus der Passphrase abgeleiteten Verschlüsselung; entsperrtes Schlüsselmaterial liegt im Arbeitsspeicher vor. Kompromittierte Geräte oder schädliche Skripte können dennoch Daten offenlegen. Das Referenz-SDK hält Sitzungszugangsdaten im Arbeitsspeicher; unabhängige Integrationen können abweichen. Gib niemals Wiederherstellungsphrasen oder private Schlüssel an den Support weiter. Die endgültige Erklärung muss die tatsächlichen Cookies, den lokalen Speicher, Tracking, Sitzungsdauern und optionale Einstellungen benennen. Demonstrationsfunktionen sind kein Nachweis für bereitgestellte Identitäts-, Sicherungs- oder Wiederherstellungsdienste.

## 6. Empfänger und öffentliche Einträge
Daten können gegenüber Gegenparteien, zugewiesenen Schiedspersonen, Infrastruktur- und Dienstanbietern oder zuständigen Behörden offengelegt werden, soweit dies erforderlich und rechtmäßig ist. Öffentliche Angebotssuche und Blockchain-Einträge können für andere sichtbar sein und unabhängig vervielfältigt werden. Zahlungsanweisungen und Nachweise in Streitfällen erfordern angemessene Zugriffsbeschränkungen. Dienstanbieter und unabhängige Verantwortliche müssen entsprechend ihren tatsächlichen Funktionen benannt werden. Der Verantwortliche muss die Praxis zu Werbung, Verkauf und Weitergabe bestätigen, bevor er irgendein uneingeschränktes Versprechen abgibt.

## 7. Aufbewahrung und Löschung
Der Verantwortliche soll Daten nur so lange aufbewahren, wie es für den jeweiligen Zweck, geltende rechtliche Pflichten und berechtigte Erfordernisse im Zusammenhang mit Streitfällen oder Sicherheit notwendig ist. Die tatsächlichen Aufbewahrungsfristen oder -kriterien je Datenkategorie, einschließlich Sicherungen, Protokollen und Nachweisen, müssen vor dem Inkrafttreten bestätigt werden. Die Löschung von durch den Betreiber kontrollierten Daten entfernt nicht zwingend öffentliche Blockchain-Einträge oder unabhängig gehaltene Kopien.

## 8. Internationale Verarbeitung und Schutzmaßnahmen
Die tatsächlichen Hosting-Regionen, Empfänger, grenzüberschreitenden Übermittlungen und anwendbaren Garantien müssen bestätigt und offengelegt werden. Der Verantwortliche soll angemessene organisatorische und technische Schutzmaßnahmen einsetzen; die Protokollierungskontrollen der Referenz schwärzen ausgewählte Felder mit Zugangsdaten, garantieren aber nicht, dass alle sensiblen Daten ausgeschlossen sind. Keine Sicherheitsmaßnahme beseitigt jedes Risiko.

## 9. Deine Rechte
Je nach anwendbarem Recht kannst du Auskunft, Berichtigung, Löschung, Datenübertragbarkeit, Einschränkung, Widerspruch, Widerruf einer Einwilligung oder die Abwahl bestimmter Verarbeitungen verlangen und Beschwerde bei einer zuständigen Behörde einlegen. Anfragen können eine verhältnismäßige Identitätsprüfung erfordern und unterliegen gesetzlichen Ausnahmen. Der Verantwortliche muss einen funktionierenden Anfragekanal sowie die geltenden Antwort- und Beschwerdeverfahren veröffentlichen. Öffentliche oder unabhängig kontrollierte Einträge können außerhalb seiner Löschbefugnis liegen.

## 10. Kinder und Änderungen
Anforderungen an die Teilnahmeberechtigung und den Datenschutz von Kindern müssen für die tatsächlich bedienten Märkte bestätigt werden. Der Verantwortliche darf nicht wissentlich Daten von Kindern entgegen geltendem Recht erheben. Wesentliche Änderungen werden wie vorgeschrieben mitgeteilt; frühere Fassungen und Daten des Inkrafttretens werden aufbewahrt.

## 11. Kontakt
Verantwortlicher, Kontakt für Datenschutzanfragen und Datum des Inkrafttretens: [Bestätigung ausstehend]. Die zugehörigen Bedingungen des Dienstes findest du in den Nutzungsbedingungen und den Risikohinweisen.
