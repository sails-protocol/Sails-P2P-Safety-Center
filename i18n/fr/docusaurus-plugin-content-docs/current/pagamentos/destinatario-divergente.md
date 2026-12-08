---
title: Destinataire de paiement inattendu
---
# Destinataire de paiement inattendu

**Scénario :** votre banque, votre prestataire de paiement ou votre portefeuille affiche un destinataire ou une destination différents du moyen de paiement et des coordonnées précédemment enregistrés ou convenus pour la transaction.

**Avant d’envoyer :** ne confirmez pas sur un coup de tête. Comparez les instructions d’origine, recherchez d’éventuels changements et suspendez le paiement si vous ne pouvez pas lever la discordance par un canal fiable.

**Si l’envoi est déjà fait :** conservez l’enregistrement de la transaction, notez l’heure, contactez rapidement la banque, le prestataire de paiement ou le service de portefeuille concerné au sujet des procédures disponibles, et suivez la procédure d’assistance ou de litige de la transaction.

Ne vous fiez pas uniquement à des captures d’écran, à des QR codes ou à des messages extérieurs au parcours convenu.

**Statut :** conseil général. L’escrow de cryptoactifs n’annule pas automatiquement les paiements effectués par des moyens de paiement externes.

## Contrôles cryptographiques de la destination

Sails Protocol a intégré à son dépôt le cœur de TradeCommitmentV2 et de PaymentDestinationDigestV1 ([PR #832](https://github.com/sails-protocol/Sails-Protocol/pull/832), [spécification #816](https://github.com/sails-protocol/Sails-Protocol/pull/816)). La conception lie une empreinte salée des instructions de paiement aux conditions signées de la transaction. Une empreinte concordante vérifie la cohérence avec la destination engagée, et non la propriété du compte ni la réception du paiement. La signature par les deux parties, la confirmation, l’intégration aux litiges et la transmission chiffrée des instructions restent incomplètes ; ne supposez pas que cette protection soit disponible dans votre application.
