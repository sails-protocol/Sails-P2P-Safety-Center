---
title: Asset, Netzwerk, Adresse und Gebühren prüfen
---
# Asset, Netzwerk, Adresse und Gebühren prüfen

**Szenario:** Du bist dabei, Kryptowährung zu senden. Der Name eines Assets oder eine scheinbar richtige Adresse allein belegt nicht, dass der Empfänger Zahlungen auf dem von dir gewählten Netzwerk annimmt.

## Vor dem Bestätigen

1. Überprüfe anhand der authentifizierten Anweisungen des Trades und des empfangenden Dienstes das genaue Asset, das Sendenetzwerk und das am Ziel akzeptierte Netzwerk.
2. Vergleiche auf dem Bestätigungsbildschirm die vollständige Adresse. Verlasse dich nicht nur auf Anfang und Ende oder auf geänderte Anweisungen in einer Nachricht.
3. Verlangt das Ziel ein Memo, Tag oder eine andere Referenz, überprüfe sie in den offiziellen Anweisungen. Erfinde keinen Wert und nimm nicht an, dass jedes Ziel dasselbe Feld verlangt.
4. Prüfe den gesendeten Betrag, die Gebühren und den am Ziel erwarteten Betrag. Stelle sicher, dass das Guthaben für die von der Wallet verlangten Gebühren ausreicht.
5. Prüfe die Limits und Bestätigungsanforderungen des Dienstes. Wende nicht eine einheitliche Anzahl von Bestätigungen auf alle Netzwerke und Trades an.

## Nach dem Senden

Bewahre die Transaktionsreferenz auf und prüfe den Status im entsprechenden Netzwerk. Die Bestätigung im Netzwerk und die von einem Dienst angezeigte Gutschrift sind verschiedene Prüfungen. Zeigt das Ziel das Geld nicht an, kläre dies, bevor du erneut sendest.

## Wenn etwas nicht stimmt

Stoppe weitere Übertragungen und wende dich an den offiziellen Support der Wallet oder des Dienstes. Gib angeblichen Wiederbeschaffungshelfern keine Wiederherstellungsphrasen. Eine Korrektur hängt vom Netzwerk, vom Ziel und von der Kontrolle über die Schlüssel ab; eine Wiedererlangung ist nicht garantiert.

**Einordnung der Aussage:** allgemeine Checkliste zur Aufklärung, keine Liste der von Sails unterstützten Netzwerke und keine Garantie einer automatischen Validierung. Prüfe Gebühren- und Bestätigungsregeln bei deiner tatsächlichen Wallet und deinem Anbieter.

## Verwandte Leitfäden

- [Unbekannte Ergebnisse](../operacoes/resultado-desconhecido.md)
- [Grenzen des Escrows](./limites-do-escrow.md)

**Quellen:** [MetaMask: falsches Netzwerk oder falsche Adresse](https://support.metamask.io/manage-crypto/move-crypto/send/funds-sent-on-wrong-network) — Referenz für eine bestimmte Wallet; [Bitcoin.org: Vorsichtsmaßnahmen und Bestätigungen](https://bitcoin.org/en/you-need-to-know) — Bitcoin-spezifische Referenz.

**Redaktionelle Prüfung:** 2026-10-10.

## Signierte Gebührenrichtlinien

Das Repository enthält vorbereitenden Code für signierte Gebührenrichtlinien und für die Prüfung im SDK vor dem Signieren ([PR #794](https://github.com/sails-protocol/Sails-Protocol/pull/794)). Er ist nicht aktiviert; Autoritätsschlüssel und Integration stehen noch aus. Gehe nicht davon aus, dass deine Wallet diese Prüfungen automatisch durchführt. Prüfe vor dem Signieren die tatsächlichen Outputs, Gebührenbeträge und Empfänger.
