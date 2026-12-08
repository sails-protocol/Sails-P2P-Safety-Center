---
title: "Das Sails Protocol verstehen: Grenzen von Vertrauen und Sicherheit"
---
# Das Sails Protocol verstehen: Grenzen von Vertrauen und Sicherheit

Das Sails Protocol definiert Regeln zur wirtschaftlichen Koordination für Peer-to-Peer-Anwendungen. Eine Wallet, ein Marktplatz oder ein Node, die das Protokoll verwenden, sind **nicht automatisch** ein Verwahrdienst, eine Bank, eine Schiedsstelle oder eine Garantie dafür, dass eine Zahlung abgewickelt wird.

## 1. Wer kontrolliert die Gelder?

**Nicht verwahrend (non-custodial)** ist eine Anforderung der normativen Architektur des Protokolls: Eine integrierende Wallet soll ihren eigenen Schlüssel- und Signatur-Stack behalten. Das bedeutet **nicht**, dass jeder Anbieter oder jede Referenzimplementierung im Repository produktionssicher ist. Der serverseitig verwahrende Referenzpfad `WDK_USDT_EVM` ist ausdrücklich **nicht für die Produktion zugelassen**; der nicht verwahrende Pfad `SAFE_GUARD_EVM` ist ein Kandidat, **nicht für die Produktion aktiviert**.

Bevor du eine Anwendung nutzt, überprüfe das tatsächliche Verwahrmodell, wer eine Freigabe signiert, den gewählten Abwicklungsweg und dessen dokumentierte Einschränkungen. Gib niemals Seed-Phrasen oder private Schlüssel weiter.

## 2. Protokoll, Node und Marktplatz sind verschiedene Dinge

Das **Protokoll** definiert die Semantik der Koordination. Ein **Node** ist der Dienst eines Betreibers. Eine **Anwendung oder ein Marktplatz** bringt eine eigene Oberfläche und eigene betriebliche Entscheidungen mit. Die Wahl eines Nodes darf nicht mit der Wahl verwechselt werden, wem der Markt gehört oder wer die Abwicklung kontrolliert.

Ein gemeinsamer Markt mit mehreren Betreibern ist ein **akzeptiertes Architekturziel für Day 0**, kein Beweis dafür, dass unabhängige Betreiber, die Netzwerkkonvergenz oder eine Partner-Beta abgenommen wurden. Das Nachweis-Gate bleibt offen.

## 3. Die Erlaubnis zu handeln ist keine unbegrenzte Befugnis

Eine funktionale **Capability** und ein **CapabilityGrant** (die Erlaubnis für eine Identität, Anwendung oder einen Agenten zu handeln) sind unterschiedliche Konzepte. Eine Chatnachricht, ein Zahlungs-Screenshot oder die Behauptung eines Nodes dürfen nicht als Autorisierung behandelt werden, verbindlich festgelegte Zahlungsanweisungen zu ändern oder das Escrow freizugeben. Überprüfe die tatsächlich signierten Bedingungen und die anwendungsspezifische Befugnis.

## 4. Öffentliche Handelsdaten sind keine privaten Zahlungsdaten

Die Suche nach Angeboten und die Koordination des Marktes können öffentliche Informationen erfordern. Von privaten Bank- oder PIX-Daten, Identitätsunterlagen und Nachweisen aus Streitfällen darf nicht angenommen werden, dass sie in öffentliche Angebote, Gossip-Nachrichten oder Screenshots gehören. Teile nur, was die autorisierte Gegenpartei oder das Streitfallverfahren benötigt, über unterstützte private Kanäle.

## 5. Asset, Netzwerk, Anbieter und Einsatzreife sind verschiedene Dinge

Der Name eines Tokens bestimmt nicht eindeutig seine Blockchain, den Abwicklungsweg, den Wallet-Adapter oder den Anbieter. Gebühren, Regeln zu Bestätigung und Endgültigkeit, Fehlerbehandlung und Freigabemechanismen können sich unterscheiden. Ein gelistetes Asset, ein verfügbarer SDK-Typ, eine Testimplementierung und ein für die Produktion aktivierter Abwicklungspfad sind **nicht gleichwertig**.

Sende zum Beispiel kein Geld über ein Netzwerk, nur weil in einem Listing dasselbe Asset-Kürzel erscheint. Überprüfe genau Asset, Netzwerk, Adresse, Betrag und den geltenden Abwicklungsmechanismus.

## Praktische Checkliste

1. Bestimme die tatsächliche Anwendung, Gegenpartei, den Betreiber und den Abwicklungsmechanismus.
2. Überprüfe Verwahrung und Signaturbefugnis für genau diesen Abwicklungsweg.
3. Prüfe genau Asset, Netzwerk, Betrag und Zahlungsanweisungen im offiziellen Trade-Eintrag.
4. Behandle Reputation, Bürgschaft (Vouch), Streitfalloptionen und automatische Warnungen als Risikoinformationen, **nicht als Garantien**.
5. Wenn sich irgendein Detail widerspricht, pausiere, sichere nicht sensible Kennungen und nutze den offiziellen Streitfallweg.

**Einordnung der Aussage:** Erklärung zu Bildungszwecken über normative Grenzen und dokumentierte Architektur. Diese Seite behauptet **nicht**, dass ein Netzwerk mit mehreren Betreibern, ein marktbasiertes Schiedsverfahren, eine dezentrale Reputation oder irgendein Abwicklungsweg für die Produktion zugelassen ist.

## Technische Referenzen

- [README des Sails Protocol](https://github.com/sails-protocol/Sails-Protocol/blob/main/README.md)
- [Invarianten des Protokolls](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/PROTOCOL_INVARIANTS.md)
- [ADR-001 Architektur mit mehreren Betreibern](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-001-day0-multi-operator-network.md)
- [ADR-002 Unterscheidung von Asset, Abwicklungsweg und Anbieter](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-002-asset-settlement-rail-adapter-provider-architecture.md)
- [RFC-005 Capability-Modell](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-005-capability-model.md)
- [RFC-019 Stand der Verwahrung](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-019-settlement-custody-reference-vs-normative.md)
- [Day-0-Nachweis-Gate #105](https://github.com/sails-protocol/Sails-Protocol/issues/105)
