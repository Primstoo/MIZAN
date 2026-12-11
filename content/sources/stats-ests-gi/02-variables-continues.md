---
id: variables-continues
titre: Variables continues · classes, histogramme et densités, courbe cumulative, interpolation
seance: Cours « Statistiques descriptives » (variables quantitatives continues) · TD 1, exercices 3 et 5 · sujets « prix des pièces » et « revenus »
importance: 5
---

## Avant de commencer

Il faut savoir lire un tableau d'effectifs cumulés (chapitre 1) et la notation des intervalles $[a ; b[$.

```exercice Vérifie ton prérequis
? Quelle est l'amplitude de la classe [300 ; 450[ ?
reponse: 150
= Borne supérieure moins borne inférieure.
```

## Comment aborder ce chapitre

> [!astuce] **Dans un histogramme, c'est la surface qui compte.** L'œil compare des aires : chaque rectangle doit avoir une **aire** proportionnelle à son effectif. Si les classes n'ont pas la même largeur, on corrige la hauteur.

> [!piege] Tracer les rectangles à la hauteur $n_i$ quand les amplitudes sont inégales. Dans l'examen 2022-2023 (revenus) et 2023-2024 (prix), les classes ont des largeurs différentes : il faut les **effectifs rectifiés** $n_i / a_i$.

À la fin, tu sais tracer un histogramme juste et calculer « combien d'individus en dessous de x » par interpolation.

## Idée 1 · Classes, amplitude, centre

Pour la classe $[e_i ; e_{i+1}[$ :

- amplitude $a_i = e_{i+1} - e_i$ ;
- centre $c_i = \dfrac{e_i + e_{i+1}}{2}$ (il remplace la classe dans les calculs de moyenne) ;
- densité (effectif rectifié) $d_i = n_i / a_i$.

> [!retenir] Hypothèse du cours : à l'intérieur d'une classe, les observations sont réparties **uniformément**.

## Idée 2 · L'histogramme avec des amplitudes inégales

```etapes Prix de 100 pièces vendues (examen 2023-2024 et CC SIR1)
Amplitudes :: [200;300[ : 100 ; [300;450[ : 150 ; [450;550[ : 100 ; [550;600[ : 50 ; [600;800[ : 200.
Effectifs :: 15, 35, 25, 10, 15.
Densités nᵢ/aᵢ :: 0,15 ; 0,233 ; 0,25 ; 0,20 ; 0,075.
Hauteurs :: on trace les rectangles à ces hauteurs. La plus haute barre est [450;550[, alors que l'effectif le plus grand est [300;450[ (35) !
```

```html
<svg viewBox="0 0 380 180" role="img" aria-label="Histogramme des prix avec densités : la classe 450 à 550 est la plus haute" style="max-width:380px;width:100%">
  <g fill="none" stroke="currentColor">
    <line x1="20" y1="160" x2="370" y2="160"/>
    <rect x="30" y="100" width="50" height="60"/>
    <rect x="80" y="67" width="75" height="93"/>
    <rect x="155" y="60" width="50" height="100" stroke="#D9824F" stroke-width="2"/>
    <rect x="205" y="80" width="25" height="80"/>
    <rect x="230" y="130" width="100" height="30"/>
  </g>
  <g font-size="11" fill="currentColor" text-anchor="middle">
    <text x="30" y="174">200</text><text x="80" y="174">300</text><text x="155" y="174">450</text><text x="205" y="174">550</text><text x="232" y="174">600</text><text x="330" y="174">800</text>
    <text x="180" y="52" fill="#D9824F">0,25</text>
  </g>
</svg>
```

Corrigé du TD, exercice 3 (salaires horaires) :

| Classe | $n_i$ | $a_i$ | $n_i/a_i$ | $N_i$ |
|---|---|---|---|---|
| [12,85 ; 13[ | 210 | 0,15 | 1400 | 210 |
| [13 ; 13,25[ | 184 | 0,25 | 736 | 394 |
| [13,25 ; 13,75[ | 116 | 0,5 | 232 | 510 |
| [13,75 ; 14[ | 92 | 0,25 | 368 | 602 |
| [14 ; 15[ | 76 | 1 | 76 | 678 |

```python
import numpy as np
bornes = np.array([12.85, 13.00, 13.25, 13.75, 14.00, 15.00])
n = np.array([210, 184, 116, 92, 76])
a = np.diff(bornes)
print("amplitudes :", np.round(a, 2))
print("densités :", np.round(n / a, 1))
print("cumulés :", np.cumsum(n), "total", n.sum())
```

```sortie
amplitudes : [0.15 0.25 0.5  0.25 1.  ]
densités : [1400.  736.  232.  368.   76.]
cumulés : [210 394 510 602 678] total 678
```

Réponses : au moins 13,25 DH : $116 + 92 + 76 = 284$ ouvriers ; au plus 13 DH : 210 ouvriers.

> [!attention] Le polygone des effectifs relie les milieux des **sommets** des rectangles de l'histogramme (avec les densités si les classes sont inégales), et on le ferme sur l'axe aux deux bouts.

## Idée 3 · Courbe cumulative et interpolation linéaire

La courbe cumulative croissante relie les points $(e_{i+1} ; F_i)$ par des segments (on suppose la répartition uniforme dans chaque classe).

```etapes Exemple du cours : proportion d'augmentations inférieures à 17 €
Repérer la classe :: 17 est dans [10 ; 20[ ; F(10) = 0,920 et F(20) = 0,963.
Règle de trois :: (17 − 10) / (20 − 10) = (p − 0,920) / (0,963 − 0,920).
Calcul :: p = 0,920 + 0,7 × 0,043 = 0,950, soit environ 95 %.
```

$$F(x) = F(e_i) + \frac{x - e_i}{e_{i+1} - e_i}\,\big(F(e_{i+1}) - F(e_i)\big)$$

> [!retenir] Pour une variable continue, « inférieur » ou « inférieur ou égal » donnent la même chose : aucune observation ne tombe exactement sur une borne.

## Ce qui tombe à l'examen

> [!prof] Les examens de statistique descriptive de l'EST Salé (2022-2023, 2023-2024) et le CC SIR1 suivent le même schéma en 1 h 30 : une série, souvent classée en amplitudes inégales, puis une suite de questions (tableau, graphique, tendance centrale, dispersion, forme). Les points se gagnent sur le tableau de calcul et les justifications. Les deux sujets 2022-2023 et 2023-2024 ont des classes d'amplitudes inégales : l'histogramme est la question où la promo perd le plus de points.

```etapes
Amplitudes :: calculer $a_i$ pour chaque classe
Densités :: $d_i = \frac{n_i}{a_i}$, ou effectifs rectifiés si le sujet le demande
Histogramme :: hauteur des rectangles égale à la densité, aire égale à l'effectif
Courbe cumulative :: points (borne supérieure, effectif cumulé), reliés par des segments
```

> [!astuce] Avant de tracer, regarde si les amplitudes sont toutes égales. Si oui, tu peux utiliser $n_i$ ; sinon, ajoute tout de suite une colonne $d_i$ dans ton tableau.

> [!attention] Ce qui coûte des points : rectangles à la hauteur $n_i$ avec des amplitudes inégales, et points de la courbe cumulative placés au centre des classes au lieu de la borne supérieure.

## S'exercer

```exercice Exercices types
? Prix : combien de pièces ont été vendues moins de 450 DH ?
reponse: 50
= 15 + 35.

? Prix : estimation du nombre de pièces vendues moins de 500 DH (interpolation) ?
reponse: 62.5 ~0.1
= 50 + 25 × (500 − 450)/100 = 62,5.

? TD ex. 5 (appels 26, 16, 10, 0, 2, 2) : nombre total d'appels ?
reponse: 56
= Somme.

? TD ex. 5 : proportion d'appels d'au plus 10 minutes (en décimal) ?
reponse: 0.75 ~0.005
= (26 + 16) / 56 = 0,75.

? Revenus 2022-2023 : densité de la classe [18 ; 30[ (13 familles) ? (arrondir au centième)
reponse: 1.08 ~0.01
= 13 / 12.
```

## Flashcards

```cartes
Amplitude :: aᵢ = borne sup − borne inf.
Densité (effectif rectifié) :: nᵢ / aᵢ, hauteur du rectangle quand les classes sont inégales.
Centre de classe :: (eᵢ + eᵢ₊₁) / 2.
Histogramme :: l'aire de chaque rectangle est proportionnelle à l'effectif.
Courbe cumulative continue :: points (borne supérieure ; Fᵢ) reliés par des segments.
Interpolation linéaire :: règle de trois à l'intérieur de la classe.
Hypothèse du cours :: répartition uniforme dans chaque classe.
```

## QCM du chapitre

```qcm
? Avec des classes d'amplitudes inégales, la hauteur d'un rectangle est…
- l'effectif nᵢ
+ l'effectif divisé par l'amplitude
- la fréquence cumulée
= Effectif rectifié.

? Le centre de [300 ; 450[ est…
- 350
+ 375
- 450
= (300 + 450) / 2.

? Dans la série des prix, la plus haute barre de l'histogramme est…
- [300 ; 450[
+ [450 ; 550[
- [600 ; 800[
= Densité 0,25 contre 0,233.

? La courbe cumulative croissante d'une série classée passe par…
+ (borne supérieure de la classe ; Fᵢ)
- (centre de la classe ; Fᵢ)
- (borne inférieure ; fᵢ)
= Fᵢ est atteint à la fin de la classe.

? Dans un histogramme, ce qui est proportionnel à l'effectif est…
- la hauteur
+ l'aire
- la largeur
= Ce que l'œil voit.

? TD ex. 3 : combien d'ouvriers touchent au plus 13 DH ?
+ 210
- 394
- 184
= Première classe.

? Le nombre total d'ouvriers du TD ex. 3 est…
- 578
+ 678
- 700
= 210 + 184 + 116 + 92 + 76.

? Pour estimer F(17) dans [10 ; 20[, on utilise…
- la moyenne arithmétique de la série
+ une interpolation linéaire
- le mode de la classe voisine
= Règle de trois.

? La densité de [550 ; 600[ (10 pièces) est…
- 10
+ 0,2
- 0,05
= 10 / 50.

? Le polygone des effectifs relie…
+ les milieux des sommets des rectangles
- les bornes inférieures de chaque classe
- les effectifs cumulés de chaque classe
= Puis on le ferme sur l'axe.
```
