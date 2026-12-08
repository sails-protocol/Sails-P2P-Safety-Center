---
title: Confidentialité lors du partage de preuves dans un litige
---
# Confidentialité lors du partage de preuves dans un litige

**Scénario :** vous devez soumettre des messages ou des reçus dans un litige, mais les fichiers contiennent aussi des données personnelles, des informations bancaires ou des transactions sans rapport.

## Avant d’envoyer

Vérifiez qui demande les documents, par quel canal et dans quel but. La connaissance des détails d’une transaction ne prouve pas qu’un message provient de l’assistance. Contactez l’assistance par un point d’entrée connu et vérifiez la demande dans le service lui-même.

Interrogez-vous sur les demandes de relevés de compte complets, de pièces d’identité ou d’exports intégraux de conversations sans explication de leur nécessité. Ne soumettez jamais une phrase de récupération, une clé privée, un mot de passe ou un code d’authentification à titre de preuve.

## Conserver l’original et préparer une copie

1. Conservez le fichier original sans le recadrer, l’écraser ni en modifier le contenu, dans un emplacement à accès restreint.
2. Identifiez la transaction et l’anomalie que le document aide à expliquer.
3. Préparez une copie à partager lorsque le destinataire autorisé l’accepte. Masquez les soldes, les opérations sans rapport et les informations personnelles inutiles.
4. Laissez les informations nécessaires pour vérifier le paiement ou comprendre l’enchaînement. En cas de doute, demandez à l’assistance quels champs doivent rester visibles et quel canal sécurisé est disponible.
5. Indiquez que la copie est caviardée et notez quand, à qui et par quel canal elle a été envoyée.

**Exemple fictif :** un relevé montre le paiement contesté à côté d’achats sans rapport. Une copie peut masquer ces achats tout en conservant les champs nécessaires à la vérification de la transaction. Conservez l’original séparément.

## Vérifier le caviardage

Un cadre dessiné sur du texte dans un PDF ou un document peut laisser le contenu sous-jacent sélectionnable ou récupérable. Utilisez une fonction de caviardage adaptée sur la copie et inspectez le fichier exporté. Vérifiez aussi le nom du fichier, les commentaires, les pages supplémentaires et les données de localisation pouvant accompagner les images.

Évitez les liens publics et les dossiers ouverts. Limitez les destinataires et les autorisations lorsque le service propose ces réglages. N’envoyez pas de preuves à des groupes, à des réseaux sociaux ou à des outils d’IA sans nécessité et sans comprendre comment ils traitent les données.

## Conservation et limites

Ne supprimez pas les originaux tant qu’ils restent nécessaires à la procédure ou aux obligations de conservation applicables. Ensuite, suivez les règles de conservation et d’accès pertinentes ; ce guide ne fixe aucune durée universelle. Demandez au service qui peut accéder aux fichiers et quelles politiques de stockage et de suppression s’appliquent.

**Statut de l’affirmation :** conseil éducatif général ; aucune garantie de recevabilité, de confidentialité absolue, de chiffrement, de délais de suppression ni d’un service Sails de stockage de preuves implémenté.

## Guides associés

- [Conserver les preuves](./preservar-evidencias.md)
- [Gestion des preuves pour les opérateurs](../operacoes/gestao-de-evidencias.md)
- [Faux support et pression à l’arbitrage](../fraudes/falsa-arbitragem.md)

**Sources :** [Inventaire de conservation Sails](https://github.com/sails-protocol/Sails-Protocol/blob/be6d3bc2ddfc384cfafa4276e01b8aacc096d421/docs/DATA_RETENTION_INVENTORY.md) — les décisions varient selon le type de données et n’établissent pas de durée universelle ; [CERT.br : confidentialité](https://cartilha.cert.br/fasciculos/privacidade/fasciculo-privacidade.pdf).

[Adobe : supprimer les contenus sensibles et les données masquées](https://helpx.adobe.com/acrobat/desktop/protect-documents/redact-pdfs/redact.html).

**Relecture éditoriale :** 2026-10-10.

## Accès aux preuves d’une transaction

Dans l’implémentation de référence, le point d’accès (endpoint) au dossier de preuves de chaque transaction exige un participant authentifié à cette transaction, comme précisé dans la [PR #800](https://github.com/sails-protocol/Sails-Protocol/pull/800). Il s’agit d’une limite d’accès précise, et non d’une garantie de confidentialité pour tous les points d’accès aux preuves, fournisseurs de stockage ou applications déployées. Continuez à réduire au minimum les données partagées.
