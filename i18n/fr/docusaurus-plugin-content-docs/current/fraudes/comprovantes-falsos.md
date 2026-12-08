---
title: Faux reçus de paiement et fausses confirmations
---
# Faux reçus de paiement et fausses confirmations

**Scénario :** une contrepartie envoie une capture d’écran, un PDF ou un message affirmant que le paiement est effectué et vous demande de libérer les cryptoactifs avant que vous puissiez vérifier les fonds de manière indépendante.

## Signaux d’alerte
- Le reçu est la seule preuve du paiement ; votre propre banque ou prestataire n’affiche aucun fonds réglé.
- Le montant, le destinataire, l’horodatage ou l’identifiant de transaction diffère des instructions convenues.
- La contrepartie invoque une échéance urgente ou vous demande de vous fier au message d’un prétendu employé de banque.

## Que faire
1. Vérifiez la transaction directement dans l’application de votre propre banque ou prestataire de paiement, en y accédant par un point d’entrée fiable.
2. Vérifiez le montant, le destinataire, la référence et la disponibilité réelle des fonds.
3. Ne libérez pas des actifs sous escrow sur la seule base d’une capture d’écran ou de la confirmation d’un tiers.
4. Si les informations se contredisent, suspendez la transaction et conservez les messages originaux et les références de paiement pour la procédure de litige autorisée.

## Quand un reçu réapparaît

Le reçu d’une transaction antérieure peut être présenté comme un nouveau paiement. Comparez l’identifiant de transaction avec vos propres relevés, ainsi que le montant, l’heure et le destinataire. Deux paiements d’un même montant ne sont pas nécessairement la même transaction.

Si les détails concordent, conservez les fichiers originaux et la suite des messages. Ne concluez pas à une fraude à partir des seules images : vérifiez indépendamment l’activité de votre compte bancaire et signalez l’anomalie via la procédure de litige disponible.

## L’intégrité d’un fichier ne confirme pas le paiement

Une empreinte (hash) permet de comparer le contenu exact de fichiers. Elle n’établit pas qu’un document est authentique ni que de l’argent a été reçu. Une image recadrée ou un fichier converti dans un autre format peut avoir une empreinte différente tout en montrant le même reçu.

## Limites
Un document convaincant peut tout de même être falsifié. Un reçu bancaire ne prouve pas à lui seul le règlement définitif ni qu’un virement ne peut être contesté ou annulé. Ne publiez jamais de documents financiers non caviardés.

**Statut de l’affirmation :** conseil général de sécurité. Ne supposez pas que Sails Protocol détecte automatiquement les faux reçus. Le registre des menaces du protocole distingue l’analyse d’images PIX/monnaie fiduciaire, prévue, de l’évaluation des preuves implémentée et dépendante de la configuration.

**Références du protocole :** [Modèle de menaces](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/THREAT_MODEL.md), [RFC-021](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-021-market-based-arbitration-and-payment-trust.md).

**Sources de cette révision :** [Exigences opérationnelles P2P](https://github.com/sails-protocol/Sails-Protocol/blob/be6d3bc2ddfc384cfafa4276e01b8aacc096d421/docs/rfcs/RFC-007-real-world-p2p-requirements.md) ; [Banque centrale du Brésil : arnaques au PIX](https://www.bcb.gov.br/meubc/faqs/p/vitima-fez-um-pix-e-caiu-em-um-golpe).

**Relecture éditoriale :** 2026-10-10.
