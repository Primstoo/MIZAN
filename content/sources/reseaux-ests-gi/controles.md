# Contrôles · Réseaux informatiques (GI), EST Salé

Établissement : en-têtes des supports « Pr. HILMANI ADIL, Génie Informatique » et dossier EST Salé S1 (GI 1). Certitude : élevée.

## Vérifié par programme
- Tous les calculs d'adresses (classes, réseau, broadcast, masques, sous-réseaux, plans d'adressage) : module Python `ipaddress`, blocs exécutés par `npm run verifier-module`.
- Durées de transfert (D = T / débit).

## Erreurs ou imprécisions des supports
- Chapitre 2 : « 10Base2 : 200 m maximum » ; la norme fixe 185 m (signalé).
- Chapitre 2 : UTP limité à « 100 Mbps » : vrai pour les anciennes catégories ; Cat 5e/6 vont à 1 Gbit/s (signalé).
- Les TP sont titrés « TP 2 : Adressage IP » et « TP 3 : Subnetting » alors que les fichiers s'appellent TP1 et TP2 ; deux exercices portent le numéro 3 dans le TP d'adressage.
- La convention de comptage des sous-réseaux (2ⁿ ou 2ⁿ − 2) n'est pas précisée : les deux sont donnés quand le résultat change (7 et 15 sous-réseaux, rangs du 185.42.0.0).

- TP d'adressage, exercice 4 : adresses volontairement erronées (MAC de P3 avec « G », MAC de P5 à 11 chiffres, IP 126.0.0.317) ; corrigé dans le chapitre 3. Exercice 1 (en image) corrigé dans le chapitre 4.
- En-tête des TP : « Université Mohammed V de Rabat, École Supérieure de Technologie de Salé ».

## Ce qui manque
- Aucun sujet d'examen de réseaux : examen blanc construit à partir des TP (barème indicatif).
- Le cours sur les classes d'adresses n'est pas dans les supports : rédigé par nous (RFC 791, usage CIDR).
