---
id: systemes-gauss
titre: Systèmes linéaires (1) · Cramer, triangulaires, Gauss, Gauss-Jordan
seance: Chapitre 3 (1/2) · Méthodes directes
importance: 5
---

## Avant de commencer

Il te faut savoir calculer un déterminant $2\times2$ et $3\times3$, et écrire un système sous la forme $Ax = b$.

```exercice Vérifie ton prérequis
? Calcule $\det\begin{pmatrix}1 & 2\\ 3 & -1\end{pmatrix}$.
reponse: -7
= $1\times(-1) - 2\times3 = -7$.
```

## Comment aborder ce chapitre

> [!astuce] **Une méthode directe donne la solution exacte en un nombre fini d'opérations** (aux arrondis près). Toutes reviennent au même geste : rendre la matrice triangulaire, puis remonter.

> [!piege] Oublier de faire subir au **second membre** $b$ les mêmes opérations que les lignes de $A$. Travaille toujours sur la matrice augmentée $[A\,|\,b]$.

À la fin, tu sais résoudre un système par Cramer, par substitution, par Gauss (avec permutation si un pivot est nul) et par Gauss-Jordan.

## Idée 1 · Cramer : la formule, pas la méthode

Si $\det A \neq 0$ : $x_i = \dfrac{\det A_i}{\det A}$, où $A_i$ est $A$ dont la colonne $i$ est remplacée par $b$.

```python
import numpy as np
A = np.array([[1, 2], [3, -1]])
b = np.array([5, 4])
d = round(np.linalg.det(A))
for i in range(2):
    Ai = A.copy()
    Ai[:, i] = b
    print(f"x{i+1} = {round(np.linalg.det(Ai))}/{d} = {np.linalg.det(Ai)/d:.4f}")
```

```sortie
x1 = -13/-7 = 1.8571
x2 = -11/-7 = 1.5714
```

> [!prof] Cramer est utile pour la théorie, mais **trop coûteux** : à réserver aux petits systèmes ($n \le 4$).

## Idée 2 · Systèmes triangulaires : remonter

```grille Système triangulaire supérieur du cours
#cols: x1 x2 x3 b
*2 3 1 5
~0 *4 2 6
~0 ~0 *3 9
```

Substitution arrière : $x_n = b_n/a_{nn}$, puis $x_i = \dfrac{1}{a_{ii}}\Big(b_i - \sum_{j>i} a_{ij}x_j\Big)$. Ici $x_3 = 3$, $x_2 = 0$, $x_1 = 1$. Coût : environ $n^2$ opérations.

```python
def remonter(U, b):
    n = len(b)
    x = [0] * n
    for i in range(n - 1, -1, -1):
        s = sum(U[i][j] * x[j] for j in range(i + 1, n))
        x[i] = (b[i] - s) / U[i][i]
    return x

print(remonter([[2, 3, 1], [0, 4, 2], [0, 0, 3]], [5, 6, 9]))
```

```sortie
[1.0, 0.0, 3.0]
```

## Idée 3 · Gauss : trianguler puis remonter

```etapes Méthode de Gauss
Matrice augmentée :: On écrit $[A\,|\,b]$.
Pivot :: À l'étape $k$, le pivot est $a_{kk}$. S'il est nul, on **permute** avec une ligne en dessous où $a_{lk} \neq 0$.
Élimination :: Pour chaque ligne $i > k$ : $L_i \leftarrow L_i - \dfrac{a_{ik}}{a_{kk}} L_k$.
Répéter :: $n - 1$ étapes donnent une matrice triangulaire supérieure.
Remonter :: Substitution arrière.
```

Exemple du cours : $x_2 + 3x_3 = 1$, $5x_1 + 2x_2 + 3x_3 = 4$, $6x_1 + 8x_2 + x_3 = 6$. Le premier pivot est nul : on échange $L_1$ et $L_2$.

```python
from fractions import Fraction as F

def gauss(A, b):
    n = len(b)
    M = [[F(v) for v in A[i]] + [F(b[i])] for i in range(n)]
    for k in range(n - 1):
        if M[k][k] == 0:
            l = next(i for i in range(k + 1, n) if M[i][k] != 0)
            M[k], M[l] = M[l], M[k]
            print(f"permutation L{k+1} <-> L{l+1}")
        for i in range(k + 1, n):
            m = M[i][k] / M[k][k]
            M[i] = [M[i][j] - m * M[k][j] for j in range(n + 1)]
            print(f"L{i+1} <- L{i+1} - ({m}) L{k+1}")
    for ligne in M:
        print([str(v) for v in ligne])
    x = [F(0)] * n
    for i in range(n - 1, -1, -1):
        x[i] = (M[i][n] - sum(M[i][j] * x[j] for j in range(i + 1, n))) / M[i][i]
    return [str(v) for v in x]

print(gauss([[0, 1, 3], [5, 2, 3], [6, 8, 1]], [1, 4, 6]))
```

```sortie
permutation L1 <-> L2
L2 <- L2 - (0) L1
L3 <- L3 - (6/5) L1
L3 <- L3 - (28/5) L2
['5', '2', '3', '4']
['0', '1', '3', '1']
['0', '0', '-97/5', '-22/5']
['52/97', '31/97', '22/97']
```

> [!attention] La diapo trouve $x_1 = 67/97$. C'est une erreur de calcul dans la remontée : $5x_1 = 4 - \frac{62}{97} - \frac{66}{97} = \frac{260}{97}$, donc $x_1 = \frac{52}{97} \approx 0.536$. On vérifie : $5\cdot\frac{52}{97} + 2\cdot\frac{31}{97} + 3\cdot\frac{22}{97} = \frac{388}{97} = 4$. Les valeurs $x_2 = 31/97$ et $x_3 = 22/97$ sont justes.

## Idée 4 · Gauss-Jordan : jusqu'à l'identité

On continue l'élimination **au-dessus** des pivots et on **normalise** chaque pivot à 1 : $[A\,|\,b] \to [I_n\,|\,x]$. Pas de remontée, mais plus d'opérations que Gauss.

```python
from fractions import Fraction as F
M = [[F(v) for v in r] for r in [[1, 3, 3, 0], [2, 2, 0, 2], [3, 2, 6, 11]]]
n = 3
for k in range(n):
    p = M[k][k]
    M[k] = [v / p for v in M[k]]
    for i in range(n):
        if i != k:
            m = M[i][k]
            M[i] = [M[i][j] - m * M[k][j] for j in range(n + 1)]
for r in M:
    print([str(v) for v in r])
```

```sortie
['1', '0', '0', '3']
['0', '1', '0', '-2']
['0', '0', '1', '1']
```

Solution : $x = (3, -2, 1)$, comme dans le cours.

> [!retenir] Gauss-Jordan sert aussi à calculer $A^{-1}$ : on réduit $[A\,|\,I_n]$ en $[I_n\,|\,A^{-1}]$.

## Niveau examen · Gauss avec permutation, paramètre et déterminant

L'exercice « méthode directe » vaut environ un quart des points. Deux situations piègent presque tout le monde : un **pivot nul** au départ, et une matrice **à paramètre**.

**1. Pivot nul : on permute.** Résous $Ax = b$ avec $A = \begin{pmatrix}0&2&1\\1&1&2\\2&1&1\end{pmatrix}$, $b = \begin{pmatrix}3\\4\\4\end{pmatrix}$.

```etapes Copie modèle
Permutation :: $a_{11} = 0$ : on échange $L_1 \leftrightarrow L_2$. Matrice augmentée $\left(\begin{smallmatrix}1&1&2&|&4\\0&2&1&|&3\\2&1&1&|&4\end{smallmatrix}\right)$. On note : **1 permutation**.
Étape 1 :: $L_3 \leftarrow L_3 - 2L_1$ : $(0, -1, -3 \mid -4)$. $L_2$ a déjà un 0 en colonne 1.
Étape 2 :: Pivot $2$. $L_3 \leftarrow L_3 + \frac12 L_2$ : $(0, 0, -\frac52 \mid -\frac52)$.
Remontée :: $x_3 = 1$ ; $2x_2 + 1 = 3 \Rightarrow x_2 = 1$ ; $x_1 + 1 + 2 = 4 \Rightarrow x_1 = 1$.
Déterminant :: $\det U = 1 \times 2 \times (-\frac52) = -5$, et une permutation change le signe : $\det A = (-1)^1 \times (-5) = 5$.
```

> [!piege] Oublier le $(-1)^p$ où $p$ est le nombre de permutations. C'est dans la liste des pièges du profil d'examen. Vérifie toujours par un développement direct quand la matrice est $3\times3$ : $\det A = 0\cdot(1 - 2) - 2(1 - 4) + 1(1 - 2) = 5$.

**Pivot partiel (hors programme mais recommandé en pratique).** Au lieu de prendre le premier pivot non nul, on prend en colonne $k$ le coefficient de **plus grande valeur absolue**. Ici on aurait échangé $L_1 \leftrightarrow L_3$ (pivot $2$). Cela limite l'erreur d'arrondi : un petit pivot multiplie les erreurs par $1/\text{pivot}$.

**2. Matrice à paramètre.** $A_\alpha = \begin{pmatrix}1&2&1\\2&\alpha&1\\1&1&1\end{pmatrix}$.

| Opération | Ligne obtenue |
|---|---|
| $L_2 \leftarrow L_2 - 2L_1$ | $(0,\ \alpha - 4,\ -1)$ |
| $L_3 \leftarrow L_3 - L_1$ | $(0,\ -1,\ 0)$ |
| si $\alpha \neq 4$ : $L_3 \leftarrow L_3 + \frac{1}{\alpha - 4}L_2$ | $(0,\ 0,\ -\frac{1}{\alpha - 4})$ |

$\det A_\alpha = 1 \times (\alpha - 4) \times \left(-\frac{1}{\alpha - 4}\right) = -1$ pour **tout** $\alpha \neq 4$. Si $\alpha = 4$, le pivot est nul : on échange $L_2 \leftrightarrow L_3$, on obtient $U = \left(\begin{smallmatrix}1&2&1\\0&-1&0\\0&0&-1\end{smallmatrix}\right)$, $\det U = 1$, et $\det A_4 = -1$ aussi.

> [!retenir] Un pivot nul ne veut **pas** dire que la matrice est singulière : $A_4$ est inversible ($\det = -1$), il faut seulement permuter. En revanche, la factorisation $A = LU$ **sans permutation** n'existe que si les mineurs principaux sont non nuls : $\Delta_1 = 1$, $\Delta_2 = \alpha - 4$. Donc LU existe ⇔ $\alpha \neq 4$.

```python
import numpy as np
A = np.array([[0, 2, 1], [1, 1, 2], [2, 1, 1]], float)
print(round(np.linalg.det(A)), np.linalg.solve(A, [3, 4, 4]))
print((5 * np.linalg.inv(A)).round().astype(int).tolist())
for a in (0, 3, 4, 7):
    Aa = np.array([[1, 2, 1], [2, a, 1], [1, 1, 1]], float)
    print("alpha =", a, " det =", round(np.linalg.det(Aa), 6), " Delta2 =", a - 4)
```

```sortie
5 [1. 1. 1.]
[[-1, -1, 3], [3, -2, 1], [-1, 4, -2]]
alpha = 0  det = -1.0  Delta2 = -4
alpha = 3  det = -1.0  Delta2 = -1
alpha = 4  det = -1.0  Delta2 = 0
alpha = 7  det = -1.0  Delta2 = 3
```

**3. L'inverse par Gauss-Jordan.** On écrit $(A \mid I)$ et on transforme jusqu'à $(I \mid A^{-1})$. Pour la première matrice, on trouve $A^{-1} = \frac15\begin{pmatrix}-1&-1&3\\3&-2&1\\-1&4&-2\end{pmatrix}$.

> [!astuce] Contrôle en 20 secondes : la première ligne de $A^{-1}$ fois la première colonne de $A$ doit donner 1 : $\frac15(-1\cdot0 - 1\cdot1 + 3\cdot2) = 1$. Puis une deuxième vérification, ligne 1 fois colonne 2 : $\frac15(-2 - 1 + 3) = 0$. Deux produits suffisent à repérer presque toutes les erreurs.

**Coût.** Gauss demande environ $\frac{2n^3}{3}$ opérations, Cramer $(n+1)!$ : pour $n = 20$, $5\times10^{3}$ contre $5\times10^{19}$. C'est la réponse attendue à « pourquoi ne pas utiliser Cramer ».
```exercice Paramètre et existence de LU
? $B_m = \begin{pmatrix}2&1&0\\4&m&1\\0&1&2\end{pmatrix}$. (a) Pour quels $m$ la factorisation LU sans permutation existe-t-elle ? (b) Calcule $\det B_m$ en fonction de $m$. (c) Pour quelle valeur de $m$ la matrice est-elle singulière ?
indice: Développe aussi directement pour vérifier : $2(2m - 1) - 1(8 - 0)$.
reponse: 2.5
= (a) $\Delta_1 = 2$, $\Delta_2 = 2m - 4$, $\Delta_3 = \det B_m$. Il faut $m \neq 2$ et $\det B_m \neq 0$. (b) Gauss : $L_2 \leftarrow L_2 - 2L_1 = (0, m - 2, 1)$ ; si $m \neq 2$, $L_3 \leftarrow L_3 - \frac{1}{m-2}L_2$ : $u_{33} = 2 - \frac{1}{m - 2}$. $\det = 2(m-2)\left(2 - \frac{1}{m-2}\right) = 4m - 10$ (formule valable aussi pour $m = 2$ par développement direct : $\det = -2$). (c) $4m - 10 = 0 \Leftrightarrow m = 2.5$. Donc LU existe ⇔ $m \neq 2$ et $m \neq 2.5$.
```

## Ce qui tombe à l'examen

> [!prof] Annale 2022/23 : l'exercice 1 demande Gauss **puis** LU sur une matrice $4\times4$ à paramètre, avec $\det A$ et $A^{-1}$. Gauss est la base de tout l'exercice : une erreur de pivot se propage à toutes les questions.

```etapes Présenter Gauss sur ta copie
Matrice augmentée :: écris $(A \mid b)$ et numérote les lignes.
Étape k :: écris chaque opération ($L_i \leftarrow L_i - m_{ik} L_k$ avec $m_{ik} = a_{ik}/a_{kk}$) à côté de la ligne.
Pivot nul :: permute avec une ligne en dessous et note-le (le déterminant change de signe).
Remontée :: résous de la dernière inconnue vers la première, puis vérifie dans une équation de départ.
```

> [!retenir] $\det A$ = produit des pivots, multiplié par $(-1)^p$ si on a fait $p$ permutations. On l'obtient gratuitement à la fin de Gauss.

> [!astuce] Garde les fractions exactes : à l'examen, une matrice à paramètre se traite mal en décimales. Vérifie ta solution en remplaçant dans **la ligne que tu n'as pas utilisée en dernier**.

## S'exercer

```exercice Série 3, ex. 1
? Résous par Gauss : $3x_1 - x_2 + 2x_3 = 4$, $x_1 + 2x_2 - x_3 = 1$, $2x_1 + x_2 + x_3 = 5$. Donne $x_3$.
reponse: 3
indice: $L_2 \leftarrow L_2 - \frac13 L_1$, $L_3 \leftarrow L_3 - \frac23 L_1$.
= Après élimination : $\frac73 x_2 - \frac53 x_3 = -\frac13$ et $\frac53x_2 - \frac13x_3 = \frac73$. Puis $L_3 \leftarrow L_3 - \frac57L_2$ : $\frac{6}{7}x_3 = \frac{18}{7}$, donc $x_3 = 3$, $x_2 = 2$, $x_1 = 0$.

? Pourquoi permute-t-on des lignes dans Gauss ?
= Quand le pivot $a_{kk}$ est nul (division impossible). Si aucune ligne en dessous n'a un coefficient non nul dans la colonne, la matrice est singulière.
```

## Flashcards

```cartes
Méthode directe :: Donne la solution exacte en un nombre fini d'opérations (aux arrondis près).
Formule de Cramer :: $x_i = \det A_i / \det A$, $A_i$ = $A$ avec la colonne $i$ remplacée par $b$.
Limite de Cramer :: Trop coûteuse, seulement pour $n \le 4$.
Substitution arrière :: $x_n = b_n/a_{nn}$, puis $x_i = (b_i - \sum_{j>i}a_{ij}x_j)/a_{ii}$.
Opération d'élimination de Gauss :: $L_i \leftarrow L_i - (a_{ik}/a_{kk})L_k$ pour $i > k$.
Pivot nul :: On permute avec une ligne inférieure où le coefficient est non nul.
Gauss-Jordan :: $[A\,|\,b] \to [I\,|\,x]$ : élimination au-dessus et en dessous, pivots normalisés.
```

## QCM du chapitre

```qcm
? Cramer s'applique si :
- $A$ est symétrique
+ $\det A \neq 0$
- $b = 0$
= Sinon on divise par zéro.

? Avec $x_1 + 2x_2 = 5$, $3x_1 - x_2 = 4$, $\det A_1$ vaut :
+ $-13$
- $-11$
- $-7$
= $5\times(-1) - 2\times4$.

? Le coût de la remontée triangulaire est de l'ordre de :
- $n$
+ $n^2$
- $n!$
= Environ $n^2/2$ multiplications.

? Dans Gauss, si $a_{11} = 0$ :
- le système n'a alors pas de solution
+ on permute $L_1$ avec une ligne où $a_{l1} \neq 0$
- on divise la ligne 1 par $a_{21}$ à la place
= Permutation de lignes.

? L'opération $L_3 \leftarrow L_3 - \frac65 L_1$ annule le coefficient :
+ $a_{31}$
- $a_{33}$
- $a_{13}$
= Avec $a_{31} = 6$ et le pivot $5$.

? Après Gauss, la matrice est :
- diagonale
+ triangulaire supérieure
- l'identité
= On remonte ensuite.

? Gauss-Jordan aboutit à :
- une matrice triangulaire
+ la matrice identité
- une matrice symétrique
= $[I\,|\,x]$.

? Par rapport à Gauss, Gauss-Jordan est :
- moins coûteux
+ plus coûteux
- identique
= Il élimine aussi au-dessus des pivots.

? Solution du système triangulaire $2x_1 + 3x_2 + x_3 = 5$, $4x_2 + 2x_3 = 6$, $3x_3 = 9$ :
+ $(1, 0, 3)$
- $(3, 0, 1)$
- $(1, 1, 1)$
= $x_3 = 3$, $x_2 = 0$, $x_1 = 1$.

? On applique les opérations de lignes :
- à $A$, le second membre restant inchangé
+ à $A$ et à $b$ (matrice augmentée)
- à $b$, la matrice restant inchangée
= Sinon le système n'est plus équivalent.

? $a_{11} = 0$ dans la matrice. Que fait-on ?
+ On échange $L_1$ avec une autre ligne
- On conclut que $\det A = 0$
- On divise $L_1$ par $a_{12}$
- On passe à la colonne 2
= Un pivot nul impose une permutation, pas une conclusion. Note la permutation pour le signe du déterminant.

? Après Gauss avec **une** permutation, $\det U = -5$. Alors $\det A$ vaut :
- $-5$
+ $5$
- $\frac15$
- $0$
= $\det A = (-1)^p \det U$ avec $p = 1$.

? $A_\alpha = \begin{pmatrix}1&2&1\\2&\alpha&1\\1&1&1\end{pmatrix}$ : pour $\alpha = 4$,
- $A_4$ est singulière
- Gauss est impossible
+ $A_4$ est inversible, il faut juste permuter
- $\det A_4 = 0$ car le pivot est nul
= $\det A_\alpha = -1$ pour tout $\alpha$. Le pivot nul empêche seulement LU sans permutation.

? La factorisation $A = LU$ (sans permutation, $L$ à diagonale unité) existe et est unique si :
- $\det A \neq 0$, sans autre condition
- $A$ est symétrique
- $a_{11} \neq 0$, sans autre condition
+ Les mineurs principaux sont non nuls
= Il faut $\Delta_1, \ldots, \Delta_{n-1} \neq 0$ (et $\Delta_n \neq 0$ pour $A$ inversible). $\det A \neq 0$ ne suffit pas : voir $A_4$.

? Le pivot partiel choisit en colonne $k$ :
+ le coefficient de plus grande valeur absolue
- le premier coefficient non nul
- le plus petit coefficient non nul
- le coefficient diagonal, toujours
= Il limite l'amplification des erreurs d'arrondi par $1/\text{pivot}$.

? Ordre de grandeur du coût de Gauss pour un système $n \times n$ :
- $(n+1)!$ opérations
+ $\frac{2n^3}{3}$ opérations
- $n^2$ opérations
- $2^n$ opérations
= $(n+1)!$ est le coût de Cramer, inutilisable dès $n \approx 15$.

? Contrôle rapide d'un inverse calculé :
- Vérifier que $\det A^{-1} = \det A$
- Vérifier que $A^{-1}$ est symétrique
+ Vérifier une ligne de $A^{-1}$ fois une colonne de $A$
- Vérifier que la trace vaut 1
= Le produit doit donner 1 sur la diagonale et 0 ailleurs. $\det A^{-1} = 1/\det A$, pas $\det A$.

? Gauss sur $\begin{pmatrix}0&2&1\\1&1&2\\2&1&1\end{pmatrix}$ après $L_1 \leftrightarrow L_2$ et $L_3 \leftarrow L_3 - 2L_1$ : la nouvelle $L_3$ est
- $(0,\ 1,\ 3)$
- $(0,\ -1,\ 1)$
- $(2,\ -1,\ -3)$
+ $(0,\ -1,\ -3)$
= $(2, 1, 1) - 2(1, 1, 2) = (0, -1, -3)$.

? Le multiplicateur $l_{32}$ de cet exemple vaut :
+ $-\frac12$
- $\frac12$
- $-2$
- $2$
= $l_{32} = a_{32}/a_{22} = -1/2$ : l'opération est $L_3 \leftarrow L_3 - (-\frac12)L_2 = L_3 + \frac12 L_2$.
```

## Pour viser 18+

```exercice Gauss
? Résous $2x + y = 5$, $x + 3y = 10$ par Gauss. Que vaut $y$ ?
reponse: 3
= $L_2 \leftarrow L_2 - \frac12 L_1$ : $\frac52 y = \frac{15}{2}$, donc $y = 3$, puis $x = 1$. Pivots $2$ et $\frac52$ : $\det A = 5$.
? Ordre de grandeur du nombre d'opérations de Gauss pour $n = 30$ (formule $\frac{2n^3}{3}$) ?
reponse: 18000
= $\frac{2 \times 27000}{3} = 18\,000$. Cramer avec des déterminants développés en coûterait de l'ordre de $31!$, soit plus de $10^{33}$ : c'est pourquoi on ne l'utilise pas au-delà de $n = 3$.
```
