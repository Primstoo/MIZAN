---
id: tendance-centrale
titre: Tendance centrale · mode, médiane, moyenne (arithmétique, géométrique, harmonique), symétrie
seance: Cours « Paramètres statistiques » (tendance centrale) · sujets 2022-2023, 2023-2024 et CC SIR1
importance: 5
---

## Avant de commencer

Il faut savoir construire les fréquences cumulées $F_i$ (chapitres 1 et 2).

```exercice Vérifie ton prérequis
? Série 3, 4, 4, 5, 6, 8, 8, 9, 10 : quelle est la valeur du milieu ?
reponse: 6
= 9 valeurs : la 5e est au milieu.
```

## Comment aborder ce chapitre

> [!astuce] **Trois façons de dire « valeur typique ».** Le **mode** est la valeur la plus fréquente, la **médiane** coupe la population en deux moitiés, la **moyenne** est le point d'équilibre. Leur ordre te dit si la série est symétrique.

> [!piege] Prendre comme classe modale celle qui a le plus grand **effectif** alors que les amplitudes sont inégales. Il faut la plus grande **densité** $n_i/a_i$.

À la fin, tu calcules mode, médiane et moyenne d'une série discrète et d'une série classée, et tu conclus sur la symétrie.

## Idée 1 · Le mode

- Série discrète : valeur de plus grand effectif (examen 2023-2024 : 3 pièces, 296 ménages).
- Série classée : la **classe modale** a la plus grande densité. Le mode se calcule par :

$$M_o = e_i + a_i\,\frac{\Delta_1}{\Delta_1 + \Delta_2}$$

où $\Delta_1$ = densité de la classe modale − densité de la classe **précédente**, et $\Delta_2$ = densité de la classe modale − densité de la classe **suivante**.

```etapes Mode des prix (examen 2023-2024 et CC SIR1)
Densités :: 0,15 ; 0,233 ; **0,25** ; 0,20 ; 0,075 → classe modale [450 ; 550[.
Écarts :: Δ₁ = 0,25 − 0,233 = 0,0167 ; Δ₂ = 0,25 − 0,20 = 0,05.
Calcul :: Mo = 450 + 100 × 0,0167 / (0,0167 + 0,05) = 450 + 25 = 475 DH.
Graphiquement :: dans le rectangle modal, on trace les deux diagonales croisées vers les rectangles voisins ; l'abscisse du croisement est Mo.
```

> [!attention] Le cours ne donne que la « classe modale » ; la formule ci-dessus est celle attendue dans les sujets (« le mode, graphiquement et par le calcul »). Elle utilise les densités ; avec des amplitudes égales on peut prendre directement les effectifs.

## Idée 2 · La médiane

```etapes Série discrète (examen 2023-2024)
Fréquences cumulées :: F = 0,127 ; 0,400 ; 0,696 ; 0,862 ; 1.
Repère :: F dépasse 0,5 pour la première fois à x = 3.
Médiane :: Me = 3 pièces : au moins la moitié des ménages ont 3 pièces ou moins, et au moins la moitié 3 ou plus.
Cas particulier :: si F tombe exactement sur 0,5 en xᵢ, il y a un intervalle médian [xᵢ ; xᵢ₊₁] et on prend le milieu (exemple du cours : Me = 1,5).
```

Pour une série classée, on interpole dans la **classe médiane** (celle où $F$ franchit 0,5) :

$$M_e = e_i + a_i\,\frac{0{,}5 - F(e_i)}{F(e_{i+1}) - F(e_i)}$$

```etapes Revenus (examen 2022-2023, 430 familles, en milliers de DH)
Cumuls :: F(30) = 13/430 = 0,0302 ; F(36) = 232/430 = 0,5395.
Classe médiane :: [30 ; 36[.
Calcul :: Me = 30 + 6 × (0,5 − 0,0302) / (0,5395 − 0,0302) ≈ 35,53.
Interprétation :: la moitié des familles gagnent moins de 35 530 DH par an, l'autre moitié plus.
```

> [!retenir] Pour les prix (100 pièces), F(450) = 0,50 exactement : **Me = 450 DH** sans calcul.

## Idée 3 · La moyenne

$$\bar x = \frac{1}{n}\sum_{i=1}^{k} n_i x_i = \sum_{i=1}^{k} f_i x_i$$

Pour une série classée, $x_i$ = **centre** de la classe.

```python
import numpy as np
x = np.array([1, 2, 3, 4, 5])
n = np.array([127, 273, 296, 166, 138])
print("moyenne ménages :", (n * x).sum() / n.sum())
centres = np.array([250, 375, 500, 575, 700])
p = np.array([15, 35, 25, 10, 15])
print("moyenne prix :", (p * centres).sum() / p.sum())
```

```sortie
moyenne ménages : 2.915
moyenne prix : 456.25
```

Moyenne de deux populations : $\bar x = \dfrac{n_1\bar x_1 + n_2\bar x_2}{n_1 + n_2}$ (moyenne **pondérée** des moyennes, pas leur simple moyenne).

| Autre moyenne | Formule | Quand l'utiliser |
|---|---|---|
| géométrique | $G = \sqrt[n]{x_1^{n_1} \cdots x_k^{n_k}}$ | taux de croissance successifs |
| harmonique | $H = \dfrac{n}{\sum n_i / x_i}$ | rapports (km/h, pièces/heure) |

> [!retenir] Propriété : si $y = ax + b$, alors $\bar y = a\bar x + b$ (idem pour le mode et la médiane).

## Idée 4 · Symétrie

| Comparaison | Forme |
|---|---|
| $\bar x \approx M_e \approx M_o$ | symétrique |
| $M_o < M_e < \bar x$ | étalée à droite (asymétrie positive) |
| $\bar x < M_e < M_o$ | étalée à gauche (asymétrie négative) |

Revenus 2022-2023 : $M_o \approx 33{,}10 < M_e \approx 35{,}53 < \bar x \approx 43{,}12$ : série **asymétrique, étalée à droite**. On pouvait le prévoir : la classe [30 ; 36[ concentre la moitié des familles et quelques classes hautes (60 à 66) tirent la moyenne vers le haut.

## Ce qui tombe à l'examen

> [!prof] Les examens de statistique descriptive de l'EST Salé (2022-2023, 2023-2024) et le CC SIR1 suivent le même schéma en 1 h 30 : une série, souvent classée en amplitudes inégales, puis une suite de questions (tableau, graphique, tendance centrale, dispersion, forme). Les points se gagnent sur le tableau de calcul et les justifications. Mode, médiane et moyenne tombent à chaque sujet, souvent avec une question finale sur la symétrie de la série.

```etapes
Mode :: classe de plus forte densité, puis formule d'interpolation si on demande une valeur
Médiane :: repérer la classe où l'effectif cumulé atteint $\frac N2$, puis interpoler
Moyenne :: $\bar x = \frac{1}{N}\sum n_i c_i$, avec $c_i$ le centre de la classe
Symétrie :: comparer mode, médiane et moyenne
```

> [!astuce] La médiane se lit aussi sur la courbe cumulative : trace l'horizontale à $\frac N2$. Fais les deux (calcul et lecture) pour vérifier ton résultat.

> [!attention] Ce qui coûte des points : prendre la classe de plus grand effectif comme classe modale avec des amplitudes inégales, et calculer la moyenne avec les bornes au lieu des centres.

## S'exercer

```exercice Exercices types
? Moyenne des ménages (examen 2023-2024) ?
reponse: 2.915 ~0.001
= (127 + 546 + 888 + 664 + 690) / 1000.

? Médiane du nombre de pièces par appartement (examen 2022-2023 : 48, 72, 96, 64, 39, 25, 3) ?
reponse: 3
= F(2) = 0,346, F(3) = 0,622 : on franchit 0,5 à 3.

? Mode des prix (en DH) ?
reponse: 475
= Classe modale [450 ; 550[ par les densités.

? Médiane des voitures au péage (CC SIR1) ?
reponse: 5
= F(4) = 0,44, F(5) = 0,63.

? Deux groupes : 20 étudiants de moyenne 12 et 30 de moyenne 10. Moyenne globale ?
reponse: 10.8 ~0.01
= (240 + 300) / 50.
```

## Flashcards

```cartes
Mode d'une série classée inégale :: classe de plus grande densité, puis Mo = eᵢ + aᵢ Δ₁/(Δ₁ + Δ₂).
Médiane discrète :: première valeur où F dépasse 0,5 (milieu si F = 0,5 pile).
Médiane classée :: interpolation dans la classe où F franchit 0,5.
Moyenne d'une série classée :: avec les centres des classes.
Moyenne de deux groupes :: (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂).
Mo < Me < x̄ :: étalée à droite.
Moyenne harmonique :: pour des rapports (vitesses, rendements).
```

## QCM du chapitre

```qcm
? Le mode des 1000 ménages est…
- 2
+ 3
- 2,915
= 296 est le plus grand effectif.

? La médiane des prix est…
- 475
+ 450
- 456,25
= F(450) = 0,5 exactement.

? La moyenne des prix est…
+ 456,25 DH
- 500 DH
- 450 DH
= Avec les centres 250, 375, 500, 575, 700.

? Pour la moyenne d'une série classée, on remplace chaque classe par…
- sa borne inférieure
+ son centre
- sa densité
= (eᵢ + eᵢ₊₁) / 2.

? Si Mo < Me < moyenne, la série est…
- symétrique
+ étalée à droite
- étalée à gauche
= Les grandes valeurs tirent la moyenne.

? La classe médiane des revenus 2022-2023 est…
- [18 ; 30[
+ [30 ; 36[
- [42 ; 54[
= F(36) = 0,54 > 0,5.

? Pour une vitesse moyenne sur des trajets de même longueur, on prend la moyenne…
- arithmétique
- géométrique
+ harmonique
= Moyenne de rapports.

? Si toutes les valeurs sont multipliées par 2, la moyenne…
+ est multipliée par 2
- ne change pas
- est multipliée par 4
= Propriété linéaire.

? Le mode des voitures au péage (effectifs 2, 8, 14, 20, 19, …) est…
- 5
+ 4
- 20
= 20 observations pour 4 voitures.

? Dans la formule du mode, Δ₁ est l'écart de densité avec…
+ la classe précédente
- la classe suivante
- la première classe
= Δ₂ avec la suivante.
```
