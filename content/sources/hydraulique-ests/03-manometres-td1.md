---
id: manometres-td1
titre: Mesure des pressions · manomètres et TD 1 corrigé
seance: Chapitre I · IV · Séries de TD 1 et 2
importance: 5
---

## Avant de commencer

Il faut savoir écrire $P_B = P_A + \rho g\,(z_A - z_B)$ (chapitre 2).

```exercice Vérifie ton prérequis
? A est 0,6 m au-dessus de B dans de l'eau. $P_B - P_A$ en Pa ($g = 10$) ?
reponse: 6000
= $\rho g \Delta z = 1000 \times 10 \times 0{,}6 = 6000$ Pa.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « randonnée de A à l'air libre ».** Pars du point inconnu, suis le tube liquide par liquide : on ajoute $\rho g h$ quand on descend, on retire quand on monte, et on arrive à l'air libre où $p = 0$ (effective).

> [!piege] Dans un manomètre en U, deux points au **même niveau** n'ont la même pression que s'ils sont dans le **même liquide continu**. Ne saute jamais d'un liquide à l'autre à niveau égal.

À la fin, tu sais utiliser le piézomètre, le manomètre incliné, le baromètre, le manomètre en U et le manomètre différentiel, et tu as corrigé le TD 1.

## Idée 1 · Les appareils du cours

| Appareil | Relation |
|---|---|
| Tube piézométrique | $p_A = \rho g h$ (tube ouvert, pression effective) |
| Manomètre incliné | on lit $\ell$ et $h = \ell\sin\alpha$ ; plus $\alpha$ est petit, meilleure est la précision |
| Baromètre à mercure | $P_{atm} = \rho_{Hg}\,g\,H$ ; $H = 76$ cm donne $1{,}01325\times10^5$ Pa |
| Manomètre différentiel (eau + liquide de densité $d_m$) | $h_A - h_B = (d_m - 1)\,h$ |

En changeant le liquide manométrique ($d_m \to d'_m$) : $(d_m - 1)h = (d'_m - 1)h'$.

## Idée 2 · Une astuce d'unités : le kgf/m²

Avec $g$ simplifié, la pression d'une colonne s'écrit directement en kgf/m² : $p = \rho\,h$ ($\rho$ en kg/m³, $h$ en m). Et $1$ kgf/cm² $= 10\,000$ kgf/m². C'est ce que fait le TD.

## Idée 3 · TD 1, exercice 1 : manomètre à mercure

A (eau) est à 3,6 m, la surface du mercure côté B est à 3 m, celle de l'autre branche (D) à 3,8 m.

```etapes Calcul de la pression en A
Partir de D :: $p_D = 0$ (tube ouvert).
Descendre dans le mercure jusqu'à C (3 m) :: $p_C = 13\,570 \times 0{,}8 = 10\,856$ kgf/m².
Même niveau, même mercure :: $p_B = p_C = 10\,856$ kgf/m².
Monter dans l'eau de B à A :: $p_A = 10\,856 - 1000 \times 0{,}6 = 10\,256$ kgf/m².
Convertir :: $p_A \approx 1{,}03$ kgf/cm², soit environ $1{,}01\times10^5$ Pa.
```

**Exercice 2** (huile $d = 0{,}75$, $p_A = 1{,}4$ kgf/cm²) : en suivant le même chemin, $h = \dfrac{p_A + \rho_h g \times 0{,}825}{g(\rho_{Hg} - \rho_h)} \approx 1{,}14$ m.

**Exercice 3** (liquide A de densité 1,6, $p_A = -0{,}11$ kgf/cm²) : le bilan de pressions donne $d_B \approx 1{,}0$ : le liquide B est de l'eau.

## Idée 4 · TD 2, exercice 1 : réservoir à plusieurs couches

Le manomètre de l'air (au-dessus de la cote 15 m) indique $-0{,}18$ kgf/cm² $= -1800$ kgf/m². Couches : liquide $d = 0{,}7$ de 15 à 12 m, eau de 12 à 8 m, liquide $d = 1{,}6$ de 8 à 6 m.

| Point | Pression (kgf/m²) | Niveau dans le piézomètre |
|---|---|---|
| E (liquide 0,7) | à 15 m : −1800 | $15 - 1800/700 \approx 12{,}43$ m |
| F (eau) | à 12 m : $-1800 + 700 \times 3 = 300$ | $12 + 0{,}30 = 12{,}30$ m |
| G (liquide 1,6) | à 8 m : $300 + 1000 \times 4 = 4300$ | $8 + 4300/1600 \approx 10{,}69$ m |

Manomètre à mercure (niveau 4 m) : $p = 4300 + 1600 \times 2 + 1600 \times 2 = 10\,700$ kgf/m², donc $h_1 = 10\,700 / 13\,570 \approx 0{,}79$ m.

> [!attention] Corrigé ToumaiLearn : la répartition des couches est lue sur la figure scannée (air jusqu'à 15 m). Si ta figure diffère, refais le même chemin avec tes cotes.

## S'exercer

```exercice Exercices types
? TD 1, ex. 1 : pression en A en kgf/cm² (arrondi à 0,01) ?
reponse: 1.03 ~0.01
= $10\,256$ kgf/m² $= 1{,}03$ kgf/cm².

? TD 1, ex. 2 : valeur de h en m (arrondi à 0,01) ?
reponse: 1.14 ~0.01
= $h = (1{,}4\times10^5 + 750 \times 10 \times 0{,}825)/(10 \times 12\,820) \approx 1{,}14$ m.

? Baromètre : hauteur de mercure (en m) pour $P_{atm} = 1{,}01325\times10^5$ Pa ($\rho = 13\,595$, $g = 9{,}80665$) ? Arrondi à 0,01.
reponse: 0.76 ~0.01
= $H = P/(\rho g) \approx 0{,}76$ m.

? TD 2, ex. 1 : niveau du liquide dans le piézomètre G en m (arrondi à 0,01) ?
reponse: 10.69 ~0.01
= $8 + 4300/1600 \approx 10{,}69$ m.
```

## Flashcards

```cartes
Tube piézométrique :: $p_A = \rho g h$.
Manomètre incliné :: $h = \ell\sin\alpha$ : plus précis pour $\alpha$ petit.
Baromètre :: $P_{atm} = \rho_{Hg} g H$, $H = 76$ cm.
Manomètre différentiel :: $h_A - h_B = (d_m - 1)h$.
Règle du U :: Même niveau + même liquide continu = même pression.
1 kgf/cm² :: 10 000 kgf/m².
```

## QCM du chapitre

```qcm
? Dans un manomètre en U, deux points au même niveau ont la même pression si…
+ ils sont dans le même liquide continu
- ils sont dans deux liquides différents
- le tube est incliné
= Sinon la relation ne s'applique pas.

? Le manomètre incliné sert à…
- mesurer de très grandes pressions
+ améliorer la précision des petites pressions
- mesurer la pression atmosphérique
= On lit une longueur $\ell$ plus grande que $h$.

? Dans un baromètre à mercure, $H$ vaut environ…
- 10,33 m
+ 76 cm
- 1 m
= 760 mm Hg.

? Pour une pression effective de 0,5 kgf/cm², la hauteur d'eau dans un piézomètre vaut…
- 0,5 m
+ 5 m
- 50 m
= 5000 kgf/m² / 1000 kg/m³ = 5 m.

? En montant de 2 m dans de l'eau, la pression…
- augmente de 2000 kgf/m²
+ diminue de 2000 kgf/m²
- ne change pas
= On retire $\rho h$.

? Le liquide manométrique est souvent du mercure car…
+ sa forte densité réduit la hauteur du tube
- il est transparent et facile à lire
- il est léger et ne colle pas au verre
= $d = 13{,}57$.

? À l'extrémité ouverte d'un tube, la pression effective est…
+ nulle
- égale à 1 atm
- négative
= Effective = par rapport à l'atmosphère.

? Si l'on remplace le mercure par un liquide moins dense, la dénivellation…
- diminue
+ augmente
- reste la même
= $(d_m - 1)h = (d'_m - 1)h'$.

? Une pression manométrique de $-0{,}11$ kgf/cm² indique…
+ une dépression
- une surpression
- un vide absolu
= Pression inférieure à l'atmosphère.

? Dans le TD 1, exercice 3, le liquide B trouvé est…
- du mercure
+ de l'eau
- de l'huile
= $d_B \approx 1$.
```
