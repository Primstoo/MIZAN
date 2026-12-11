---
id: tolerances-ajustements
titre: Tolérances dimensionnelles et ajustements ISO
seance: Tolérances, système ISO, ajustements (H7/f7, H6/p6…)
importance: 5
---

## Avant de commencer

Il faut savoir additionner des nombres négatifs : 50 + (−0,010) = 49,990.

```exercice Vérifie ton prérequis
? 30 + 0,052 ?
reponse: 30.052
= Cote maxi de l'alésage Ø30 +0,052/0.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une cote, c'est une fourchette ».** Aucune machine ne fait exactement 50 mm. On accepte une cote entre un **mini** et un **maxi** : l'écart entre les deux est l'**intervalle de tolérance (IT)**.

> [!piege] Confondre arbre et alésage dans les notations. **Minuscules** (es, ei, g6) = **arbre** (le contenu) ; **MAJUSCULES** (ES, EI, H7) = **alésage** (le contenant).

À la fin, tu sais calculer cotes maxi, mini, moyenne et IT, lire une cote ISO, et trouver la nature et les jeux d'un ajustement.

## Idée 1 · Les éléments d'une cote tolérancée

| Élément | Arbre | Alésage |
|---|---|---|
| écart supérieur | es | ES |
| écart inférieur | ei | EI |
| cote maxi | CN + es | CN + ES |
| cote mini | CN + ei | CN + EI |
| IT | es − ei | ES − EI |
| cote moyenne | (maxi + mini) / 2 | (maxi + mini) / 2 |

```etapes Exercice du cours : arbre Ø50 (es = −0,010 ; ei = −0,029)
Cote maxi :: 50 + (−0,010) = 49,990 mm.
Cote mini :: 50 + (−0,029) = 49,971 mm.
IT :: −0,010 − (−0,029) = 0,019 mm.
Cote moyenne :: (49,990 + 49,971) / 2 = 49,9805 mm.
```

Même calcul pour l'alésage Ø30 (+0,052 / 0) : maxi 30,052 ; mini 30 ; IT 0,052 ; moyenne 30,026.

## Idée 2 · Les tolérances ISO

**16 H8** : 16 = cote nominale ; **H** = position (majuscule : alésage) ; **8** = **qualité**.

- la qualité (5 à 16 en mécanique) donne l'IT, lu dans un tableau en **µm** : pour 16 (colonne 10 à 18) et qualité 8, IT = 27 µm = 0,027 mm ;
- la position **H** commence à la ligne zéro : 16 H8 = 16 (+0,027 / 0) ;
- plus le numéro de qualité est **petit**, plus l'IT est **réduit** et plus la pièce **coûte cher**.

| Qualité | Usage |
|---|---|
| 5 et 6 | mécanique de précision |
| 7 et 8 | mécanique courante |
| 9 à 16 | mécanique grossière |

## Idée 3 · Les ajustements

Ajuster, c'est emboîter un arbre dans un alésage avec du **jeu** (mouvement possible) ou du **serrage** (assemblage fixe). Désignation : **Ø10 H7/f7** (alésage H7, arbre f7). Le cours utilise le **système à alésage normal H** : on garde H et on change la lettre de l'arbre.

| Ajustement | Nom | Type |
|---|---|---|
| H7/e8 | libre | avec jeu |
| H7/f7 | tournant | avec jeu |
| H7/g6 | glissant | avec jeu (guidage précis) |
| H7/h6 | centrage | jeu nul au mini |
| H7/m6 | serrage au maillet | incertain |
| H7/p6 | serrage à la presse | serré (transmet un effort) |
| H11/d11 | montage à la main, jeu important | avec jeu, peu coûteux |

```etapes Jeux d'un ajustement
Jeu maxi :: alésage maxi − arbre mini.
Jeu mini :: alésage mini − arbre maxi.
Nature :: les deux jeux positifs : avec jeu ; les deux négatifs : avec serrage ; signes différents : incertain.
Vérification :: IT du jeu = jeu maxi − jeu mini = IT arbre + IT alésage.
```

**12 F7/f7** (bielle/axe) : F7 = +0,016 / +0,034 ; f7 = −0,034 / −0,016. Jeu maxi = 0,034 + 0,034 = **0,068 mm** ; jeu mini = 0,016 + 0,016 = **0,032 mm** : ajustement **avec jeu**.

> [!attention] Pour **12 H6/p6** (piston/axe), la diapo écrit « jeu maxi = −0,029 ; jeu mini = −0,007 ». Avec H6 = 0 / +0,011 et p6 = +0,018 / +0,029, ses propres formules donnent jeu maxi = 0,011 − 0,018 = **−0,007 mm** et jeu mini = 0 − 0,029 = **−0,029 mm**. Les deux sont négatifs : ajustement **serré**, serrage maxi 0,029 mm. L'IT du jeu vaut bien 0,022 mm.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours d'A. Zine : ce qui suit s'appuie sur les diapos. En dessin, l'épreuve se fait au crayon et à la règle : un trait de mauvaise épaisseur ou une vue mal placée coûte autant qu'une erreur de calcul. Exercice type : à partir d'une cote tolérancée comme 30 H7/g6, calculer les cotes maxi, mini, l'intervalle de tolérance, puis le jeu maxi et le jeu mini.

```etapes
Cotes limites :: cote maxi = nominale + écart supérieur, cote mini = nominale + écart inférieur
Intervalle de tolérance :: IT = cote maxi − cote mini
Jeux :: jeu maxi = alésage maxi − arbre mini, jeu mini = alésage mini − arbre maxi
Nature :: jeu mini positif, ajustement avec jeu ; jeu maxi négatif, avec serrage ; sinon incertain
```

> [!astuce] Pour un ajustement H, l'écart inférieur de l'alésage vaut toujours 0 : l'alésage mini est la cote nominale. Cela fait gagner une ligne de calcul.

> [!attention] Ce qui coûte des points : confondre minuscules (arbre) et majuscules (alésage), et inverser les cotes dans le calcul des jeux.

## S'exercer

```exercice Exercices types
? IT (mm) de l'arbre Ø50 (−0,050 / −0,089) ?
reponse: 0.039 ~0.0005
= −0,050 − (−0,089).

? Cote moyenne (mm) de cet arbre ?
reponse: 49.9305 ~0.0001
= (49,950 + 49,911) / 2.

? Cote maxi (mm) de 16 H8 ?
reponse: 16.027 ~0.0005
= 16 + 0,027.

? Jeu maxi (mm) de 12 F7/f7 ?
reponse: 0.068 ~0.0005
= 0,034 − (−0,034).

? Jeu mini (mm) de 12 H6/p6 ?
reponse: -0.029 ~0.0005
= 0 − 0,029 : serrage maxi 0,029 mm.
```

## Flashcards

```cartes
IT :: es − ei (arbre) ou ES − EI (alésage).
Cote maxi d'un arbre :: CN + es.
Minuscule / majuscule :: arbre / alésage.
16 H8 :: cote nominale 16, position H, qualité 8.
Position H :: l'IT commence à la ligne zéro (EI = 0).
Jeu maxi :: alésage maxi − arbre mini.
Jeu mini :: alésage mini − arbre maxi.
H7/p6 :: serrage à la presse (transmet un effort).
H7/g6 :: glissant (guidage précis).
```

## QCM du chapitre

```qcm
? L'intervalle de tolérance d'un arbre vaut…
+ es − ei
- es + ei
- CN − ei
= Différence des écarts.

? Dans « Ø10 g6 », la lettre minuscule indique…
- un alésage
+ un arbre
- une qualité
= Minuscule = arbre.

? Dans « 16 H8 », le chiffre 8 est…
- la position
+ la qualité
- l'écart supérieur
= Il fixe l'IT.

? Plus la qualité est petite, plus…
+ l'IT est réduit et la pièce coûteuse
- l'IT est grand
- la pièce est bon marché
= Précision accrue.

? Les qualités 7 et 8 correspondent à…
- la mécanique de précision
+ la mécanique courante
- la mécanique grossière
= Tableau du cours.

? Le jeu maxi se calcule par…
+ alésage maxi − arbre mini
- alésage mini − arbre maxi
- arbre maxi − alésage mini
= Le plus grand espace possible.

? Si le jeu maxi et le jeu mini sont négatifs, l'ajustement est…
- avec jeu
+ avec serrage
- incertain
= L'arbre est toujours plus gros.

? Pour des pièces qui doivent transmettre un effort, on choisit…
- H7/g6
+ H7/p6
- H11/d11
= Serrage à la presse.

? Pour un guidage précis, on choisit…
+ H7/g6
- H7/p6
- H7/m6
= Glissant.

? La cote moyenne vaut…
+ (cote maxi + cote mini) / 2
- cote maxi − cote mini
- CN + IT
= Milieu de la fourchette.
```
