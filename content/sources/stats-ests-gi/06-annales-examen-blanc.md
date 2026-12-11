---
id: annales-examen-blanc
titre: Annales corrigées et examen blanc · sujets 2022-2023, 2023-2024 et CC SIR1
seance: Examen 2022-2023, examen 2023-2024 (DUT GI1 et SIR1), contrôle continu SIR1 2022-2023
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 4.

```exercice Vérifie ton prérequis
? Combien d'exercices dans chaque sujet d'examen de 1 h 30 ?
reponse: 2
= Une série discrète (8 à 10 pts) et une série classée (10 à 12 pts).
```

## Comment aborder ce chapitre

> [!astuce] **Les sujets se ressemblent tous.** Exercice 1 : une série **discrète** (type, tableau, bâtons, moyenne, écart-type, CV, médiane). Exercice 2 : une série **classée** (cumulés, histogramme, mode, médiane, moyenne, écart-type, quartiles). Prépare un tableau de calcul unique avec les colonnes $x_i$ (ou centre), $n_i$, $f_i$, $N_i$, $F_i$, $n_ix_i$, $n_ix_i^2$ : tout en sort.

> [!piege] Les classes des sujets sont **d'amplitudes inégales** (revenus : 12 et 6 ; prix : 50 à 200). Histogramme et mode doivent utiliser les densités.

À la fin, tu as refait les trois sujets et tu connais les réponses exactes.

## Idée 1 · Le tableau de calcul unique

| $c_i$ | $n_i$ | $f_i$ | $N_i$ | $F_i$ | $n_ic_i$ | $n_ic_i^2$ |
|---|---|---|---|---|---|---|
| 250 | 15 | 0,15 | 15 | 0,15 | 3 750 | 937 500 |
| 375 | 35 | 0,35 | 50 | 0,50 | 13 125 | 4 921 875 |
| 500 | 25 | 0,25 | 75 | 0,75 | 12 500 | 6 250 000 |
| 575 | 10 | 0,10 | 85 | 0,85 | 5 750 | 3 306 250 |
| 700 | 15 | 0,15 | 100 | 1 | 10 500 | 7 350 000 |
| **total** | 100 | 1 | | | 45 625 | 22 765 625 |

Moyenne $= 45\,625/100 = 456{,}25$ ; $V = 227\,656{,}25 - 456{,}25^2 = 19\,492{,}19$ ; $\sigma \approx 139{,}61$ DH.

## Idée 2 · Examen 2022-2023

```etapes Exercice 1 · pièces par appartement (48, 72, 96, 64, 39, 25, 3)
Type :: quantitative discrète ; n = 347 appartements.
Tableau :: f = 0,138 ; 0,207 ; 0,277 ; 0,184 ; 0,112 ; 0,072 ; 0,009. N = 48, 120, 216, 280, 319, 344, 347.
Moyenne et écart-type :: x̄ ≈ 3,18 pièces ; V ≈ 2,151 ; σ ≈ 1,47.
Coefficient de variation :: CV ≈ 46,2 % : série assez dispersée.
Médiane :: F(2) = 0,346 < 0,5 < F(3) = 0,622 : Me = 3 pièces ; la moitié des appartements ont au plus 3 pièces.
```

```etapes Exercice 2 · revenus annuels (milliers de DH), 430 familles
Caractéristiques :: population = familles du quartier ; individu = une famille ; caractère = revenu annuel ; quantitatif continu ; modalités = 6 classes.
Moyenne :: centres 24, 33, 39, 48, 57, 63 ; x̄ ≈ 43,12 soit environ 43 120 DH.
Histogramme :: amplitudes 12, 6, 6, 12, 6, 6 → densités 1,08 ; 36,5 ; 3,33 ; 3,83 ; 8,33 ; 13,67.
Mode :: classe modale [30 ; 36[ ; Mo = 30 + 6 × 35,42/(35,42 + 33,17) ≈ 33,10.
Médiane :: classe [30 ; 36[ ; Me ≈ 35,53 : la moitié des familles gagnent moins de 35 530 DH.
Symétrie :: Mo (33,10) < Me (35,53) < x̄ (43,12) : asymétrique, étalée à droite. Prévisible : la moitié des familles sont serrées dans [30 ; 36[ et une grosse dernière classe (82 familles) tire la moyenne.
```

> [!attention] La série des revenus a en fait **deux pics** de densité ([30 ; 36[ et [60 ; 66[) : elle est bimodale. Le sujet attend la classe modale principale ; signaler le second pic est un plus.

## Idée 3 · Examen 2023-2024 et CC SIR1

```etapes Ménages (1000, nombre de pièces 1 à 5)
Type :: quantitative discrète.
Tableau :: voir chapitre 1 (fréquences, N croissants 127 → 1000, N décroissants 1000 → 138).
Paramètres :: x̄ = 2,915 ; σ ≈ 1,221 ; CV ≈ 41,9 %.
Médiane :: Me = 3 (F(2) = 0,400, F(3) = 0,696).
```

```etapes Prix de 100 pièces (examen 2023-2024, exercice 2, et CC SIR1, exercice 1)
Cumulés :: N = 15, 50, 75, 85, 100 ; F = 0,15 ; 0,50 ; 0,75 ; 0,85 ; 1.
Mode :: 475 DH (densités, classe [450 ; 550[).
Médiane :: 450 DH (F(450) = 0,5 exactement).
Moyenne et écart-type :: 456,25 DH ; σ ≈ 139,61 DH ; CV ≈ 30,6 %.
Quartiles :: Q₁ ≈ 342,86 ; Q₂ = 450 ; Q₃ = 550 DH. 25 % des pièces coûtent moins de 343 DH, 25 % plus de 550 DH.
```

```etapes Voitures au péage (CC SIR1, 100 périodes de 5 min)
Fréquences :: 0,02 ; 0,08 ; 0,14 ; 0,20 ; 0,19 ; 0,15 ; 0,09 ; 0,06 ; 0,02 ; 0,03 ; 0,01 ; 0,01.
Moyenne et écart-type :: x̄ = 5,07 voitures ; σ ≈ 2,18.
Médiane :: F(4) = 0,44, F(5) = 0,63 : Me = 5.
Interprétation :: dans la moitié des périodes de 5 minutes, au plus 5 voitures se présentent.
```

Vérification par programme des séries classées (moyenne, σ, Q₁, Me, Q₃, Mo) :

```python
import numpy as np
def classee(bornes, n):
    b, n = np.array(bornes, float), np.array(n, float)
    a, c = np.diff(b), (b[:-1] + b[1:]) / 2
    F = np.concatenate([[0], np.cumsum(n) / n.sum()])
    def q(p):
        i = np.searchsorted(F, p) - 1
        return b[i] + a[i] * (p - F[i]) / (F[i + 1] - F[i])
    m = (n * c).sum() / n.sum()
    s = ((n * c**2).sum() / n.sum() - m**2) ** 0.5
    d = n / a
    k = d.argmax()
    d1 = d[k] - (d[k - 1] if k > 0 else 0)
    d2 = d[k] - (d[k + 1] if k + 1 < len(d) else 0)
    mo = b[k] + a[k] * d1 / (d1 + d2)
    return [round(float(t), 2) for t in (m, s, q(0.25), q(0.5), q(0.75), mo)]
print("revenus :", classee([18, 30, 36, 42, 54, 60, 66], [13, 219, 20, 46, 50, 82]))
print("prix :", classee([200, 300, 450, 550, 600, 800], [15, 35, 25, 10, 15]))
print("trajets :", classee([0, 10, 20, 40, 60], [8, 24, 32, 16]))
```

```sortie
revenus : [43.12, 12.82, 32.59, 35.53, 56.94, 33.1]
prix : [456.25, 139.61, 342.86, 450.0, 550.0, 475.0]
trajets : [27.0, 14.18, 15.0, 25.0, 37.5, 16.67]
```

## Idée 4 · Examen blanc (1 h 30, sur 20)

**Exercice 1 (8 pts).** On a relevé le nombre d'enfants de 200 familles : 0 enfant : 30 ; 1 : 50 ; 2 : 60 ; 3 : 40 ; 4 : 20.
1. Type de variable ? 2. Tableau statistique (fréquences, cumulés croissants et décroissants). 3. Moyenne, écart-type, CV. 4. Médiane et interprétation.

**Exercice 2 (12 pts).** Durée de trajet (min) de 80 étudiants : [0 ; 10[ : 8 ; [10 ; 20[ : 24 ; [20 ; 40[ : 32 ; [40 ; 60[ : 16.
1. Histogramme (attention aux amplitudes). 2. Mode par le calcul. 3. Médiane. 4. Moyenne et écart-type. 5. Q₁ et Q₃. 6. Symétrie ?

## Idée 5 · Corrigé de l'examen blanc

```etapes Exercice 1 · enfants par famille
Type :: quantitative discrète, n = 200.
Tableau :: f = 0,15 ; 0,25 ; 0,30 ; 0,20 ; 0,10. N = 30, 80, 140, 180, 200. N' = 200, 170, 120, 60, 20.
Moyenne :: Σnᵢxᵢ = 0 + 50 + 120 + 120 + 80 = 370 ; x̄ = 1,85 enfant.
Écart-type :: Σnᵢxᵢ² = 50 + 240 + 360 + 320 = 970 ; V = 4,85 − 1,85² = 1,4275 ; σ ≈ 1,19 ; CV ≈ 64,6 %.
Médiane :: F(1) = 0,40, F(2) = 0,70 : Me = 2 enfants.
```

```etapes Exercice 2 · trajets
Densités :: 8/10 = 0,8 ; 24/10 = 2,4 ; 32/20 = 1,6 ; 16/20 = 0,8. La classe [20 ; 40[ a le plus grand effectif mais pas la plus grande densité.
Mode :: classe [10 ; 20[ ; Δ₁ = 2,4 − 0,8 = 1,6 ; Δ₂ = 2,4 − 1,6 = 0,8 ; Mo = 10 + 10 × 1,6/2,4 ≈ 16,67 min.
Médiane :: F(20) = 0,4, F(40) = 0,8 ; Me = 20 + 20 × 0,1/0,4 = 25 min.
Moyenne et écart-type :: centres 5, 15, 30, 50 ; x̄ = 2160/80 = 27 min ; σ ≈ 14,18 min.
Quartiles :: Q₁ = 10 + 10 × 0,15/0,3 = 15 min ; Q₃ = 20 + 20 × 0,35/0,4 = 37,5 min.
Symétrie :: Mo (16,67) < Me (25) < x̄ (27) : étalée à droite.
```

## Ce qui tombe à l'examen

> [!prof] Les examens de statistique descriptive de l'EST Salé (2022-2023, 2023-2024) et le CC SIR1 suivent le même schéma en 1 h 30 : une série, souvent classée en amplitudes inégales, puis une suite de questions (tableau, graphique, tendance centrale, dispersion, forme). Les points se gagnent sur le tableau de calcul et les justifications. Refais l'examen blanc en 1 h 30 avec ta calculatrice, puis note-toi avec le barème.

```etapes
Tableau unique :: une seule grande table avec $a_i$, $d_i$, $c_i$, $n_i c_i$, $n_i c_i^2$ et les cumulés
Graphiques :: histogramme et courbe cumulative, avec titres et unités
Indicateurs :: mode, médiane, quartiles, moyenne, écart-type, CV
Conclusion :: une phrase sur la forme de la série
```

> [!astuce] Le tableau unique te fait gagner 20 minutes : chaque question suivante n'est plus qu'une lecture dans une colonne.

> [!attention] Ce qui coûte des points : des graphiques sans titre, sans unités ou sans échelle, et des résultats sans phrase d'interprétation.

## S'exercer

```exercice Exercices types
? Examen 2022-2023 : moyenne du nombre de pièces (arrondie au centième) ?
reponse: 3.18 ~0.01
= 1102 / 347.

? Revenus : moyenne en milliers de DH (au centième) ?
reponse: 43.12 ~0.01
= Avec les centres des classes.

? CC SIR1 : Q₁ des voitures au péage ?
reponse: 4
= F(3) = 0,24 < 0,25 ≤ F(4) = 0,44.

? CC SIR1 : Q₃ des voitures ?
reponse: 6
= F(5) = 0,63 < 0,75 ≤ F(6) = 0,78.

? Examen blanc : médiane des trajets (min) ?
reponse: 25
= Interpolation dans [20 ; 40[.

? Examen blanc : moyenne des enfants par famille ?
reponse: 1.85 ~0.01
= 370 / 200.
```

## Flashcards

```cartes
Plan type d'un sujet :: ex. 1 série discrète, ex. 2 série classée.
Mode des prix :: 475 DH (densités).
Médiane des prix :: 450 DH (F = 0,5 pile).
Moyenne / σ des prix :: 456,25 DH / 139,61 DH.
Revenus 2022-2023 :: Mo ≈ 33,10 < Me ≈ 35,53 < x̄ ≈ 43,12 → étalée à droite.
Voitures au péage :: x̄ = 5,07 ; σ ≈ 2,18 ; Me = 5.
Ménages 2023-2024 :: x̄ = 2,915 ; σ ≈ 1,22 ; Me = 3.
```

## QCM du chapitre

```qcm
? Dans l'examen 2023-2024, la classe modale des prix est…
- [300 ; 450[
+ [450 ; 550[
- [200 ; 300[
= Plus grande densité.

? L'écart-type des voitures au péage est environ…
- 4,77
+ 2,18
- 5,07
= √4,765.

? Le CV des pièces par appartement (2022-2023) est environ…
+ 46 %
- 21 %
- 3,2 %
= 1,47 / 3,18.

? La médiane des revenus est environ…
- 33,10
+ 35,53
- 43,12
= Interpolation dans [30 ; 36[.

? La série des revenus est…
- symétrique
+ étalée à droite
- étalée à gauche
= Mo < Me < x̄.

? Effectif total des appartements (2022-2023) ?
- 300
+ 347
- 350
= Somme des effectifs.

? La médiane des ménages (2023-2024) est…
- 2
+ 3
- 2,915
= F franchit 0,5 à 3.

? Dans l'examen blanc, le mode des trajets est environ…
- 30 min
+ 16,67 min
- 25 min
= Classe [10 ; 20[ par les densités.

? La variance des prix vaut environ…
- 139,61
+ 19 492
- 456,25
= σ².

? Q₃ des prix est…
+ 550 DH
- 600 DH
- 500 DH
= F(550) = 0,75 pile.
```
