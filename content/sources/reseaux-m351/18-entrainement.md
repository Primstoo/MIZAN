---
id: entrainement
titre: Entraînement : calculs, rédaction, TD inédit
seance: Outils interactifs
importance: 3
---

## Comment aborder ce chapitre

> [!astuce] **Mets-toi en conditions d'examen.** Chronomètre, pas de notes. L'objectif est de trouver ce qui te coûte des points.

> [!piege] Refaire seulement les calculs que tu réussis déjà. Commence par ton journal d'erreurs.

## L'entraînement

## Calculs générés

Débits, temps de transfert, délais : de nouveaux nombres à chaque fois, corrigés en détail.

```integre reseaux-M351-outils.html#calc
cible: [data-tab="calc"]
```

## Rédaction corrigée

Réponds comme à l'examen ; le tuteur corrige ta rédaction.

```integre reseaux-M351-outils.html#redac
cible: [data-tab="redac"]
```

## TD inédit

Un TD jamais vu, en conditions réelles.

```integre reseaux-M351-outils.html#tdx
cible: [data-tab="tdx"]
```

## Journal d'erreurs

Tes erreurs passées, pour les retravailler.

```integre reseaux-M351-outils.html#erreurs
cible: [data-tab="erreurs"]
```

## Fiche de survie

L'essentiel du module sur une page. Relis-la la veille, puis le matin de l'examen.

- **Topologies** : maillage complet de N nœuds = N(N − 1)/2 liaisons. Étoile : tout passe par le centre, qui est le point faible.
- **Temps de transfert** : t = taille en bits / débit en bit/s. 1 Ko = 1024 octets, 1 Mo = 1024² octets, 1 Go = 1024³ octets, mais 1 Mbit/s = 10⁶ bit/s. Toujours × 8 pour passer des octets aux bits.
- **OSI de bas en haut** : Physique, Liaison, Réseau, Transport, Session, Présentation, Application. PDU : bit, trame, paquet, segment, donnée.
- **TCP/IP** : Accès réseau (OSI 1 et 2), Internet (3), Transport (4), Application (5, 6 et 7).
- **Ports à connaître** : FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, HTTPS 443.
- **TCP** : ACK = numéro du prochain octet attendu (Seq + taille reçue). Poignée de main SYN, SYN-ACK, ACK. Fin FIN, ACK, FIN, ACK.
- **Détection d'erreurs** : parité (1 erreur simple), LRC (parité par colonne), CRC (on ajoute degré(G) zéros, division en XOR, le reste remplace les zéros ; à la réception, reste nul = pas d'erreur détectée).
- **Hamming (7,4)** : contrôles en positions 1, 2 et 4. p1 couvre 1, 3, 5, 7 ; p2 couvre 2, 3, 6, 7 ; p4 couvre 4, 5, 6, 7. Le syndrome (p4 p2 p1) donne la position du bit faux.
- **Bit de transparence** : après cinq 1 consécutifs, on insère un 0 (fanion 01111110).
- **En-têtes** : IPv4 20 octets sans options (IHL × 4), TCP 20 octets sans options (champ longueur × 4), UDP 8 octets fixes. Trame Ethernet 64 à 1518 octets.
- **Adressage** : réseau = IP ET masque ; diffusion = réseau avec tous les bits d'hôte à 1 ; hôtes = 2^h − 2. Privées : 10/8, 172.16/12, 192.168/16.
- **VLSM** : du plus grand besoin au plus petit, plus petit bloc 2^h − 2 ≥ besoin, blocs bout à bout.
- **Fragmentation** : données de chaque fragment multiples de 8 (sauf le dernier), décalage en blocs de 8 octets, MF = 1 sauf sur le dernier.
- **Routage statique** : `ip route réseau masque saut|interface [distance]` ; défaut 0.0.0.0 0.0.0.0 ; flottante = distance plus grande que la route principale. Distances : connecté 0, statique 1, OSPF 110, RIP 120.
- **OSPF** : coût = 10⁸ / débit en bit/s, masque générique dans `network`, area 0.
- **NAT** : statique 1 pour 1, dynamique avec pool, PAT = surcharge (overload) avec les ports. `ip nat inside` / `ip nat outside` sur les bonnes interfaces.

> [!retenir] Les trois réflexes qui sauvent le plus de points : convertir en bits avant de diviser, écrire le masque en binaire avant de chercher un réseau, et vérifier un CRC en refaisant la division sur le message envoyé.

## Examen blanc

> [!prof] Pas d'annale du Pr Darif sous la main : cet examen blanc reprend les types d'exercices des TD et des TP, au barème le plus probable. Durée **2 heures**, sans document, calculatrice simple. Traite-le d'une traite, puis corrige-toi avec le barème.

**Barème sur 20 :** exercice 1 (questions de cours) 4 points, exercice 2 (débits et topologie) 3 points, exercice 3 (détection d'erreurs) 4 points, exercice 4 (VLSM) 5 points, exercice 5 (TCP et NAT) 4 points.

> [!astuce] Ordre conseillé : commence par l'exercice 4 (le plus gros barème, et purement méthodique), puis 3 et 2 (calculs rapides), et garde le cours pour la fin. Prévois 10 minutes de relecture des unités et des conversions.

```exercice Examen blanc · corrigé et barème
? {n22} Exercice 1 (4 pts). Quelle couche du modèle OSI s'occupe du routage des paquets d'un réseau à un autre ? Donne son numéro.
indice: Elle utilise les adresses IP.
reponse: 3
= La **couche 3, Réseau** (1 pt). Elle choisit le chemin et utilise l'adresse IP. Sur la copie, ajoute son PDU (le paquet) et un équipement (le routeur) : c'est ce qui fait passer une réponse de 0,5 à 1 point.
? {n23} Exercice 1, suite. Les couches Session, Présentation et Application de l'OSI correspondent à quelle couche du modèle TCP/IP ?
reponse: Application | couche application
= À la seule couche **Application** de TCP/IP (1 pt). Les couches 1 et 2 de l'OSI deviennent Accès réseau, la 3 devient Internet, la 4 reste Transport.
? {n26} Exercice 1, suite. Un service de visioconférence préfère-t-il TCP ou UDP ? Justifie en une phrase.
reponse: UDP
= **UDP** (1 pt) : une image en retard ne sert plus à rien, mieux vaut la perdre que d'attendre sa retransmission. TCP garantit l'ordre et la livraison, au prix de délais.
? {n25} Exercice 1, fin. Quel port utilise par défaut le protocole DNS ?
reponse: 53
= Le port **53** (1 pt), en UDP pour les requêtes courantes.
? {n21} Exercice 2 (3 pts). Combien de secondes faut-il pour transférer un fichier de 1,5 Go sur une liaison à 50 Mbit/s ? Prends 1 Go = 1024³ octets et 1 Mbit/s = 10⁶ bit/s, arrondis à la seconde.
indice: Taille en bits = 1,5 × 1024³ × 8.
reponse: 258 ~1
= 1,5 × 1024³ × 8 = 12 884 901 888 bits. 12 884 901 888 / (50 × 10⁶) ≈ **258 s**, soit 4 min 18 s (2 pts : 1 pour la conversion, 1 pour le résultat avec son unité).
? {n16} Exercice 2, suite. Combien de liaisons faut-il pour relier 9 sites en maillage complet ?
reponse: 36
= 9 × 8 / 2 = **36** liaisons (1 pt). Montre la formule N(N − 1)/2 : un résultat seul ne rapporte que la moitié.
? {n30} Exercice 3 (4 pts). Message M = 101101, polynôme générateur G = 1101. Quel est le reste du CRC (3 bits) ?
indice: G est de degré 3 : ajoute trois 0 à M, puis divise en XOR.
reponse: 010
= On divise 101101**000** par 1101 en XOR : le reste vaut **010** (1,5 pt). Le message envoyé est 101101**010**. Vérification : 101101010 divisé par 1101 donne un reste 000 (0,5 pt si tu l'écris).
? {n31} Exercice 3, suite. Code les 4 bits de données 0111 en Hamming (7,4), contrôles en positions 1, 2 et 4. Donne le mot de 7 bits.
indice: d1 = 0, d2 = 1, d3 = 1, d4 = 1 aux positions 3, 5, 6 et 7.
reponse: 0001111
= p1 = d1 ⊕ d2 ⊕ d4 = 0 ⊕ 1 ⊕ 1 = 0 ; p2 = d1 ⊕ d3 ⊕ d4 = 0 ; p4 = d2 ⊕ d3 ⊕ d4 = 1. Mot : **0001111** (1 pt).
? {n31} Exercice 3, fin. Le récepteur reçoit 0011111 à la place. Quelle est la position du bit erroné ?
reponse: 3
= Contrôle 1 (positions 1, 3, 5, 7) : 0 + 1 + 1 + 1 = impair, s1 = 1. Contrôle 2 (2, 3, 6, 7) : impair, s2 = 1. Contrôle 4 (4, 5, 6, 7) : pair, s4 = 0. Syndrome 011 = **bit 3** (1 pt). On l'inverse et on retrouve 0001111.
? {n59} Exercice 4 (5 pts). Avec le bloc 192.168.100.0/24, fais un plan VLSM pour quatre réseaux : A (60 hôtes), B (28 hôtes), C (12 hôtes) et une liaison D (2 hôtes). Quel préfixe donnes-tu à A ?
reponse: 26 | /26
= 60 + 2 = 62 ≤ 64 = 2⁶ : **/26**, 62 hôtes. A = 192.168.100.0/26, diffusion 192.168.100.63 (1,5 pt).
? {n59} Exercice 4, suite. Quelle est l'adresse de diffusion de B ?
indice: B commence juste après A, en 192.168.100.64, avec un /27.
reponse: 192.168.100.95
= B : 28 + 2 = 30 ≤ 32 → /27, réseau 192.168.100.64, diffusion **192.168.100.95** (1,5 pt).
? {n59} Exercice 4, suite. Quelle est l'adresse réseau de C ?
reponse: 192.168.100.96
= C : 12 + 2 = 14 ≤ 16 → /28, réseau **192.168.100.96**, diffusion 192.168.100.111, 14 hôtes (1 pt).
? {n59} Exercice 4, fin. Quelle est l'adresse de diffusion de la liaison D en /30 ?
reponse: 192.168.100.115
= D : /30 en 192.168.100.112, hôtes .113 et .114, diffusion **192.168.100.115** (1 pt). Il reste 192.168.100.116 à .255 pour la suite : dis-le sur la copie, ça montre que tu as vérifié qu'aucun bloc ne chevauche.
? {n42} Exercice 5 (4 pts). Un client envoie trois segments TCP : Seq 3001 avec 1000 octets, puis 1000 octets, puis 500 octets. Tout arrive. Quel ACK renvoie le serveur après le dernier ?
reponse: 5501
= 3001 + 1000 + 1000 + 500 = **5501** (2 pts) : l'ACK annonce le prochain octet attendu. Écris aussi les Seq des segments 2 et 3 (4001 et 5001), le correcteur les attend.
? {n55} Exercice 5, fin. Un routeur fait du PAT avec une seule adresse publique pour 40 postes. Qu'est-ce qui permet de distinguer leurs connexions dans la table NAT ?
reponse: port | ports | numero de port | numeros de port
= Les **numéros de port** (2 pts) : chaque connexion reçoit un couple adresse publique + port unique, et le routeur s'en sert pour renvoyer la réponse au bon poste. Commande : `ip nat inside source list 1 interface g0/1 overload`.
```

> [!piege] Les points qui s'envolent le plus souvent dans ce type d'examen : le × 8 oublié, un résultat sans unité, un CRC sans vérification, et un plan VLSM écrit en vrac au lieu d'un tableau.
