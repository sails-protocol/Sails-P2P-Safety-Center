---
title: "Confidentialité et transparence des données"
---

# Confidentialité et transparence des données

Ce guide explique l’implémentation de référence inspectée le 2026-12-05. Il est éducatif ; il ne constitue pas un avis de confidentialité en vigueur ni la preuve d’une configuration en service.

## Où vont vos informations

1. **Votre appareil :** le navigateur de référence chiffre localement son identité et ses clés privées d’escrow. Protégez la phrase secrète et les sauvegardes vérifiées. Un appareil déverrouillé ou compromis peut exposer des secrets ; d’autres portefeuilles peuvent gérer le stockage différemment.
2. **Le nœud :** l’identité publique, la réputation, les offres, les transactions, les instructions de paiement, les messages, les preuves et les journaux opérationnels peuvent être nécessaires à la coordination. Une identité par clé publique est pseudonyme, pas anonyme.
3. **Autres parties et services externes :** les contreparties, les examinateurs de litiges autorisés, les services réseau et le stockage des preuves peuvent recevoir les informations pertinentes. Les enregistrements d’une blockchain publique peuvent être copiés et reliés à d’autres données. Les nœuds indépendants ont leurs propres pratiques.

<PrivacyDataFlow />

## Messages et paiements

Dans le client inspecté, le chiffrement des messages est facultatif et désactivé par défaut. Si le chiffrement est indisponible ou désactivé, le texte est envoyé en clair ; les opérateurs de nœud autorisés ayant accès aux données stockées peuvent le lire. L’activation du chiffrement ne protège pas rétroactivement les messages. Évitez les détails sensibles dans la messagerie. Une clé PIX figurant dans des instructions de paiement peut révéler un identifiant fiscal, un numéro de téléphone ou une adresse e-mail ; ne supposez pas que l’empreinte (hash) d’un compte de paiement rende les autres champs anonymes.

## Connexions externes et IA

Le navigateur inspecté importe Google Fonts, ce qui peut révéler l’adresse IP et des métadonnées du navigateur. Les images externes, les services blockchain et le stockage, facultatifs, dépendent de la configuration. Un nœud peut activer une analyse locale par IA du contenu lisible ; un traitement local reste un traitement de données personnelles. Ne supposez pas que les fonctions facultatives sont actives ni qu’une suggestion automatisée constitue une décision définitive.

## Conservation et droits

Les enregistrements servent à des fins différentes : participation, rapprochement des transactions, résolution des litiges, sécurité et récupération. Le code inspecté n’établit ni effacement automatique des comptes ni purge générale. L’historique d’événements chaînés par empreintes peut conserver des copies ; les données d’une blockchain publique échappent à tout pouvoir de suppression unilatéral d’un nœud. Les durées réelles, les bases juridiques et un contact éprouvé pour l’exercice des droits restent à confirmer. N’envoyez pas de preuves sensibles à un contact non vérifié.

## Protégez-vous

Ne partagez que les informations de paiement nécessaires avec la contrepartie prévue. Vérifiez l’état du chiffrement avant d’envoyer, réduisez les preuves au minimum et caviardez les données de tiers sans rapport, sans altérer les preuves pertinentes. Sauvegardez vos clés en lieu sûr et ne partagez jamais de clés privées ni de phrases de récupération. Consultez le [projet de Politique de confidentialité](../../privacy-policy) pour l’information juridique proposée ; il n’est pas en vigueur.

Base de référence du code : [client de référence et protocole, db234582](https://github.com/sails-protocol/Sails-Protocol/tree/db234582434039c4e568d114ad9735879378680b). Inspection du code source uniquement ; vérification du déploiement et examen juridique en attente.
