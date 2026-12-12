---
id: pandas-manipulation
titre: Pandas (2) · sélectionner, modifier, trier, agréger, regrouper
seance: Séance 6 · 1er novembre 2026
importance: 5
---

Tous les exemples de ce chapitre utilisent ce petit jeu de données :

```python
import pandas as pd

df = pd.DataFrame({
    "Nom": ["Ali", "Amina", "Saad", "Hanane", "Yassine"],
    "Age": [24, 42, 33, 21, 19],
    "Departement": ["IT", "RH", "IT", "Ventes", "IT"],
    "Salaire": [10000, 5000, 9000, 10500, 15000],
})
print(df)
```

```sortie
       Nom  Age Departement  Salaire
0      Ali   24          IT    10000
1    Amina   42          RH     5000
2     Saad   33          IT     9000
3   Hanane   21      Ventes    10500
4  Yassine   19          IT    15000
```

## Avant de commencer

Il te faut le chapitre précédent : créer un DataFrame, `loc` et `iloc`.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que renvoie <code>df["Age"]</code> : une Series ou un DataFrame ?</summary><p>Une Series. Avec des doubles crochets, <code>df[["Age"]]</code>, on obtient un DataFrame d'une colonne.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Pense « Split · Apply · Combine ».** Presque toute analyse se ramène à couper les données en groupes (`groupby`), appliquer un calcul à chaque groupe (`sum`, `mean`, `agg`), puis recombiner. Dès que l'énoncé dit « par ville », « par filière », « par mois », c'est un `groupby`.

> [!piege] Oublier de réaffecter. `df.drop("col", axis=1)`, `df.rename(...)` et `df.sort_values(...)` renvoient un **nouveau** DataFrame : sans `df = ...`, rien n'a changé.

À la fin, tu sais sélectionner, ajouter et supprimer lignes et colonnes, trier, transformer avec `apply` et `map`, et résumer un jeu de données par groupe.

## 1. Sélectionner des colonnes

| Écriture | Résultat |
|---|---|
| `df["Nom"]` | une **Series** (1D) |
| `df[["Nom", "Age"]]` (doubles crochets) | un **DataFrame** (2D), même pour une seule colonne |
| `df.Nom` | Series ; ne marche pas si le nom contient un espace ou s'appelle comme une méthode (`count`, `shape`) |
| `df.loc[:, "Nom"]` / `df.iloc[:, 0]` | par nom / par position, avec `:` = toutes les lignes |

```python
print(type(df["Nom"]).__name__, type(df[["Nom"]]).__name__)
print(df.iloc[:, [0, 3]].columns.tolist())
```

```sortie
Series DataFrame
['Nom', 'Salaire']
```

> [!prof] En production, préfère `df["Nom"]` à `df.Nom` : l'attribut casse dès qu'un nom contient un espace ou entre en conflit avec une méthode Pandas.

## 2. Ajouter, supprimer, renommer des colonnes

| Méthode | Position | Modifie `df` ? |
|---|---|---|
| `df["Prime"] = ...` | à la fin (droite) | **oui, sur place** |
| `df.insert(loc, "Col", valeurs)` | à la **position** loc | **oui, sur place** |
| `df.assign(Col=...)` | à la fin | **non** : renvoie une copie (à réaffecter) |
| `df.drop(columns=[...])` ou `drop([...], axis=1)` | — | non (sauf `inplace=True`) |
| `del df["Col"]` | — | **oui**, une seule colonne |
| `df.rename(columns={"ancien": "nouveau"})` | — | non (sauf `inplace=True`) |

```python
d = df.copy()
d["Prime"] = d["Salaire"] * 0.10                     # opération vectorisée
d.insert(1, "Ville", ["Rabat", "Fes", "Safi", "Agadir", "Tanger"])
d2 = d.assign(Total=d["Salaire"] + d["Prime"])        # d n'est pas modifié
d2 = d2.drop(columns=["Ville"]).rename(columns={"Nom": "Employe"})
del d2["Prime"]
print(d.columns.tolist())
print(d2.columns.tolist())
```

```sortie
['Nom', 'Ville', 'Age', 'Departement', 'Salaire', 'Prime']
['Employe', 'Age', 'Departement', 'Salaire', 'Total']
```

> [!piege] `df.assign(...)`, `df.drop(...)`, `df.rename(...)`, `df.sort_values(...)` **renvoient une copie**. Écrire `df.drop(columns=["X"])` seul ne change rien : il faut `df = df.drop(...)` ou `inplace=True`.

### Le paramètre `axis`, enfin clair

```grille drop(..., axis=0) supprime une LIGNE · drop(..., axis=1) supprime une COLONNE
#cols: Nom Age Salaire
#rows: 0 1 2
Ali 24 *10000
~Amina ~42 ~5000
Saad 33 *9000
```

> [!retenir] L'axe indique **le sens dans lequel Pandas se déplace**. `axis=0` : de haut en bas. `drop(axis=0)` cherche une étiquette **de ligne** ; `sum(axis=0)` écrase les lignes → **une somme par colonne**. `axis=1` : de gauche à droite. `drop(axis=1)` cherche **une colonne** ; `sum(axis=1)` → **une somme par ligne**. Pour éviter la confusion avec `drop`, écris `drop(columns=...)` ou `drop(index=...)`.

## 3. Sélectionner des lignes

```python
print(df.loc[2, "Nom"], df.iloc[2, 0])
print(df.loc[[0, 2], ["Nom", "Age", "Salaire"]])
print(df[df["Age"] > 30]["Nom"].tolist())
print(df[(df["Departement"] == "IT") & (df["Salaire"] >= 10000)]["Nom"].tolist())
print(df[(df["Age"] < 20) | (df["Departement"] == "RH")]["Nom"].tolist())
```

```sortie
Saad Saad
    Nom  Age  Salaire
0   Ali   24    10000
2  Saad   33     9000
['Amina', 'Saad']
['Ali', 'Yassine']
['Amina', 'Yassine']
```

```grille df.loc[[0, 2], ["Nom", "Age", "Salaire"]] : on croise des lignes et des colonnes
#cols: Nom Age Departement Salaire
#rows: 0 1 2 3 4
*Ali *24 ~IT *10000
~Amina ~42 ~RH ~5000
*Saad *33 ~IT *9000
~Hanane ~21 ~Ventes ~10500
~Yassine ~19 ~IT ~15000
```

> [!retenir] Syntaxe universelle : **`df.loc[lignes, colonnes]`** avec des **étiquettes** ; **`df.iloc[lignes, colonnes]`** avec des **positions**. `:` = tout. Conditions multiples : `&`, `|`, et **parenthèses obligatoires** autour de chaque condition.

## 4. Ajouter, supprimer, renommer des lignes

```python
nouveau = pd.DataFrame([{"Nom": "Sara", "Age": 28, "Departement": "RH", "Salaire": 7000}])
d = pd.concat([df, nouveau], ignore_index=True)        # df.append n'existe plus
d.loc[len(d)] = ["Omar", 30, "IT", 8000]              # ajout à une étiquette précise
d = d.drop(index=[1, 3])                               # par étiquettes
print(d.index.tolist())
d = d.reset_index(drop=True)                           # renumérote 0, 1, 2...
print(d.index.tolist(), d.drop(d.index[0])["Nom"].tolist()[:2])
print(d.rename(index={0: "premier"}).index.tolist()[:2])
```

```sortie
[0, 2, 4, 5, 6]
[0, 1, 2, 3, 4] ['Saad', 'Yassine']
['premier', 1]
```

- `pd.concat([df1, df2])` (liste de DataFrames) remplace `append`, **supprimée en Pandas 2.0**.
- Après un `concat` ou un filtre, l'index garde ses anciens numéros (doublons, trous) : `ignore_index=True` ou `reset_index(drop=True)`. Sans `drop=True`, l'ancien index devient une colonne.
- `drop` attend des **étiquettes**. Pour supprimer la 2e ligne **par position** : `df.drop(df.index[1])`.

## 5. Réindexer : `reindex`

`reindex` **conforme** le DataFrame à une nouvelle liste d'étiquettes : il réordonne, et crée des lignes `NaN` pour les étiquettes inconnues. (À ne pas confondre avec `rename`, qui change les noms.)

```python
s = pd.Series([10, 20, 30], index=[0, 2, 4])
print(s.reindex([0, 1, 2, 3, 4, 5]).tolist())
print(s.reindex([0, 1, 2, 3, 4, 5], method="ffill").tolist())
print(s.reindex([0, 1, 2, 3, 4, 5], method="bfill").tolist())
print(s.reindex([0, 1, 2, 3, 4, 5], fill_value=100).tolist())
print(pd.Series([10, 40], index=[0, 3]).reindex(range(5), method="ffill", limit=1).tolist())
```

```sortie
[10.0, nan, 20.0, nan, 30.0, nan]
[10, 10, 20, 20, 30, 30]
[10.0, 20.0, 20.0, 30.0, 30.0, nan]
[10, 100, 20, 100, 30, 100]
[10.0, 10.0, nan, 40.0, 40.0]
```

```grille method="ffill" : on recopie la dernière valeur connue vers l'avant
#cols: 0 1 2 3 4 5
#rows: avant ffill bfill
10 ~NaN 20 ~NaN 30 ~NaN
10 *10 20 *20 30 *30
10 !20 20 !30 30 ~NaN
```

| Option | Effet |
|---|---|
| `method="ffill"` (`"pad"`) | propage la dernière valeur valide vers l'avant |
| `method="bfill"` (`"backfill"`) | prend la valeur valide suivante |
| `method="nearest"` | la plus proche (index trié, numérique) |
| `fill_value=v` | remplit les nouvelles lignes par une constante |
| `limit=n` | au plus n trous consécutifs remplis |

`a.reindex_like(b)` donne à `a` exactement l'index et les colonnes de `b` (utile en Machine Learning pour que le jeu de test ait les mêmes colonnes que le jeu d'entraînement).

## 6. Parcourir un DataFrame

| Boucle | Donne | Remarque |
|---|---|---|
| `for col in df:` | les **noms de colonnes** | souvent une surprise |
| `for nom, serie in df.items():` | (nom, Series) par colonne | |
| `for idx, ligne in df.iterrows():` | (index, Series) par ligne | lent ; peut changer les types |
| `for ligne in df.itertuples():` | un *namedtuple* par ligne : `ligne.Index`, `ligne.Age` | **plus rapide**, garde les types |

```python
print(list(df)[:2])
for ligne in df.head(2).itertuples():
    print(ligne.Index, ligne.Nom, ligne.Salaire)
```

```sortie
['Nom', 'Age']
0 Ali 10000
1 Amina 5000
```

> [!prof] Boucler sur les lignes est **très lent**. Cherche toujours d'abord l'opération vectorisée (`df["A"] * df["B"]`). Si une boucle est inévitable : `itertuples()` plutôt que `iterrows()`.

## 7. Trier

```python
print(df.sort_values(by="Salaire", ascending=False)["Nom"].tolist())
print(df.sort_values(by=["Departement", "Age"], ascending=[True, False])[["Departement", "Nom"]].values.tolist())
print(df.sort_index(ascending=False).index.tolist(), df.sort_index(axis=1).columns.tolist())
```

```sortie
['Yassine', 'Hanane', 'Ali', 'Saad', 'Amina']
[['IT', 'Saad'], ['IT', 'Ali'], ['IT', 'Yassine'], ['RH', 'Amina'], ['Ventes', 'Hanane']]
[4, 3, 2, 1, 0] ['Age', 'Departement', 'Nom', 'Salaire']
```

- `sort_values(by=...)` : par **contenu**. Avec une liste, tri hiérarchique : d'abord la 1re colonne, la 2e départage les égalités. `ascending` accepte aussi une liste.
- `sort_index()` : par **étiquettes** des lignes ; `axis=1` trie l'**ordre des colonnes**.

## 8. Transformer : `apply` et `map`

| Méthode | Reçoit | Usage |
|---|---|---|
| `serie.apply(f)` | chaque **valeur** | formule personnalisée |
| `df.apply(f)` (axis=0) | chaque **colonne** (une Series) | statistique par colonne |
| `df.apply(f, axis=1)` | chaque **ligne** (une Series) | calcul qui combine plusieurs colonnes d'un individu |
| `df.map(f)` (ex-`applymap`) | chaque **case** | transformation cellule par cellule |

```python
print(df["Salaire"].apply(lambda s: s * 1.05).tolist()[:2])
print(df.apply(lambda ligne: f"{ligne['Nom']} ({ligne['Departement']})", axis=1).tolist()[:2])
print(df[["Age", "Salaire"]].apply(lambda col: col.max() - col.min()).to_dict())
print(df[["Nom", "Departement"]].head(2).map(str.upper).values.tolist())
```

```sortie
[10500.0, 5250.0]
['Ali (IT)', 'Amina (RH)']
{'Age': 23, 'Salaire': 10000}
[['ALI', 'IT'], ['AMINA', 'RH']]
```

> [!attention] `applymap()` du cours a été **renommée `map()`** en Pandas 2.1, puis **supprimée en Pandas 3**. Si `df.applymap` plante chez toi, écris `df.map`. Le principe est identique : une fonction appliquée à chaque case.

## 9. Agréger : `agg`

**Agréger** = résumer beaucoup de valeurs en une seule (somme, moyenne, max…). `agg()` (alias `aggregate()`) permet **plusieurs** fonctions à la fois, ou des fonctions **différentes par colonne**.

```python
num = df[["Age", "Salaire"]]                      # pas de texte : mean planterait
print(num.agg(["sum", "min"]))
print(df.agg({"Age": ["mean"], "Salaire": ["max"]}).fillna("-"))
def etendue(x):
    return x.max() - x.min()
print(num.agg(etendue).tolist(), df["Departement"].unique().tolist(), df["Departement"].nunique())
```

```sortie
     Age  Salaire
sum  139    49500
min   19     5000
       Age  Salaire
mean  27.8        -
max      -  15000.0
[23, 10000] ['IT', 'RH', 'Ventes'] 3
```

- `count()` : nombre de valeurs **non manquantes** par colonne. `unique()` : les valeurs distinctes. `nunique()` : **combien** il y en a.
- `df.select_dtypes(include="number")` garde toutes les colonnes numériques, même celles ajoutées plus tard (plus robuste qu'une liste écrite à la main). `include="object"` (ou `"str"` en Pandas 3) pour le texte.

## 10. Regrouper : `groupby` (Split · Apply · Combine)

```flux Le paradigme Split-Apply-Combine
Split : découper en groupes (une valeur de la clé = un groupe) -> Apply : calculer sur chaque groupe -> Combine : rassembler les résultats
```

```python
ventes = pd.DataFrame({
    "Ville": ["Casablanca", "Casablanca", "Marrakech", "Marrakech", "Marrakech"],
    "Vendeur": ["Amine", "Khadija", "Youssef", "Salma", "Mehdi"],
    "Ventes_DH": [20000, 30000, 15000, 10000, 5000],
})
g = ventes.groupby("Ville")
print(g["Ventes_DH"].agg(["sum", "mean"]))
print(g.get_group("Casablanca")["Vendeur"].tolist())
```

```sortie
              sum     mean
Ville                     
Casablanca  50000  25000.0
Marrakech   30000  10000.0
['Amine', 'Khadija']
```

```etapes Split · Apply · Combine sur les ventes
Split :: Casablanca → [20000, 30000] ; Marrakech → [15000, 10000, 5000]
Apply (sum) :: Casablanca : 50000 ; Marrakech : 30000
Apply (mean) :: Casablanca : 25000 ; Marrakech : 10000
Combine :: un tableau d'**une ligne par ville** (5 lignes → 2 lignes)
```

Les trois façons d'appliquer, à bien distinguer :

| | `agg` | `transform` | `filter` |
|---|---|---|---|
| Fait | un résumé par groupe | un résumé **recopié sur chaque ligne** | garde ou supprime des **groupes entiers** |
| Taille du résultat | **1 ligne par groupe** | **même nombre de lignes** qu'au départ | ≤ au départ |
| Exemple | total par ville | total de la ville à côté de chaque vendeur | villes dont le total > 40 000 DH |

```python
ventes["Total_Ville"] = g["Ventes_DH"].transform("sum")
ventes["Part_%"] = (100 * ventes["Ventes_DH"] / ventes["Total_Ville"]).round(1)
print(ventes)
print(ventes.groupby("Ville").filter(lambda x: x["Ventes_DH"].sum() > 40000)["Vendeur"].tolist())
```

```sortie
        Ville  Vendeur  Ventes_DH  Total_Ville  Part_%
0  Casablanca    Amine      20000        50000    40.0
1  Casablanca  Khadija      30000        50000    60.0
2   Marrakech  Youssef      15000        30000    50.0
3   Marrakech    Salma      10000        30000    33.3
4   Marrakech    Mehdi       5000        30000    16.7
['Amine', 'Khadija']
```

> [!astuce] `groupby(["Departement", "Ville"])` regroupe sur **plusieurs clés** (index hiérarchique). On peut parcourir les groupes : `for cle, groupe in df.groupby("Ville"):`.

## Niveau examen · Copy-on-Write, `pd.cut` et les regroupements à plusieurs clés

Trois outils du TP 4 ne sont pas dans les diapos de manipulation, et ce sont précisément ceux qui donnent les sorties les plus « piégeuses » : l'affectation en chaîne sous Pandas 3, le découpage en classes avec `pd.cut`, et le `groupby` sur deux colonnes.

### Copy-on-Write : pourquoi `df[masque]["col"] = 0` ne fait rien

Depuis Pandas 3, toute sélection se comporte comme une **copie**. Écrire en deux temps, d'abord `df[masque]` puis `["n"] = 0`, modifie cette copie, jamais `df`.

```python
df = pd.DataFrame({"v": ["A", "B", "A"], "n": [1, 2, 5]})
df[df["n"] > 1]["n"] = 0
print(df["n"].tolist())
df.loc[df["n"] > 1, "n"] = 0
print(df["n"].tolist())
```

```sortie
[1, 2, 5]
[1, 0, 0]
```

> [!retenir] Pour modifier des cases choisies par une condition, une seule écriture est sûre : `df.loc[condition, "colonne"] = valeur`, en **un seul** crochet.

### `pd.cut` : des classes fermées à droite

`pd.cut(serie, bins=[b0, b1, b2, …], labels=[…])` range chaque valeur dans un intervalle **(b0, b1]**, **(b1, b2]**… : ouvert à gauche, fermé à droite. Une valeur égale à la borne de gauche du premier intervalle n'appartient à **aucune** classe et donne `NaN`.

```python
x = pd.Series([0, 1, 5, 10])
print(pd.cut(x, bins=[0, 5, 10]).astype(str).tolist())
print(pd.cut(x, bins=[0, 5, 10], right=False).astype(str).tolist())
print(pd.cut(x, bins=[0, 5, 10], include_lowest=True).astype(str).tolist())
```

```sortie
[nan, '(0.0, 5.0]', '(0.0, 5.0]', '(5.0, 10.0]']
['[0.0, 5.0)', '[0.0, 5.0)', '[5.0, 10.0)', nan]
['(-0.001, 5.0]', '(-0.001, 5.0]', '(-0.001, 5.0]', '(5.0, 10.0]']
```

> [!piege] Dans le TP 4, la classe « Très léger » est (0, 50] : la personne de 50,00 kg y entre, celle de 50,02 kg passe dans « Léger ». Le choix des bornes change les effectifs : vérifie toujours avec `value_counts()`.

> [!astuce] `pd.cut` coupe selon des **bornes que tu choisis** ; `pd.qcut(serie, 4)` coupe en 4 classes de **même effectif** (les quartiles). Si l'énoncé dit « quatre groupes de taille égale », c'est `qcut`.

### `groupby` sur deux colonnes et `observed=True`

Avec deux clés, le résultat a un **index à deux niveaux** (un `MultiIndex`). Quand une des clés est une catégorie (comme le résultat de `pd.cut`), `observed=True` ne garde que les combinaisons qui existent vraiment dans les données.

```python
d = pd.DataFrame({"Age": [21, 21, 22], "Cat": pd.Categorical(["L", "M", "L"], categories=["L", "M", "T"]), "S": [10, 20, 30]})
print(d.groupby(["Age", "Cat"], observed=True)["S"].mean().to_dict())
print(len(d.groupby(["Age", "Cat"], observed=False)["S"].mean()))
```

```sortie
{(21, 'L'): 10.0, (21, 'M'): 20.0, (22, 'L'): 30.0}
6
```

Sans `observed=True`, Pandas crée une ligne pour chaque combinaison possible (2 âges × 3 catégories = 6), y compris celles qui n'existent pas, remplies de `NaN`.

### `agg`, `transform`, `size`, `count` : quatre réponses différentes

```python
df = pd.DataFrame({"v": ["A", "B", "A"], "n": [1, 2, 5]})
g = df.groupby("v")["n"]
print(g.sum().to_dict(), g.agg(["min", "max"]).loc["A"].tolist())
print(g.transform("mean").tolist(), df.groupby("v").size().tolist())
```

```sortie
{'A': 6, 'B': 2} [1, 5]
[3.0, 2.0, 3.0] [2, 1]
```

| Méthode | Nombre de lignes du résultat | Usage |
|---|---|---|
| `g.sum()`, `g.mean()`, `g.agg([...])` | une par groupe | tableau récapitulatif |
| `g.transform("mean")` | autant que le DataFrame | ajouter « la moyenne de mon groupe » à chaque ligne |
| `df.groupby("v").size()` | une par groupe | effectif, `NaN` compris |
| `g.count()` | une par groupe | nombre de valeurs **non manquantes** |

## Ce qui tombe à l'examen

**Probable :** un `groupby` à prévoir (somme ou moyenne par groupe), un filtre avec condition, la différence `loc` / `iloc` sur un découpage, et `agg` contre `transform`.

| Instruction | Taille du résultat |
|---|---|
| `df.groupby("Ville")["Ventes"].sum()` | une ligne par ville |
| `df.groupby("Ville")["Ventes"].transform("sum")` | une ligne par ligne d'origine |
| `df.loc[1:3]` | lignes d'étiquettes 1, 2 **et 3** |
| `df.iloc[1:3]` | positions 1 et 2 (3 exclu) |
| `df[df["Ventes"] > 25]` | seulement les lignes qui vérifient la condition |

> [!astuce] **`loc` inclut la fin, `iloc` l'exclut.** Moyen mnémotechnique : **l**oc = **l**abel = on donne la dernière **l**igne voulue ; **i**loc = **i**ndice comme en Python = la fin est exclue.

> [!retenir] Plusieurs conditions : `df[(df["Ventes"] > 25) & (df["Ville"] == "Rabat")]`, avec `&`, `|` et des parenthèses, comme pour les masques NumPy.

## QCM du chapitre

```qcm
? `df[["Age"]]` renvoie :
- une Series de la colonne Age
+ un DataFrame d'une colonne
- une liste Python des âges
- une erreur de syntaxe
= Les doubles crochets gardent le format DataFrame, même pour une seule colonne.

? Après `df.drop(columns=["Age"])` (sans réaffectation ni inplace), la colonne Age :
+ est toujours dans df
- est supprimée de df
- est mise à NaN
- est déplacée à la fin
= drop renvoie une copie ; il faut `df = df.drop(...)` ou `inplace=True`.

? Quelle méthode ajoute une colonne à une position précise ?
- `assign`
+ `insert`
- `concat`
- `rename`
= `df.insert(loc, nom, valeurs)` place la colonne à l'indice loc.

? `df.sum(axis=1)` renvoie :
- une somme par colonne
+ une somme par ligne
- la somme totale
- une erreur
= axis=1 parcourt de gauche à droite : les colonnes sont écrasées, il reste une valeur par ligne.

? Comment ajouter les lignes de df2 sous df1 en Pandas 2 et plus ?
- `df1.append(df2)`
+ `pd.concat([df1, df2])`
- `df1 + df2`
- `df1.merge(df2)`
= `append` a été supprimé ; on passe une **liste** à `pd.concat`.

? Quel filtre est correct ?
- `df[df.Age > 20 and df.Salaire > 9000]`
+ `df[(df.Age > 20) & (df.Salaire > 9000)]`
- `df[df.Age > 20 & df.Salaire > 9000]`
- `df.loc[df.Age > 20, df.Salaire > 9000]`
= `&` avec des parenthèses autour de chaque condition.

? `pd.Series([1, 2], index=[0, 2]).reindex([0, 1, 2], method="ffill")` vaut :
+ `[1, 1, 2]`
- `[1, 2, 2]`
- `[1, NaN, 2]`
- `[1, 0, 2]`
= ffill recopie la dernière valeur connue (1) dans le trou.

? Quelle boucle est la plus rapide et garde les types ?
- `iterrows()`
+ `itertuples()`
- `for col in df`
- `items()`
= itertuples renvoie des namedtuples ; iterrows renvoie des Series (lent, peut convertir les types).

? `df.apply(f, axis=1)` envoie à f :
- chaque colonne
+ chaque ligne
- chaque case
- le DataFrame entier
= axis=1 : de gauche à droite, une ligne à la fois (pour combiner plusieurs colonnes d'un individu).

? Après `groupby("Ville")["Ventes"].transform("sum")` sur 5 lignes et 2 villes, on obtient :
- 2 valeurs, une par ville
+ 5 valeurs, une par ligne
- 1 valeur, le total général
- une erreur de dimension
= transform garde la taille d'origine ; c'est agg qui réduit à une ligne par groupe.

? `groupby("Ville").filter(lambda g: g["Ventes"].sum() > 40000)` :
- garde les vendeurs dont les ventes dépassent 40 000
+ garde toutes les lignes des villes dont le total dépasse 40 000
- renvoie un booléen par ville
- calcule la somme par ville
= filter garde ou supprime des groupes entiers.

? `df["Ville"].nunique()` renvoie :
- la liste des villes distinctes
+ le nombre de villes distinctes
- la ville la plus fréquente
- le nombre de lignes
= unique() donne les valeurs, nunique() leur nombre.

? `df = pd.DataFrame({"v": ["A", "B", "A"], "n": [1, 2, 5]})`. Que vaut `df.groupby("v")["n"].sum().to_dict()` ?
+ `{'A': 6, 'B': 2}`
- `{'A': 1, 'B': 2}`
- `{'A': 3.0, 'B': 2.0}`
- `{'A': 5, 'B': 2}`
= Groupe A : lignes 0 et 2, 1 + 5 = 6. Groupe B : 2.

? Même `df` : que vaut `df.groupby("v")["n"].transform("mean").tolist()` ?
- `[3.0, 2.0]`
- `[2.67, 2.67, 2.67]`
- `[1.0, 2.0, 5.0]`
+ `[3.0, 2.0, 3.0]`
= `transform` renvoie une valeur **par ligne** : la moyenne de son groupe. A vaut (1 + 5) / 2 = 3, B vaut 2.

? Sous Pandas 3, même `df` : après `df[df["n"] > 1]["n"] = 0`, que vaut `df["n"].tolist()` ?
- `[1, 0, 0]`
- `[0, 0, 0]`
+ `[1, 2, 5]`
- `[0, 2, 5]`
= Copy-on-Write : `df[df["n"] > 1]` est une copie, on modifie la copie. Pour modifier `df` : `df.loc[df["n"] > 1, "n"] = 0`.

? Même `df` : que vaut `df.groupby("v")["n"].agg(["min", "max"]).loc["A"].tolist()` ?
- `[1, 2]`
+ `[1, 5]`
- `[2, 5]`
- `[6]`
= Une ligne par groupe, une colonne par fonction : pour A, min 1 et max 5.

? Même `df` : que vaut `df["n"].idxmax()` ?
- 5
- `'A'`
+ 2
- 3
= `idxmax` renvoie l'**étiquette** de la ligne du maximum (ici la ligne 2, qui contient 5), pas la valeur.

? Même `df` : que vaut `df["v"].map({"A": "x"}).tolist()` ?
- `['x', 'B', 'x']`
+ `['x', nan, 'x']`
- `['x', 'x']`
- `KeyError`
= Avec un dictionnaire, `map` donne `NaN` aux valeurs absentes du dictionnaire. Pour garder B : `replace({"A": "x"})`.

? Que vaut `pd.cut(pd.Series([1, 5, 10]), bins=[0, 5, 10]).astype(str).tolist()` ?
- `['[0, 5)', '[5, 10)', 'nan']`
+ `['(0, 5]', '(0, 5]', '(5, 10]']`
- `['(0, 5]', '(5, 10]', '(5, 10]']`
- `['(0, 5]', '(0, 5]', 'nan']`
= Les intervalles sont fermés à droite : 5 est dans (0, 5] et 10 dans (5, 10].

? Que donne `pd.cut(pd.Series([0]), bins=[0, 5, 10]).isna().iloc[0]` ?
- `False`, 0 est dans (0, 5]
- `ValueError`
- `False`, 0 est dans une classe à part
+ `True`, 0 n'appartient à aucune classe
= 0 est exclu de (0, 5] car l'intervalle est ouvert à gauche : la valeur n'a pas de classe, d'où `NaN`. `include_lowest=True` l'inclurait.

? Même `df` : que vaut `df.groupby("v").size().tolist()` ?
- `[3]`
- `[6, 2]`
+ `[2, 1]`
- `[1, 1, 1]`
= `size` compte les lignes de chaque groupe : A en a 2, B en a 1.

? Même `df` : que vaut `pd.concat([df, df]).index.tolist()` ?
- `[0, 1, 2, 3, 4, 5]`
+ `[0, 1, 2, 0, 1, 2]`
- `[0, 1, 2]`
- `ValueError`
= `concat` garde les index d'origine, d'où des doublons. `ignore_index=True` renumérote de 0 à 5.

? Même `df` : que fait `df.drop(0).loc[0]` ?
+ Il lève `KeyError`
- Il renvoie l'ancienne ligne 1
- Il renvoie une ligne vide
- Il renvoie la ligne supprimée
= Après `drop(0)`, l'étiquette 0 n'existe plus. `loc` cherche une étiquette, pas une position : `iloc[0]` renverrait la ligne d'étiquette 1.

? Même `df` : combien de lignes renvoie `df.query("n >= 2")` ?
- 1
- 3
+ 2
- 0
= `query` filtre avec une condition écrite en texte : 2 et 5 sont supérieurs ou égaux à 2.

? Un groupby sur deux clés, dont une catégorie à 3 modalités, avec 2 âges : combien de lignes avec `observed=False` ?
- 3
- 2
+ 6
- 5
= Toutes les combinaisons possibles : 2 âges × 3 catégories = 6, même celles qui n'existent pas. `observed=True` n'en garderait que 3.
```

## Pour viser 18+

```exercice Pour viser 18+
? `df = pd.DataFrame({"Ville": ["Rabat", "Fès", "Rabat", "Fès", "Rabat"], "Ventes": [10, 20, 30, 40, 50]})`. Que vaut `df.groupby("Ville")["Ventes"].sum()["Rabat"]` ?
reponse: 90
= Rabat : 10 + 30 + 50 = **90**. Fès : 20 + 40 = 60.
? Même DataFrame : que vaut la moyenne des ventes de Fès ?
reponse: 30
= (20 + 40) / 2 = **30**. Ici Rabat a la même moyenne (90 / 3 = 30), bien que son total soit plus grand.
? Même DataFrame : combien de lignes renvoie `df.loc[1:3]` ?
reponse: 3
= **3** : `loc` inclut l'étiquette de fin (1, 2 et 3). `df.iloc[1:3]` n'en renvoie que 2.
? Même DataFrame : combien de lignes renvoie `df[df["Ventes"] > 25]` ?
reponse: 3
= Les ventes 30, 40 et 50 : **3** lignes.
```

## Flashcards

```cartes
Split · Apply · Combine :: groupby coupe en groupes, on applique un calcul, puis on recombine.
agg ou transform :: agg réduit à une ligne par groupe ; transform garde la taille d'origine.
loc[1:3] ou iloc[1:3] :: loc inclut l'étiquette 3 ; iloc exclut la position 3.
drop, rename, sort_values :: Renvoient un nouveau DataFrame : il faut réaffecter (df = ...).
Ajouter des lignes :: pd.concat([df1, df2]) ; df.append a été supprimé.
apply ou map :: map transforme chaque valeur d'une Series ; apply applique une fonction à une Series ou à chaque ligne / colonne.
```
