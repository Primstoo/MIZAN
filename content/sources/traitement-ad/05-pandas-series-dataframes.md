---
id: pandas-bases
titre: Pandas (1) · Series, DataFrames, fichiers et inspection
seance: Séance 5 · 27 octobre 2026
importance: 5
---

**Pandas** est la bibliothèque de manipulation de **données tabulaires** (lignes × colonnes, comme une feuille Excel ou une table SQL). Elle repose sur NumPy (et, depuis la version 2.0, peut utiliser PyArrow pour la mémoire).

```flux Où se place Pandas
Fichiers bruts (CSV, Excel, JSON, SQL) -> pd.read_...() -> DataFrame : nettoyer, filtrer, regrouper -> Graphiques (Matplotlib) ou Machine Learning (scikit-learn)
```

```python
import numpy as np
import pandas as pd
```

> [!prof] Toujours `import pandas as pd`, **jamais** `from pandas import *` : le préfixe `pd.` montre d'où vient chaque fonction. L'ancien objet 3D `Panel` n'existe plus ; pour plus de 2 dimensions on utilise un `MultiIndex`.

## Avant de commencer

Il te faut les tableaux NumPy et les dictionnaires Python.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Avec <code>d = {"a": 1, "b": 2}</code>, que renvoie <code>list(d.keys())</code> ?</summary><p>['a', 'b']. Un DataFrame se construit souvent à partir d'un dictionnaire : les clés deviennent les noms de colonnes.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tableau NumPy avec des étiquettes ».** Une Series, c'est un tableau 1D dont chaque valeur porte un nom (l'index) ; un DataFrame, c'est un tableau 2D dont les lignes et les colonnes portent des noms. Tout ce que tu sais de NumPy reste vrai, en plus lisible.

> [!piege] Confondre l'étiquette et la position. `s["b"]` et `s.loc["b"]` cherchent par étiquette, `s.iloc[1]` par position. Avec un index de nombres, `s[1]` devient ambigu : prends l'habitude de `loc` et `iloc`.

À la fin, tu sais créer une Series et un DataFrame, lire et écrire un fichier CSV ou Excel, et inspecter un jeu de données dès qu'il est chargé.

## 1. Les deux structures

| | **Series** | **DataFrame** |
|---|---|---|
| Dimensions | 1D : une colonne | 2D : lignes × colonnes |
| Repères | un **index** (étiquettes des lignes) | un index **+** des noms de colonnes |
| Types | un type par Series | un type **par colonne** (hétérogène) |
| Lien | — | **une collection de Series qui partagent le même index** |

```python
df = pd.DataFrame({
    "Etudiant": ["Sofia", "Youssef", "Amine", "Youness"],
    "Note_Examen": [14.5, 9.0, 16.5, 12.0],
    "Presence": [True, True, True, False],
})
notes = df["Note_Examen"]
print(type(notes).__name__)
df["Note_Bonus"] = df["Note_Examen"] + 2.0      # vectorisé : pas de boucle
print(df)
```

```sortie
Series
  Etudiant  Note_Examen  Presence  Note_Bonus
0    Sofia         14.5      True        16.5
1  Youssef          9.0      True        11.0
2    Amine         16.5      True        18.5
3  Youness         12.0     False        14.0
```

## 2. Créer une Series

```python
s1 = pd.Series([5, -2, 14])                                  # liste → index 0, 1, 2
s2 = pd.Series(np.array([-1, 12, 11]), index=["x", "y", "z"]) # index personnalisé
s3 = pd.Series({"Rabat": 577, "Fes": 1112, "Agadir": 421})   # clés → index
s4 = pd.Series({"Rabat": 577, "Fes": 1112, "Agadir": 421}, index=["Fes", "Rabat"])  # filtre
s5 = pd.Series(5, index=["a", "b", "c"])                     # scalaire répété
print(s2["y"], s3["Fes"], s4.tolist(), s5.tolist())
```

```sortie
12 1112 [1112, 577] [5, 5, 5]
```

> [!retenir] Quelle que soit la source (liste, tableau NumPy, dictionnaire, scalaire), une Series = **des valeurs 1D + un index**. Avec un scalaire, l'index est obligatoire. Mélanger nombres et texte force le type `object` : on évite pour les calculs.

## 3. Accéder aux valeurs d'une Series

| Écriture | Se base sur | Fin d'un découpage |
|---|---|---|
| `s.loc[...]` | les **étiquettes** (l'index) | **incluse** |
| `s.iloc[...]` | les **positions** 0 … n−1 | **exclue** |
| `s[condition]` | un masque booléen | — |

```python
s = pd.Series([5, -2, 14, 22, 50], index=["a", "b", "c", "d", "e"])
print(s.loc["d"], s.iloc[1])
print(s.loc["b":"d"].tolist(), s.iloc[1:3].tolist())
print(s[s > 14].to_dict())
```

```sortie
22 -2
[-2, 14, 22] [-2, 14]
{'d': 22, 'e': 50}
```

```grille s.loc["b":"d"] → fin INCLUSE (b, c, d)
#cols: a b c d e
#rows: pos étiquette valeur
0 1 2 3 4
a *b *c *d e
5 *-2 *14 *22 50
```

```grille s.iloc[1:3] → fin EXCLUE (positions 1 et 2)
#cols: a b c d e
#rows: pos étiquette valeur
0 !1 !2 3 4
a !b !c d e
5 !-2 !14 22 50
```

> [!piege] **`.loc` inclut la fin, `.iloc` l'exclut.** Question d'examen quasi certaine. `iloc` ignore les étiquettes, `loc` ignore l'ordre.

## 4. Transformer une Series

- `.astype(type)` : change le type (`float` → `int` **tronque**).
- `.tolist()` : convertit en liste Python.
- `.apply(fonction)` : applique une fonction (souvent une `lambda`) à **chaque** élément. Pour un calcul.
- `.map(dictionnaire)` : **remplace** chaque valeur par celle du dictionnaire. Pour encoder des catégories. Une valeur absente du dictionnaire devient `NaN`.

```python
s = pd.Series([1.5, 2.3, 5.3]).astype(int)
print(s.tolist(), s.apply(lambda x: x + 5).tolist())
filieres = pd.Series(["MIP", "SVI", "BCG", "SVI", "GEO"])
print(filieres.map({"MIP": 15, "SVI": 12, "BCG": 19}).tolist())
```

```sortie
[1, 2, 5] [6, 7, 10]
[15.0, 12.0, 19.0, 12.0, nan]
```

## 5. Créer un DataFrame

`pd.DataFrame(data=None, index=None, columns=None, dtype=None)`

| Source | Chaque élément devient… | Exemple |
|---|---|---|
| liste simple | une **ligne** d'une colonne | `pd.DataFrame(["MIP", "SVI"], columns=["Filiere"])` |
| liste de listes | une **ligne** | `[["Youssef", 22], ["Ali", 25]]` |
| **dict de listes** (le plus courant) | clé = **colonne** | `{"Nom": [...], "Age": [...]}` |
| liste de dicts | une **ligne** ; clé manquante → `NaN` | `[{"Nom": "Souad"}, ...]` |
| dict de Series | colonne, **alignée sur l'index** | index final = union des index |
| tableau NumPy 2D | une ligne | `pd.DataFrame(arr, columns=[...])` |

```python
df = pd.DataFrame({"Nom": ["Youssef", "Ali", "Souad"], "Age": [25, 30, 35],
                   "Ville": ["Rabat", "Agadir", "Beni Mellal"]}, index=["E1", "E2", "E3"])
print(df)
print(pd.DataFrame([{"Nom": "Youssef", "Age": 25}, {"Nom": "Souad"}]))
```

```sortie
        Nom  Age        Ville
E1  Youssef   25        Rabat
E2      Ali   30       Agadir
E3    Souad   35  Beni Mellal
       Nom   Age
0  Youssef  25.0
1    Souad   NaN
```

### Alignement sur l'index et le mystère des `float`

```python
df = pd.DataFrame({"Col1": pd.Series([5, -2, 3], index=["a", "b", "c"]),
                   "Col2": pd.Series([2, 6, 3, 14], index=["a", "b", "c", "d"])})
print(df)
```

```sortie
   Col1  Col2
a   5.0     2
b  -2.0     6
c   3.0     3
d   NaN    14
```

```etapes Pourquoi Col1 est passée en décimales
Union des index :: le DataFrame prend l'index a, b, c, d (union des deux Series).
Case vide :: Col1 n'a pas de valeur pour `d` → Pandas y met `NaN`.
NaN est un float :: un entier `int64` ne peut pas contenir `NaN`.
Conséquence :: toute la colonne Col1 est convertie en `float64` : 5 devient 5.0.
Solution :: le type **`"Int64"`** (I majuscule, entier « nullable ») garde les entiers et note le manque `<NA>`.
```

```python
print(pd.Series([1, 2, np.nan]).dtype, pd.Series([1, 2, np.nan], dtype="Int64").tolist())
```

```sortie
float64 [1, 2, <NA>]
```

> [!piege] Un tableau NumPy qui mélange texte et nombres (`[["Youssef", 25, 8000], ...]`) est entièrement en **texte** : le DataFrame obtenu aura des âges `"25"` (chaînes), pas des nombres. Il faudra `astype(int)` avant de calculer.

## 6. Lire et écrire des fichiers

### CSV : `pd.read_csv` / `df.to_csv`

Créons un petit fichier pour tester :

```python
with open("clients.csv", "w", encoding="utf-8") as f:
    f.write("# Export du 12/05/2026\nID,Nom,Age,Ville,Salaire\n1,Youssef,25,Safi,8000\n"
            "2,Souad,30,Agadir,N/A\n3,Ali,22,Rabat,6000\n4,Sara,28,Tanger,9500\n")
df = pd.read_csv("clients.csv", comment="#", na_values=["N/A"], index_col="ID",
                 usecols=["ID", "Nom", "Salaire"], nrows=3)
print(df)
```

```sortie
        Nom  Salaire
ID                  
1   Youssef   8000.0
2     Souad      NaN
3       Ali   6000.0
```

| Paramètre de `read_csv` | Rôle |
|---|---|
| `sep` | séparateur (`,` par défaut, `;`, `\t`) |
| `header` / `names` | ligne d'en-tête / noms imposés si le fichier n'en a pas |
| `usecols` | ne charger **que** ces colonnes (gain de mémoire) |
| `index_col` | colonne qui devient l'**index** |
| `nrows` | ne lire que les N premières lignes de données (tester un gros fichier) |
| `skiprows` | un **entier N** : sauter les N premières lignes ; une **liste** `[0, 2]` : sauter ces lignes précises ; une **lambda** possible |
| `na_values` | textes à lire comme `NaN` (`"N/A"`, `"?"`, `"-"`) |
| `comment` | lignes commençant par ce caractère ignorées |
| `parse_dates`, `dtype`, `encoding` | dates, types forcés (`{"Code_Postal": str}`), encodage |

```grille skiprows=2 vs skiprows=[0, 2] sur le même fichier
#cols: fichier skiprows=2 skiprows=[0,2]
#rows: ligne0 ligne1 ligne2 ligne3
# Metadonnees ~sautée ~sautée
# Titre ~sautée *en-tête
Nom,Prix *en-tête ~sautée
A,100 donnée donnée
```

> [!astuce] Pour un **code postal** ou un identifiant, force `dtype={"Code_Postal": str}` : sinon `"01200"` devient le nombre `1200`.

**Écrire** : `df.to_csv(chemin, sep=",", index=True, header=True, columns=None, na_rep="", float_format=None, mode="w", encoding=...)`.

```python
df = pd.DataFrame({"Nom": ["Youssef", "Sara"], "Salaire": [8500.507, np.nan]})
print(df.to_csv())                                     # sans chemin : renvoie le texte
print(df.to_csv(sep=";", index=False, na_rep="NON_RENSEIGNE", float_format="%.2f"))
```

```sortie
,Nom,Salaire
0,Youssef,8500.507
1,Sara,

Nom;Salaire
Youssef;8500.51
Sara;NON_RENSEIGNE
```

> [!prof] En production : `index=False` (sauf si l'index est une vraie clé comme un ID ou une date), `sep=";"` et `encoding="utf-8-sig"` pour qu'Excel ouvre le fichier correctement avec les accents et l'arabe. `mode="a"` ajoute à la fin au lieu d'écraser.

### Excel : `pd.read_excel` / `df.to_excel`

Nécessite le moteur **openpyxl** pour les `.xlsx`.

```python
with pd.ExcelWriter("ventes.xlsx") as w:
    pd.DataFrame({"Produit": ["PC", "Souris"], "Prix": [1500, 25]}).to_excel(w, sheet_name="Janvier", index=False)
    pd.DataFrame({"Produit": ["Ecran"], "Prix": [900]}).to_excel(w, sheet_name="Fevrier", index=False)
une = pd.read_excel("ventes.xlsx", sheet_name="Fevrier")
toutes = pd.read_excel("ventes.xlsx", sheet_name=None)
print(type(une).__name__, type(toutes).__name__, list(toutes))
print(toutes["Janvier"]["Prix"].sum())
```

```sortie
DataFrame dict ['Janvier', 'Fevrier']
1525
```

> [!retenir] `sheet_name` = un entier ou un nom → **un DataFrame**. Une liste ou `None` (toutes les feuilles) → **un dictionnaire** `{nom_feuille: DataFrame}`. Autres paramètres utiles : `header=2` (l'en-tête est à la 3e ligne), `usecols="A,C"` ou `"A:D"`, `na_values`, `dtype`, `skiprows`.

### JSON : `pd.read_json` / `df.to_json`

Le paramètre **`orient`** décrit la forme du JSON :

| `orient` | Forme | Usage |
|---|---|---|
| `"records"` | `[{"A": 10, "B": 20}, {"A": 30, "B": 40}]` | APIs web (le plus courant) |
| `"columns"` (défaut d'un DataFrame) | `{"A": {"0": 10, "1": 30}, ...}` | |
| `"split"` | `{"columns": [...], "data": [[...]]}` | |

```python
df = pd.DataFrame({"Nom": ["Youssef", "Sara"], "Ville": ["Fès", "Salé"]})
print(df.to_json(orient="records", force_ascii=False))
from io import StringIO
print(pd.read_json(StringIO('[{"A": 10, "B": 20}, {"A": 30, "B": 40}]'), orient="records"))
```

```sortie
[{"Nom":"Youssef","Ville":"Fès"},{"Nom":"Sara","Ville":"Salé"}]
    A   B
0  10  20
1  30  40
```

> [!astuce] `force_ascii=False` garde les accents et l'arabe lisibles (sinon `Fès` devient `Fès`). `indent=4` rend le fichier lisible par un humain.

## 7. Inspecter un DataFrame

```python
df = pd.DataFrame({"Nom": ["Saad", "Amina", "Ali", "Hanane", "Yassine", "Sara"],
                   "Age": [33, 42, 24, 21, 19, 28],
                   "Salaire": [9000, 5000, 10000, 10500, 15000, 7000]})
print(df.head(2))
print(df.tail(1))
print(df.shape, df.size, df.ndim, df.empty)
print(df["Age"].describe().round(2).to_dict())
```

```sortie
     Nom  Age  Salaire
0   Saad   33     9000
1  Amina   42     5000
    Nom  Age  Salaire
5  Sara   28     7000
(6, 3) 18 2 False
{'count': 6.0, 'mean': 27.83, 'std': 8.57, 'min': 19.0, '25%': 21.75, '50%': 26.0, '75%': 31.75, 'max': 42.0}
```

| Méthode / attribut | Renvoie | Sert à |
|---|---|---|
| `head(n)` / `tail(n)` | les n premières / dernières lignes (5 par défaut) | jeter un œil |
| `describe()` | count, mean, std, min, quartiles 25/50/75 %, max | statistiques des colonnes **numériques** |
| `describe(include="all")` | + pour le texte : `count`, `unique`, `top` (valeur la plus fréquente), `freq` | |
| `info()` | **affiche** (renvoie `None`) : types, valeurs non nulles, mémoire | **premier réflexe** après un chargement |
| `.T` | lignes ↔ colonnes | |
| `.shape`, `.size`, `.ndim`, `.empty` | (lignes, colonnes), nb de cases, toujours 2, vide ? | |
| `.axes`, `.dtypes`, `.values` | [index, colonnes], type par colonne, tableau NumPy | |

> [!piege] Le **50 %** de `describe()` est la **médiane**, pas la moyenne. Et `count` compte les valeurs **non manquantes** : s'il est plus petit que le nombre de lignes, il y a des `NaN`.

> [!attention] Avec **Pandas 3**, les colonnes de texte s'affichent avec le type `str` au lieu de `object` (Pandas 2). Le cours a été écrit avec Pandas 2 : ne sois pas surpris par cette différence.

## Niveau examen · l'alignement par index et les nouveautés de Pandas 3

Ton TP 4 tourne sous **Pandas 3**. Plusieurs sorties ont changé par rapport aux cours en ligne écrits pour Pandas 1 ou 2. Un QCM qui affiche une sortie de Pandas 3 piège celui qui a révisé sur un vieux tutoriel.

### L'alignement par étiquettes

Quand Pandas combine deux Series, il ne travaille pas position par position comme NumPy : il **aligne les étiquettes**. Une étiquette présente d'un seul côté donne `NaN`.

```python
s1 = pd.Series([1, 2], index=["a", "b"])
s2 = pd.Series([10, 20], index=["b", "c"])
print((s1 + s2).to_dict())
print(s1.add(s2, fill_value=0).to_dict())
```

```sortie
{'a': nan, 'b': 12.0, 'c': nan}
{'a': 1.0, 'b': 12.0, 'c': 20.0}
```

> [!retenir] L'index du résultat est l'**union** des index. Pour remplacer les absents par 0 avant le calcul : `s1.add(s2, fill_value=0)`.

### Étiquette ou position : le cas des index entiers

```python
s = pd.Series([10, 20, 30], index=[2, 0, 1])
print(s[0], s.loc[0], s.iloc[0])
```

```sortie
20 20 10
```

Avec un index d'entiers, `s[0]` cherche l'**étiquette** 0 (qui vaut 20), pas la première position. C'est la source d'erreurs la plus fréquente : prends l'habitude de `loc` (étiquette) et `iloc` (position).

### Ce qui change avec Pandas 3

| Situation | Pandas 1 et 2 | Pandas 3 (ton TP 4) |
|---|---|---|
| Type d'une colonne de texte dans `df.dtypes` | `object` | `str` |
| `type(df)` affiché | `pandas.core.frame.DataFrame` | `pandas.DataFrame` |
| `df[masque]["col"] = 0` (affectation en chaîne) | modifie parfois `df`, avec un avertissement | **ne modifie jamais** `df` (Copy-on-Write) |
| Nom de la Series rendue par `value_counts()` | le nom de la colonne (avant 2.0) | `count` |

```python
print(pd.Series(["a", "b"]).dtype)
print(pd.Series([1, 2, None]).dtype)
print(pd.Series([3, 1, 3, 2]).value_counts().to_dict())
```

```sortie
str
float64
{3: 2, 1: 1, 2: 1}
```

> [!piege] Une colonne d'entiers qui contient une valeur manquante devient `float64` : `NaN` est un flottant. Pour garder des entiers avec des manquants, il faut le type `"Int64"` (I majuscule).

> [!astuce] `value_counts()` trie les valeurs de la plus fréquente à la moins fréquente. Son premier élément répond donc à « quelle est la valeur la plus fréquente ? », comme `idxmax()` (voir le TP 4).

## Ce qui tombe à l'examen

**Probable :** créer un DataFrame à partir d'un dictionnaire, accéder à une valeur par étiquette ou par position, et les options de `read_csv` (`sep`, `header`, `skiprows`, `index_col`, `usecols`).

```etapes Les 4 réflexes après un chargement
df.shape :: le nombre de lignes et de colonnes, pour vérifier que tout est lu.
df.head() :: les premières lignes, pour vérifier les en-têtes et le séparateur.
df.info() :: les types et les valeurs manquantes (elle affiche et renvoie None).
df.describe() :: les statistiques des colonnes numériques.
```

> [!astuce] **Un CSV marocain ou français mal lu ?** Si tout arrive dans une seule colonne, le séparateur est sans doute `;` : `pd.read_csv("f.csv", sep=";")`. Et si les décimales s'écrivent avec une virgule, ajoute `decimal=","`.

> [!retenir] `skiprows=2` saute les 2 premières lignes ; `skiprows=[0, 2]` saute précisément les lignes 0 et 2. Un entier compte, une liste désigne.

## QCM du chapitre

```qcm
? Quelle structure Pandas est une collection de Series partageant le même index ?
- Series
+ DataFrame
- ndarray
- Panel
= Chaque colonne d'un DataFrame est une Series ; elles partagent l'index des lignes.

? `s = pd.Series([10, 20, 30, 40], index=["a", "b", "c", "d"])`. Que vaut `s.loc["b":"c"].tolist()` ?
- `[20]`
+ `[20, 30]`
- `[20, 30, 40]`
- `[10, 20]`
= Avec `.loc`, la borne de fin est incluse.

? Même Series : que vaut `s.iloc[1:3].tolist()` ?
+ `[20, 30]`
- `[20, 30, 40]`
- `[10, 20, 30]`
- `[30]`
= Positions 1 et 2 : `.iloc` exclut la fin.

? `pd.Series(["A", "B"]).map({"A": 1})` donne :
- `[1, "B"]`
+ `[1.0, NaN]`
- une erreur
- `[1, 0]`
= Une valeur absente du dictionnaire devient NaN, ce qui force le type float.

? Pourquoi une colonne d'entiers devient-elle `float64` quand une valeur manque ?
- Pandas arrondit toujours les entiers
+ `NaN` est un float, et un `int64` ne peut pas le contenir
- À cause de `read_csv`
- Parce que l'index est mélangé
= Pour garder des entiers, on utilise le type nullable `"Int64"`.

? Dans `pd.read_csv("f.csv", skiprows=[0, 2])` :
- on saute les 2 premières lignes
+ on saute les lignes 0 et 2
- on ne lit que les lignes 0 et 2
- on saute une ligne sur deux
= Une liste désigne des lignes précises ; un entier N saute les N premières.

? `pd.read_excel("f.xlsx", sheet_name=None)` renvoie :
- le DataFrame de la première feuille
+ un dictionnaire {nom de feuille : DataFrame}
- une liste de DataFrames
- None
= None (ou une liste) charge plusieurs feuilles, rangées dans un dictionnaire.

? Quel paramètre de `to_csv` évite d'écrire la colonne 0, 1, 2… ?
- `header=False`
+ `index=False`
- `sep=";"`
- `columns=None`
= `index=False` n'écrit pas l'index des lignes.

? Dans `df.describe()`, la ligne `50%` correspond à :
- la moyenne
+ la médiane
- la moitié du maximum
- l'écart-type
= Le 50e percentile est la médiane (Q2).

? `df.info()` renvoie :
- un DataFrame de statistiques
+ None, après avoir affiché un résumé
- la forme (lignes, colonnes)
- les 5 premières lignes
= info() affiche puis renvoie None ; c'est le premier réflexe après un chargement.

? Pour un DataFrame de 120 lignes et 5 colonnes, `df.size` vaut :
- 120
- 5
+ 600
- (120, 5)
= size = nombre de cases = lignes × colonnes ; shape = (120, 5).

? Quel `orient` produit `[{"Nom": "Ali"}, {"Nom": "Sara"}]` ?
+ `"records"`
- `"columns"`
- `"split"`
- `"index"`
= records = une liste d'objets, un par ligne : le format des APIs web.

? `s1 = pd.Series([1, 2], index=["a", "b"])` et `s2 = pd.Series([10, 20], index=["b", "c"])`. Que vaut `(s1 + s2).tolist()` ?
- `[11, 22]`
- `[1.0, 12.0, 20.0]`
- `[12]`
+ `[nan, 12.0, nan]`
= Pandas aligne les étiquettes : seule `b` est commune (2 + 10). `a` et `c` n'existent que d'un côté, d'où `nan`.

? Sous Pandas 3, qu'affiche `pd.Series(["a", "b"]).dtype` ?
- `object`
+ `str`
- `category`
- `string[pyarrow]`
= Pandas 3 donne aux colonnes de texte le type `str`. Avant Pandas 3, on lisait `object`. Ton TP 4 affiche bien `str` pour Nom et Prénom.

? Quel est le type de `pd.Series([1, 2, None])` ?
- `int64`
- `object`
- `str`
+ `float64`
= La valeur manquante est un `NaN`, qui est un flottant : toute la colonne passe en `float64`.

? `s = pd.Series([10, 20, 30], index=[2, 0, 1])`. Que vaut `s[0]` ?
- 10
+ 20
- 30
- `KeyError`
= Avec un index d'entiers, `[]` cherche l'**étiquette** 0, qui porte la valeur 20. La première position serait `s.iloc[0]`.

? Même Series : que vaut `s.iloc[0]` ?
+ 10
- 20
- 2
- 30
= `iloc` ignore les étiquettes : position 0, valeur 10.

? Que vaut `pd.Series([3, 1, 3, 2]).value_counts().tolist()` ?
- `[3, 1, 3, 2]`
- `[1, 1, 2]`
+ `[2, 1, 1]`
- `[3, 1, 2]`
= Le nombre d'apparitions de chaque valeur, de la plus fréquente à la moins fréquente : 3 apparaît 2 fois, 1 et 2 une fois.

? `df = pd.DataFrame({"a": [1, 2, 3]})`. Que valent `df.shape` et `df["a"].shape` ?
+ `(3, 1) (3,)`
- `(3, 1) (3, 1)`
- `(1, 3) (3,)`
- `(3,) (3,)`
= Un DataFrame est toujours en 2D (lignes, colonnes). Une colonne extraite avec `df["a"]` est une Series, en 1D.

? Que valent `pd.Series([1, 2, 3]).std()` et `np.std([1, 2, 3])` ?
- `0.8165 0.8165`
- `1.0 1.0`
- `0.8165 1.0`
+ `1.0 0.8165`
= Pandas divise par n − 1 (écart-type d'échantillon), NumPy par n : √(2/2) = 1 et √(2/3) ≈ 0,8165.

? `df = pd.DataFrame([[1, 2], [3, 4]], columns=["x", "y"])`. Que vaut `df.loc[1, "y"]` ?
+ 4
- 2
- 3
- `KeyError`
= Ligne d'étiquette 1 (la seconde), colonne `y` : 4.

? `s = pd.Series([5, 6, 7])`. Que vaut `s[s > 5].index.tolist()` ?
- `[0, 1]`
- `[6, 7]`
+ `[1, 2]`
- `[True, True]`
= Le filtre garde les étiquettes d'origine : 6 et 7 étaient aux étiquettes 1 et 2. L'index n'est pas renuméroté.

? Que fait `pd.read_csv("f.csv", index_col=0)` ?
- Il saute la première ligne
- Il ne lit que la première colonne
- Il numérote les lignes à partir de 0
+ Il utilise la première colonne du fichier comme index
= Sans `index_col`, Pandas crée un `RangeIndex` 0, 1, 2… (c'est le cas du TP 4, où `id` reste une colonne ordinaire).

? Sur un DataFrame avec des colonnes `Nom` (texte) et `Age` (entier), quelles colonnes `df.describe()` résume-t-il ?
- `Nom` et `Age`
- `Nom`, la colonne de texte
- `Age` et l'index du DataFrame
+ `Age`, la colonne numérique
= Par défaut, `describe()` ne garde que les colonnes numériques. Avec `include="all"`, il ajoute `unique`, `top` et `freq` pour le texte.
```

## Pour viser 18+

```exercice Pour viser 18+
? `s = pd.Series([10, 20, 30], index=["a", "b", "c"])`. Que vaut `s["b"]` ?
reponse: 20
= Accès par étiquette : **20**. `s.iloc[1]` donne la même valeur, par position.
? Même Series : que vaut `s.iloc[-1]` ?
reponse: 30
= `iloc` accepte les positions négatives comme une liste : la dernière valeur, **30**.
? `pd.DataFrame({"Nom": ["A", "B", "C"], "Note": [12, 15, 9]})` : combien de lignes a ce DataFrame ?
reponse: 3
= Chaque clé devient une colonne, chaque liste en donne les valeurs : **3** lignes et 2 colonnes, `shape` = (3, 2).
```

## Flashcards

```cartes
Series :: Tableau 1D dont chaque valeur porte une étiquette (l'index).
DataFrame :: Tableau 2D avec des étiquettes de lignes (index) et de colonnes.
loc ou iloc :: loc cherche par étiquette, iloc par position.
df.info() :: Affiche types, valeurs non nulles et mémoire, puis renvoie None.
CSV lu dans une seule colonne :: Le séparateur est sans doute ; : read_csv(..., sep=";").
skiprows=2 ou skiprows=[0, 2] :: Un entier saute les N premières lignes ; une liste saute ces lignes-là.
```
