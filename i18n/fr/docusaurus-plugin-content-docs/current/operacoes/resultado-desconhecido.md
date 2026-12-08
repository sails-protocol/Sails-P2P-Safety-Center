---
title: Opérations au résultat inconnu
---
# Opérations au résultat inconnu

**Scénario :** une application perd la connexion ou affiche une erreur après que vous avez confirmé une opération. Cela ne suffit pas à savoir si le paiement a été envoyé, confirmé ou rejeté.

## Une séquence sûre avant de réessayer

<SafetyFlow>

1. **Pause** Un message d’erreur ne prouve pas que l’opération a échoué.
2. **Consigner** Gardez l’heure, la référence et le message d’erreur.
3. **Vérifier** Consultez le prestataire d’origine et comparez le statut de la transaction.
4. **Résoudre** Si le résultat reste incertain, recourez à l’assistance officielle avant tout autre transfert.

</SafetyFlow>

## Avant de réessayer

1. Notez l’heure, l’identifiant de la transaction et le message d’erreur. Ne partagez pas d’identifiants de connexion.
2. Consultez l’historique de la banque, du portefeuille ou du prestataire utilisé. Recherchez la référence de l’opération d’origine.
3. Pour les transactions blockchain, vérifiez l’identifiant sur le bon réseau via le lien d’explorateur du portefeuille ou un autre point d’entrée fiable. Pour les paiements bancaires, consultez votre banque.
4. Comparez le résultat avec le statut de la transaction. Si les informations se contredisent ou manquent, contactez l’assistance officielle avant de créer un autre transfert.

Ne pas trouver une transaction lors d’une recherche ne prouve pas son échec. Les mises à jour peuvent tarder, le réseau peut être erroné ou les informations incomplètes. En attente ne veut pas dire rejeté.

## Éviter de répéter l’action économique

Ne répétez pas un paiement pour faire avancer l’écran. N’annulez pas puis ne rouvrez pas une transaction en supposant que les effets précédents ont disparu. Les fonctions de remplacement, d’accélération et d’annulation varient selon le réseau et le portefeuille : suivez la documentation du service au lieu d’improviser des paramètres techniques.

**Exemple fictif :** une erreur de connexion apparaît après la confirmation d’un transfert. Consignez la tentative et consultez l’historique avant d’envoyer à nouveau ; un second transfert pourrait créer un second paiement.

## Limites

Les méthodes et les délais de résolution dépendent du prestataire. Ce guide ne promet ni annulation ni récupération et n’affirme pas que Sails rapproche automatiquement les résultats inconnus. Ne partagez les références que par les canaux nécessaires au dossier.

**Statut de l’affirmation :** conseil éducatif général. L’investigation technique citée documente des éléments de preuve et des limites, et non la preuve d’une récupération en production.

## Guides associés

- [Réponse aux incidents](./resposta-a-incidentes.md)
- [Rapprochement des paiements](./conciliacao-de-pagamentos.md)
- [Vérifications avant l’envoi](../negociacoes/conferir-envio.md)

**Source :** [Investigation sur les résultats inconnus et la sûreté des nouvelles tentatives](https://github.com/sails-protocol/Sails-Protocol/blob/be6d3bc2ddfc384cfafa4276e01b8aacc096d421/docs/WDK_UNKNOWN_OUTCOME_RETRY_SAFETY.md).

**Relecture éditoriale :** 2026-10-10.
