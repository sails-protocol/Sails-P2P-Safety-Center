---
title: "Comprendre Sails Protocol : limites de confiance et de sécurité"
---
# Comprendre Sails Protocol : limites de confiance et de sécurité

Sails Protocol définit des règles de coordination économique pour des applications de pair à pair. Un portefeuille, une place de marché ou un nœud qui utilise le protocole n’est **pas automatiquement** un service de conservation, une banque, un arbitre ni la garantie qu’un paiement sera réglé.

## 1. Qui contrôle les fonds ?

La **non-conservation** (non-custodial) est une exigence de l’architecture normative du protocole : un portefeuille intégrateur doit garder sa propre clé et sa propre chaîne de signature. Cela ne signifie **pas** que chaque prestataire ou implémentation de référence du dépôt soit sûr en production. Le parcours de référence `WDK_USDT_EVM`, à conservation par le serveur, est explicitement **non éligible à la production** ; le parcours non-custodial `SAFE_GUARD_EVM` est un candidat, **non activé en production**.

Avant d’utiliser une application, vérifiez le modèle de conservation réel, qui signe une libération, le rail de règlement choisi et ses limites documentées. Ne partagez jamais de phrases mnémoniques (seed) ni de clés privées.

## 2. Protocole, nœud et place de marché sont distincts

Le **protocole** définit la sémantique de la coordination. Un **nœud** est le service d’un opérateur. Une **application ou place de marché** propose sa propre interface et ses propres choix opérationnels. Choisir un nœud ne doit pas être confondu avec choisir qui possède le marché ou qui contrôle le règlement.

Un marché partagé et multi-opérateurs est un **objectif architectural accepté pour le Day 0**, et non la preuve que des opérateurs indépendants, la convergence du réseau ou la bêta partenaire ont été homologués. La barrière de validation par les preuves reste ouverte.

## 3. L’autorisation d’agir n’est pas une autorité illimitée

Une **Capability** (capacité fonctionnelle) et un **CapabilityGrant** (autorisation donnée à une identité, une application ou un agent d’agir) sont des notions distinctes. Un message dans la messagerie, la capture d’écran d’un paiement ou l’assertion d’un nœud ne doivent pas être traités comme une autorisation de modifier les instructions de paiement engagées ou de libérer l’escrow. Vérifiez les conditions réellement signées et l’autorité propre à l’application.

## 4. Les données publiques d’une transaction ne sont pas des données de paiement privées

La découverte des offres et la coordination du marché peuvent nécessiter des informations publiques. Il ne faut pas supposer que les coordonnées bancaires ou PIX privées, les dossiers d’identité et les preuves de litige ont leur place dans des offres publiques, des messages de gossip ou des captures d’écran. Ne partagez que ce dont la contrepartie autorisée ou la procédure de litige a besoin, par les canaux privés pris en charge.

## 5. Actif, réseau, prestataire et niveau de maturité sont distincts

Le nom d’un jeton n’identifie pas à lui seul sa blockchain, son rail de règlement, son adaptateur de portefeuille ou son prestataire. Les frais, les règles de confirmation et de finalité, la gestion des échecs et les mécanismes de libération peuvent différer. Un actif listé, un type disponible dans le SDK, une implémentation de test et un parcours de règlement activé en production **ne sont pas équivalents**.

Par exemple, n’envoyez pas de fonds sur un réseau simplement parce que le même symbole d’actif apparaît dans une annonce. Vérifiez l’actif exact, le réseau, l’adresse, le montant et le mécanisme de règlement applicable.

## Liste de contrôle pratique

1. Identifiez l’application, la contrepartie, l’opérateur et le mécanisme de règlement réels.
2. Vérifiez la conservation et l’autorité de signature pour ce rail précis.
3. Vérifiez l’actif exact, le réseau, le montant et les instructions de paiement dans l’enregistrement officiel de la transaction.
4. Considérez la réputation, les parrainages (vouch), les options de litige et les alertes automatisées comme des informations sur le risque, **pas comme des garanties**.
5. Si un détail se contredit, faites une pause, conservez les identifiants non sensibles et utilisez la voie de litige officielle.

**Classification de l’affirmation :** explication éducative des limites normatives et de l’architecture documentée. Cette page n’affirme **pas** que la mise en réseau multi-opérateurs, l’arbitrage de marché, la réputation décentralisée ou un quelconque rail de règlement soient approuvés pour la production.

## Références techniques

- [README de Sails Protocol](https://github.com/sails-protocol/Sails-Protocol/blob/main/README.md)
- [Invariants du protocole](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/PROTOCOL_INVARIANTS.md)
- [ADR-001, architecture multi-opérateurs](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-001-day0-multi-operator-network.md)
- [ADR-002, distinctions actif/rail/prestataire](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/adr/ADR-002-asset-settlement-rail-adapter-provider-architecture.md)
- [RFC-005, modèle de capacités](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-005-capability-model.md)
- [RFC-019, état de la conservation](https://github.com/sails-protocol/Sails-Protocol/blob/main/docs/rfcs/RFC-019-settlement-custody-reference-vs-normative.md)
- [Barrière de preuves Day 0 #105](https://github.com/sails-protocol/Sails-Protocol/issues/105)
