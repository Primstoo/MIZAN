---
id: examen-blanc-qcm
titre: Examen blanc QCM · format annoncé pour décembre
seance: Révision finale · décembre 2026
importance: 5
---

Le Pr Madani a annoncé un examen composé **d'au moins 90 % de QCM**, sur les notions de cours et les TP. Ce chapitre est un examen blanc à ce format : 40 questions qui couvrent les quatre séances de NumPy et Pandas, les fonctions Python et les TP 1 à 4, mélangées comme le jour J. Chaque sortie de code a été obtenue en exécutant réellement le code (Python 3, NumPy 2, Pandas 3).

## Avant de commencer

Ce chapitre se fait **en dernier**, après les QCM de chaque chapitre. Prévois 50 minutes, sans ordinateur et sans notes.

```exercice Vérifie ton prérequis
? Combien de chapitres de ce module as-tu terminés avec au moins 8/10 au QCM ? Note le nombre (de 0 à 11) avant de commencer.
reponse: 11
indice: L'examen blanc n'a de valeur que si les chapitres sont maîtrisés.
= L'idéal est **11** sur 11. S'il t'en manque, refais d'abord les QCM des chapitres concernés : cet examen mesure ta maîtrise, il ne remplace pas les chapitres.
```

## Comment aborder ce chapitre

> [!astuce] **Méthode du QCM de code, en 3 passes.** Passe 1 (20 min) : réponds à tout ce qui est immédiat. Passe 2 (20 min) : les questions de sortie de code, en écrivant le tableau intermédiaire sur ton brouillon. Passe 3 (10 min) : relis les questions où un mot change tout (« ne… pas », « exactement », « par défaut »).

> [!piege] Répondre de mémoire « à l'œil ». Les distracteurs d'un QCM de code sont des sorties **presque** justes : un indice décalé de 1, une borne incluse au lieu d'exclue, n au lieu de n − 1. Recalcule toujours au brouillon.

À la fin, tu sais où tu en es, question par question, et tu as une liste précise des notions à revoir avant le jour J.

## Barème et lecture du score

| Score | Niveau | Ce que tu fais ensuite |
|---|---|---|
| 36 à 40 | prêt pour 18+ | refais seulement les questions ratées |
| 30 à 35 | solide | relis les encadrés « Piège » des chapitres concernés |
| 24 à 29 | fragile | refais les QCM des chapitres où tu as perdu des points |
| moins de 24 | à reprendre | reprends les chapitres dans l'ordre, puis refais cet examen |

> [!prof] Le format exact (nombre de questions, points négatifs, durée) n'a pas été publié. Si les mauvaises réponses font perdre des points, ne réponds qu'aux questions où tu as éliminé au moins deux propositions.

## Ce qui tombe à l'examen

Les 40 questions suivent la répartition probable du cours : un quart sur les fonctions et NumPy de base, un quart sur NumPy avancé (matrices, aléatoire, statistiques), un quart sur Pandas, un quart sur les TP 3 et 4.

```etapes Traiter une question de sortie de code
Lire la dernière ligne d'abord :: Ce que la question demande d'afficher : une forme, une valeur, un type, une erreur ?
Dérouler ligne par ligne :: Écris l'état des variables après chaque ligne, sans sauter d'étape.
Chercher l'exception :: Une division par zéro, un indice hors limites, un and entre masques, une clé absente ?
Éliminer :: Barre les propositions de mauvaise forme ou de mauvais type avant de choisir.
```

> [!attention] Les trois erreurs les plus fréquentes sur ce type d'examen : confondre vue et copie en NumPy, oublier que `loc` inclut la fin d'une tranche, et compter les positions à partir de 1.

## QCM · Partie 1 · Fonctions et NumPy de base

```qcm
? Que vaut `f()` après deux appels `f(); f()` avec `def f(L=[]): L.append(1); return L` ?
- `[1]`
- `[1, 1]`
- `[]`
+ `[1, 1, 1]`
= La liste par défaut est créée une seule fois, à la définition. Le troisième appel la trouve déjà avec deux éléments.

? Que renvoie `somme(1, 2, 3)` avec `def somme(*args): return sum(args) * len(args)` ?
- 6
+ 18
- 3
- 9
= `args` vaut (1, 2, 3) : somme 6, longueur 3, produit 18.

? Que vaut `x` après `def g(): x = 5` puis `x = 1; g()` ?
- 5
- None
- Une NameError
+ 1
= Le `x = 5` de la fonction est une variable locale. Le `x` global n'est pas touché.

? Que vaut `list(map(lambda v: v ** 2, filter(lambda v: v % 2, range(6))))` ?
- `[0, 4, 16]`
+ `[1, 9, 25]`
- `[1, 9, 25, 36]`
- `[0, 1, 4, 9, 16, 25]`
= `filter` garde les impairs 1, 3, 5 (v % 2 vaut 1, donc vrai), puis `map` les élève au carré.

? Que renvoie `np.arange(12).reshape(3, -1).shape` ?
- `(3, 3)`
- `(4, 3)`
+ `(3, 4)`
- `(3, 12)`
= −1 demande à NumPy de calculer la dimension : 12 / 3 = 4.

? Après `a = np.arange(5); b = a[1:4]; b[0] = 99`, que vaut `a.tolist()` ?
- `[0, 1, 2, 3, 4]`
- `[99, 1, 2, 3, 4]`
- `[0, 99, 2, 3]`
+ `[0, 99, 2, 3, 4]`
= Une tranche NumPy est une vue : modifier `b[0]` modifie `a[1]`.

? Quelle est la forme de `np.array([1, 2, 3]) + np.array([[10], [20]])` ?
+ `(2, 3)`
- `(3,)`
- `(2,)`
- Une ValueError, les formes sont incompatibles
= Diffusion : (3,) devient (1, 3), (2, 1) s'étire, le résultat est (2, 3).

? Que renvoie `np.array([1, 2, 3]) + np.array([1, 2])` ?
- `[2, 4, 3]`, le 3 restant seul
+ Une `ValueError` : formes incompatibles
- `[2, 4]`, le tableau le plus court l'emporte
- `[[2, 3], [3, 4], [4, 5]]`
= Les dimensions comparées, 3 et 2, ne sont ni égales ni égales à 1.

? Que vaut `m[m > 4].tolist()` avec `m = np.arange(9).reshape(3, 3)` ?
- `[[5], [6, 7, 8]]`
- `[4, 5, 6, 7, 8]`
- `[[False, False, False], [False, False, True], [True, True, True]]`
+ `[5, 6, 7, 8]`
= Un masque booléen renvoie toujours un tableau à une dimension, lu ligne par ligne.

? Quel est le `dtype` de `np.array([1, 2, 3.5])` ?
+ `float64`
- `int64`
- `object`
- `float32`
= Un seul flottant suffit : NumPy convertit tout le tableau vers le type commun, float64.
```

## QCM · Partie 2 · Matrices, aléatoire et statistiques

```qcm
? Que vaut `(A * B)[0, 1]` avec `A = np.array([[1, 2], [3, 4]])` et `B = np.array([[5, 6], [7, 8]])` ?
- 22
- 19
+ 12
- 8
= `*` multiplie case par case : 2 × 6 = 12. Le produit matriciel `A @ B` donnerait 1 × 6 + 2 × 8 = 22.

? Même A et B : que vaut `(A @ B)[0, 1]` ?
+ 22
- 12
- 19
- 50
= Ligne 0 de A fois colonne 1 de B : 1 × 6 + 2 × 8 = 22.

? Que vaut `round(np.linalg.det(np.array([[2, 1], [4, 3]])), 6)` ?
+ 2.0
- 10.0
- -2.0
- 0.0
= 2 × 3 − 1 × 4 = 2. NumPy calcule en flottant, d'où l'arrondi.

? `A` est une matrice 3 × 3 de déterminant 2. Que vaut `np.linalg.det(2 * A)` ?
- 4.0
+ 16.0
- 8.0
- 2.0
= det(kA) = kⁿ det(A) : 2³ × 2 = 16. Chacune des 3 lignes est multipliée par 2.

? Que renvoie `np.linalg.inv(np.array([[1, 2], [2, 4]]))` ?
- La matrice `[[4, -2], [-2, 1]]`
- Une matrice de zéros
+ Une `LinAlgError` : la matrice est singulière
- La matrice identité
= La deuxième ligne vaut deux fois la première : déterminant nul, pas d'inverse.

? Quelle valeur maximale peut renvoyer `np.random.randint(1, 6)` ?
- 6
- 1
+ 5
- Elle dépend de la graine
= La borne haute de `randint` est exclue. Pour un dé, il faut `randint(1, 7)`.

? Que vaut `np.random.default_rng(42).integers(1, 7, 5).tolist()` ?
- `[6, 1, 2, 4, 4]`
- `[1, 2, 3, 4, 5]`
+ `[1, 5, 4, 3, 3]`
- Un résultat différent à chaque exécution
= Avec une graine fixe, la suite est toujours la même. C'est le principe de la reproductibilité.

? Que vaut `np.median([7, 1, 3, 9])` ?
+ 5.0
- 3.0
- 7.0
- 4.0
= Triée : 1, 3, 7, 9. Nombre pair de valeurs : (3 + 7) / 2 = 5.

? Que vaut `np.var([1, 3, 5])` arrondi à 3 décimales ?
- 4.0
+ 2.667
- 1.633
- 3.0
= Moyenne 3, carrés des écarts 4, 0, 4, somme 8, divisée par n = 3 : 2,667. Avec ddof=1 : 4.

? Que vaut `np.mean([1, np.nan, 3])` ?
- `2.0`
- `1.333`
+ `nan`
- Une ValueError
= NumPy propage `nan`. Il faut `np.nanmean`, qui donne 2,0. Pandas, lui, ignore les NaN par défaut.
```

## QCM · Partie 3 · Pandas

```qcm
? Que vaut `(s1 + s2).tolist()` avec `s1 = pd.Series([1, 2], index=['a', 'b'])` et `s2 = pd.Series([10, 20], index=['b', 'c'])` ?
- `[11, 22]`
- `[1, 12, 20]`
+ `[nan, 12.0, nan]`
- `[11.0, 22.0, nan]`
= Pandas aligne sur les étiquettes : a et c n'existent que d'un côté et donnent NaN ; b donne 2 + 10 = 12.

? Que vaut `pd.Series([5, 6, 7], index=[2, 1, 0])[0]` ?
- 5
- 6
- Une KeyError
+ 7
= Avec un index d'entiers, `s[0]` cherche l'étiquette 0, qui porte la valeur 7. La position 0 se lit avec `iloc[0]`.

? Combien de lignes renvoie `df.loc[1:3]` sur un DataFrame de 10 lignes à `RangeIndex` ?
- 2
- 4
+ 3
- 10
= `loc` inclut la fin : étiquettes 1, 2 et 3.

? `df` a 3 colonnes. Quelle est la forme de `df[['a']]` pour 5 lignes ?
+ `(5, 1)`
- `(5,)`
- `(1, 5)`
- `(5, 3)`
= Des doubles crochets renvoient un DataFrame d'une colonne. `df['a']` serait une Series de forme (5,).

? Après `df.sort_values('a')` sans réaffectation, `df` est-il trié ?
+ Non, `sort_values` renvoie un nouveau DataFrame
- Oui, le tri se fait sur place
- Oui, mais seulement la colonne a
- Non, il faut d'abord appeler reset_index
= Il faut écrire `df = df.sort_values('a')`, ou passer `inplace=True`.

? Que vaut `len(df.groupby('g'))` pour `df = pd.DataFrame({'g': ['x', 'y', 'x', 'z', 'y']})` ?
+ 3
- 5
- 2
- 1
= Un groupe par valeur distincte : x, y et z.

? Quelle est la longueur de `df.groupby('g')['v'].transform('mean')` sur 5 lignes et 3 groupes ?
+ 5
- 3
- 1
- 15
= `transform` renvoie une valeur par ligne d'origine (la moyenne de son groupe). `agg` en renverrait une par groupe.

? En Pandas 3, que fait `df[df['a'] > 1]['b'] = 0` ?
+ Rien sur `df` : l'affectation porte sur une copie temporaire
- Met b à 0 pour toutes les lignes où a dépasse 1
- Met toute la colonne b à 0, quelle que soit a
- Lève une KeyError car la colonne b est introuvable
= Avec Copy-on-Write, l'affectation en chaîne ne modifie jamais `df`. Il faut `df.loc[df['a'] > 1, 'b'] = 0`.

? Que vaut `pd.Series([3, 1, 3, 2, 3, 1]).value_counts().iloc[0]` ?
- 1
- 2
- 6
+ 3
= `value_counts` trie par effectif décroissant : la valeur 3 apparaît 3 fois, et `iloc[0]` lit cet effectif.

? Que vaut `pd.Series([2, 4, 6]).std()` ?
+ 2.0
- 1.633
- 2.667
- 4.0
= Pandas divise par n − 1 : variance 8 / 2 = 4, écart-type 2. NumPy (`np.std`) donnerait 1,633.
```

## QCM · Partie 4 · TP 3 et TP 4

```qcm
? TP 3 : `ventes` a la forme (12, 3), 12 mois sur 3 produits. Que vaut `ventes.sum(axis=0).shape` ?
- `(12,)`
- `(12, 3)`
+ `(3,)`
- `()`
= L'axe 0 (les mois) disparaît : un total par produit.

? TP 3 : avec la graine 2026, que vaut `ventes.sum(axis=0).tolist()` ?
+ `[5489, 6789, 6791]`
- `[457, 566, 566]`
- `[6789, 6791, 5489]`
- `[1741, 1251, 1775]`
= Les totaux par produit du compte rendu : 5 489, 6 789 et 6 791.

? TP 3 : quelle forme a `np.diff(ventes, axis=0)` ?
+ `(11, 3)`
- `(12, 3)`
- `(12, 2)`
- `(3,)`
= Différences entre mois consécutifs : 12 − 1 = 11 lignes.

? TP 3 : pour le taux de croissance mensuel en %, quel dénominateur utiliser ?
- `ventes[1:]`, les ventes du mois courant
- `ventes.mean(axis=0)`, la moyenne annuelle
- `ventes.sum()`, le total général
+ `ventes[:-1]`, les ventes du mois précédent
= Un taux de croissance se rapporte toujours à la valeur de départ.

? TP 3 : `np.cov(X, Y)[0, 1]` et `np.mean((X - X.mean()) * (Y - Y.mean()))` donnent-ils la même valeur sur 12 points ?
- Oui, ce sont deux écritures de la même formule
- Non, `np.cov` renvoie toujours 1 hors diagonale
- Oui, sauf si les données contiennent des NaN
+ Non, `np.cov` divise par n − 1 et l'autre par n
= La covariance de `np.cov` vaut 195,01, celle du compte rendu 178,76 : le rapport est 12 / 11.

? TP 3 : le coefficient de corrélation obtenu est r ≈ 0,417. Que dire ?
+ Corrélation positive modérée, qui ne prouve aucune causalité
- X cause une hausse de Y, d'après ce coefficient
- Corrélation négative faible entre les deux variables
- Corrélation parfaite, les points sont alignés
= Le signe positif indique que les variables ont tendance à varier dans le même sens, sans plus.

? TP 4 : combien de personnes de l'extrait ont 39 ans (`(p['Age'] == 39).sum()`) ?
- 1
- 2
- 10
+ 3
= Les âges 39 apparaissent aux lignes 0, 5 et 7.

? TP 4 : `df.iloc[0, :2]` sur `Personne.csv` (colonnes id, Nom, Prénom, Age…) renvoie quelles colonnes ?
- id, Nom et Prénom
- Nom et Prénom
- Seulement id
+ id et Nom
= `:2` couvre les positions 0 et 1, la fin est exclue avec `iloc`.

? TP 4 : combien de personnes de l'extrait ont un poids dans (70, 90], c'est-à-dire « Moyen » ?
- 6
- 3
+ 4
- 0
= 73,21 ; 71,94 ; 78,27 ; 79,95 : 4 poids entre 70 (exclu) et 90 (inclus).

? TP 4 : pourquoi écrire `observed=True` dans `groupby` sur une colonne créée par `pd.cut` ?
- Pour trier les groupes par effectif décroissant à l'affichage
- Pour ignorer les valeurs manquantes de la colonne Salaire
+ Pour ne garder que les combinaisons de catégories présentes dans les données
- Pour transformer les catégories de poids en texte simple
= Une colonne catégorielle garde toutes ses modalités, même vides. Sans `observed=True`, des groupes vides apparaissent (88 combinaisons au lieu de 67 dans le TP).
```

## Pour viser 18+

```exercice Pour viser 18+
? Combien d'éléments contient `np.arange(2, 20, 3)` ?
reponse: 6
= 2, 5, 8, 11, 14, 17 : la valeur 20 n'est jamais atteinte, soit **6** éléments.
? Que vaut `np.array([[1, 2], [3, 4]]).sum(axis=1).max()` ?
reponse: 7
= Totaux par ligne : 3 et 7, le maximum vaut **7**.
? Une matrice 4 × 4 a pour déterminant 3. Que vaut le déterminant de `-A` ?
reponse: 3
= det(−A) = (−1)⁴ × 3 = **3** : en dimension paire, le signe ne change pas.
```
