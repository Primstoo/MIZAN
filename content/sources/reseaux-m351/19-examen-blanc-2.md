---
id: examen-blanc-2
titre: Examen blanc n°2 · sujet complet, corrigé et barème
seance: Révision finale · décembre 2026
importance: 5
---

Un second examen blanc, plus exigeant que celui du chapitre Entraînement : chaque exercice contient une question où il faut **raisonner** (une erreur que le CRC laisse passer, une refragmentation, un ACK bloqué par un trou), pas seulement appliquer une formule. Fais-le **en temps réel, 2 heures, sans document et sur papier**, avec une calculatrice simple, puis corrige-toi avec le barème. Tous les résultats du corrigé ont été recalculés par programme.

## Avant de commencer

Il faut avoir travaillé les chapitres 1 à 5 et les parties « Niveau examen » des chapitres Débits, Liaison de données, Ports et TCP, En-têtes, Adressage, Routage et NAT.

```exercice Vérifie ton prérequis
? {n45} Combien d'hôtes peut contenir un réseau /26 ?
indice: 32 − 26 = 6 bits machine.
reponse: 62
= 2⁶ − 2 = <b>62</b>. Si tu as hésité, relis la méthode « octet intéressant » du chapitre Adressage avant de commencer.
```

## Comment aborder ce chapitre

> [!astuce] Traite le sujet comme le jour J : chronomètre, papier, aucune aide. Le but n'est pas d'avoir 20, c'est de **repérer tes pertes de points** pendant qu'il est encore temps.

> [!piege] Corriger trop vite. Compare ta copie **ligne par ligne** au barème : la plupart des points perdus viennent d'une unité oubliée, d'un décalage compté en octets au lieu de blocs de 8, ou d'un ACK mal placé, pas d'une méthode inconnue.

À la fin, tu sais où tu perds des points, et lesquels récupérer en priorité.

## Idée 1 · Le sujet (2 heures, sans document, 20 points)

**Exercice 1 · Débits (3 points).** a) Temps réel pour transférer 800 Mo sur une liaison à 20 Mbit/s utilisée à 80 %. b) Quel débit minimal faut-il pour transférer 2,5 Go en 8 minutes ? c) Un logiciel affiche 400 Ko/s : convertis en bit/s. Convention du cours : tailles en 1024, débits en 10⁶.

**Exercice 2 · Détection et correction d'erreurs (4 points).** G(x) = x³ + x + 1. a) Calcule le CRC du message M = 11010011 et donne la trame émise. b) Le récepteur reçoit 11011011011. Que conclut-il ? c) Code 1100 en Hamming (7,4), convention du cours C0 C1 U0 C2 U1 U2 U3. d) On reçoit 0111110. Corrige et donne les données. e) Un motif d'erreur égal à G décalé est-il détecté ? Justifie en une phrase.

**Exercice 3 · Plan d'adressage VLSM (5 points).** Bloc 192.168.40.0/23. Besoins : LAN A 200 hôtes, LAN B 60, LAN C 28, LAN D 10, deux liaisons entre routeurs. a) Vérifie que le plan tient. b) Donne pour chaque réseau l'adresse, le masque, la plage et la diffusion. c) Écris une route récapitulative unique pour tout le bloc.

**Exercice 4 · En-tête IPv4 et fragmentation (4 points).** En-tête reçu : `45 00 05 dc 4a 2f 20 00 40 11 30 25 c0 a8 0a 05 08 08 08 08`. a) Donne la longueur de l'en-tête, la longueur totale, le protocole, l'état de MF et le décalage. b) Est-ce un datagramme entier ou un fragment ? c) Un autre datagramme de 2 400 octets (en-tête 20) traverse un lien de MTU 820 : donne la longueur, les données, MF et le décalage de chaque fragment.

**Exercice 5 · TCP, routage et NAT (4 points).** a) Un client de numéro initial 3000 envoie 1 700 octets en trois segments de 700, 700 et 300. Le deuxième est perdu. Donne l'ACK du serveur après chacun des segments reçus, puis après la retransmission. b) Table de R1 : 172.16.0.0/16 via R2, 172.16.32.0/19 via R3, 0.0.0.0/0 via R4. Où part un paquet pour 172.16.45.3 ? pour 172.16.70.1 ? pour 10.0.0.1 ? c) Deux PC derrière un PAT ouvrent chacun une connexion avec le port source 2000 vers le même serveur. Explique comment le routeur distingue les deux réponses.

## Idée 2 · Le barème

| Exercice | Points | Ce qui rapporte | Ce qui coûte |
|---|---|---|---|
| 1 · Débits | 3 | 1 point par question, dont la moitié pour la conversion posée | × 8 oublié, minutes non converties |
| 2 · Erreurs | 4 | CRC 1, vérification 0,5, Hamming 1,5, justification 1 | zéros ajoutés à la réception |
| 3 · VLSM | 5 | vérification 0,5, tableau 3,5 (0,5 par ligne et 0,5 de cohérence), récapitulative 1 | commencer par le plus petit réseau |
| 4 · IPv4 | 4 | décodage 2, fragment ou non 0,5, fragmentation 1,5 | décalage en octets |
| 5 · TCP, routage, NAT | 4 | ACK 1,5, routage 1,5, PAT 1 | ACK qui « saute » le trou |

> [!retenir] Sur chaque calcul, écris la formule avant les nombres. Un résultat faux avec la bonne formule garde presque toujours la moitié des points.

## Idée 3 · Le corrigé détaillé

```exercice Corrigé de l'examen blanc n°2
? {n21} Ex. 1 a) Temps réel pour 800 Mo à 20 Mbit/s utilisés à 80 %, en secondes (une décimale).
reponse: 419.4 ~0.1
= Débit réel = 0,8 × 20 × 10⁶ = 16 × 10⁶ bit/s. Taille = 800 × 1024² × 8 = 6 710 886 400 bits.<br>T = 6 710 886 400 / 16 000 000 = <b>419,4 s</b> (0,5 conversion, 0,5 résultat).
? {n21} Ex. 1 b) Débit minimal pour 2,5 Go en 8 minutes, en Mbit/s (une décimale).
reponse: 44.7 ~0.1
= 8 min = 480 s. Débit = 2,5 × 1024³ × 8 / 480 = <b>44,7 Mbit/s</b>. On prend l'offre juste au-dessus.
? {n20} Ex. 1 c) 400 Ko/s en bit/s ?
reponse: 3276800
= 400 × 1024 octets × 8 = <b>3 276 800 bit/s</b>, soit environ 3,28 Mbit/s.
? {n30} Ex. 2 a) CRC de M = 11010011 avec G = 1011.
= G = 1011, degré 3 : on divise 11010011<b>000</b> par 1011 en XOR. Reste <b>011</b>. Trame émise : 11010011011 (1 pt). Vérification : le reste de la trame divisée par G vaut 000.
? {n30} Ex. 2 b) Reçu 11011011011.
= On divise le mot reçu entier, sans ajouter de zéros : reste <b>101</b> ≠ 000. Erreur détectée, la trame est redemandée (0,5 pt). Le CRC ne dit pas où est l'erreur.
? {n31} Ex. 2 c) Hamming (7,4) de 1100.
= U0 U1 U2 U3 = 1 1 0 0. C0 = U0+U1+U3 = 0, C1 = U0+U2+U3 = 1, C2 = U1+U2+U3 = 1. Mot C0 C1 U0 C2 U1 U2 U3 = <b>0111100</b> (0,75 pt).
? {n31} Ex. 2 d) Reçu 0111110 : position du bit erroné ?
reponse: 6
= Contrôle 1 (1,3,5,7), contrôle 2 (2,3,6,7), contrôle 4 (4,5,6,7) : la somme des poids des contrôles faux vaut <b>6</b>. On inverse ce bit : 0111100, données <b>1100</b> (0,75 pt).
? {n30} Ex. 2 e) Motif d'erreur égal à G décalé.
= <b>Non détecté</b> (1 pt). Le reste reçu est celui de l'erreur E, et E est ici un multiple de G : reste nul. C'est la seule famille d'erreurs qu'un CRC laisse passer.
? {n59} Ex. 3 a) Le plan tient-il dans le /23 ? Donne le total d'adresses utilisées.
reponse: 376
= Le /23 contient 512 adresses. Blocs arrondis : 256 + 64 + 32 + 16 + 4 + 4 = <b>376</b> ≤ 512. Ça tient (0,5 pt).
? {n59} Ex. 3 b) Le tableau VLSM.
= Du plus grand au plus petit :<br><b>LAN A</b> (200 hôtes) : 192.168.40.0/24, masque 255.255.255.0, hôtes 192.168.40.1 à 192.168.40.254, diffusion 192.168.40.255<br><b>LAN B</b> (60 hôtes) : 192.168.41.0/26, masque 255.255.255.192, hôtes 192.168.41.1 à 192.168.41.62, diffusion 192.168.41.63<br><b>LAN C</b> (28 hôtes) : 192.168.41.64/27, masque 255.255.255.224, hôtes 192.168.41.65 à 192.168.41.94, diffusion 192.168.41.95<br><b>LAN D</b> (10 hôtes) : 192.168.41.96/28, masque 255.255.255.240, hôtes 192.168.41.97 à 192.168.41.110, diffusion 192.168.41.111<br><b>WAN 1</b> (2 hôtes) : 192.168.41.112/30, masque 255.255.255.252, hôtes 192.168.41.113 à 192.168.41.114, diffusion 192.168.41.115<br><b>WAN 2</b> (2 hôtes) : 192.168.41.116/30, masque 255.255.255.252, hôtes 192.168.41.117 à 192.168.41.118, diffusion 192.168.41.119<br>Le LAN A prend tout 192.168.40.0/24 : les réseaux suivants passent dans 192.168.41.x. Reste libre : 192.168.41.120 à 192.168.41.255.
? {n62} Ex. 3 c) Route récapitulative.
= Le bloc entier est 192.168.40.0/23, masque <b>255.255.254.0</b> (1 pt). 40 = 0010 1000 et 41 = 0010 1001 partagent 7 bits dans le 3ᵉ octet : 16 + 7 = 23.
? {n38} Ex. 4 a) Longueur totale (octets) ?
reponse: 1500
= IHL = 5 → en-tête de 20 octets. Longueur totale 0x05dc = <b>1 500</b>. Protocole 0x11 = 17, UDP. Champ 2000 = 0010 0000 0000 0000 : DF = 0, <b>MF = 1</b>, décalage 0 (2 pts pour les cinq valeurs).
? {n61} Ex. 4 b) Datagramme entier ou fragment ?
= <b>Premier fragment</b> d'un datagramme plus grand (0,5 pt) : MF = 1 et décalage 0. Un datagramme entier aurait MF = 0 et décalage 0.
? {n61} Ex. 4 c) Fragmentation de 2 400 octets sur MTU 820.
= Données par fragment : 820 − 20 = 800, multiple de 8. Données totales : 2 380.<br>F1 : longueur 820, données 800, MF = 1, décalage 0<br>F2 : longueur 820, données 800, MF = 1, décalage 100<br>F3 : longueur 800, données 780, MF = 0, décalage 200<br>Les décalages se comptent en blocs de 8 : 800 / 8 = 100 (1,5 pt).
? {n42} Ex. 5 a) ACK après le premier segment ?
reponse: 3701
= Les données commencent à 3001 (le SYN a consommé 3000). Segment 1 : 3001 à 3700 → <b>ACK 3701</b>. Le segment 2 (Seq 3701) est perdu. Segment 3 (Seq 4401, 300 octets) arrive hors ordre → ACK reste <b>3701</b>. Retransmission de 3701 → <b>ACK 4701</b> (1,5 pt).
? {n42} Ex. 5 a, fin) ACK après la retransmission ?
reponse: 4701
= Tout est reçu jusqu'à 4700 : ACK cumulatif <b>4701</b> = 3001 + 1 700.
? {n62} Ex. 5 b) Les trois destinations.
= 172.16.45.3 : 45 est entre 32 et 63, donc dans 172.16.32.0/19, plus précis que /16 → <b>R3</b>. 172.16.70.1 : hors du /19, dans le /16 → <b>R2</b>. 10.0.0.1 : seule la route par défaut correspond → <b>R4</b> (0,5 pt chacune).
? {n55} Ex. 5 c) PAT et même port source.
= Le routeur donne au second PC un <b>autre port</b> sur l'adresse publique (par exemple 2001 ou 1024, selon le routeur) et note les deux couples dans sa table. Au retour, le port de destination de la réponse lui dit à quel PC la rendre (1 pt).
```

## Ce qui tombe à l'examen

> [!prof] Pas d'annale du Pr Darif sous la main : ce sujet suit les TD 1 à 5 et monte d'un cran sur chaque exercice. Les cinq parties correspondent aux cinq exercices les plus probables.

> [!astuce] Ordre conseillé : exercice 3 (le plus gros barème, purement méthodique), puis 2 et 4 (calculs courts), puis 5 et 1. Garde 10 minutes pour relire les unités, les décalages et les ACK.

> [!piege] Les trois pertes de points les plus probables sur ce sujet : un décalage donné en octets (800 au lieu de 100), un ACK qui saute le segment perdu (4401 au lieu de 3701), et un VLSM commencé par le plus petit réseau.

## S'exercer

```exercice Variantes du sujet
? {n66} Variante 1. Temps théorique pour 1 Go à 40 Mbit/s, en secondes (une décimale) ?
reponse: 214.7 ~0.1
= 1024³ × 8 / (40 × 10⁶) = <b>214,7 s</b>.
? {n66} Variante 2. Datagramme de 1 800 octets (en-tête 20), MTU 600. Décalage du 3ᵉ fragment ?
reponse: 144
= Données par fragment : 580 → 576 (multiple de 8). Décalages : 0, 72, <b>144</b>, 216.
? {n66} Variante 3. Seq 8001, segments de 500 octets ; le deuxième est perdu, le troisième arrive. ACK envoyé ?
reponse: 8501
= Le deuxième commence à 8501 : l'ACK reste <b>8501</b> tant qu'il manque.
? {n66} Variante 4. Combien de réseaux /30 tiennent dans l'espace libre 192.168.41.120 à 192.168.41.255 ?
reponse: 34
= 255 − 120 + 1 = 136 adresses, 136 / 4 = <b>34</b> réseaux /30.
```

## Flashcards

```cartes
{n66} Les trois vérifications avant de rendre un VLSM :: Le plan tient (somme des blocs ≤ taille du bloc), chaque réseau commence sur un multiple de sa taille, aucune plage ne recouvre la suivante.
{n66} ACK après un segment perdu :: Il reste bloqué sur le premier octet manquant, même si des segments suivants arrivent.
{n66} Fragment ou datagramme entier ? :: Entier : MF = 0 et décalage 0. Fragment : MF = 1 ou décalage ≠ 0.
{n66} Erreur non détectée par un CRC :: Exactement quand le motif d'erreur est un multiple de G.
{n66} Somme de contrôle IP correcte à la réception :: La somme des 10 mots, retenue repliée, vaut FFFF.
```

## QCM du chapitre

```qcm
? {n66} Dans l'exercice 3, quel préfixe faut-il pour le LAN A (200 hôtes) ?
- /25
- /23
- /26
+ /24
= 2⁸ − 2 = 254 ≥ 200, et 2⁷ − 2 = 126 ne suffit pas.

? {n66} Dans l'exercice 4, l'en-tête montre MF = 1 et décalage 0. C'est :
- Le dernier fragment
+ Le premier fragment
- Un datagramme entier
- Un fragment du milieu
= Décalage 0 : il commence au début des données. MF = 1 : d'autres suivent.

? {n61} Datagramme de 2 400 octets, MTU 820. Décalage du dernier fragment ?
+ 200
- 1600
- 100
- 800
= Deux fragments de 800 octets de données avant lui : 1 600 / 8 = 200.

? {n42} ISN 3000, segments de 700, 700, 300, le deuxième perdu. ACK après le troisième ?
- 4701
+ 3701
- 4401
- 3700
= Le trou commence à 3701 : l'ACK ne peut pas le dépasser.

? {n62} R1 : 172.16.0.0/16 via R2, 172.16.32.0/19 via R3. Paquet pour 172.16.70.1 ?
- Via R3
+ Via R2
- Paquet jeté
- Via les deux
= Le /19 couvre 172.16.32 à 172.16.63 : 70 en est exclu, seul le /16 correspond.

? {n30} G = 1011, M = 11010011. Quel CRC ?
- `000`
+ `011`
- `101`
- `110`
= M suivi de trois 0, divisé par 1011 en XOR.

? {n31} Hamming (7,4), convention du cours : code de 1100 ?
- `1100110`
- `0110011`
+ `0111100`
- `1111000`
= C0 = 0, C1 = 1, C2 = 1, placés en positions 1, 2 et 4.

? {n66} Pour gagner le plus de points en deux heures, par quel exercice commencer ?
- Les questions de cours
+ Le VLSM, le plus gros barème
- Le dernier exercice
- Le plus court
= Le VLSM vaut 5 points et ne demande que de la méthode : c'est le meilleur rendement en début d'épreuve, quand on est frais.
```

## Pour viser 18+

```exercice Pour viser 18+
? {n61} Le premier fragment de l'exercice 4 c (800 octets de données, MF = 1) traverse ensuite un lien de MTU 420. Combien de morceaux, et quel décalage pour le dernier ?
reponse: 50
indice: Données max : 400, multiple de 8. Le décalage reste compté depuis le début du datagramme d'origine.
= 800 / 400 = 2 morceaux : décalages 0 et <b>50</b>. Les deux gardent MF = 1, car ce fragment n'était pas le dernier.
? {n30} G = 1011. Donne un motif d'erreur de 4 bits que ce CRC ne détecte pas, et la valeur du reste qu'il produit.
= Tout multiple de G passe : <b>E = 1011</b> lui-même (placé n'importe où dans la trame) donne un reste <b>000</b>. Une rafale de longueur ≤ 3, elle, serait toujours détectée.
```
