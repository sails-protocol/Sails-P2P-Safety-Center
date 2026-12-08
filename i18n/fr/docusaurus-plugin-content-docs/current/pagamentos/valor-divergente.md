---
title: Paiements partiels et écarts de montant
---
# Paiements partiels et écarts de montant

**Scénario :** le montant reçu est inférieur ou supérieur au montant convenu, ou la contrepartie déclare avoir payé en plusieurs virements. Levez l’écart avant de considérer la transaction comme terminée.

## De l’accord à l’écart vérifié

<SafetyFlow>

1. **Accord** Identifiez le montant convenu, la devise et le traitement des frais.
2. **Crédits** Vérifiez chaque crédit distinct auprès de votre banque ou prestataire.
3. **Écart** Additionnez une seule fois les crédits confirmés et comparez avec l’accord.
4. **Résolution** Consignez tout écart et utilisez la procédure officielle disponible. Un total concordant ne suffit pas à vérifier toutes les autres conditions.

</SafetyFlow>

## Signaux d’alerte

- Demandes de libérer la totalité des actifs après un paiement partiel.
- Reçus qui ne correspondent pas à des crédits distincts sur votre propre compte.
- Un trop-perçu suivi d’une demande de remboursement vers un autre compte.
- Pression pour modifier le prix, le destinataire ou les conditions après le paiement.

Un écart de montant peut être une erreur. Il appelle une vérification, et non une accusation automatique de fraude.

## Ce qu’il faut vérifier

1. Vérifiez les conditions enregistrées : montant, devise, destinataire et tout traitement convenu des frais.
2. Vérifiez chaque crédit directement auprès de votre propre banque ou prestataire, au lieu de vous fier aux seuls reçus.
3. Faites correspondre les identifiants, les montants et les heures. Enregistrez chaque paiement séparément et ne comptez pas deux fois le même crédit.
4. Consignez le total confirmé et l’écart. Ne supposez pas que des frais expliquent un manque sans vérifier l’accord.

**Exemple fictif :** une transaction exige 1 000 BRL et vous identifiez deux crédits distincts de 400 BRL et de 350 BRL. Le total vérifié est de 750 BRL ; une autre image de reçu ne confirme pas les 250 BRL restants.

## Traiter l’écart

Consignez l’anomalie dans le canal authentifié de la transaction. Conservez les conditions d’origine et les réponses ; ne modifiez pas l’accord pour que le paiement paraisse correct. Si la situation n’est pas résolue, utilisez la procédure d’assistance ou de litige disponible dans l’application.

N’improvisez pas une libération proportionnelle des cryptoactifs : confirmez que le parcours réel la prend en charge et quelles autorisations elle exige. N’envoyez pas un autre paiement sur un compte fourni par message comme condition pour régler le précédent.

Pour un remboursement PIX, renseignez-vous auprès de votre banque sur la fonction de remboursement liée à la transaction d’origine. La Banque centrale du Brésil recommande cette fonction pour restituer un PIX reçu par erreur, plutôt que d’effectuer un nouveau virement vers une clé fournie par message. Ce conseil est propre au Brésil et ne constitue pas une règle pour tous les systèmes de paiement.

## Limites et confidentialité

Ce guide n’établit ni délais, ni droits d’annulation, ni obligations de remboursement, ni issue d’un litige. Les règles dépendent du moyen de paiement, de l’application et de la juridiction. Ne communiquez des reçus complets qu’aux destinataires autorisés et lorsque le dossier l’exige.

**Statut de l’affirmation :** conseil éducatif général ; il n’affirme l’existence ni d’un rapprochement automatisé, ni de remboursements garantis, ni d’une fonction de libération partielle implémentée.

## Guides associés

- [Rapprochement des paiements](../operacoes/conciliacao-de-pagamentos.md)
- [Destinataire discordant](./destinatario-divergente.md)
- [Conserver les preuves](../disputas/preservar-evidencias.md)

**Sources :** [Exigences opérationnelles P2P](https://github.com/sails-protocol/Sails-Protocol/blob/be6d3bc2ddfc384cfafa4276e01b8aacc096d421/docs/rfcs/RFC-007-real-world-p2p-requirements.md) — contexte des exigences, et non preuve d’implémentation ; [Banque centrale du Brésil : remboursements PIX](https://www.bcb.gov.br/meubc/faqs/p/devolucao-de-dinheiro-com-pix).

**Relecture éditoriale :** 2026-10-10.
