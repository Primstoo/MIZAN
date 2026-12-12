---
id: nettoyage-visualisation
titre: Nettoyer, visualiser et tester · Pandas, Seaborn et SciPy
seance: Mini-projet · qualité de l'air
importance: 4
---

Le mini-projet du Pr Madani (qualité de l'air, jeu de données UCI Air Quality) enchaîne : chargement, NumPy, **nettoyage et préparation**, Pandas, **Seaborn et SciPy**, visualisation, analyse statistique, synthèse. Ce chapitre couvre les trois blocs qui ne sont pas dans les TP 1 à 4 : nettoyer un jeu réel, le visualiser, et tester une corrélation.

> [!attention] Ce chapitre suit le **plan du notebook du mini-projet**, pas une séance de cours. Les notions de nettoyage et de visualisation ont toutes les chances d'être évaluées par le projet ; pour le QCM, concentre-toi d'abord sur les chapitres des TP. Les données ci-dessous sont un **extrait fabriqué** au format du fichier UCI, pour que chaque sortie soit vérifiable.

## Avant de commencer

Tu dois savoir filtrer un DataFrame et utiliser `mean`, `median`, `describe` (chapitre « TP/TD 4 corrigé »).

```exercice Vérifie ton prérequis
? Une Series contient 1, 2, 3 et une valeur manquante (NaN). Que vaut `s.mean()` ?
reponse: 2.0
indice: Pandas ignore les NaN par défaut.
= `mean` saute les NaN (`skipna=True`) : (1 + 2 + 3) / 3 = **2**. Avec NumPy, `np.mean` sur un tableau contenant `nan` donnerait `nan`.
```

## Comment aborder ce chapitre

> [!astuce] **Nettoyer, c'est décider, puis justifier.** Pour chaque problème (valeur manquante, doublon, valeur aberrante), il y a deux ou trois traitements possibles. Le correcteur ne note pas le choix, il note la **justification** : « je remplace par la médiane car la variable est asymétrique ».

> [!piege] Croire qu'un fichier sans case vide n'a pas de valeurs manquantes. Dans UCI Air Quality, les mesures absentes sont codées **−200** : `isna().sum()` affiche 0 tant que tu ne les as pas remplacées par NaN.

À la fin, tu sais charger un CSV au format européen, détecter et traiter les valeurs manquantes, les doublons et les valeurs aberrantes, choisir le bon graphique, et tester une corrélation avec SciPy en interprétant la p-valeur.

## Idée 1 · Charger un CSV « européen »

Le fichier UCI utilise `;` comme séparateur et la **virgule** comme séparateur décimal. Sans le dire à Pandas, les nombres sont lus comme du texte.

```python
import io
import numpy as np
import pandas as pd
brut = """Date;Time;CO(GT);T;RH
10/03/2004;18.00.00;2,6;13,6;48,9
10/03/2004;19.00.00;2;13,3;47,7
10/03/2004;20.00.00;-200;11,9;54
10/03/2004;21.00.00;2,2;-200;60
10/03/2004;21.00.00;2,2;-200;60
10/03/2004;22.00.00;1,6;11,2;59,6
10/03/2004;23.00.00;12,4;11,2;59,2
"""
mauvais = pd.read_csv(io.StringIO(brut))
print(mauvais.shape)
air = pd.read_csv(io.StringIO(brut), sep=";", decimal=",")
print(air.shape, air["CO(GT)"].dtype)
```

```sortie
(7, 1)
(7, 5) float64
```

Sans `sep=";"`, toute la ligne tient dans **une seule** colonne. Avec `sep` et `decimal`, on obtient 5 colonnes et des nombres de type `float64`.

## Idée 2 · Les valeurs manquantes

```python
print(air.isna().sum().sum())
air = air.replace(-200, np.nan)
print(air.isna().sum().to_dict())
print(round(air["T"].mean(), 2), air["T"].count(), len(air))
```

```sortie
0
{'Date': 0, 'Time': 0, 'CO(GT)': 1, 'T': 2, 'RH': 0}
12.24 5 7
```

Tant que −200 n'est pas remplacé, il n'y a « aucune » valeur manquante… et la température moyenne serait fausse de plusieurs dizaines de degrés. Après remplacement, `mean` et `count` ignorent les NaN.

| Traitement | Code | Quand l'utiliser |
|---|---|---|
| supprimer les lignes | `df.dropna()` | peu de lignes touchées, pas de motif |
| supprimer une colonne | `df.drop(columns="NMHC(GT)")` | colonne presque vide (dans UCI : environ 90 % de −200) |
| remplacer par la moyenne | `s.fillna(s.mean())` | variable symétrique, sans valeur aberrante |
| remplacer par la médiane | `s.fillna(s.median())` | variable asymétrique ou avec valeurs aberrantes |
| reporter la valeur précédente | `s.ffill()` | série temporelle (mesures horaires) |
| interpoler | `s.interpolate()` | série temporelle régulière |

```python
print(air.dropna().shape, air.dropna(subset=["CO(GT)"]).shape)
print(air["CO(GT)"].fillna(air["CO(GT)"].median()).tolist())
print(air["T"].ffill().tolist())
print(air["T"].interpolate().round(2).tolist())
```

```sortie
(4, 5) (6, 5)
[2.6, 2.0, 2.2, 2.2, 2.2, 1.6, 12.4]
[13.6, 13.3, 11.9, 11.9, 11.9, 11.2, 11.2]
[13.6, 13.3, 11.9, 11.67, 11.43, 11.2, 11.2]
```

> [!piege] `dropna()` sans argument supprime toute ligne qui a **au moins un** NaN, dans n'importe quelle colonne : ici 3 lignes sur 7 disparaissent. `subset=` limite la vérification aux colonnes utiles.

## Idée 3 · Les doublons et les types

```python
print(air.duplicated().tolist())
air = air.drop_duplicates().reset_index(drop=True)
print(air.shape)
air["Datetime"] = pd.to_datetime(air["Date"] + " " + air["Time"], format="%d/%m/%Y %H.%M.%S")
print(air["Datetime"].dtype, air["Datetime"].dt.hour.tolist())
```

```sortie
[False, False, False, False, True, False, False]
(6, 5)
datetime64[us] [18, 19, 20, 21, 22, 23]
```

`duplicated()` marque **la deuxième** occurrence et les suivantes (la première reste False). `reset_index(drop=True)` renumérote de 0 sans garder l'ancien index en colonne. `to_datetime` avec un `format` explicite évite l'ambiguïté jour/mois (10/03 est le **10 mars**, pas le 3 octobre).

## Idée 4 · Les valeurs aberrantes : IQR et z-score

```etapes Repérer les valeurs aberrantes avec l'écart interquartile
Quartiles :: Q1 = 25e centile, Q3 = 75e centile.
Écart interquartile :: IQR = Q3 − Q1.
Bornes :: basse = Q1 − 1,5 × IQR, haute = Q3 + 1,5 × IQR.
Décision :: Une valeur hors des bornes est aberrante : on vérifie si c'est une erreur de mesure avant de la supprimer.
```

```python
co = air["CO(GT)"].dropna()
q1, q3 = co.quantile(0.25), co.quantile(0.75)
iqr = q3 - q1
print(co.tolist(), q1, q3, round(iqr, 2))
print(round(q1 - 1.5 * iqr, 2), round(q3 + 1.5 * iqr, 2), co[(co < q1 - 1.5 * iqr) | (co > q3 + 1.5 * iqr)].tolist())
z = (co - co.mean()) / co.std()
print(z.round(2).tolist())
```

```sortie
[2.6, 2.0, 2.2, 1.6, 12.4] 2.0 2.6 0.6
1.1 3.5 [12.4]
[-0.34, -0.47, -0.42, -0.55, 1.78]
```

La mesure 12,4 dépasse largement la borne haute (3,5) : elle est aberrante selon l'IQR. Son z-score (1,78) ne dépasse pourtant **pas** le seuil habituel de 3 : sur très peu de points, la valeur extrême gonfle elle-même la moyenne et l'écart-type qui servent à la juger.

> [!retenir] **IQR** : robuste, car les quartiles ne bougent presque pas quand on ajoute une valeur extrême. **z-score** (|z| > 3) : adapté à une variable à peu près normale et à un grand échantillon. Sur un petit échantillon ou une variable asymétrique, préfère l'IQR.

## Idée 5 · Choisir le bon graphique

| Question | Graphique | Matplotlib / Seaborn |
|---|---|---|
| comment évolue la mesure dans le temps ? | courbe | `plt.plot`, `sns.lineplot` |
| comment se répartissent les valeurs ? | histogramme | `plt.hist`, `sns.histplot` |
| y a-t-il des valeurs aberrantes ? | boîte à moustaches | `plt.boxplot`, `sns.boxplot` |
| deux variables sont-elles liées ? | nuage de points | `plt.scatter`, `sns.scatterplot` |
| quelles variables sont liées entre elles ? | carte de chaleur des corrélations | `sns.heatmap(df.corr(), annot=True)` |
| comment se compare une catégorie à l'autre ? | barres | `plt.bar`, `sns.barplot`, `sns.countplot` |

```python nontest
import matplotlib.pyplot as plt
import seaborn as sns
fig, axes = plt.subplots(1, 3, figsize=(12, 3.5))
sns.histplot(air["T"], kde=True, ax=axes[0])
sns.boxplot(y=air["CO(GT)"], ax=axes[1])
sns.heatmap(air[["CO(GT)", "T", "RH"]].corr(), annot=True, cmap="coolwarm", vmin=-1, vmax=1, ax=axes[2])
plt.tight_layout()
plt.show()
```

> [!astuce] Les moustaches de `boxplot` s'arrêtent exactement à Q1 − 1,5 × IQR et Q3 + 1,5 × IQR (ou à la valeur la plus proche à l'intérieur) ; les points dessinés au-delà sont les valeurs aberrantes de l'idée 4. Un seul graphique répond donc à la question « y a-t-il des valeurs aberrantes ? ».

> [!piege] Mettre `vmin=-1, vmax=1` sur une carte de corrélation : sans cela, les couleurs s'étirent entre le min et le max observés, et une corrélation de 0,3 peut paraître aussi rouge qu'une corrélation de 0,9.

## Idée 6 · Tester une corrélation avec SciPy

`np.corrcoef` donne r. `scipy.stats.pearsonr` donne r **et** une p-valeur : la probabilité d'observer une corrélation au moins aussi forte si, en réalité, il n'y en avait aucune.

```python
from scipy import stats
x = np.array([1, 2, 3, 4, 5, 6, 7, 8])
y = np.array([2.1, 3.9, 6.2, 8.1, 9.8, 12.2, 13.8, 16.1])
r, pval = stats.pearsonr(x, y)
print(round(r, 4), pval < 0.05)
np.random.seed(7)
a, b = np.random.normal(100, 20, 12), np.random.normal(120, 25, 12)
r2, p2 = stats.pearsonr(a, b)
print(round(r2, 3), round(p2, 3))
print(round(stats.spearmanr(x, x ** 3).statistic, 3), round(stats.pearsonr(x, x ** 3).statistic, 3))
```

```sortie
0.9994 True
0.417 0.177
1.0 0.932
```

Le r = 0,417 du TP 3 donne une p-valeur de 0,177 : supérieure à 0,05, donc **non significative**. On ne peut pas conclure à une corrélation réelle sur 12 points, ce qui est cohérent avec deux variables tirées indépendamment.

> [!retenir] p < 0,05 : on rejette l'hypothèse « pas de corrélation » au seuil de 5 %. p ≥ 0,05 : on ne la rejette pas, ce qui ne **prouve pas** qu'il n'y a aucune corrélation. Spearman mesure une relation **monotone** (rangs), Pearson une relation **linéaire** : pour y = x³, Spearman vaut exactement 1.

```python
s = pd.Series([1, 2, 2, 3, 3, 3, 4, 20])
print(round(s.skew(), 2), s.mean(), s.median())
```

```sortie
2.71 4.75 3.0
```

Une asymétrie (`skew`) positive et une moyenne nettement au-dessus de la médiane signalent une queue à droite : c'est le cas où l'on remplace les manquants par la **médiane**.

## Ce qui tombe à l'examen

> [!prof] Pour le mini-projet, le prof attend une démarche : chaque étape de nettoyage annoncée, appliquée, puis justifiée en une phrase. Pour le QCM, retiens surtout `isna`, `dropna`, `fillna`, `duplicated`, l'IQR et le choix du graphique.

- `read_csv` avec `sep` et `decimal`, et la forme obtenue sans eux ;
- les valeurs manquantes codées (−200) et `replace(-200, np.nan)` ;
- `dropna()` contre `dropna(subset=…)`, `fillna` moyenne ou médiane, `ffill` ;
- `duplicated` (première occurrence False), `drop_duplicates` ;
- bornes IQR, z-score, boîte à moustaches ;
- p-valeur de `pearsonr`, Pearson contre Spearman.

> [!attention] Ce qui coûte des points : supprimer une valeur aberrante sans dire pourquoi, utiliser la moyenne pour remplir une variable très asymétrique, conclure « pas de corrélation » parce que p > 0,05, ou présenter une évolution temporelle avec un histogramme.

## S'exercer

```exercice
? Q1 = 10 et Q3 = 18. Quelle est la borne haute des valeurs aberrantes selon la règle de l'IQR ?
reponse: 30.0
= IQR = 18 − 10 = 8 ; borne haute = 18 + 1,5 × 8 = **30**.
? Même série : quelle est la borne basse ?
reponse: -2.0
= 10 − 1,5 × 8 = **−2**. Pour une variable toujours positive, il n'y a donc pas de valeur aberrante basse possible.
? Combien de lignes reste-t-il après `drop_duplicates()` sur une colonne contenant 1, 1, 2, 3, 3, 3 ?
reponse: 3
= On garde la première occurrence de 1, 2 et 3 : **3** lignes.
? Que vaut le z-score d'une valeur 130 si la moyenne vaut 100 et l'écart-type 15 ?
reponse: 2.0
= z = (130 − 100) / 15 = **2** : deux écarts-types au-dessus de la moyenne, sous le seuil de 3.
```

## Flashcards

```cartes
Lire un CSV européen :: pd.read_csv(f, sep=";", decimal=",").
Valeurs manquantes codées −200 :: df.replace(-200, np.nan), sinon isna() ne les voit pas.
dropna() sans argument :: Supprime chaque ligne ayant au moins un NaN dans n'importe quelle colonne.
Remplir par la médiane plutôt que la moyenne :: Quand la variable est asymétrique ou contient des valeurs aberrantes.
duplicated() :: True pour la 2e occurrence et les suivantes ; la première reste False.
Règle de l'IQR :: Aberrant si < Q1 − 1,5 × IQR ou > Q3 + 1,5 × IQR, avec IQR = Q3 − Q1.
Seuil usuel du z-score :: |z| > 3, pour une variable à peu près normale.
p-valeur de pearsonr < 0,05 :: Corrélation significative au seuil de 5 %.
Pearson et Spearman :: Pearson : relation linéaire. Spearman : relation monotone (rangs).
Graphique pour des valeurs aberrantes :: La boîte à moustaches (boxplot).
```

## QCM du chapitre

```qcm
? On lit un fichier dont les lignes ressemblent à `10/03/2004;18.00.00;2,6;13,6;48,9` avec `pd.read_csv(f)`, sans autre argument. Combien de colonnes obtient-on ?
- 5
- 4
- 0, la lecture lève une erreur
+ 1
= Le séparateur par défaut est la virgule, absente des en-têtes : chaque ligne tient dans une seule colonne. Il faut `sep=';'` et `decimal=','`.

? Dans UCI Air Quality, les mesures absentes valent −200. Que renvoie `df['T'].isna().sum()` avant tout traitement, si 2 températures valent −200 ?
+ 0
- 2
- −200
- Une erreur, −200 n'est pas un nombre valide
= −200 est une vraie valeur numérique pour Pandas. Il faut d'abord `replace(-200, np.nan)`.

? Après avoir remplacé −200 par NaN dans le petit extrait de 7 lignes, combien de lignes reste-t-il après `air.dropna()` ?
- 6
- 5
- 7
+ 4
= Une ligne a un CO manquant et deux lignes une température manquante : 3 lignes partent, il en reste 4.

? Que renvoie `pd.Series([5, 5, 7, 5]).duplicated().tolist()` ?
- `[True, True, False, True]`
+ `[False, True, False, True]`
- `[False, True, False, False]`
- `[True, False, False, False]`
= La première occurrence de 5 n'est pas un doublon ; les deux suivantes le sont.

? Une variable de revenus a une moyenne de 12 000 et une médiane de 8 500. Par quoi remplir ses valeurs manquantes ?
+ Par la médiane, car la variable est asymétrique
- Par la moyenne, qui utilise toutes les valeurs
- Par 0, pour ne pas inventer de données
- Par −200, comme dans le fichier d'origine
= Une moyenne bien au-dessus de la médiane signale une queue à droite : la médiane, robuste, représente mieux une valeur typique.

? Q1 = 1,9 et Q3 = 2,5. Quelle valeur est aberrante selon la règle de l'IQR ?
- 1.2
- 1.6
+ 3.5
- 3.2
= IQR = 0,6 ; bornes 1,9 − 0,9 = 1,0 et 2,5 + 0,9 = 3,4. Seul 3,5 sort des bornes.

? Pourquoi une valeur extrême peut-elle avoir un z-score inférieur à 3 sur un petit échantillon ?
- Le z-score ne s'applique qu'aux valeurs négatives
- Le seuil de 3 ne vaut que pour les entiers
- Pandas arrondit le z-score à l'entier inférieur
+ Elle gonfle elle-même la moyenne et l'écart-type qui servent à la juger
= L'IQR, fondé sur les quartiles, est plus robuste à cet effet.

? Quel graphique choisir pour repérer les valeurs aberrantes d'une variable ?
- Une courbe
- Une carte de chaleur des corrélations
- Un diagramme en barres des catégories
+ Une boîte à moustaches
= Ses moustaches s'arrêtent aux bornes de l'IQR et les points au-delà sont les valeurs aberrantes.

? Avec la graine 7 du TP 3, `stats.pearsonr(X, Y)` donne r ≈ 0,417. Que vaut la p-valeur, arrondie à 3 décimales ?
+ 0.177
- 0.417
- 0.05
- 0.001
= p ≈ 0,177 > 0,05 : la corrélation n'est pas significative sur 12 points.

? `pearsonr` renvoie une p-valeur de 0,30. Quelle conclusion est correcte ?
- Les variables sont indépendantes, c'est désormais prouvé par le test
- La corrélation entre les deux variables vaut exactement 0,30
+ On ne peut pas conclure à une corrélation, sans prouver qu'il n'y en a aucune
- La corrélation est significative au seuil de 5 %, donc réelle
= Une p-valeur au-dessus de 0,05 signifie seulement que les données ne suffisent pas à rejeter l'absence de corrélation.

? Que vaut `stats.spearmanr(x, x ** 3)` pour x = 1, 2, …, 8 ?
+ 1.0
- 0.932
- 0.0
- -1.0
= x³ croît avec x : les rangs sont identiques, Spearman vaut 1. Pearson, qui mesure une relation linéaire, est un peu plus bas.

? Une série temporelle horaire a quelques mesures manquantes isolées. Quel traitement est le plus adapté ?
+ `ffill()` ou `interpolate()`, qui s'appuient sur les heures voisines
- `dropna()` sur tout le DataFrame, pour garder les lignes complètes
- `fillna(0)`, pour signaler clairement l'absence de mesure
- Remplacer par la moyenne de toute l'année de mesures
= Dans une série temporelle, la valeur voisine est la meilleure estimation ; 0 ou une moyenne annuelle créent des sauts artificiels.
```

## Pour viser 18+

```exercice Pour viser 18+
? Sur 1, 2, 2, 3, 3, 3, 4, 20, que vaut la médiane ?
reponse: 3.0
= Les 4e et 5e valeurs triées sont 3 et 3 : médiane **3**, alors que la moyenne vaut 4,75, tirée vers le haut par 20.
? Sur la même série, combien de valeurs sont aberrantes selon la règle de l'IQR (quartiles de Pandas) ?
reponse: 1
= Q1 = 2, Q3 = 3,25, IQR = 1,25 ; bornes 0,125 et 5,125. Seul **20** est aberrant.
```
