---
id: tp3-statistiques
titre: TP/TD 3 corrigé · statistiques descriptives avec NumPy
seance: TP/TD 3 · décembre 2026
importance: 5
---

Ce chapitre corrige le TP/TD 3 du Pr Madani (ventes de trois produits sur douze mois, puis écart-type et corrélation) et va plus loin : chaque notion statistique est définie précisément, calculée à la main sur un petit exemple, puis vérifiée avec NumPy. Les sorties affichées sont celles de l'exécution réelle avec les graines du TP (`2026` et `7`) : tu dois retrouver exactement les mêmes chiffres sur ton PC.

## Avant de commencer

Tu dois savoir créer un tableau 2D, lire sa forme et utiliser `axis` (chapitre « NumPy (1) »), et connaître `np.random.seed` et `randint` (chapitre « NumPy (3) »).

```exercice Vérifie ton prérequis
? `ventes` est un tableau de forme (12, 3) : 12 mois en lignes, 3 produits en colonnes. Quelle est la forme de `ventes.sum(axis=0)` ?
indice: axis=0 « écrase » l'axe des lignes.
= `(3,)` : on additionne les 12 lignes de chaque colonne, il reste **un total par produit**. `axis=1` donnerait `(12,)`, un total par mois.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tableau Excel ».** Les lignes sont des mois, les colonnes des produits. `axis=0` répond à une question **par produit** (en descendant les colonnes), `axis=1` à une question **par mois** (en parcourant les lignes). Avant chaque calcul, dis-toi la phrase : « je veux un résultat par … ».

> [!piege] Confondre l'écart-type de NumPy (divisé par n) avec celui de Pandas ou d'une calculatrice d'échantillon (divisé par n − 1). Sur 12 valeurs, l'écart de 4 % suffit à rendre une réponse de QCM fausse.

À la fin, tu sais agréger par produit ou par mois, calculer un taux de croissance vectorisé avec `np.diff`, trouver le mois d'un maximum, et calculer puis interpréter une variance, un écart-type, un coefficient de variation, une covariance et un coefficient de corrélation de Pearson.

## Idée 1 · Agréger par produit ou par mois

```html
<svg viewBox="0 0 520 190" role="img" aria-label="Un tableau de 12 mois sur 3 produits : axis=0 réduit chaque colonne à un total par produit, axis=1 réduit chaque ligne à un total par mois" style="max-width:520px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="1.2">
<rect x="20" y="20" width="150" height="150"/><line x1="70" y1="20" x2="70" y2="170"/><line x1="120" y1="20" x2="120" y2="170"/>
<line x1="20" y1="45" x2="170" y2="45"/><line x1="20" y1="70" x2="170" y2="70"/><line x1="20" y1="145" x2="170" y2="145"/>
</g>
<text x="95" y="14" text-anchor="middle" font-size="12" fill="currentColor">P1 · P2 · P3</text>
<text x="45" y="110" text-anchor="middle" font-size="18" fill="currentColor">⋮</text>
<g stroke="#D9824F" stroke-width="3" fill="#D9824F"><line x1="45" y1="25" x2="45" y2="160"/><line x1="95" y1="25" x2="95" y2="160"/><line x1="145" y1="25" x2="145" y2="160"/></g>
<text x="95" y="186" text-anchor="middle" font-size="12" fill="#D9824F">axis=0 → 3 totaux (un par produit)</text>
<g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="300" y="20" width="150" height="150"/><line x1="350" y1="20" x2="350" y2="170"/><line x1="400" y1="20" x2="400" y2="170"/><line x1="300" y1="45" x2="450" y2="45"/><line x1="300" y1="70" x2="450" y2="70"/><line x1="300" y1="145" x2="450" y2="145"/></g>
<g stroke="#D9824F" stroke-width="3"><line x1="305" y1="32" x2="445" y2="32"/><line x1="305" y1="57" x2="445" y2="57"/><line x1="305" y1="157" x2="445" y2="157"/></g>
<text x="465" y="36" font-size="12" fill="#D9824F">12</text><text x="465" y="52" font-size="12" fill="#D9824F">totaux</text>
<text x="375" y="186" text-anchor="middle" font-size="12" fill="#D9824F">axis=1 → 12 totaux (un par mois)</text>
</svg>
```

Le TP crée les ventes avec une graine fixe, ce qui rend le résultat reproductible :

```python
import numpy as np
import pandas as pd
np.random.seed(2026)
mois = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"]
ventes = np.random.randint(100, 1001, size=(12, 3))
print(ventes.shape, ventes[0].tolist(), ventes[-1].tolist())
print("Total par produit :", ventes.sum(axis=0).tolist())
print("Moyenne par produit :", ventes.mean(axis=0).round(2).tolist())
print("Total par mois :", ventes.sum(axis=1).tolist())
```

```sortie
(12, 3) [357, 490, 894] [513, 760, 461]
Total par produit : [5489, 6789, 6791]
Moyenne par produit : [457.42, 565.75, 565.92]
Total par mois : [1741, 1251, 1775, 1408, 1524, 2444, 1475, 1435, 2076, 1280, 926, 1734]
```

`randint(100, 1001)` tire des entiers de 100 à **1000** inclus (la borne haute est exclue, d'où 1001). Les totaux par produit (5 489, 6 789, 6 791) et par mois correspondent exactement à ton compte rendu.

> [!retenir] Une seule règle à retenir : **l'axe que tu donnes est celui qui disparaît.** Sur (12, 3), `axis=0` fait disparaître les 12 mois (reste 3), `axis=1` fait disparaître les 3 produits (reste 12).

### Le mois du maximum : `argmax`, puis l'index

```python
idx = ventes.argmax(axis=0)
print(idx.tolist())
for j, p in enumerate(["P1", "P2", "P3"]):
    print(p, mois[idx[j]], ventes[idx[j], j])
```

```sortie
[7, 5, 8]
P1 Août 916
P2 Juin 875
P3 Sep 928
```

`argmax(axis=0)` donne, pour chaque colonne, le **numéro de la ligne** du maximum (7, 5 et 8). Il faut ensuite deux traductions : `mois[idx[j]]` pour le nom du mois, et `ventes[idx[j], j]` pour la valeur.

> [!piege] `ventes.max(axis=0)` donne les **valeurs** maximales (916, 875, 928), `ventes.argmax(axis=0)` leurs **positions**. Une question « quel mois ? » attend la position, traduite en nom.

## Idée 2 · Le taux de croissance vectorisé avec `np.diff`

Le taux de croissance d'un mois à l'autre est (vente du mois − vente du mois précédent) / vente du mois précédent × 100. Écrit sans boucle :

```etapes Calculer la croissance en pourcentage
np.diff(ventes, axis=0) :: Différences entre lignes consécutives : ligne 1 − ligne 0, ligne 2 − ligne 1… On obtient 11 lignes, pas 12.
ventes[:-1] :: Les 11 premiers mois : le dénominateur de chaque taux est le mois **précédent**.
Diviser puis × 100 :: Les deux tableaux font (11, 3) : la division est case par case.
Décaler l'index de 1 :: La ligne 0 de la croissance correspond à **février** (février par rapport à janvier), d'où mois[i + 1].
```

```python
croissance = np.diff(ventes, axis=0) / ventes[:-1] * 100
print(croissance.shape)
print(croissance[0].round(1).tolist())
idx_c = croissance.argmax(axis=0)
for j, p in enumerate(["P1", "P2", "P3"]):
    print(p, mois[idx_c[j] + 1], round(croissance[idx_c[j], j], 1))
```

```sortie
(11, 3)
[-50.4, -11.6, -28.3]
P1 Mai 538.3
P2 Juin 589.0
P3 Sep 642.4
```

Contrôle à la main pour P1 en février : (177 − 357) / 357 × 100 = −180 / 357 × 100 ≈ −50,4 %. C'est bien la première valeur.

> [!piege] Diviser par `ventes[1:]` au lieu de `ventes[:-1]` calcule une variation par rapport au mois **courant** : le code tourne, mais tous les taux sont faux. Et oublier le `+ 1` sur l'index fait annoncer le mois précédent.

> [!astuce] Pour vérifier une forme sans calculer : `np.diff` sur n éléments en rend n − 1. Si un QCM propose une forme (12, 3) pour la croissance, elle est fausse.

## Idée 3 · La dispersion : variance, écart-type, coefficient de variation

Deux produits peuvent avoir la même moyenne et des ventes très différentes : l'un stable, l'autre en dents de scie. La **dispersion** mesure cet écart à la moyenne.

| Mesure | Formule (population, comme NumPy) | Unité |
|---|---|---|
| variance | V = (1/N) · Σ (xᵢ − x̄)² | unité au carré |
| écart-type | σ = √V | même unité que les données |
| coefficient de variation | CV = σ / x̄ × 100 | sans unité (%) |
| étendue | max − min (`np.ptp`) | même unité |

**À la main sur 2, 4, 6** : moyenne 4 ; écarts −2, 0, 2 ; carrés 4, 0, 4 ; somme 8 ; variance 8/3 ≈ 2,667 ; écart-type ≈ 1,633. Avec n − 1 : 8/2 = 4, écart-type 2.

```python
np.random.seed(7)
X = np.random.normal(100, 20, 12)
Y = np.random.normal(120, 25, 12)
sx, sy = np.std(X), np.std(Y)
print(round(X.mean(), 2), round(sx, 2), round(Y.mean(), 2), round(sy, 2))
print("CV :", round(sx / X.mean() * 100, 1), round(sy / Y.mean() * 100, 1))
print("ddof=1 :", round(np.std(X, ddof=1), 2), round(pd.Series(X).std(), 2))
```

```sortie
99.91 17.09 122.96 25.07
CV : 17.1 20.4
ddof=1 : 17.85 17.85
```

Les écarts-types observés (17,09 et 25,07) sont proches des paramètres demandés (20 et 25) sans être égaux : avec seulement 12 tirages, l'échantillon s'écarte de la théorie. Le coefficient de variation permet de comparer deux séries de moyennes différentes : Y fluctue davantage, en valeur absolue (25,07 contre 17,09) **et** en valeur relative (20,4 % contre 17,1 %).

> [!retenir] Interprétation attendue sur la copie : « l'écart-type mesure la dispersion des valeurs autour de la moyenne, **dans l'unité des données** ; plus il est grand, plus les ventes sont irrégulières et difficiles à prévoir ».

## Idée 4 · Covariance et corrélation de Pearson

La **covariance** mesure si deux variables varient dans le même sens : cov(X, Y) = (1/N) · Σ (xᵢ − x̄)(yᵢ − ȳ). Son signe est utile, sa valeur ne l'est pas (elle dépend des unités). On la normalise donc :

r = cov(X, Y) / (σX · σY), toujours entre −1 et 1.

| Valeur de r | Lecture |
|---|---|
| proche de 1 | relation linéaire croissante forte |
| proche de −1 | relation linéaire décroissante forte |
| proche de 0 | pas de relation **linéaire** (il peut y en avoir une autre) |

```python
cov_pop = np.mean((X - X.mean()) * (Y - Y.mean()))
r = np.corrcoef(X, Y)[0, 1]
print(round(cov_pop, 2), round(r, 3), round(cov_pop / (sx * sy), 3))
print(round(np.cov(X, Y)[0, 1], 2))
print(np.corrcoef(X, Y).shape, np.corrcoef(X, Y)[0, 0])
```

```sortie
178.76 0.417 0.417
195.01
(2, 2) 1.0
```

> [!piege] `np.cov` divise par **n − 1** par défaut, contrairement à `np.std`. La covariance du TP (178,76, divisée par n) n'est donc pas `np.cov(X, Y)[0, 1]` (195,01). Le coefficient r, lui, est identique dans les deux conventions : les n et n − 1 se simplifient.

> [!retenir] `np.corrcoef(X, Y)` renvoie une **matrice 2 × 2** : 1 sur la diagonale (corrélation d'une variable avec elle-même), r hors diagonale. Le coefficient se lit donc avec `[0, 1]`.

**r = 0 ne veut pas dire « aucun lien »** : la relation peut être non linéaire.

```python
x = np.array([-2, -1, 0, 1, 2])
print(round(np.corrcoef(x, x ** 2)[0, 1], 3), round(np.corrcoef(x, 3 * x + 1)[0, 1], 3), round(np.corrcoef(x, -x)[0, 1], 3))
```

```sortie
0.0 1.0 -1.0
```

y = x² dépend entièrement de x, et pourtant r = 0 : la parabole monte autant qu'elle descend. À l'inverse, toute relation affine donne exactement 1 ou −1, quelle que soit la pente.

> [!attention] **Corrélation n'est pas causalité.** X et Y sont ici tirées indépendamment : le r = 0,417 du TP est un effet du hasard sur 12 points. Une phrase qui conclut « X fait augmenter Y » coûte des points.

## Idée 5 · Le graphique du TP avec Matplotlib

```python nontest
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(7, 3.2))
for j, p in enumerate(["P1", "P2", "P3"]):
    ax.plot(mois, ventes[:, j], marker="o", label=p)
ax.set_title("Ventes mensuelles par produit")
ax.set_ylabel("Ventes")
ax.legend()
ax.grid(alpha=0.3)
plt.show()
```

`ventes[:, j]` prend la **colonne** j (un produit sur les 12 mois). Une courbe par produit, une légende pour les distinguer : c'est le bon graphique pour une évolution dans le temps.

## Ce qui tombe à l'examen

> [!prof] Le Pr Madani a annoncé au moins 90 % de QCM sur « les notions de cours et les TP ». Ce TP se prête idéalement au QCM : forme d'un résultat selon `axis`, valeur d'un `argmax`, sens de `ddof`, lecture de `corrcoef`.

Les questions probables :
- la forme de `sum`, `mean`, `argmax` selon `axis` sur un tableau (12, 3) ;
- le nombre de lignes de `np.diff` et le décalage d'index qui en découle ;
- la différence entre `std` de NumPy et de Pandas, et entre `np.std` et `np.cov` ;
- l'interprétation d'un r (sens, force, corrélation et causalité) ;
- le calcul à la main d'une moyenne, d'une variance et d'un écart-type sur 3 à 5 valeurs.

```etapes Répondre à un QCM de statistiques avec NumPy
Repérer la forme :: Note la forme du tableau et l'axe demandé ; barre l'axe qui disparaît.
Repérer la convention :: n ou n − 1 ? np.std et np.var : n. pandas .std() et np.cov : n − 1.
Calculer petit :: Sur 3 à 5 valeurs, fais le calcul à la main, sans arrondir avant la fin.
Contrôler :: Un écart-type est positif et dans l'unité des données ; r est entre −1 et 1 ; une variance n'est jamais négative.
```

> [!astuce] Les seuils de lecture de |r| du compte rendu (faible sous 0,3, modérée jusqu'à 0,7, forte au-delà) sont une convention répandue, pas une règle universelle. Sur la copie, donne la valeur et le sens avant l'adjectif.

> [!attention] Ce qui coûte des points : diviser par n − 1 quand l'énoncé demande `np.std`, lire `np.corrcoef(X, Y)` comme un nombre, annoncer le mois du maximum sans traduire l'indice, oublier le décalage de `np.diff`, et conclure à une causalité.

## S'exercer

```exercice
? Que vaut la moyenne de 3, 7, 8 ?
reponse: 6.0
= (3 + 7 + 8) / 3 = 18 / 3 = **6**.
? Que vaut `np.var([3, 7, 8])` (arrondi à 0,01) ?
reponse: 4.67 ~0.01
= Écarts à 6 : −3, 1, 2 ; carrés 9, 1, 4 ; somme 14 ; divisée par n = 3 : **4,67**.
? Même série : que vaut `np.var([3, 7, 8], ddof=1)` ?
reponse: 7.0
= Même somme 14, divisée par n − 1 = 2 : **7**.
? `np.diff` appliqué avec `axis=0` à un tableau de forme (12, 3) : combien de lignes a le résultat ?
reponse: 11
= Une différence entre chaque paire de lignes consécutives : 12 − 1 = **11**.
? Ventes d'un produit : 200 en mars, 250 en avril. Quel est le taux de croissance d'avril, en % ?
reponse: 25.0
= (250 − 200) / 200 × 100 = **25 %**. Le dénominateur est le mois **précédent**.
? Que vaut le coefficient de corrélation entre x = [1, 2, 3] et y = [2, 4, 6] ?
reponse: 1.0
= y = 2x est une relation affine croissante : r = **1** exactement.
? Avec la graine 2026 du TP, à quel indice de ligne se trouve le maximum de P1 (`ventes.argmax(axis=0)[0]`) ?
reponse: 7
= La ligne **7**, c'est-à-dire août (janvier est la ligne 0). La valeur est 916.
```

## Flashcards

```cartes
Forme de ventes.sum(axis=0) pour (12, 3) :: (3,) : l'axe 0 (les mois) disparaît, il reste un total par produit.
np.diff sur n valeurs :: n − 1 valeurs : la première correspond au 2e élément par rapport au 1er.
Croissance en % sans boucle :: np.diff(v, axis=0) / v[:-1] * 100 (le dénominateur est le mois précédent).
np.std, np.var : quel diviseur ? :: n (ddof=0). Pandas .std() et np.cov : n − 1.
Coefficient de variation :: écart-type / moyenne × 100 : compare la dispersion de séries de moyennes différentes.
Lire r dans np.corrcoef(X, Y) :: np.corrcoef(X, Y)[0, 1] : la fonction renvoie une matrice 2 × 2.
r = 0 :: Pas de relation linéaire, mais il peut exister une relation non linéaire (y = x²).
Corrélation et causalité :: Une corrélation, même forte, ne prouve pas que X cause Y.
```

## QCM du chapitre

```qcm
? `ventes` est de forme (12, 3). Quelle est la forme de `ventes.mean(axis=1)` ?
- `(3,)`
- `(12, 3)`
+ `(12,)`
- `(1, 3)`
= `axis=1` fait disparaître l'axe des produits : il reste une moyenne par mois, 12 valeurs.

? Quelle plus grande valeur peut contenir `np.random.randint(100, 1001, size=(12, 3))` ?
+ 1000
- 1001
- 999
- 100
= La borne haute de `randint` est exclue : 1001 permet d'atteindre 1000.

? Avec la graine 2026 du TP, que vaut `ventes.argmax(axis=0).tolist()` ?
- `[916, 875, 928]`
- `[8, 6, 9]`
- `[11, 11, 11]`
+ `[7, 5, 8]`
= Les positions des maximums (août, juin, septembre, avec janvier en 0). Les valeurs 916, 875, 928 seraient données par `max`.

? Quelle est la forme de `np.diff(ventes, axis=0) / ventes[:-1] * 100` ?
- `(12, 3)`
+ `(11, 3)`
- `(11, 2)`
- `(12, 2)`
= `np.diff` sur 12 lignes en rend 11, et `ventes[:-1]` a aussi 11 lignes.

? Dans le TP, la ligne d'indice 0 de `croissance` correspond à quel mois ?
- Janvier
+ Février
- Décembre
- Aucun mois, c'est une ligne de zéros
= C'est la variation de février par rapport à janvier : d'où `mois[idx + 1]` dans le code.

? Que vaut `np.std([2, 4, 6])` arrondi à 3 décimales ?
+ 1.633
- 2.0
- 2.667
- 4.0
= Variance (4 + 0 + 4) / 3 = 2,667, divisée par n. Sa racine vaut 1,633. Avec ddof=1, on obtiendrait 2.

? Sur les mêmes données, quelle instruction ne donne **pas** le même écart-type que les trois autres ?
- `np.std(X, ddof=1)`
+ `np.std(X)`
- `pd.Series(X).std()`
- `np.sqrt(np.var(X, ddof=1))`
= Les trois autres divisent par n − 1. `np.std(X)` divise par n et donne une valeur un peu plus petite.

? Avec la graine 7 du TP, que vaut `round(np.cov(X, Y)[0, 1], 2)` ?
- 178.76
- 0.42
+ 195.01
- 1.0
= `np.cov` divise par n − 1 : 178,76 × 12 / 11 ≈ 195,01. La valeur 178,76 du compte rendu est la covariance divisée par n.

? Que renvoie `np.corrcoef(X, Y)` pour deux vecteurs de 12 valeurs ?
- Un seul nombre, le coefficient r entre −1 et 1
- Un vecteur de 12 corrélations, une par point
- Une matrice 12 × 12 des corrélations entre points
+ Une matrice 2 × 2 avec des 1 sur la diagonale
= La corrélation de chaque variable avec chacune : 1 avec elle-même, r entre les deux. On lit r avec `[0, 1]`.

? Que vaut `round(np.corrcoef([-2, -1, 0, 1, 2], [4, 1, 0, 1, 4])[0, 1], 3)` ?
- 1.0
- -1.0
+ 0.0
- 0.5
= y = x² : la relation est parfaite mais pas linéaire, et symétrique. La partie qui descend compense celle qui monte : r = 0.

? Le TP trouve r ≈ 0,417 entre X et Y, tirées indépendamment. Quelle conclusion est correcte ?
- X fait augmenter Y
- X et Y sont parfaitement liées
+ Corrélation positive modérée, due au hasard sur 12 points
- Les données sont fausses car r devrait valoir 0
= Sur un petit échantillon, deux variables indépendantes donnent rarement r = 0 exactement. Et une corrélation ne prouve jamais une causalité.

? X a une moyenne de 99,91 et un écart-type de 17,09 ; Y une moyenne de 122,96 et un écart-type de 25,07. Laquelle est la plus dispersée en valeur relative ?
- X, avec un CV de 17,1 % contre 20,4 %
+ Y, avec un CV de 20,4 % contre 17,1 %
- X, car sa moyenne est la plus faible
- On ne peut pas comparer des moyennes différentes
= Le coefficient de variation σ / moyenne permet justement de comparer des séries de niveaux différents : 25,07 / 122,96 ≈ 20,4 % contre 17,09 / 99,91 ≈ 17,1 %.
```

## Pour viser 18+

```exercice Pour viser 18+
? On ajoute 10 à toutes les valeurs d'une série d'écart-type 4. Quel est le nouvel écart-type ?
reponse: 4.0
= Ajouter une constante décale la moyenne mais pas les écarts à la moyenne : l'écart-type reste **4**.
? On multiplie toutes les valeurs d'une série d'écart-type 4 par 3. Quel est le nouvel écart-type ?
reponse: 12.0
= Chaque écart est multiplié par 3, donc l'écart-type aussi : **12** (la variance, elle, est multipliée par 9).
? Que vaut r entre x et y = −5x + 2 ?
reponse: -1.0
= Une relation affine décroissante donne r = **−1**, quelle que soit la pente.
? Une série a pour variance (divisée par n) 9 sur n = 10 valeurs. Quelle est sa variance divisée par n − 1 ?
reponse: 10.0
= La somme des carrés vaut 9 × 10 = 90 ; divisée par 9 : **10**.
```
