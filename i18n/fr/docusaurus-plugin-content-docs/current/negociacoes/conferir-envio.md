---
title: Vérifier l’actif, le réseau, l’adresse et les frais
---
# Vérifier l’actif, le réseau, l’adresse et les frais

**Scénario :** vous vous apprêtez à envoyer des cryptoactifs. Le seul nom d’un actif ou une adresse apparemment correcte n’établit pas que le destinataire accepte les paiements sur le réseau que vous avez choisi.

## Avant de confirmer

1. Vérifiez l’actif exact, le réseau d’envoi et le réseau accepté à destination à partir des instructions authentifiées de la transaction et du service destinataire.
2. Comparez l’adresse complète sur l’écran de confirmation. Ne vous fiez pas seulement à son début et à sa fin, ni à des instructions modifiées reçues par message.
3. Si la destination exige un mémo, un tag ou une autre référence, vérifiez-le dans les instructions officielles. N’inventez pas de valeur et ne supposez pas que toutes les destinations exigent le même champ.
4. Contrôlez le montant envoyé, les frais et le montant attendu à destination. Vérifiez que le solde couvre les frais exigés par le portefeuille.
5. Vérifiez les limites du service et les confirmations qu’il exige. N’appliquez pas un nombre de confirmations universel à tous les réseaux et à toutes les transactions.

## Après l’envoi

Conservez la référence de la transaction et vérifiez son statut sur le réseau correspondant. La confirmation sur le réseau et le crédit affiché par un service sont deux contrôles différents. Si la destination n’affiche pas les fonds, demandez des éclaircissements avant d’envoyer à nouveau.

## En cas de problème

Cessez tout nouveau transfert et consultez l’assistance officielle du portefeuille ou du service. Ne donnez pas de phrases de récupération à de prétendus agents de recouvrement. La correction dépend du réseau, de la destination et du contrôle des clés ; la récupération n’est pas garantie.

**Statut de l’affirmation :** liste de contrôle éducative générale, et non une liste des réseaux pris en charge par Sails ni une garantie de validation automatique. Vérifiez les règles de frais et de confirmation auprès de votre portefeuille et de votre prestataire.

## Guides associés

- [Résultats inconnus](../operacoes/resultado-desconhecido.md)
- [Limites de l’escrow](./limites-do-escrow.md)

**Sources :** [MetaMask : mauvais réseau ou mauvaise adresse](https://support.metamask.io/manage-crypto/move-crypto/send/funds-sent-on-wrong-network) — référence propre à ce portefeuille ; [Bitcoin.org : précautions et confirmations](https://bitcoin.org/en/you-need-to-know) — référence propre à Bitcoin.

**Relecture éditoriale :** 2026-10-10.

## Politiques de frais signées

Le dépôt contient du code préparatoire pour des politiques de frais signées et une vérification avant signature par le SDK ([PR #794](https://github.com/sails-protocol/Sails-Protocol/pull/794)). Ce code n’est pas activé ; les clés d’autorité et l’intégration restent en attente. Ne supposez pas que votre portefeuille effectue ces contrôles automatiquement. Examinez les sorties réelles, le montant des frais et les destinataires avant de signer.
