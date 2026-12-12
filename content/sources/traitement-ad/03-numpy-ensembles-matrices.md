---
id: numpy-matrices
titre: NumPy (2) · comparaisons, ensembles et algèbre linéaire
seance: Séance 3 · 11 octobre 2026
importance: 5
---

```python
import numpy as np
```

## Avant de commencer

Il te faut le chapitre précédent (tableaux, formes) et le produit de deux matrices vu en algèbre.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Quel est le déterminant de la matrice [[1, 2], [3, 4]] ?</summary><p>1 × 4 − 2 × 3 = −2. Si ce calcul ne te dit rien, revois le déterminant 2 × 2 : il revient dans les questions sur l'inverse.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Pense « élément par élément » ou « matriciel ».** En NumPy, `*` multiplie case par case ; `@` (ou `np.dot`) fait le vrai produit matriciel. Avant chaque calcul, demande-toi lequel des deux l'énoncé veut.

> [!piege] Écrire `A * B` pour un produit de matrices. Le code tourne (si les formes sont égales), mais le résultat est faux : c'est l'erreur la plus coûteuse du chapitre.

À la fin, tu sais comparer deux tableaux, faire les opérations d'ensemble, multiplier des matrices et savoir quand une matrice est inversible.

## 1. Comparer deux tableaux

Trois façons, à ne pas confondre :

| Outil | Résultat | Question posée |
|---|---|---|
| `a == b`, `a > b`, `np.greater(a, b)`, `np.less_equal(a, b)`… | **tableau de booléens** | case par case, la condition est-elle vraie ? |
| `np.all(a == b)` | **un seul booléen** | toutes les cases sont-elles égales ? |
| `np.array_equal(a, b)` | **un seul booléen** | même **forme** *et* mêmes éléments ? |

```python
a = np.array([101, 99, 87])
b = np.array([897, 97, 111])
print(a > b, np.less(a, b))
print(np.all(np.array([1, 2, 3]) == np.array([1, 2, 4])))
print(np.array_equal([[1, 2], [3, 4]], [[1, 2], [3, 4]]))
```

```sortie
[False  True False] [ True False  True]
False
True
```

> [!piege] `if a == b:` sur des tableaux lève `ValueError: The truth value of an array ... is ambiguous`. Il faut décider : `np.all(...)`, `np.any(...)` ou `np.array_equal(...)`.

## 2. Opérations d'ensemble

| Fonction | Rôle | Résultat |
|---|---|---|
| `np.union1d(a, b)` | éléments présents dans a **ou** b | trié, sans doublon |
| `np.intersect1d(a, b)` | éléments présents dans a **et** b | trié |
| `np.unique(a)` | valeurs distinctes | trié |

Un tableau 2D passé à `union1d` ou `intersect1d` est d'abord **aplati**.

```python
print(np.union1d([1, 2, 3, 4], [3, 4, 5, 6]))
print(np.intersect1d([[1, 2, 3], [0, 5, 6]], [0, 5, 10]))
```

```sortie
[1 2 3 4 5 6]
[0 5]
```

### `np.unique` et ses trois options

```python
arr = np.array(["MIP", "SVI", "MIP", "BCG", "SVI"])
u, idx, inv, cnt = np.unique(arr, return_index=True, return_inverse=True, return_counts=True)
print(u, idx, inv, cnt)
print(u[inv])
```

```sortie
['BCG' 'MIP' 'SVI'] [3 0 1] [1 2 1 0 2] [1 2 2]
['MIP' 'SVI' 'MIP' 'BCG' 'SVI']
```

```grille arr (indices en haut)
#cols: 0 1 2 3 4
MIP SVI MIP BCG SVI
```

```grille Résultats de np.unique(arr, ...)
#cols: BCG MIP SVI
#rows: return_index return_counts
!3 !0 !1
*1 *2 *2
```

- `return_index` : position de la **première** apparition de chaque valeur unique.
- `return_counts` : nombre d'apparitions (une fréquence : très utilisé en analyse de données).
- `return_inverse` : pour chaque case de `arr`, l'indice de sa valeur dans `u`. `u[inv]` reconstruit `arr`.

En 2D, `axis=0` garde les **lignes** distinctes (triées dans l'ordre du dictionnaire : 1re colonne, puis 2e en cas d'égalité), `axis=1` les **colonnes** distinctes. Sans `axis`, tout est aplati.

```python
print(np.unique(np.array([[4, 2], [1, 9], [1, 2]]), axis=0))
print(np.unique(np.array([[1, 1, 3], [4, 4, 6]]), axis=1))
```

```sortie
[[1 2]
 [1 9]
 [4 2]]
[[1 3]
 [4 6]]
```

### `np.trim_zeros` : enlever les zéros des bords

```python
tab = np.array([0, 0, 1, 5, 0, 9, 0, 0])
print(np.trim_zeros(tab), np.trim_zeros(tab, "f"), np.trim_zeros(tab, "b"))
```

```sortie
[1 5 0 9] [1 5 0 9 0 0] [0 0 1 5 0 9]
```

```grille trim="fb" (défaut) : les zéros des deux bords partent, le zéro du milieu reste
~0 ~0 *1 *5 !0 *9 ~0 ~0
```

## 3. Matrices : forme et opérations

Une matrice NumPy est un tableau 2D. `shape[0]` = lignes, `shape[1]` = colonnes, `size` = lignes × colonnes.

### Terme à terme vs produit matriciel

| Écriture | Opération | Condition sur les formes |
|---|---|---|
| `A + B`, `A - B`, `A * B`, `A / B`, `np.sqrt(A)` | **terme à terme** | formes identiques (ou compatibles) |
| `A @ B` ou `np.dot(A, B)` | **produit matriciel** | (m, **n**) @ (**n**, p) → (m, p) |

```python
A = np.array([[1, 2, 3], [4, 5, 6]])          # (2, 3)
B = np.array([[7, 8], [9, 10], [11, 12]])     # (3, 2)
print(A @ B)
```

```sortie
[[ 58  64]
 [139 154]]
```

```etapes Comment on obtient 154 (ligne 1, colonne 1)
On prend la ligne 1 de A :: `[4, 5, 6]`
On prend la colonne 1 de B :: `[8, 10, 12]`
On multiplie case par case :: 4 × 8 = 32 ; 5 × 10 = 50 ; 6 × 12 = 72
On additionne :: 32 + 50 + 72 = **154**. On répète pour chacune des 2 × 2 cases du résultat.
```

> [!piege] Ici `A * B` lève une erreur : (2, 3) et (3, 2) ne sont pas compatibles terme à terme. Le produit **matriciel** s'écrit `@`.

### Somme par axe et transposée

```python
y = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(np.sum(y), np.sum(y, axis=0), np.sum(y, axis=1))
print(y.T)
```

```sortie
45 [12 15 18] [ 6 15 24]
[[1 4 7]
 [2 5 8]
 [3 6 9]]
```

```grille np.sum(y, axis=0) écrase les lignes → une somme par COLONNE
#cols: col0 col1 col2
#rows: · · · axis=0
1 2 3
4 5 6
7 8 9
*12 *15 *18
```

```grille np.sum(y, axis=1) écrase les colonnes → une somme par LIGNE
#cols: · · · axis=1
1 2 3 !6
4 5 6 !15
7 8 9 !24
```

> [!retenir] **`axis=k` est l'axe qui disparaît.** axis=0 : on additionne vers le bas, il reste un résultat par colonne. axis=1 : vers la droite, un résultat par ligne. Même logique pour `mean`, `var`, `max`, `argmax`…

## 4. Le sous-module `numpy.matlib`

Héritage de MATLAB : toutes ses fonctions renvoient un objet **`numpy.matrix`**, toujours 2D.

- `matlib.zeros((2, 3))`, `matlib.ones(...)`, `matlib.empty(...)` : type **float** par défaut (`0.`, `1.`). Un entier N donne une matrice **ligne (1, N)**.
- `matlib.identity(n)` : identité n × n.
- `matlib.eye(n, M, k)` : des 1 sur la diagonale n° k (k > 0 au-dessus, k < 0 en dessous), M colonnes.
- Sur un `matrix`, `*` est le **produit matriciel** (sur un `ndarray`, c'est le terme à terme).

```python nontest
import numpy.matlib
print(np.matlib.zeros(4).shape)        # (1, 4)
print(np.matlib.eye(3, M=4, k=1))
```

```grille np.matlib.eye(3, M=4, k=1) : diagonale décalée d'un cran vers la droite
0 *1 0 0
0 0 *1 0
0 0 0 *1
```

> [!attention] `numpy.matrix` est **déconseillé** dans les versions récentes de NumPy (avertissement à l'import de `matlib`). Le prof le présente pour la culture : en pratique on utilise des `ndarray` avec `np.zeros`, `np.eye`, `@`.

## 5. Produits de vecteurs

| | Produit **scalaire** | Produit **vectoriel** |
|---|---|---|
| NumPy | `np.dot(a, b)` ou `a @ b` | `np.cross(a, b)` |
| Résultat | **un nombre** | **un vecteur 3D** perpendiculaire à a et b |
| Formule | a1b1 + a2b2 + a3b3 = ‖a‖‖b‖cos θ | norme = ‖a‖‖b‖ sin θ (aire du parallélogramme) |
| Usages | travail d'une force, similarité cosinus (NLP) | moment d'une force, normale d'une surface 3D |

```python
a, b = np.array([1, 2, 3]), np.array([4, 5, 6])
print(2 * a, np.dot(a, b), np.cross(a, b))
```

```sortie
[2 4 6] 32 [-3  6 -3]
```

Calcul du produit vectoriel : (2·6 − 3·5, 3·4 − 1·6, 1·5 − 2·4) = (−3, 6, −3).

## 6. Déterminant, variance, inverse, valeurs propres

### Déterminant : `np.linalg.det`

Défini **seulement pour une matrice carrée**.

- 2 × 2 : det [[a, b], [c, d]] = **ad − bc**
- 3 × 3 : a(ei − fh) − b(di − fg) + c(dh − eg)

```python
M = np.array([[4, 7], [2, 6]])
print(round(np.linalg.det(M), 6))
print(round(np.linalg.det(np.array([[55, 25, 15], [30, 44, 2], [11, 45, 77]]))))
```

```sortie
10.0
137180
```

> [!piege] `np.linalg.det` renvoie un **flottant** légèrement approximatif (ici 10.000000000000002). La diapo fait `int(det)` : dangereux, car `int(9.9999999)` donne 9. Utilise `round(...)`.

Ce que dit le déterminant : |det| = facteur d'agrandissement des aires (ou volumes) ; det < 0 = effet miroir ; **det = 0 ⇔ matrice singulière, pas d'inverse**.

### Variance : `np.var`

Moyenne des carrés des écarts à la moyenne : Var = (1/N) Σ (xᵢ − x̄)².

```python
tab = np.array([[4, 1], [12, 3]])
print(np.var(tab), np.var(tab, axis=0), np.var(tab, axis=1))
print(np.var(tab, ddof=1))
```

```sortie
17.5 [16.  1.] [ 2.25 20.25]
23.333333333333332
```

```etapes Calcul de la variance globale de [[4, 1], [12, 3]]
Moyenne :: (4 + 1 + 12 + 3) / 4 = **5**
Écarts au carré :: (4−5)² = 1 ; (1−5)² = 16 ; (12−5)² = 49 ; (3−5)² = 4
Moyenne des carrés :: (1 + 16 + 49 + 4) / 4 = 70 / 4 = **17.5**
Avec ddof=1 :: on divise par N − 1 = 3 : 70 / 3 ≈ 23.33 (variance d'échantillon)
```

> [!retenir] `ddof=0` (défaut) : division par **N** (population). `ddof=1` : division par **N − 1** (estimation sur un échantillon). L'écart-type est la racine de la variance (`np.std`).

### Inverse : `np.linalg.inv`

A⁻¹ vérifie A · A⁻¹ = A⁻¹ · A = I. Deux conditions : **carrée** et **det ≠ 0**. Sinon, `LinAlgError`.

```python
A = np.array([[2, 1], [1, 1]], dtype=float)
A_inv = np.linalg.inv(A)
print(A_inv)
print(np.allclose(A @ A_inv, np.eye(2)))
try:
    np.linalg.inv(np.array([[2, 4], [1, 2]]))
except np.linalg.LinAlgError:
    print("Matrice singuliere : pas d'inverse")
```

```sortie
[[ 1. -1.]
 [-1.  2.]]
True
Matrice singuliere : pas d'inverse
```

> [!astuce] Pour vérifier `A @ A_inv == I`, on utilise **`np.allclose`**, jamais `==` : les calculs en flottants laissent des résidus de l'ordre de 1e-16.

Application : résoudre A·x = b → x = A⁻¹·b (en pratique, `np.linalg.solve(A, b)` est plus précis).

### Valeurs et vecteurs propres

λ est valeur propre de A si **det(A − λI) = 0** ; v est vecteur propre associé si (A − λI)v = 0, c'est-à-dire **A·v = λ·v** (A ne fait qu'étirer v).

```python
A = np.array([[2, 1], [1, 3]])
vals, vecs = np.linalg.eig(A)
print(np.round(np.real(vals), 4))
v = vecs[:, 0]
print(np.allclose(A @ v, vals[0] * v))
```

```sortie
[1.382 3.618]
True
```

- `np.linalg.eigvals(A)` : seulement les valeurs propres.
- Selon la version de NumPy, les valeurs peuvent s'afficher en complexes (`3.618+0.j`) : `np.real(...)` garde la partie réelle, comme sur la diapo.
- `np.linalg.eig(A)` : valeurs **et** vecteurs. Les vecteurs propres sont les **colonnes** de `vecs` (d'où `vecs[:, 0]`).

## Niveau examen · les propriétés qui font gagner du temps

En QCM, tu n'as pas le temps d'inverser une matrice 3 × 3 à la main. Les questions de matrices se résolvent presque toujours avec une **propriété** plutôt qu'un calcul.

| Propriété | Ce qu'elle permet de répondre vite |
|---|---|
| (A × B) a la forme (lignes de A, colonnes de B) | la forme d'un produit, sans calculer |
| A × B existe ⟺ colonnes de A = lignes de B | « ce code lève-t-il une erreur ? » |
| det(k·A) = kⁿ · det(A) pour A de taille n × n | det(2A) = 8 det(A) en 3 × 3 |
| det(A × B) = det(A) × det(B), det(Aᵀ) = det(A) | det sans multiplier |
| A inversible ⟺ det(A) ≠ 0 ; deux lignes proportionnelles ⟹ det = 0 | `LinAlgError: Singular matrix` |
| trace = somme de la diagonale = somme des valeurs propres | `np.trace`, `eigvals` |
| matrice diagonale : valeurs propres = les termes de la diagonale | `eigvals` sans calcul |
| Aᵀ × A est toujours carrée (n × n si A est m × n) | forme de `A.T @ A` |

```python
A = np.array([[1, 2], [3, 4]])
print((A * A).tolist(), (A @ A).tolist())
print(np.trace(np.arange(9).reshape(3, 3)))
print(np.linalg.solve([[2, 1], [1, 3]], [3, 5]).round(2).tolist())
print(np.linalg.eigvalsh(np.array([[2, 0], [0, 3]])).tolist())
print(0.1 + 0.2 == 0.3, np.allclose(0.1 + 0.2, 0.3))
```

```sortie
[[1, 4], [9, 16]] [[7, 10], [15, 22]]
12
[0.8, 1.4]
[2.0, 3.0]
False True
```

> [!retenir] Pour résoudre A·x = b, `np.linalg.solve(A, b)` est **plus précis et plus rapide** que `np.linalg.inv(A) @ b`. Si le prof demande « résoudre le système », c'est la réponse attendue.

> [!attention] Selon la version de NumPy, `np.linalg.eigvals` peut afficher des complexes comme `(2+0j)` même quand les valeurs propres sont réelles. Pour une matrice symétrique (cas le plus fréquent en analyse de données), `np.linalg.eigvalsh` renvoie directement des réels triés.

> [!piege] Les fonctions d'ensemble (`unique`, `union1d`, `intersect1d`, `setdiff1d`) renvoient un tableau **trié** et **sans doublon**, quel que soit l'ordre d'entrée. `np.setdiff1d([5, 1, 2, 3], [2])` donne `[1, 3, 5]`, pas `[5, 1, 3]`.

```python
print(np.unique([3, 1, 3, 2]).tolist())
print(np.setdiff1d([5, 1, 2, 3], [2]).tolist())
print(np.isin([1, 2, 3], [2, 3, 4]).tolist())
```

```sortie
[1, 2, 3]
[1, 3, 5]
[False, True, True]
```

`np.isin(a, b)` (anciennement `in1d`) répond case par case « cet élément de `a` est-il dans `b` ? ». Il garde la forme de `a`, contrairement aux fonctions d'ensemble.

## Ce qui tombe à l'examen

**Probable :** prévoir le résultat de `intersect1d`, `union1d`, `setdiff1d`, calculer un déterminant 2 × 2, un produit matriciel 2 × 2, et dire si `np.linalg.inv` va marcher. Le TP/TD 2 (exercice 2) contient le piège de la question 9.

| Fonction | Ce qu'elle renvoie | Exemple sur [1, 2, 3, 4] et [3, 4, 5] |
|---|---|---|
| `intersect1d` | éléments communs, triés | [3, 4] |
| `union1d` | tous les éléments, sans doublon, triés | [1, 2, 3, 4, 5] |
| `setdiff1d(a, b)` | dans a mais pas dans b | [1, 2] |
| `setxor1d` | dans un seul des deux | [1, 2, 5] |
| `in1d` / `isin` | masque booléen sur a | [False, False, True, True] |

> [!astuce] **Avant d'inverser, deux vérifications de 5 secondes :** la matrice est-elle carrée ? son déterminant est-il non nul ? Si une ligne est multiple d'une autre (comme [[3, 2], [6, 4]]), le déterminant est 0 sans calcul.

> [!retenir] **Comparer des flottants :** jamais `==`, toujours `np.allclose(a, b)`. `A @ np.linalg.inv(A)` donne l'identité **à 1e-16 près**, et `==` répondrait souvent `False`.

## QCM du chapitre

```qcm
? `np.array_equal(a, b)` renvoie :
- un tableau de booléens case par case
+ un seul booléen : même forme et mêmes éléments
- l'intersection de a et b
- le nombre de cases égales
= C'est un test global ; `a == b` donne le tableau de booléens.

? `np.intersect1d([3, 1, 2], [2, 3, 4])` vaut :
- `[3 2]`
+ `[2 3]`
- `[1 2 3 4]`
- `[3]`
= Les éléments communs, **triés**.

? Avec `return_counts=True`, `np.unique(['a', 'b', 'a'])` renvoie aussi :
- `[0 1]`
+ `[2 1]`
- `[1 2]`
- `[0 1 0]`
= Uniques triés `['a' 'b']` avec leurs fréquences 2 et 1.

? Pour A de forme (2, 3) et B de forme (3, 4), la forme de `A @ B` est :
- (3, 3)
+ (2, 4)
- (4, 2)
- Erreur
= (m, n) @ (n, p) → (m, p).

? `np.sum(M, axis=0)` sur une matrice 3 × 4 a pour forme :
- (3,)
+ (4,)
- (3, 4)
- (1,)
= L'axe 0 (lignes) disparaît : il reste une somme par colonne.

? Le déterminant de `[[3, 2], [6, 4]]` vaut :
+ 0 : pas inversible
- 24 : inversible
- 12 : inversible
- −24 : inversible
= 3·4 − 2·6 = 0 : matrice singulière.

? `np.linalg.inv` sur une matrice 2 × 3 :
- renvoie une matrice 3 × 2
+ lève une erreur (non carrée)
- renvoie la transposée 3 × 2
- renvoie None sans erreur
= L'inverse n'existe que pour les matrices carrées de déterminant non nul.

? `np.var([2, 4, 6])` vaut :
- 4
+ 2.6666…
- 2
- 8
= Moyenne 4 ; écarts² 4, 0, 4 ; somme 8 divisée par N = 3.

? Quelle différence entre `np.dot(a, b)` et `np.cross(a, b)` pour deux vecteurs 3D ?
+ dot donne un nombre, cross un vecteur
- dot et cross donnent le même nombre
- dot donne un vecteur, cross un nombre
- cross n'existe qu'en 2D
= Produit scalaire → scalaire ; produit vectoriel → vecteur 3D.

? Pour vérifier que `A @ A_inv` vaut l'identité, on écrit :
- `A @ A_inv == np.eye(n)`
+ `np.allclose(A @ A_inv, np.eye(n))`
- `np.array_equal(A @ A_inv, 1)`
- `A @ A_inv is np.eye(n)`
= Les flottants contiennent des erreurs d'arrondi : on compare avec une tolérance.

? Un vecteur propre v de A associé à λ vérifie :
- A + v = λ
+ A·v = λ·v
- det(A) = λ
- A·λ = v
= A ne fait que multiplier v par λ.

? `A = np.array([[1, 2], [3, 4]])`. Que vaut `(A * A).tolist()` ?
- `[[7, 10], [15, 22]]`
+ `[[1, 4], [9, 16]]`
- `[[2, 4], [6, 8]]`
- `[[1, 2], [3, 4]]`
= `*` multiplie case par case : 1×1, 2×2, 3×3, 4×4. Le produit matriciel `A @ A` donnerait [[7, 10], [15, 22]].

? Même matrice A : que vaut `(A @ A)[1, 1]` ?
- 16
- 8
- 15
+ 22
= Ligne 1 de A fois colonne 1 de A : 3 × 2 + 4 × 4 = 6 + 16 = 22.

? Que vaut `np.setdiff1d([5, 1, 2, 3], [2]).tolist()` ?
- `[5, 1, 3]`
+ `[1, 3, 5]`
- `[2]`
- `[5, 3, 1]`
= Les éléments du premier absents du second, **triés** : 1, 3, 5.

? Que vaut `np.isin([1, 2, 3], [2, 3, 4]).tolist()` ?
- `[2, 3]`
- `[False, True, True, False]`
+ `[False, True, True]`
- `True`
= Une réponse par élément du **premier** tableau : 1 est absent, 2 et 3 sont présents.

? Que renvoie `np.linalg.solve([[2, 1], [1, 3]], [3, 5]).round(2).tolist()` ?
- `[1.0, 1.0]`
- `[1.4, 0.8]`
+ `[0.8, 1.4]`
- `[3.0, 5.0]`
= Système 2x + y = 3 et x + 3y = 5 : x = 0,8 et y = 1,4. Vérification : 2 × 0,8 + 1,4 = 3.

? Que vaut `np.trace(np.arange(9).reshape(3, 3))` ?
- 36
+ 12
- 0
- 6
= La trace est la somme de la diagonale : 0 + 4 + 8 = 12.

? Que fait `np.linalg.inv(np.array([[1, 2], [2, 4]]))` ?
- Il renvoie `[[4, -2], [-2, 1]]`
- Il renvoie la matrice identité
- Il renvoie une matrice de zéros
+ Il lève `LinAlgError` (matrice singulière)
= La 2e ligne vaut 2 fois la 1re : det = 1 × 4 − 2 × 2 = 0. Une matrice de déterminant nul n'a pas d'inverse.

? A est une matrice 3 × 3 avec det(A) = 5. Que vaut det(2A) ?
- 10
- 20
- 15
+ 40
= Multiplier une matrice n × n par k multiplie son déterminant par kⁿ : 2³ × 5 = 40. Chaque ligne est multipliée par 2.

? Que vaut `np.linalg.eigvalsh(np.array([[2, 0], [0, 3]])).tolist()` ?
- `[0.0, 0.0]`
- `[5.0]`
+ `[2.0, 3.0]`
- `[6.0, 1.0]`
= Pour une matrice diagonale, les valeurs propres sont les termes de la diagonale. Contrôle : leur somme (5) est la trace, leur produit (6) le déterminant.

? A est de forme (5, 3). Quelle est la forme de `A.T @ A` ?
- `(5, 5)`
+ `(3, 3)`
- `(5, 3)`
- `ValueError`
= (3, 5) @ (5, 3) donne (3, 3). À l'inverse, `A @ A.T` serait (5, 5).

? Qu'affiche `print(0.1 + 0.2 == 0.3, np.allclose(0.1 + 0.2, 0.3))` ?
- `True True`
+ `False True`
- `False False`
- `True False`
= 0.1 + 0.2 vaut 0.30000000000000004 en binaire : `==` échoue. `np.allclose` compare avec une tolérance.

? Que vaut `np.array_equal([1, 2], [1, 2.0])` ?
- `False`
+ `True`
- `[True, True]`
- `TypeError`
= `array_equal` compare les valeurs et les formes, pas les types : 2 et 2.0 sont égaux.

? Que vaut `np.dot([[1, 0], [0, 1]], [2, 3]).tolist()` ?
- `5`
+ `[2, 3]`
- `[[2, 0], [0, 3]]`
- `[[2, 3], [2, 3]]`
= L'identité fois un vecteur rend ce vecteur. Le résultat a une seule dimension.
```

## Pour viser 18+

```exercice Pour viser 18+
? Combien d'éléments contient `np.union1d([1, 2, 3, 4], [3, 4, 5])` ?
reponse: 5
= [1, 2, 3, 4, 5] : **5** éléments, sans doublon.
? Déterminant de [[2, 1], [3, 4]] ?
reponse: 5
= 2 × 4 − 1 × 3 = **5**, non nul : la matrice est inversible. `np.linalg.det` renvoie 5.000000000000001, d'où l'usage de `round` ou `np.isclose`.
? Que vaut `np.dot([1, 2, 3], [4, 5, 6])` ?
reponse: 32
= 1 × 4 + 2 × 5 + 3 × 6 = **32** (produit scalaire). `np.cross` donnerait un vecteur.
? `np.array([[1, 2], [3, 4]]) @ np.array([[5, 6], [7, 8]])` : que vaut la case [0, 0] ?
reponse: 19
= Ligne 0 de A par colonne 0 de B : 1 × 5 + 2 × 7 = **19**. Le résultat complet est [[19, 22], [43, 50]]. Avec `*`, on aurait eu 5.
```

## Flashcards

```cartes
* ou @ entre deux matrices :: * multiplie case par case ; @ (ou np.dot) fait le produit matriciel.
Condition pour np.linalg.inv :: Matrice carrée et déterminant non nul.
setdiff1d(a, b) :: Les éléments de a absents de b, triés.
Comparer deux tableaux de flottants :: np.allclose(a, b), pas ==.
np.dot de deux vecteurs :: Un nombre (produit scalaire). np.cross donne un vecteur perpendiculaire.
```
