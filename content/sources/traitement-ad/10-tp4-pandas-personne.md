---
id: tp4-pandas-personne
titre: TP/TD 4 corrigé · Pandas sur le fichier Personne.csv
seance: TP/TD 4 · décembre 2026
importance: 5
---

Ce chapitre corrige le TP/TD 4 du Pr Madani : charger `Personne.csv` (5 000 personnes, 7 colonnes), l'explorer, sélectionner, trier, transformer et regrouper. Les exemples de code tournent sur **les 10 premières lignes réelles du fichier** (recopiées depuis ton compte rendu), pour que tu puisses tout vérifier à la main ; les résultats sur le fichier complet sont rappelés dans les tableaux.

## Avant de commencer

Tu dois connaître la Series, le DataFrame, les masques booléens et `groupby` (chapitres « Pandas (1) » et « Pandas (2) »).

```exercice Vérifie ton prérequis
? `df` a 5 000 lignes et 7 colonnes. Que vaut `df.shape[1]` ?
reponse: 7
indice: shape vaut (lignes, colonnes).
= `df.shape` vaut `(5000, 7)` : l'indice 0 donne le nombre de lignes, l'indice 1 le nombre de **colonnes**, ici **7**.
```

## Comment aborder ce chapitre

> [!astuce] **Une question, un verbe Pandas.** « Combien ? » → `shape`, `len`, `nunique`, `value_counts`. « Lesquels ? » → un masque `df[...]` ou `.loc`. « Le plus… » → `idxmax`, `idxmin`, `sort_values`. « Par groupe ? » → `groupby`. Avant d'écrire du code, traduis la question en verbe.

> [!piege] Lire `.iloc[1, 2]` comme « ligne 1, colonne 2 » au sens humain. En Python, c'est la **2e** ligne et la **3e** colonne : les positions partent de 0.

À la fin, tu sais refaire chaque question du TP sans aide, prédire la taille d'un résultat, choisir entre `loc` et `iloc`, et expliquer chaque sortie (dtypes, `describe`, `value_counts`, `pd.cut`, `groupby`).

```python
import numpy as np
import pandas as pd
p = pd.DataFrame({
    "id": range(1, 11),
    "Nom": [f"Nom_{i}" for i in range(1, 11)],
    "Prénom": [f"Prenom_{i}" for i in range(1, 11)],
    "Age": [39, 37, 22, 29, 36, 39, 42, 39, 42, 38],
    "Taille": [173.27, 166.89, 191.06, 193.09, 159.19, 172.40, 171.66, 168.05, 182.98, 195.00],
    "Poids": [73.21, 54.76, 50.02, 71.94, 52.21, 78.27, 79.95, 58.51, 66.85, 56.57],
    "Salaire": [10084.34, 11533.22, 10808.93, 11697.27, 9210.91, 11190.55, 8663.09, 11220.31, 8793.78, 11440.60],
})
```

Dans le TP, `df = pd.read_csv("Personne.csv", sep=",", header=0)` crée ce tableau avec 5 000 lignes. Ici `p` en contient les 10 premières.

## Idée 1 · Explorer : forme, index, types

```python
print(type(p), p.shape)
print(p.index)
print(p.dtypes)
```

```sortie
<class 'pandas.DataFrame'> (10, 7)
RangeIndex(start=0, stop=10, step=1)
id           int64
Nom            str
Prénom         str
Age          int64
Taille     float64
Poids      float64
Salaire    float64
dtype: object
```

| Question du TP | Code | Fichier complet |
|---|---|---|
| nombre d'observations | `df.shape[0]` ou `len(df)` | 5000 |
| nombre de colonnes | `df.shape[1]` | 7 |
| noms des colonnes | `list(df.columns)` | id, Nom, Prénom, Age, Taille, Poids, Salaire |
| indexation | `df.index` | `RangeIndex(start=0, stop=5000, step=1)` |
| âges différents | `df["Age"].nunique()` | 22 |

> [!retenir] Le `RangeIndex` va de 0 à **4999** : `stop` est exclu, comme dans `range`. La colonne `id` (1 à 5000) est une colonne ordinaire, pas l'index, car `read_csv` n'a pas reçu `index_col`.

> [!attention] **Pandas 3.** Les colonnes de texte ont le type `str` (en Pandas 2 tu aurais vu `object`), et `type(df)` affiche `pandas.DataFrame` au lieu de `pandas.core.frame.DataFrame`. Les deux réponses peuvent apparaître selon la version de ton prof : sache les reconnaître.

## Idée 2 · Compter : `nunique`, `value_counts`, `describe`

```python
vc = p["Age"].value_counts()
print(vc)
print(vc.idxmax(), vc.max(), p["Age"].nunique())
```

```sortie
Age
39    3
42    2
37    1
22    1
29    1
36    1
38    1
Name: count, dtype: int64
39 3 7
```

`value_counts` trie du plus fréquent au moins fréquent : `idxmax()` donne la **valeur** la plus fréquente (39 ans), `max()` son **effectif** (3). Sur le fichier complet : 36 ans, 257 personnes.

> [!piege] « Le salaire le moins fréquent » n'a pas de réponse unique : sur le fichier, 4 980 salaires apparaissent une seule fois. `idxmin()` renvoie seulement le **premier** d'entre eux (10 084,34). Sur la copie, dis-le : c'est exactement ce que le prof veut voir.

```python
print(p[["Age", "Poids"]].describe().round(2))
```

```sortie
         Age  Poids
count  10.00  10.00
mean   36.30  64.23
std     6.22  11.15
min    22.00  50.02
25%    36.25  55.21
50%    38.50  62.68
75%    39.00  72.89
max    42.00  79.95
```

| Ligne de `describe` | Sens |
|---|---|
| count | nombre de valeurs **non manquantes** |
| std | écart-type divisé par **n − 1** |
| 25 %, 50 %, 75 % | quartiles ; 50 % est la médiane |
| unique, top, freq (avec `include="all"`) | pour le texte : valeurs distinctes, la plus fréquente, son effectif |

Sur le fichier, count vaut 5 000 partout : aucune valeur manquante. Moyenne et médiane très proches (Age 31,57 et 32) signalent une distribution symétrique.

## Idée 3 · Sélectionner : masque, `loc`, `iloc`

```python
print(p.iloc[1, 2], "|", p.columns[2])
print(p.iloc[0, :2])
print(len(p[p["Age"] > 38]), len(p.loc[p["Taille"] > 170]))
print(p[(p["Salaire"] > 10000) & (p["Age"] == 39)]["Prénom"].tolist())
```

```sortie
Prenom_2 | Prénom
id         1
Nom    Nom_1
Name: 0, dtype: object
5 7
['Prenom_1', 'Prenom_6', 'Prenom_8']
```

| Écriture | Ce qu'elle vise | Fin de tranche |
|---|---|---|
| `df.iloc[1, 2]` | position : 2e ligne, 3e colonne | exclue (`:2` = positions 0 et 1) |
| `df.loc[3, "Nom"]` | étiquette de ligne 3, colonne « Nom » | **incluse** (`df.loc[0:2]` = 3 lignes) |
| `df[masque]` | les lignes où le masque vaut True | — |

> [!piege] Combiner deux conditions demande `&` (et), `|` (ou) et **des parenthèses autour de chaque condition**. `df[df["Salaire"] > 7000 and df["Age"] == 30]` lève `ValueError` (Python ne sait pas dire si une Series entière est vraie), et sans parenthèses `&` est évalué avant `>`.

```python
try:
    p[p["Salaire"] > 10000 and p["Age"] == 39]
except ValueError as e:
    print(type(e).__name__)
print(p.loc[0:2, "Nom"].tolist(), p.iloc[0:2, 1].tolist())
```

```sortie
ValueError
['Nom_1', 'Nom_2', 'Nom_3'] ['Nom_1', 'Nom_2']
```

## Idée 4 · Trier et trouver un extrême

```python
t = p.sort_values(by="Age")
print(t[["Prénom", "Age"]].head(3).to_string())
jeune = p.loc[p["Age"].idxmin()]
print(jeune["Prénom"], jeune["Age"], jeune["Salaire"])
print(p.sort_values(by=["Age", "Salaire"], ascending=[True, False])["id"].tolist())
```

```sortie
     Prénom  Age
2  Prenom_3   22
3  Prenom_4   29
4  Prenom_5   36
Prenom_3 22 10808.93
[3, 4, 5, 2, 10, 8, 6, 1, 9, 7]
```

`idxmin()` renvoie l'**étiquette** de la ligne du minimum, qu'on passe à `.loc` : c'est la façon la plus sûre de récupérer la ligne entière. Sur le fichier, il y a des dizaines de personnes de 21 ans : `idxmin` donne la première (Prenom_72, salaire 10 098,31).

> [!retenir] `sort_values` **renvoie** un nouveau DataFrame, `p` n'est pas modifié. Après un tri, l'index garde les anciennes étiquettes (2, 3, 4…) : `iloc[0]` est alors la première ligne triée, `loc[0]` reste la personne d'étiquette 0.

## Idée 5 · Transformer avec `lambda` et `apply`

```python
majuscule = lambda s: s.upper() if isinstance(s, str) else s
q = p.copy()
q[["Nom", "Prénom"]] = q[["Nom", "Prénom"]].apply(lambda col: col.apply(majuscule))
q["Prime Annuelle"] = q["Salaire"].apply(lambda s: round(s * 1.10, 2))
print(q[["Nom", "Salaire", "Prime Annuelle"]].head(3).to_string())
print((q["Salaire"] * 1.10).round(2).equals(q["Prime Annuelle"]), q["Nom"].str.upper().equals(q["Nom"]))
```

```sortie
     Nom   Salaire  Prime Annuelle
0  NOM_1  10084.34        11092.77
1  NOM_2  11533.22        12686.54
2  NOM_3  10808.93        11889.82
True True
```

| Appel | La fonction reçoit… |
|---|---|
| `serie.apply(f)` | chaque **valeur** |
| `df.apply(f)` | chaque **colonne** (une Series), car `axis=0` par défaut |
| `df.apply(f, axis=1)` | chaque **ligne** |

> [!astuce] Le corrigé « propre » est vectorisé : `df["Salaire"] * 1.10` et `df["Nom"].str.upper()` donnent le même résultat qu'`apply`, en beaucoup plus rapide. Le prof demande `apply` et `lambda` : écris-les, puis signale la version vectorisée en une ligne.

> [!piege] La « prime » du TP est le salaire **multiplié** par 1,10 (salaire augmenté de 10 %), pas 10 % du salaire. Si l'énoncé de l'examen dit « une prime de 10 % du salaire », la bonne formule devient `s * 0.10`.

## Idée 6 · Catégoriser avec `pd.cut` et regrouper

```python
bins = [0, 50, 70, 90, float("inf")]
labels = ["Très léger", "Léger", "Moyen", "Lourd"]
q["categorie de poids"] = pd.cut(q["Poids"], bins=bins, labels=labels)
print(q["categorie de poids"].value_counts().to_dict())
print(pd.cut(pd.Series([50.0, 50.01, 70.0, 90.0]), bins=bins, labels=labels).tolist())
```

```sortie
{'Léger': 6, 'Moyen': 4, 'Très léger': 0, 'Lourd': 0}
['Très léger', 'Léger', 'Léger', 'Moyen']
```

Les intervalles de `pd.cut` sont **fermés à droite** : (0, 50], (50, 70], (70, 90], (90, +∞). Un poids de exactement 50 est donc « Très léger » et 70 est « Léger ». C'est pour cela que le fichier complet compte **1** seul « Très léger » : le poids minimal est 50,00 pile.

> [!prof] L'énoncé décrit les catégories avec des bornes qui ne collent pas toutes avec ce code (il parle de poids ≥ 50 pour « Très léger »). Le code du TP, lui, suit la convention de `pd.cut`. À l'examen, si une question cite des bornes, applique `right=True` par défaut et regarde où tombent les valeurs exactement égales à une borne : c'est la question piège.

```python
g = q.groupby("categorie de poids", observed=True)["Salaire"]
print(g.agg(["mean", "max", "min", "median"]).round(2).to_string())
print(q.groupby("categorie de poids", observed=False)["Salaire"].size().to_dict())
```

```sortie
                        mean       max      min    median
categorie de poids                                       
Léger               10501.29  11533.22  8793.78  11014.62
Moyen               10408.81  11697.27  8663.09  10637.44
{'Très léger': 0, 'Léger': 6, 'Moyen': 4, 'Lourd': 0}
```

Sur le fichier complet : Moyen 2 246, Léger 2 241, Lourd 512, Très léger 1 ; le regroupement par âge **et** catégorie donne 67 lignes avec `observed=True` (seuls les couples présents), alors que 22 × 4 = 88 combinaisons seraient possibles.

> [!retenir] Dans `describe` par catégorie, l'écart-type du groupe « Très léger » vaut **NaN** : un seul élément, et Pandas divise par n − 1 = 0. Ce n'est pas une erreur du code.

```python
print(pd.Series([150.76]).std(), np.std([150.76]))
```

```sortie
nan 0.0
```

## Idée 7 · Exporter

```python nontest
df.to_csv("Personne_traite.csv", index=False, encoding="utf-8")
print(pd.read_csv("Personne_traite.csv").shape)   # (5000, 9)
```

Deux colonnes ont été ajoutées (« Prime Annuelle » et « categorie de poids »), d'où 9 colonnes. Sans `index=False`, le fichier aurait une colonne de plus (l'index 0 à 4999), relue comme « Unnamed: 0 ».

```python
import io
buf = io.StringIO(); p.head(2).to_csv(buf)
print(pd.read_csv(io.StringIO(buf.getvalue())).columns[0])
buf = io.StringIO(); p.head(2).to_csv(buf, index=False)
print(pd.read_csv(io.StringIO(buf.getvalue())).shape)
```

```sortie
Unnamed: 0
(2, 7)
```

## Ce qui tombe à l'examen

> [!prof] QCM à au moins 90 % sur le cours et les TP : attends-toi à voir une ligne de code du TP 4 et à devoir dire ce qu'elle affiche, combien de lignes elle renvoie, ou pourquoi elle plante.

Les questions probables :
- `shape`, `shape[0]`, `len`, `index` (et le `stop` exclu), `dtypes` (`str` contre `object`) ;
- `value_counts` + `idxmax` (valeur) contre `max` (effectif) ;
- `iloc[i, j]` compté depuis 0, tranche `loc` incluse contre `iloc` exclue ;
- conditions combinées avec `&`, `|` et parenthèses ; l'erreur avec `and` ;
- `pd.cut` fermé à droite et les valeurs égales à une borne ;
- `groupby` + `observed`, `agg` avec une liste, `std` NaN pour un groupe d'un élément ;
- `to_csv` avec ou sans `index=False`.

```etapes Prédire la sortie d'une ligne Pandas
Identifier l'objet :: Series ou DataFrame ? df["col"] est une Series, df[["col"]] un DataFrame.
Repérer le verbe :: compter, filtrer, trier, agréger, transformer.
Prédire la forme :: un masque garde des lignes ; un groupby a une ligne par groupe ; agg avec une liste fait une colonne par fonction.
Vérifier les pièges :: positions depuis 0, bornes incluses ou exclues, n − 1 dans std, version de Pandas.
```

> [!attention] Ce qui coûte des points : écrire `and` au lieu de `&`, confondre la valeur et l'effectif dans `value_counts`, dire que `sort_values` modifie `df`, oublier `observed=True` et obtenir des groupes vides, ou affirmer qu'il n'y a « aucun » Très léger.

## S'exercer

```exercice
? Sur les 10 lignes `p`, combien de personnes ont plus de 38 ans ?
reponse: 5
= Les âges 39, 39, 42, 39, 42 dépassent 38 : **5** personnes (38 n'est pas strictement supérieur à 38).
? Combien de lignes renvoie `p.loc[2:5]` ?
reponse: 4
= Avec `loc`, la fin est **incluse** : étiquettes 2, 3, 4 et 5, soit **4** lignes. `p.iloc[2:5]` en renverrait 3.
? Combien de personnes de `p` sont « Léger » (poids dans ]50, 70]) ?
reponse: 6
= 54,76 ; 50,02 ; 52,21 ; 58,51 ; 66,85 ; 56,57 : **6** personnes.
? Que vaut `p['Age'].nunique()` ?
reponse: 7
= Les âges sont 39, 37, 22, 29, 36, 39, 42, 39, 42, 38. Les valeurs distinctes sont 22, 29, 36, 37, 38, 39 et 42 : **7**.
? Une Series contient 4 valeurs : 10, 20, 30, 40. Que vaut sa médiane ?
reponse: 25.0
= Nombre pair de valeurs : moyenne des deux du milieu, (20 + 30) / 2 = **25**.
```

## Flashcards

```cartes
df.shape[0] et df.shape[1] :: Nombre de lignes et nombre de colonnes.
RangeIndex(start=0, stop=5000, step=1) :: Étiquettes 0 à 4999 : stop est exclu.
vc.idxmax() et vc.max() avec vc = value_counts() :: La valeur la plus fréquente, et son effectif.
Deux conditions dans un masque :: (cond1) & (cond2) ou (cond1) | (cond2), avec les parenthèses. Jamais and / or.
df.loc[0:2] et df.iloc[0:2] :: 3 lignes (fin incluse) et 2 lignes (fin exclue).
sort_values modifie-t-il df ? :: Non, il renvoie un nouveau DataFrame (sauf inplace=True).
pd.cut : intervalles :: Fermés à droite par défaut : (0, 50] contient 50.
std d'un groupe d'un seul élément :: NaN, car Pandas divise par n − 1 = 0.
groupby(..., observed=True) :: Ne garde que les combinaisons de catégories présentes dans les données.
to_csv sans index=False :: Écrit l'index en plus : relu, il devient une colonne « Unnamed: 0 ».
```

## QCM du chapitre

```qcm
? `df` est lu depuis `Personne.csv` (5000 lignes, 7 colonnes) sans `index_col`. Qu'affiche `df.index` ?
- `RangeIndex(start=1, stop=5001, step=1)`
- `RangeIndex(start=0, stop=4999, step=1)`
+ `RangeIndex(start=0, stop=5000, step=1)`
- La colonne id, de 1 à 5000
= Sans `index_col`, Pandas numérote les lignes de 0 à 4999 ; `stop` est exclu, d'où 5000. La colonne id reste une colonne ordinaire.

? Avec Pandas 3, quel type affiche `df.dtypes` pour la colonne `Nom` lue depuis un CSV ?
+ `str`
- `object`
- `int64`
- `char`
= Pandas 3 donne aux colonnes de texte le type `str`. En Pandas 2, on aurait vu `object`.

? Sur les 10 premières lignes du fichier, que vaut `p['Age'].value_counts().idxmax()` ?
- 3
- 42
+ 39
- 22
= 39 apparaît 3 fois, plus que tout autre âge. `idxmax` renvoie la valeur (39) ; `max` renverrait l'effectif (3).

? Que vaut `p.iloc[1, 2]` sur les 10 premières lignes du fichier Personne ?
- `Nom_1`
+ `Prenom_2`
- `37`
- `Nom_2`
= Position 1 = 2e ligne, position 2 = 3e colonne (Prénom). Les colonnes sont id, Nom, Prénom…

? Que se passe-t-il avec `df[df['Salaire'] > 7000 and df['Age'] == 30]` ?
+ Une `ValueError`, car `and` évalue une Series entière
- Les lignes voulues, exactement comme avec `&`
- Un DataFrame vide, sans message d'erreur
- Une `KeyError` sur la colonne Age
= `and` demande à Python si toute la Series est vraie, ce qui est ambigu. Il faut `(cond1) & (cond2)`.

? Combien de lignes renvoie `p.loc[0:2]` sur un DataFrame au `RangeIndex` de 10 lignes ?
- 2
+ 3
- 1
- 10
= Avec `loc`, la tranche porte sur les étiquettes et la fin est incluse : 0, 1 et 2.

? Après `t = p.sort_values(by='Age')`, que vaut `t.index[0]` ?
+ 2
- 0
- 1
- 22
= La personne la plus jeune (22 ans) est à l'étiquette 2 ; le tri garde les étiquettes d'origine.

? Quelle instruction donne la ligne complète de la personne la plus jeune ?
+ `df.loc[df['Age'].idxmin()]`
- `df.iloc[df['Age'].min()]`
- `df[df['Age'].idxmin()]`
- `df['Age'].min()`
= `idxmin` donne l'étiquette de la ligne du minimum, `.loc` récupère cette ligne. `iloc[21]` prendrait la 22e ligne, sans rapport avec l'âge.

? Avec `bins=[0, 50, 70, 90, inf]` et `labels=['Très léger', 'Léger', 'Moyen', 'Lourd']`, dans quelle catégorie `pd.cut` met-il un poids de exactement 70 ?
- Moyen
- Très léger
- NaN, la valeur est sur une borne
+ Léger
= Les intervalles sont fermés à droite : 70 appartient à (50, 70], la catégorie Léger.

? Le fichier complet ne compte qu'un « Très léger » avec ces bornes. Pourquoi ?
- `pd.cut` exclut les valeurs égales aux bornes
- Les poids sous 50 sont des valeurs manquantes
- `value_counts` ignore les catégories rares
+ Le poids minimal vaut 50 pile, et (0, 50] contient 50
= `describe` donne un minimum de 50,00 : une personne pèse exactement 50, comprise dans (0, 50] car l'intervalle est fermé à droite.

? `df.groupby('categorie de poids', observed=True)['Taille'].describe()` affiche une `std` de NaN pour « Très léger ». Pourquoi ?
- La taille de cette personne est manquante
+ Le groupe n'a qu'un élément et Pandas divise par n − 1 = 0
- `describe` ne calcule pas d'écart-type pour les catégories
- Il faut ajouter `ddof=0` à `groupby`
= L'écart-type d'échantillon d'une seule valeur n'est pas défini : (n − 1) vaut 0.

? Combien de colonnes a `pd.read_csv('Personne_traite.csv')` si on a écrit le fichier avec `df.to_csv('Personne_traite.csv')`, sans `index=False`, après avoir ajouté 2 colonnes aux 7 d'origine ?
- 9
- 7
+ 10
- 11
= Sans `index=False`, l'index est écrit comme une colonne supplémentaire, relue sous le nom « Unnamed: 0 » : 9 + 1 = 10.

? `df.apply(f)` sur un DataFrame, sans autre argument : que reçoit `f` à chaque appel ?
- Une valeur, case par case
- Une ligne entière
+ Une colonne entière (une Series)
- Le DataFrame complet, une seule fois
= `axis=0` par défaut : `f` est appelée sur chaque colonne. Pour une ligne, il faut `axis=1` ; pour chaque valeur d'une Series, `serie.apply(f)`.
```

## Pour viser 18+

```exercice Pour viser 18+
? Avec `observed=False`, combien de groupes a `df.groupby(['Age', 'categorie de poids'])` si Age a 22 valeurs et la catégorie 4 modalités ?
reponse: 88
= Toutes les combinaisons sont gardées, même vides : 22 × 4 = **88**. Avec `observed=True`, le TP n'en garde que 67.
? Sur les 10 lignes `p`, quel est le salaire moyen des personnes de 39 ans (arrondi à 0,01) ?
reponse: 10831.73 ~0.01
= Les trois personnes de 39 ans gagnent 10 084,34, 11 190,55 et 11 220,31 ; somme 32 495,20, divisée par 3 : **10 831,73**.
```
