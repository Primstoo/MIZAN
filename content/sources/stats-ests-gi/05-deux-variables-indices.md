---
id: deux-variables-indices
titre: Deux variables et indices · covariance, corrélation, droite de régression, R², indices, Laspeyres et Paasche
seance: Cours « Étude de deux variables quantitatives », « Les indices » et « Séries chronologiques »
importance: 3
---

## Avant de commencer

Il faut savoir calculer une moyenne et une variance (chapitres 3 et 4).

```exercice Vérifie ton prérequis
? Variance de la série 2, 4, 6 ? (arrondir au centième)
reponse: 2.67 ~0.01
= 8/3.
```

## Comment aborder ce chapitre

> [!astuce] **Un nuage de points, une droite qui passe au milieu.** La covariance dit si les deux variables montent ensemble, la corrélation dit à quel point le nuage ressemble à une droite, la régression donne l'équation de cette droite.

> [!piege] Conclure « x cause y » parce que la corrélation est forte. Le cours le rappelle : **corrélation n'est pas causalité**.

À la fin, tu calcules la droite de régression de y en x et le coefficient de corrélation, et tu sais ce qu'est un indice de Laspeyres.

> [!attention] Ces parties du cours ne sont tombées dans aucun des sujets fournis (2022-2023, 2023-2024, CC SIR1) : importance réduite, mais à connaître si ton prof les a traitées cette année.

## Idée 1 · Covariance et corrélation

$$\operatorname{Cov}(x,y) = \frac1n\sum (x_i - \bar x)(y_i - \bar y) \qquad \rho = \frac{\operatorname{Cov}(x,y)}{\sigma(x)\,\sigma(y)}$$

- $\operatorname{Cov} > 0$ : x et y varient dans le même sens ; $< 0$ : en sens contraire.
- $-1 \le \rho \le 1$ ; $|\rho| = 1$ : relation affine exacte.

> [!attention] Le cours écrit « ρ = 0 ⇔ x et y sont indépendantes ». C'est faux dans le sens « ⇐ » : l'indépendance donne bien ρ = 0, mais ρ = 0 signifie seulement **absence de liaison linéaire** (exemple : y = x² sur des x symétriques autour de 0 donne ρ = 0 alors que y dépend totalement de x).

## Idée 2 · La droite de régression de y en x

Elle minimise la somme des carrés des écarts verticaux :
$$y = ax + b \quad\text{avec}\quad a = \frac{\operatorname{Cov}(x,y)}{V(x)}, \quad b = \bar y - a\bar x$$

Elle passe par le **point moyen** $(\bar x ; \bar y)$. La droite de x en y : $a' = \operatorname{Cov}/V(y)$, et $\rho^2 = a\,a'$.

```etapes Heures de révision x et note y (exemple construit)
Données :: x = 2, 4, 5, 7, 8 ; y = 8, 11, 12, 15, 16.
Moyennes :: x̄ = 5,2 ; ȳ = 12,4.
Covariance :: 6,12 ; V(x) = 4,56.
Droite :: a = 6,12 / 4,56 ≈ 1,342 ; b = 12,4 − 1,342 × 5,2 ≈ 5,421.
Prévision :: pour 6 h : y ≈ 1,342 × 6 + 5,421 ≈ 13,47.
```

```python
import numpy as np
x = np.array([2, 4, 5, 7, 8])
y = np.array([8, 11, 12, 15, 16])
mx, my = x.mean(), y.mean()
cov = ((x - mx) * (y - my)).mean()
a = cov / x.var()
b = my - a * mx
rho = cov / (x.std() * y.std())
print("moyennes :", mx, my)
print("cov :", round(cov, 4), " a :", round(a, 4), " b :", round(b, 4))
print("rho :", round(rho, 4), " R2 :", round(rho**2, 4))
print("prévision pour 6 h :", round(a * 6 + b, 2))
```

```sortie
moyennes : 5.2 12.4
cov : 6.12  a : 1.3421  b : 5.4211
rho : 0.9984  R2 : 0.9968
prévision pour 6 h : 13.47
```

**Qualité de l'ajustement** : $R^2 = \rho^2 = \dfrac{SCM}{SCT}$, part de la variation de y expliquée par la droite (ici 99,7 %).

**Modèles non linéaires** du cours : exponentiel $y = b\,a^x$ (on ajuste $\ln y$ en fonction de $x$) et puissance $y = b\,x^a$ (on ajuste $\ln y$ en fonction de $\ln x$). Si les résidus de la droite ne sont pas répartis au hasard, le modèle affine ne convient pas.

## Idée 3 · Indices et taux de variation

| Notion | Formule |
|---|---|
| indice élémentaire (base 100) | $I_{1/0} = \dfrac{y_1}{y_0}\times 100$ |
| taux de variation | $r = \dfrac{y_1 - y_0}{y_0} = i - 1$ |
| circularité | $i_{3/1} = i_{3/2} \times i_{2/1}$ |
| taux moyen sur n périodes | $1 + r = \sqrt[n]{i_G}$ (moyenne **géométrique**) |

Exemple : +10 % puis +20 % donnent $i_G = 1{,}1 \times 1{,}2 = 1{,}32$ ; taux moyen $\sqrt{1{,}32} - 1 \approx 14{,}89\,\%$ par an, pas 15 %.

```etapes Laspeyres et Paasche des prix (exemple construit, 2 produits)
Données :: produit A : p₀ = 10, q₀ = 5, p₁ = 12, q₁ = 4 ; produit B : p₀ = 20, q₀ = 2, p₁ = 21, q₁ = 3.
Laspeyres (quantités de référence) :: L = Σp₁q₀ / Σp₀q₀ × 100 = 102 / 90 × 100 ≈ 113,33.
Paasche (quantités courantes) :: P = Σp₁q₁ / Σp₀q₁ × 100 = 111 / 100 × 100 = 111.
Lecture :: les prix ont augmenté d'environ 13 % (Laspeyres) ou 11 % (Paasche) selon le panier retenu.
```

## Idée 4 · Séries chronologiques (aperçu)

Une série chronologique (prix trimestriels 2001-2005 dans le cours) se décompose en **tendance**, **composante saisonnière** et **composante aléatoire**, selon un modèle additif $y = T + S + \varepsilon$ ou multiplicatif $y = T \times S \times \varepsilon$. La tendance s'obtient par régression linéaire sur le temps ou par **moyennes mobiles** ; on **désaisonnalise** en retirant S, puis on prévoit en prolongeant la tendance et en remettant S.

## Ce qui tombe à l'examen

> [!prof] Les examens de statistique descriptive de l'EST Salé (2022-2023, 2023-2024) et le CC SIR1 suivent le même schéma en 1 h 30 : une série, souvent classée en amplitudes inégales, puis une suite de questions (tableau, graphique, tendance centrale, dispersion, forme). Les points se gagnent sur le tableau de calcul et les justifications. Ce chapitre est moins présent dans les sujets fournis (importance 3), mais une question de corrélation ou d'indice peut tomber en fin de sujet.

```etapes
Moyennes :: $\bar x$ et $\bar y$
Covariance :: $\mathrm{cov}(x, y) = \frac1N\sum x_i y_i - \bar x \bar y$
Corrélation :: $r = \frac{\mathrm{cov}(x,y)}{\sigma_x \sigma_y}$, entre $-1$ et $1$
Droite :: $y = ax + b$ avec $a = \frac{\mathrm{cov}(x,y)}{V(x)}$ et $b = \bar y - a\bar x$
```

> [!astuce] La droite de régression passe toujours par le point moyen $(\bar x, \bar y)$ : c'est le contrôle le plus rapide de ton calcul de $b$.

> [!attention] Ce qui coûte des points : conclure à une causalité à partir d'une forte corrélation, et oublier le signe de la covariance.

## S'exercer

```exercice Exercices types
? Pente a si Cov(x, y) = 6 et V(x) = 3 ?
reponse: 2
= a = Cov / V(x).

? Avec a = 2, x̄ = 4, ȳ = 11 : ordonnée à l'origine b ?
reponse: 3
= b = 11 − 2 × 4.

? Un prix passe de 50 à 60 DH. Indice base 100 ?
reponse: 120
= 60/50 × 100.

? Si ρ = 0,9, quelle part de la variation de y est expliquée (en %) ?
reponse: 81
= R² = 0,81.
```

## Flashcards

```cartes
Covariance :: moyenne des produits des écarts (xᵢ − x̄)(yᵢ − ȳ).
Corrélation :: ρ = Cov / (σx σy), entre −1 et 1.
Droite de y en x :: a = Cov/V(x), b = ȳ − a x̄, passe par le point moyen.
R² :: ρ², part de variation expliquée.
ρ = 0 :: pas de liaison **linéaire** (pas forcément indépendance).
Taux moyen :: racine n-ième de l'indice global, moins 1.
Laspeyres :: pondération par les quantités de la date de référence.
Paasche :: pondération par les quantités de la date courante.
```

## QCM du chapitre

```qcm
? Une covariance négative signifie que…
- x et y sont indépendantes
+ x et y varient en sens contraire
- la corrélation vaut 1
= Quand l'une monte, l'autre baisse.

? La droite de régression de y en x passe toujours par…
+ le point moyen
- l'origine
- le premier point
= (x̄ ; ȳ).

? La pente de la droite de y en x vaut…
- Cov / V(y)
+ Cov / V(x)
- V(x) / Cov
= a = Cov / V(x).

? ρ = 0 signifie…
- indépendance certaine
+ absence de liaison linéaire
- liaison parfaite
= Erreur fréquente (et dans le cours).

? R² = 0,64 correspond à |ρ| =…
- 0,64
+ 0,8
- 0,41
= √0,64.

? +10 % puis +20 % font au total…
- +30 %
+ +32 %
- +15 %
= 1,1 × 1,2 = 1,32.

? L'indice de Laspeyres utilise les quantités…
+ de la date de référence
- de la date courante
- moyennes
= Paasche : date courante.

? Pour un modèle y = b·aˣ, on ajuste une droite sur…
- y en fonction de ln x
+ ln y en fonction de x
- ln y en fonction de ln x
= Le modèle puissance utilise ln x.

? La moyenne utilisée pour un taux de croissance moyen est…
- arithmétique
+ géométrique
- harmonique
= Phénomène multiplicatif.

? Les moyennes mobiles servent à…
+ dégager la tendance
- calculer la variance
- trouver le mode
= Elles lissent les saisons.
```
