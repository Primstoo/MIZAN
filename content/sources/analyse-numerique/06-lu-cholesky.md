---
id: lu-cholesky
titre: Systèmes linéaires (2) · décomposition LU et Cholesky
seance: Chapitre 3 (2/2) · Méthodes directes
importance: 5
---

## Avant de commencer

Il te faut la méthode de Gauss (chapitre précédent) et le produit de matrices.

```exercice Vérifie ton prérequis
? Dans Gauss sur $A = \begin{pmatrix}1 & 4\\ -1 & 2\end{pmatrix}$, quel multiplicateur utilises-tu pour éliminer $a_{21}$ ?
reponse: -1
= $m = a_{21}/a_{11} = -1/1 = -1$ : $L_2 \leftarrow L_2 - (-1)L_1 = L_2 + L_1$.
```

## Comment aborder ce chapitre

> [!astuce] **LU, c'est Gauss qu'on garde en mémoire.** $U$ est la matrice triangulaire obtenue par Gauss ; $L$ range les multiplicateurs $l_{ik} = a_{ik}/a_{kk}$ sous une diagonale de 1.

> [!piege] Mettre dans $L$ le **signe opposé** du multiplicateur. Si l'opération est $L_i \leftarrow L_i - m L_k$, alors $l_{ik} = +m$.

À la fin, tu sais factoriser $A = LU$, résoudre $Ly = b$ puis $Ux = y$, en déduire $\det A$ et $A^{-1}$, et factoriser une matrice SPD en $A = LL^T$.

## Idée 1 · A = LU

```grille L (multiplicateurs) × U (résultat de Gauss) pour l'exemple du cours
#cols: L1 L2 L3 | U1 U2 U3
1 ~0 ~0 | *1 *4 *2
*-1 1 ~0 | ~0 *6 *4
*-4 *7/6 1 | ~0 ~0 *16/3
```

```etapes Construire L et U
Départ :: $L = I_n$, $U = A$.
Colonne k :: Pour $i > k$ : $l_{ik} = u_{ik}/u_{kk}$, puis $L_i(U) \leftarrow L_i(U) - l_{ik}L_k(U)$.
Fin :: $U$ triangulaire supérieure, $L$ triangulaire inférieure à diagonale unité.
Bonus :: $\det A = \prod u_{ii}$.
```

```python
from fractions import Fraction as F

def lu(A):
    n = len(A)
    U = [[F(v) for v in r] for r in A]
    L = [[F(int(i == j)) for j in range(n)] for i in range(n)]
    for k in range(n - 1):
        for i in range(k + 1, n):
            L[i][k] = U[i][k] / U[k][k]
            U[i] = [U[i][j] - L[i][k] * U[k][j] for j in range(n)]
    return L, U

def montrer(M):
    for r in M:
        print("  ", [str(v) for v in r])

L, U = lu([[1, 4, 2], [-1, 2, 2], [-4, -9, 2]])
print("L ="); montrer(L)
print("U ="); montrer(U)
print("det =", U[0][0] * U[1][1] * U[2][2])
```

```sortie
L =
   ['1', '0', '0']
   ['-1', '1', '0']
   ['-4', '7/6', '1']
U =
   ['1', '4', '2']
   ['0', '6', '4']
   ['0', '0', '16/3']
det = 32
```

> [!attention] La diapo donne $u_{33} = 26/3$. Le bon calcul est $u_{33} = 10 - \frac76 \times 4 = \frac{16}{3}$. Contrôle : $\det A = 1 \times 6 \times \frac{16}{3} = 32$, ce que confirme le calcul direct du déterminant.

## Idée 2 · Résoudre avec LU

```flux Ax = b avec A = LU
Ly = b (descente) -> Ux = y (remontée) -> x
```

L'intérêt : on factorise **une seule fois**, puis on résout pour autant de seconds membres qu'on veut. C'est ainsi qu'on calcule $A^{-1}$ : on résout $Ax = e_i$ pour chaque colonne de l'identité (série 3, ex. 4).

```python
def descente(L, b):
    y = []
    for i in range(len(b)):
        y.append(F(b[i]) - sum(L[i][j] * y[j] for j in range(i)))
    return y

def remontee(U, y):
    n = len(y)
    x = [F(0)] * n
    for i in range(n - 1, -1, -1):
        x[i] = (y[i] - sum(U[i][j] * x[j] for j in range(i + 1, n))) / U[i][i]
    return x

L, U = lu([[2, 1, -1], [1, 3, 2], [1, -1, 2]])     # série 3, ex. 2
print("det =", U[0][0] * U[1][1] * U[2][2])
x = remontee(U, descente(L, [1, 0, 1]))
print("x =", [str(v) for v in x])
inv = [remontee(U, descente(L, e)) for e in ([1, 0, 0], [0, 1, 0], [0, 0, 1])]
print("20 * A^-1 =")
for i in range(3):
    print("  ", [str(20 * inv[j][i]) for j in range(3)])
```

```sortie
det = 20
x = ['13/20', '-1/4', '1/20']
20 * A^-1 =
   ['8', '-1', '5']
   ['0', '5', '-5']
   ['-4', '3', '5']
```

## Idée 3 · Cholesky : A = L Lᵀ pour les matrices SPD

Si $A$ est **symétrique définie positive** ($A^T = A$ et $x^TAx > 0$ pour $x \neq 0$), il existe $L$ triangulaire inférieure avec $A = LL^T$. Moitié moins d'opérations que Gauss, et plus stable.

$$l_{jj} = \sqrt{a_{jj} - \sum_{k<j} l_{jk}^2}, \qquad l_{ij} = \frac{a_{ij} - \sum_{k<j} l_{ik}l_{jk}}{l_{jj}}\ (i > j)$$

```python
import math

def cholesky(A):
    n = len(A)
    L = [[0.0] * n for _ in range(n)]
    for j in range(n):
        L[j][j] = math.sqrt(A[j][j] - sum(L[j][k]**2 for k in range(j)))
        for i in range(j + 1, n):
            L[i][j] = (A[i][j] - sum(L[i][k] * L[j][k] for k in range(j))) / L[j][j]
    return L

for A in ([[4, 2, -2], [2, 2, 0], [-2, 0, 5]], [[4, 2, 2], [2, 5, 1], [2, 1, 3]]):
    for r in cholesky(A):
        print([round(v, 4) for v in r])
    print("---")
```

```sortie
[2.0, 0.0, 0.0]
[1.0, 1.0, 0.0]
[-1.0, 1.0, 1.7321]
---
[2.0, 0.0, 0.0]
[1.0, 2.0, 0.0]
[1.0, 0.0, 1.4142]
---
```

Premier exemple (cours) : $l_{33} = \sqrt3$. Second (série 3, ex. 5) : $l_{33} = \sqrt2$.

> [!retenir] Pour montrer qu'une matrice symétrique est définie positive à l'examen, le plus rapide est le **critère des mineurs principaux** : tous les déterminants $\Delta_1, \Delta_2, \ldots, \Delta_n$ sont $> 0$. (Ou bien : Cholesky aboutit avec des racines de nombres strictement positifs.)

## Niveau examen · LU d'une tridiagonale et Cholesky posé

L'annale 2023/24 commence par « LU d'une matrice tridiagonale, déterminant, inverse ». La méthode se fait en 5 minutes si tu connais la forme du résultat.

**La tridiagonale classique.** $A = \begin{pmatrix}2&-1&0&0\\-1&2&-1&0\\0&-1&2&-1\\0&0&-1&2\end{pmatrix}$.

```etapes Copie modèle
Forme :: Pour une tridiagonale, $L$ n'a que la sous-diagonale ($l_{i,i-1}$) et $U$ que la diagonale et la sur-diagonale, qui est **celle de $A$**.
Récurrence :: $u_{11} = a_{11}$ ; puis $l_{i,i-1} = \frac{a_{i,i-1}}{u_{i-1,i-1}}$ et $u_{ii} = a_{ii} - l_{i,i-1}\,a_{i-1,i}$.
Calcul :: $u_{11} = 2$ ; $l_{21} = -\frac12$, $u_{22} = 2 - \frac12 = \frac32$ ; $l_{32} = -\frac23$, $u_{33} = 2 - \frac23 = \frac43$ ; $l_{43} = -\frac34$, $u_{44} = 2 - \frac34 = \frac54$.
Déterminant :: $\det A = 2 \times \frac32 \times \frac43 \times \frac54 = 5$ (le produit se télescope).
Système :: $Ax = b$ avec $b = (1, 0, 0, 1)^T$ : $Ly = b$ donne $y = (1, \frac12, \frac13, \frac54)$, puis $Ux = y$ donne $x = (1, 1, 1, 1)$.
```

> [!astuce] Pour cette matrice de taille $n$, $u_{ii} = \frac{i+1}{i}$ et $\det A = n + 1$. Si l'énoncé passe en taille $n$, tu as la formule générale, et tu la prouves par récurrence sur $u_{ii}$.

**L'inverse.** On résout $Ax = e_j$ pour $j = 1, \ldots, 4$ avec la même factorisation (on ne refait pas LU !) :

$$A^{-1} = \frac15\begin{pmatrix}4&3&2&1\\3&6&4&2\\2&4&6&3\\1&2&3&4\end{pmatrix}$$

Remarque : $A$ est creuse, mais $A^{-1}$ est **pleine**. C'est pourquoi on ne calcule jamais l'inverse pour résoudre un système.

**Cholesky posé.** $C = \begin{pmatrix}4&2&2\\2&5&3\\2&3&6\end{pmatrix}$.

| Coefficient | Formule | Valeur |
|---|---|---|
| $l_{11}$ | $\sqrt{c_{11}}$ | $2$ |
| $l_{21}$, $l_{31}$ | $c_{i1}/l_{11}$ | $1$, $1$ |
| $l_{22}$ | $\sqrt{c_{22} - l_{21}^2}$ | $\sqrt{4} = 2$ |
| $l_{32}$ | $(c_{32} - l_{31}l_{21})/l_{22}$ | $(3 - 1)/2 = 1$ |
| $l_{33}$ | $\sqrt{c_{33} - l_{31}^2 - l_{32}^2}$ | $\sqrt{4} = 2$ |

$\det C = (l_{11}l_{22}l_{33})^2 = 64$. Justification préalable, **obligatoire** : $C$ est symétrique et ses mineurs principaux valent $4$, $16$, $64 > 0$, donc $C$ est SPD et Cholesky existe.

```python
import numpy as np
A = np.diag([2.0] * 4) + np.diag([-1.0] * 3, 1) + np.diag([-1.0] * 3, -1)
print(round(np.linalg.det(A)), np.linalg.solve(A, [1, 0, 0, 1]))
print((5 * np.linalg.inv(A)).round().astype(int).tolist())
C = np.array([[4, 2, 2], [2, 5, 3], [2, 3, 6]], float)
print(np.linalg.cholesky(C).tolist(), [round(np.linalg.det(C[:k, :k])) for k in (1, 2, 3)])
```

```sortie
5 [1. 1. 1. 1.]
[[4, 3, 2, 1], [3, 6, 4, 2], [2, 4, 6, 3], [1, 2, 3, 4]]
[[2.0, 0.0, 0.0], [1.0, 2.0, 0.0], [1.0, 1.0, 2.0]] [4, 16, 64]
```

> [!piege] Appliquer Cholesky sans justifier que la matrice est SPD : le correcteur retire les points de la question même si les calculs sont justes. Et si tu tombes sur la racine d'un nombre négatif, la matrice n'est **pas** définie positive : écris-le, c'est souvent la réponse attendue.

> [!retenir] LU coûte $\frac{2n^3}{3}$ une seule fois ; ensuite chaque nouveau second membre ne coûte que deux remontées en $n^2$. Cholesky coûte deux fois moins que LU et ne stocke que $L$.
```exercice Tridiagonale 3×3
? $T = \begin{pmatrix}4&1&0\\1&4&1\\0&1&4\end{pmatrix}$. Calcule $u_{22}$ et $u_{33}$ de la factorisation LU, puis $\det T$.
indice: $u_{ii} = a_{ii} - l_{i,i-1}\,a_{i-1,i}$.
reponse: 56
= $u_{11} = 4$ ; $l_{21} = \frac14$, $u_{22} = 4 - \frac14 = \frac{15}{4}$ ; $l_{32} = \frac{1}{15/4} = \frac{4}{15}$, $u_{33} = 4 - \frac{4}{15} = \frac{56}{15}$. $\det T = 4 \times \frac{15}{4} \times \frac{56}{15} = 56$. Vérification directe : $4(16 - 1) - 1(4 - 0) = 56$.
```

## Ce qui tombe à l'examen

> [!prof] LU tombe dans **les deux annales** : matrice $4\times4$ à paramètre en 2022/23, matrice tridiagonale en 2023/24, chaque fois avec $\det A$ et $A^{-1}$. Cholesky sert à justifier qu'une matrice est SPD et revient dans les séries.

```etapes A = LU sans se perdre
Multiplicateurs :: fais Gauss et range chaque $m_{ik}$ à la place $(i,k)$ de $L$, avec des 1 sur la diagonale.
U :: c'est la matrice triangulaire obtenue à la fin de Gauss.
Contrôle :: multiplie $L \times U$ sur une ou deux cases pour retrouver $A$.
Résoudre :: $Ly = b$ (descente), puis $Ux = y$ (remontée).
```

> [!retenir] Pour $A^{-1}$ avec LU : on résout $Ax = e_j$ pour chaque colonne $e_j$ de l'identité, avec la **même** factorisation. C'est exactement le cas où LU vaut mieux que Gauss refait $n$ fois.

> [!astuce] Matrice tridiagonale (annale 2023/24) : $L$ et $U$ restent bidiagonales. Il n'y a qu'un multiplicateur par ligne, ce qui rend le calcul court.

## S'exercer

```exercice Série 3 et annales
? Série 3, ex. 3 : $A_\varepsilon = \begin{pmatrix}1 & 1\\ 1 & \varepsilon\end{pmatrix}$. Donne $L$, $U$, et la condition d'inversibilité.
= $l_{21} = 1$, $U = \begin{pmatrix}1 & 1\\ 0 & \varepsilon - 1\end{pmatrix}$. $\det A_\varepsilon = \varepsilon - 1$ : inversible si $\varepsilon \neq 1$. Pour $b = (2, 1)$ : $y = (2, -1)$, $x_2 = -1/(\varepsilon - 1)$, $x_1 = 2 + 1/(\varepsilon - 1)$.

? Exam 2023/24 : $A = \begin{pmatrix}4 & 2 & 0\\ 2 & 5 & 2\\ 0 & 2 & 5\end{pmatrix}$. Calcule $\det A$ par LU.
reponse: 64
= $l_{21} = 1/2$, $u_{22} = 4$ ; $l_{32} = 1/2$, $u_{33} = 4$. $U$ a pour diagonale $4, 4, 4$ : $\det A = 64$.

? Série 3, ex. 6 : avec $A$ ($4\times4$, diagonale $2, 3, 3, 2$) et $b = (1, 0, 0, 1)$, que vaut $x_1$ ?
reponse: 0.5
= La première ligne est $2x_1 = 1$. Cholesky donne ensuite $x = (1/2,\ 1/13,\ -3/13,\ 8/13)$.
```

## Flashcards

```cartes
Forme de L dans A = LU :: Triangulaire inférieure, diagonale de 1, $l_{ik} = $ multiplicateur de Gauss.
Résoudre Ax = b avec LU :: $Ly = b$ (descente), puis $Ux = y$ (remontée).
det A avec LU :: Produit des $u_{ii}$.
Intérêt de LU :: Une seule factorisation pour plusieurs seconds membres (ex. calcul de $A^{-1}$).
Condition de Cholesky :: $A$ symétrique définie positive.
Formule de $l_{jj}$ (Cholesky) :: $\sqrt{a_{jj} - \sum_{k<j}l_{jk}^2}$.
Test rapide SPD :: Symétrique et tous les mineurs principaux $> 0$.
```

## QCM du chapitre

```qcm
? Dans $A = LU$ (Doolittle, cours), $L$ est :
+ triangulaire inférieure à diagonale unité
- triangulaire supérieure à diagonale unité
- diagonale, avec les pivots sur la diagonale
= Les multiplicateurs sont rangés sous la diagonale.

? Pour $A = \begin{pmatrix}1 & 4 & 2\\ -1 & 2 & 2\\ -4 & -9 & 2\end{pmatrix}$, $l_{31}$ vaut :
- 4
+ $-4$
- $-1/4$
= $a_{31}/a_{11} = -4$.

? Pour la même matrice, $u_{33}$ vaut :
- $26/3$
+ $16/3$
- $7/6$
= $10 - \frac76\times4 = 16/3$ (la diapo contient une coquille).

? $\det A$ se lit dans LU comme :
+ le produit des $u_{ii}$
- le produit des $l_{ii}$
- la somme des $u_{ii}$
= $\det L = 1$.

? Avec $A = LU$, on résout d'abord :
+ $Ly = b$
- $Ux = b$
- $Lx = y$
= Descente puis remontée.

? LU est surtout intéressante quand :
- $A$ est déjà diagonale ou triangulaire
+ on a plusieurs seconds membres avec la même $A$
- $A$ n'est pas inversible (déterminant nul)
= La factorisation est réutilisée.

? Cholesky exige que $A$ soit :
- triangulaire
+ symétrique définie positive
- de déterminant négatif
= Sinon on prend la racine d'un nombre négatif.

? Dans Cholesky de $\begin{pmatrix}4 & 2 & -2\\ 2 & 2 & 0\\ -2 & 0 & 5\end{pmatrix}$, $l_{11}$ vaut :
+ 2
- 4
- 1
= $\sqrt{4}$.

? Avec $L$ de Cholesky, on a :
- $A = L^2$
+ $A = LL^T$
- $A = L^TL^{-1}$
= Définition.

? Un critère pour une matrice symétrique définie positive :
- tous les coefficients de $A$ strictement positifs
+ tous les mineurs principaux strictement positifs
- un déterminant non nul et une diagonale positive
= Critère de Sylvester.

? Dans la LU d'une tridiagonale, la sur-diagonale de $U$ est :
+ celle de $A$
- nulle
- celle de $L$
- la diagonale de $A$
= $u_{i,i+1} = a_{i,i+1}$ : seules la diagonale de $U$ et la sous-diagonale de $L$ se calculent.

? Pour $A$ tridiagonale $(-1, 2, -1)$ de taille 4, $u_{33}$ vaut :
- $\frac32$
+ $\frac43$
- $\frac54$
- $2$
= $u_{ii} = \frac{i+1}{i}$ : $u_{33} = \frac43$.

? Le déterminant de la tridiagonale $(-1, 2, -1)$ de taille $n$ vaut :
- $2^n$
- $n$
+ $n + 1$
- $1$
= Produit télescopique $2 \cdot \frac32 \cdot \frac43 \cdots \frac{n+1}{n} = n + 1$.

? Pour calculer $A^{-1}$ avec une factorisation LU déjà faite :
- On refait LU pour chaque colonne
- On inverse $L$ et $U$ terme à terme
- On transpose $U$
+ On résout $LUx = e_j$ pour chaque colonne $j$
= La factorisation se fait une fois ; chaque colonne coûte deux remontées.

? Cholesky de $\begin{pmatrix}4&2&2\\2&5&3\\2&3&6\end{pmatrix}$ : $l_{22}$ vaut
+ $2$
- $\sqrt5$
- $1$
- $\sqrt3$
= $l_{22} = \sqrt{5 - l_{21}^2} = \sqrt{5 - 1} = 2$.

? Avant d'appliquer Cholesky, la copie doit montrer que la matrice est :
- inversible seulement
+ symétrique définie positive
- tridiagonale
- à diagonale dominante
= Symétrie plus mineurs principaux strictement positifs (critère de Sylvester).

? Si l'on doit calculer $\sqrt{-3}$ en cours de Cholesky, on conclut que :
- On s'est forcément trompé
- On prend $\sqrt3$
+ La matrice n'est pas définie positive
- Il faut permuter deux lignes
= Cholesky existe ⇔ $A$ est SPD. Un radicande négatif prouve que $A$ ne l'est pas (si tes calculs sont justes).

? Pourquoi ne calcule-t-on pas $A^{-1}$ pour résoudre $Ax = b$ ?
- $A^{-1}$ n'existe jamais
- $A^{-1}b$ donne un résultat faux
- C'est interdit par le cours
+ $A^{-1}$ est plus coûteuse et souvent pleine
= Résoudre coûte $\frac{2n^3}{3}$ ; inverser coûte environ $2n^3$, et une matrice creuse a un inverse plein.

? $\det C$ à partir de Cholesky $C = LL^T$ :
+ $(\prod l_{ii})^2$
- $\prod l_{ii}$
- $\sum l_{ii}^2$
- $l_{nn}^2$
= $\det C = \det L \cdot \det L^T = (\prod l_{ii})^2$ ; ici $(2\cdot2\cdot2)^2 = 64$.
```

## Pour viser 18+

```exercice LU et Cholesky
? $A = \begin{pmatrix}4 & 3\\ 6 & 3\end{pmatrix}$. Que vaut $u_{22}$ dans $A = LU$ ?
reponse: -1.5
= $l_{21} = 6/4 = 1.5$, puis $u_{22} = 3 - 1.5 \times 3 = -1.5$. Donc $\det A = 4 \times (-1.5) = -6$.
? Cholesky de $\begin{pmatrix}4 & 2\\ 2 & 5\end{pmatrix}$. Que vaut $l_{22}$ ?
reponse: 2
= $l_{11} = \sqrt4 = 2$, $l_{21} = 2/2 = 1$, $l_{22} = \sqrt{5 - 1^2} = 2$. Vérification : $\det A = 16 = (l_{11} l_{22})^2$.
```
