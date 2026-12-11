---
id: position-dispersion
titre: Position et dispersion · quartiles, étendue, variance, écart-type, coefficient de variation
seance: Cours « Paramètres statistiques » (position, dispersion, propriétés) · sujets 2022-2023, 2023-2024 et CC SIR1
importance: 5
---

## Avant de commencer

Il faut savoir calculer une moyenne pondérée $\bar x = \frac1n \sum n_i x_i$ (chapitre 3).

```exercice Vérifie ton prérequis
? Moyenne de la série 2 (3 fois) et 6 (1 fois) ?
reponse: 3
= (6 + 6) / 4 = 3.
```

## Comment aborder ce chapitre

> [!astuce] **La moyenne dit « où », l'écart-type dit « à quel point ça s'éparpille ».** Deux classes peuvent avoir 12 de moyenne : l'une avec toutes les notes entre 11 et 13, l'autre entre 4 et 20. Seule la dispersion les distingue.

> [!piege] Écrire $V = \bar x^2 - \overline{x^2}$. C'est l'inverse : **moyenne des carrés moins carré de la moyenne**. Une variance négative est le signe de l'erreur.

À la fin, tu calcules variance, écart-type, coefficient de variation et quartiles, et tu les interprètes en une phrase.

## Idée 1 · Les quartiles

$Q_1$, $Q_2 = M_e$, $Q_3$ coupent la population en quatre parts de 25 %. On les obtient **comme la médiane**, avec 0,25 et 0,75 au lieu de 0,5.

```etapes Quartiles des prix (CC SIR1)
F aux bornes :: F(300) = 0,15 ; F(450) = 0,50 ; F(550) = 0,75 ; F(600) = 0,85.
Q₁ :: 0,25 est dans [300 ; 450[ : Q₁ = 300 + 150 × (0,25 − 0,15)/(0,50 − 0,15) ≈ 342,86 DH.
Q₂ :: F(450) = 0,5 pile : Q₂ = Me = 450 DH.
Q₃ :: F(550) = 0,75 pile : Q₃ = 550 DH.
Interprétation :: 25 % des pièces coûtent moins de 342,86 DH, la moitié moins de 450 DH, 75 % moins de 550 DH.
```

Déciles $D_1 \dots D_9$ (10 parts) et centiles (100 parts) se calculent pareil.

## Idée 2 · Étendue et intervalle interquartile

- Étendue : $R = x_{max} - x_{min}$ (sensible aux valeurs extrêmes).
- Intervalle interquartile : $IQ = Q_3 - Q_1$, il contient les 50 % centraux. Prix : $550 - 342{,}86 \approx 207{,}14$ DH.

## Idée 3 · Variance et écart-type

$$V = \frac1n \sum n_i (x_i - \bar x)^2 = \frac1n \sum n_i x_i^2 - \bar x^2 \qquad \sigma = \sqrt V$$

```etapes Écart-type des 1000 ménages (examen 2023-2024)
Somme des nᵢxᵢ² :: 127 × 1 + 273 × 4 + 296 × 9 + 166 × 16 + 138 × 25 = 9989.
Moyenne des carrés :: 9989 / 1000 = 9,989.
Variance :: V = 9,989 − 2,915² = 9,989 − 8,497 = 1,492.
Écart-type :: σ = √1,492 ≈ 1,221 pièce.
```

```python
import numpy as np
def resume(x, n):
    x, n = np.array(x, float), np.array(n, float)
    m = (n * x).sum() / n.sum()
    v = (n * x**2).sum() / n.sum() - m**2
    return [round(float(t), 4) for t in (m, v, v**0.5, v**0.5 / m)]
print("ménages :", resume([1, 2, 3, 4, 5], [127, 273, 296, 166, 138]))
print("pièces 2022 :", resume(range(1, 8), [48, 72, 96, 64, 39, 25, 3]))
print("prix :", resume([250, 375, 500, 575, 700], [15, 35, 25, 10, 15]))
print("voitures :", resume(range(1, 13), [2, 8, 14, 20, 19, 15, 9, 6, 2, 3, 1, 1]))
```

```sortie
ménages : [2.915, 1.4918, 1.2214, 0.419]
pièces 2022 : [3.1758, 2.1507, 1.4665, 0.4618]
prix : [456.25, 19492.1875, 139.6144, 0.306]
voitures : [5.07, 4.7651, 2.1829, 0.4306]
```

(Dans l'ordre : moyenne, variance, écart-type, coefficient de variation.)

> [!attention] Le cours divise par **n** (variance de la série observée). Les calculatrices et Excel proposent aussi la division par n − 1 (« écart-type d'échantillon ») : à l'examen, utilise **n**, comme le cours. En Python, `numpy.std` divise par n par défaut, `pandas.Series.std` par n − 1.

## Idée 4 · Coefficient de variation

$$CV = \frac{\sigma}{\bar x}$$

Sans unité, il permet de comparer des séries d'unités différentes. Ménages : $CV \approx 41{,}9\,\%$ ; prix : $CV \approx 30{,}6\,\%$, les prix sont relativement moins dispersés que le nombre de pièces.

> [!retenir] Règle pratique souvent admise : CV < 15 % série homogène, au-delà de 30 % série très dispersée (repère indicatif, non donné dans le cours).

## Idée 5 · Propriétés

| Transformation | Moyenne | Variance | Écart-type |
|---|---|---|---|
| $y = ax + b$ | $a\bar x + b$ | $a^2 V(x)$ | $\lvert a\rvert\,\sigma(x)$ |

Variance de deux populations réunies : **moyenne des variances + variance des moyennes**
$$V = \frac1n\sum n_i V_i + \frac1n \sum n_i (\bar x_i - \bar x)^2$$

## Ce qui tombe à l'examen

> [!prof] Les examens de statistique descriptive de l'EST Salé (2022-2023, 2023-2024) et le CC SIR1 suivent le même schéma en 1 h 30 : une série, souvent classée en amplitudes inégales, puis une suite de questions (tableau, graphique, tendance centrale, dispersion, forme). Les points se gagnent sur le tableau de calcul et les justifications. Quartiles, variance, écart-type et coefficient de variation se calculent dans le même tableau que la moyenne : prévois la colonne $n_i c_i^2$ dès le début.

```etapes
Quartiles :: comme la médiane, avec $\frac N4$ et $\frac{3N}4$
Variance :: $V = \frac1N\sum n_i c_i^2 - \bar x^2$
Écart-type :: $\sigma = \sqrt V$, avec l'unité de la variable
Coefficient de variation :: $CV = \frac{\sigma}{\bar x}$, en pourcentage, pour comparer deux séries
```

> [!astuce] Une variance négative ou un écart-type plus grand que l'étendue signale une erreur de calcul. Vérifie avant de passer à la suite.

> [!attention] Ce qui coûte des points : écrire $V = \bar x^2 - \overline{x^2}$ (c'est l'inverse), et donner un écart-type sans unité.

## S'exercer

```exercice Exercices types
? Prix : écart-type arrondi à l'unité (DH) ?
reponse: 140 ~1
= σ = √19 492,19 ≈ 139,6.

? Prix : Q₃ en DH ?
reponse: 550
= F(550) = 0,75 exactement.

? Voitures au péage : moyenne ?
reponse: 5.07 ~0.01
= 507 / 100.

? Si on convertit des notes par y = 2x + 1, par combien est multipliée la variance ?
reponse: 4
= a² = 4 ; le + 1 ne change rien.

? Série 2, 4, 6 (une fois chacun) : variance ?
reponse: 2.6667 ~0.001
= Moyenne 4 ; (4 + 0 + 4)/3 = 8/3.
```

## Flashcards

```cartes
Variance :: moyenne des carrés − carré de la moyenne.
Écart-type :: racine carrée de la variance, même unité que x.
Coefficient de variation :: σ / x̄, sans unité.
Quartiles :: comme la médiane avec 0,25 et 0,75.
Intervalle interquartile :: Q₃ − Q₁, les 50 % centraux.
y = ax + b :: V(y) = a² V(x), σ(y) = |a| σ(x).
Deux populations :: variance = moyenne des variances + variance des moyennes.
Division du cours :: par n (pas n − 1).
```

## QCM du chapitre

```qcm
? La variance vaut…
+ moyenne des carrés − carré de la moyenne
- carré de la moyenne − moyenne des carrés
- moyenne des écarts
= Toujours positive ou nulle.

? L'écart-type des 1000 ménages est environ…
- 1,49
+ 1,22
- 2,92
= √1,492.

? Q₁ des prix est environ…
+ 342,86 DH
- 300 DH
- 375 DH
= Interpolation dans [300 ; 450[.

? L'intervalle interquartile contient…
- 25 % des observations
+ 50 % des observations
- 75 % des observations
= Entre Q₁ et Q₃.

? Si on ajoute 5 à toutes les valeurs, l'écart-type…
+ ne change pas
- augmente de 5
- est multiplié par 5
= Une translation ne disperse pas.

? Le coefficient de variation sert à…
- calculer la médiane d'une série classée
+ comparer des dispersions de séries différentes
- trouver le mode d'une série discrète
= Sans unité.

? Q₂ est aussi…
- le mode
+ la médiane
- la moyenne
= Il coupe en deux moitiés.

? Une variance négative indique…
+ une erreur de calcul
- une série étalée à gauche
- une série symétrique
= V ≥ 0 toujours.

? L'étendue est…
- Q₃ − Q₁
+ xmax − xmin
- σ / x̄
= Sensible aux extrêmes.

? Le coefficient de variation des prix est environ…
- 13 %
+ 31 %
- 46 %
= 139,6 / 456,25.
```
