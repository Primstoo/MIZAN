---
id: examen-blanc-2
titre: Examen blanc n°2 (1 h 30)
seance: Révision · Examen blanc
importance: 4
---

## Avant de commencer

Ce second examen blanc reprend les quatre exercices types des annales 2022/23 et 2023/24 avec de nouvelles données, et ajoute les pièges que le premier n'avait pas : une matrice à paramètre qui devient singulière, un point fixe à choisir entre deux fonctions, une tridiagonale à paramètre où il faut relier Jacobi, Gauss-Seidel et la relaxation, et un polynôme d'interpolation à 4 points.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Pour une matrice tridiagonale, quelle relation lie $\rho(GS)$ et $\rho(J)$ ?</summary><p>$\rho(GS) = \rho(J)^2$. Tu en auras besoin à l'exercice 3.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Fais le sujet en 1 h 30 sur papier, sans ordinateur, puis corrige-toi avec le barème. Commence par l'exercice 2 (le plus rentable, 6 points) et garde 5 minutes à la fin pour vérifier tes résultats par substitution (solution du système, polynôme aux nœuds).

> [!piege] Arrondir trop tôt. Garde les fractions dans les exercices 1 et 4, et au moins 6 décimales dans l'exercice 2 : un arrondi à 2 décimales fausse l'itéré suivant de Newton.

À la fin, tu sais traiter un sujet complet en temps limité et tu sais où tu perds des points.

## Le sujet

> [!prof] Barème proposé d'après le poids des thèmes dans les annales (le barème officiel n'est pas connu) : équation 6 points, méthode directe 5,5, méthodes itératives 5, interpolation 3,5. Temps conseillé : 25, 25, 25 et 10 minutes, plus 5 minutes de relecture.

**Exercice 1 · Méthode directe (5,5 points).** Soit $A_a = \begin{pmatrix}2&1&1\\4&3&3\\8&7&a\end{pmatrix}$.

1. Applique l'élimination de Gauss à $A_a$. Pour quelles valeurs de $a$ la matrice est-elle inversible ?
2. Pour $a = 9$, donne la factorisation $A = LU$ ($L$ à diagonale unité) et $\det A$.
3. Résous $Ax = b$ avec $b = (4, 10, 24)^T$ en utilisant $L$ et $U$.
4. Calcule $A^{-1}$.

**Exercice 2 · Équation non linéaire (6 points).** Soit $f(x) = x^3 - 2x - 5$.

1. Montre que $f$ a une unique racine $r$ dans $[2, 3]$.
2. Fais 3 itérations de dichotomie. Combien d'itérations faut-il pour $10^{-2}$ ?
3. On propose $g_1(x) = \frac{x^3 - 5}{2}$ et $g_2(x) = (2x + 5)^{1/3}$. Laquelle permet un point fixe convergent sur $[2, 3]$ ? Justifie complètement.
4. Pour la fonction retenue, trouve $n_0$ tel que $|x_{n_0} - r| \le 10^{-6}$ (utilise $|x_n - r| \le k^n(b - a)$).
5. Fais 2 itérations de Newton depuis $x_0 = 2$.

**Exercice 3 · Méthodes itératives (5 points).** Soit $A_\alpha = \begin{pmatrix}1&\alpha&0\\ \alpha&1&\alpha\\ 0&\alpha&1\end{pmatrix}$, $\alpha \neq 0$.

1. Pour quelles valeurs de $\alpha$ la matrice est-elle symétrique définie positive ?
2. Écris la matrice de Jacobi $J(\alpha)$, calcule $\rho(J)$ et dis quand Jacobi converge.
3. Déduis $\rho(GS)$ et la condition de convergence de Gauss-Seidel.
4. Pour $\alpha = \frac12$ : donne $\omega_{opt}$ de la relaxation et le rayon spectral obtenu. Puis fais une itération de Gauss-Seidel sur $A_{1/2}\,x = (1.5,\ 2,\ 1.5)^T$ depuis $x^{(0)} = 0$.

**Exercice 4 · Interpolation (3,5 points).** On connaît $f(-1) = -2$, $f(0) = 1$, $f(1) = 2$, $f(2) = 7$.

1. Construis le tableau des différences divisées et donne le polynôme de Newton $P_3$.
2. Développe $P_3$, vérifie-le aux nœuds, puis donne $P_3(\frac12)$.

## Corrigé détaillé

### Exercice 1

**1.** $L_2 \leftarrow L_2 - 2L_1$ : $(0, 1, 1)$. $L_3 \leftarrow L_3 - 4L_1$ : $(0, 3, a - 4)$. $L_3 \leftarrow L_3 - 3L_2$ : $(0, 0, a - 7)$.

$U_a = \begin{pmatrix}2&1&1\\0&1&1\\0&0&a-7\end{pmatrix}$, donc $\det A_a = 2 \times 1 \times (a - 7) = 2(a - 7)$. **Inversible ⇔ $a \neq 7$.**

**2.** Pour $a = 9$ : $L = \begin{pmatrix}1&0&0\\2&1&0\\4&3&1\end{pmatrix}$ (les multiplicateurs $2$, $4$, $3$), $U = \begin{pmatrix}2&1&1\\0&1&1\\0&0&2\end{pmatrix}$, $\det A = 2 \times 1 \times 2 = 4$. Les mineurs principaux $2$, $2$, $4$ sont non nuls : LU existe et est unique.

**3.** $Ly = b$ : $y_1 = 4$, $y_2 = 10 - 8 = 2$, $y_3 = 24 - 16 - 6 = 2$. $Ux = y$ : $x_3 = 1$, $x_2 = 2 - 1 = 1$, $x_1 = \frac{4 - 1 - 1}{2} = 1$. **$x = (1, 1, 1)$.** Contrôle : $2 + 1 + 1 = 4$, $4 + 3 + 3 = 10$, $8 + 7 + 9 = 24$.

**4.** En résolvant $LUx = e_j$ pour $j = 1, 2, 3$ :

$$A^{-1} = \frac14\begin{pmatrix}6&-2&0\\-12&10&-2\\4&-6&2\end{pmatrix} = \begin{pmatrix}\frac32&-\frac12&0\\-3&\frac52&-\frac12\\1&-\frac32&\frac12\end{pmatrix}$$

Contrôle : ligne 1 de $A^{-1}$ fois colonne 1 de $A$ : $\frac32 \cdot 2 - \frac12 \cdot 4 + 0 = 1$.

### Exercice 2

**1.** $f$ est un polynôme, donc continue. $f(2) = -1 < 0$, $f(3) = 16 > 0$ : par le TVI, au moins une racine dans $]2, 3[$. $f'(x) = 3x^2 - 2 \ge 10 > 0$ sur $[2, 3]$ : $f$ strictement croissante, donc racine **unique**.

**2.**

| $n$ | $[a_n, b_n]$ | $c_n$ | $f(c_n)$ |
|---|---|---|---|
| 0 | $[2, 3]$ | $2.5$ | $5.625 > 0$ |
| 1 | $[2, 2.5]$ | $2.25$ | $1.891 > 0$ |
| 2 | $[2, 2.25]$ | $2.125$ | $0.346 > 0$ |

Donc $r \in [2, 2.125]$. Pour $10^{-2}$ : $n \ge \ln(100)/\ln 2 \approx 6.64$, soit **7 itérations**.

**3.** $g_1'(x) = \frac{3x^2}{2} \ge 6$ sur $[2, 3]$ : $|g_1'| > 1$, $g_1$ **ne converge pas**.

$g_2$ est croissante, $g_2(2) = 9^{1/3} \approx 2.080$ et $g_2(3) = 11^{1/3} \approx 2.224$ : $g_2([2, 3]) \subset [2, 3]$. $g_2'(x) = \frac23(2x + 5)^{-2/3}$ est décroissante, donc $|g_2'(x)| \le g_2'(2) = \frac23 \cdot 9^{-2/3} \approx 0.154 < 1$. $g_2$ est contractante sur $[2, 3]$ : **$g_2$ converge**, pour tout $x_0 \in [2, 3]$.

**4.** $k = 0.155$ : $0.155^n \le 10^{-6}$ ⇔ $n \ge \frac{\ln 10^{-6}}{\ln 0.155} \approx 7.41$, donc **$n_0 = 8$**.

**5.** $x_{n+1} = x_n - \frac{x_n^3 - 2x_n - 5}{3x_n^2 - 2}$. $x_1 = 2 - \frac{-1}{10} = 2.1$ ; $x_2 = 2.1 - \frac{0.061}{11.23} \approx 2.094568$. (La racine est $r \approx 2.0945515$ : déjà 4 chiffres justes après 2 itérations.)

### Exercice 3

**1.** $A_\alpha$ est symétrique. Mineurs : $\Delta_1 = 1$, $\Delta_2 = 1 - \alpha^2$, $\Delta_3 = 1 - 2\alpha^2$. Tous $> 0$ ⇔ $\alpha^2 < \frac12$ ⇔ **$|\alpha| < \frac{1}{\sqrt2}$**.

**2.** $D = I$, donc $J(\alpha) = I - A_\alpha = -\begin{pmatrix}0&\alpha&0\\ \alpha&0&\alpha\\ 0&\alpha&0\end{pmatrix}$. Polynôme caractéristique : $-\lambda(\lambda^2 - 2\alpha^2)$, valeurs propres $0$ et $\pm\alpha\sqrt2$. $\rho(J) = \sqrt2\,|\alpha|$ : Jacobi converge ⇔ $|\alpha| < \frac{1}{\sqrt2}$.

**3.** $A_\alpha$ est tridiagonale : $\rho(GS) = \rho(J)^2 = 2\alpha^2$. Gauss-Seidel converge ⇔ $|\alpha| < \frac{1}{\sqrt2}$ : **même condition**, et c'est aussi la condition SPD (cohérent avec la question 1).

**4.** $\alpha = \frac12$ : $\rho(J) = \frac{\sqrt2}{2} \approx 0.7071$, $\rho(GS) = \frac12$. $\omega_{opt} = \frac{2}{1 + \sqrt{1 - \frac12}} \approx 1.1716$ et $\rho(L_{\omega_{opt}}) = \omega_{opt} - 1 \approx 0.1716$.

Gauss-Seidel, première itération : $x_1 = 1.5$ ; $x_2 = 2 - \frac12(1.5) - \frac12(0) = 1.25$ ; $x_3 = 1.5 - \frac12(1.25) = 0.875$. (Solution exacte $(1, 1, 1)$.)

### Exercice 4

**1.**

```grille Différences divisées
#cols: x f ordre1 ordre2 ordre3
−1 *−2 ~ ~ ~
0 1 *3 ~ ~
1 2 1 *−1 ~
2 7 5 2 *1
```

$f[-1, 0] = 3$, $f[0, 1] = 1$, $f[1, 2] = 5$ ; $f[-1, 0, 1] = \frac{1 - 3}{2} = -1$, $f[0, 1, 2] = \frac{5 - 1}{2} = 2$ ; $f[-1, 0, 1, 2] = \frac{2 - (-1)}{3} = 1$.

$P_3(x) = -2 + 3(x + 1) - (x + 1)x + (x + 1)x(x - 1)$.

**2.** $P_3(x) = x^3 - x^2 + x + 1$ (le coefficient dominant est bien la dernière différence divisée, $1$). Aux nœuds : $P_3(-1) = -2$, $P_3(0) = 1$, $P_3(1) = 2$, $P_3(2) = 7$. Enfin $P_3(\frac12) = \frac18 - \frac14 + \frac12 + 1 = \frac{11}{8} = 1.375$.

### Vérification par le calcul

```python
import math, numpy as np
from fractions import Fraction as F
A = np.array([[2, 1, 1], [4, 3, 3], [8, 7, 9]], float)
print("det =", round(np.linalg.det(A)), " x =", np.linalg.solve(A, [4, 10, 24]))
print("4*A^-1 =", (4 * np.linalg.inv(A)).round().astype(int).tolist())
f = lambda x: x**3 - 2*x - 5
fp = lambda x: 3*x*x - 2
a, b = 2.0, 3.0
for n in range(3):
    c = (a + b) / 2
    print("dicho", n, c, f(c))
    if f(a) * f(c) < 0: b = c
    else: a = c
g = lambda x: (2*x + 5) ** (1/3)
print("g(2) =", round(g(2), 4), " g(3) =", round(g(3), 4), " k =", round(2/3 * 9 ** (-2/3), 4))
print("n0 >=", round(math.log(1e-6) / math.log(0.155), 2))
x = 2.0
for n in range(1, 4):
    x = x - f(x) / fp(x)
    print("Newton", n, round(x, 7))
al = 0.5
M = np.array([[1, al, 0], [al, 1, al], [0, al, 1]])
D = np.eye(3); E = -np.tril(M, -1); Fm = -np.triu(M, 1)
rho = lambda B: max(abs(np.linalg.eigvals(B)))
print("rho(J) =", round(rho(E + Fm), 4), " rho(GS) =", round(rho(np.linalg.inv(D - E) @ Fm), 4))
w = 2 / (1 + math.sqrt(1 - 0.5))
print("omega_opt =", round(w, 4), " rho =", round(w - 1, 4))
xs, ys = [-1, 0, 1, 2], [-2, 1, 2, 7]
P = lambda t: t**3 - t**2 + t + 1
print([P(t) for t in xs], P(F(1, 2)))
```

```sortie
det = 4  x = [1. 1. 1.]
4*A^-1 = [[6, -2, 0], [-12, 10, -2], [4, -6, 2]]
dicho 0 2.5 5.625
dicho 1 2.25 1.890625
dicho 2 2.125 0.345703125
g(2) = 2.0801  g(3) = 2.224  k = 0.1541
n0 >= 7.41
Newton 1 2.1
Newton 2 2.0945681
Newton 3 2.0945515
rho(J) = 0.7071  rho(GS) = 0.5
omega_opt = 1.1716  rho = 0.1716
[-2, 1, 2, 7] 11/8
```

## Auto-correction express

Entre tes résultats : chaque réponse juste confirme une question du sujet.

```exercice Les nombres clés du sujet
? Exercice 1 : $\det A$ pour $a = 9$.
reponse: 4
= Pivots $2$, $1$, $2$ : $\det A = 4$.

? Exercice 2, question 2 : nombre d'itérations de dichotomie pour $10^{-2}$ sur $[2, 3]$.
reponse: 7
= $\ln 100/\ln 2 \approx 6.64$, arrondi au-dessus.

? Exercice 2, question 4 : $n_0$ pour $10^{-6}$ avec $k = 0.155$.
reponse: 8
= $\ln 10^{-6}/\ln 0.155 \approx 7.41$.

? Exercice 3 : $\omega_{opt}$ pour $\alpha = \frac12$, à $10^{-3}$ près.
reponse: 1.172 ~0.001
= $2/(1 + \sqrt{0.5}) \approx 1.1716$.

? Exercice 4 : $P_3(\frac12)$.
reponse: 1.375
= $\frac18 - \frac14 + \frac12 + 1 = \frac{11}{8}$.
```

## Barème et auto-évaluation

| Exercice | Points | Ce qui rapporte | Ce qui coûte |
|---|---|---|---|
| 1 | 5,5 | $\det = 2(a - 7)$ et la condition $a \neq 7$ (1,5) ; $L$ et $U$ (1,5) ; résolution avec contrôle (1) ; inverse (1,5) | oublier que $u_{33} = 0$ rend $A$ singulière ; inverser sans réutiliser $L$ et $U$ |
| 2 | 6 | TVI + monotonie (1,5) ; dichotomie et $n = 7$ (1) ; choix de $g_2$ avec stabilité **et** contraction (2) ; $n_0 = 8$ (0,5) ; Newton (1) | conclure sur $g_2$ avec $|g_2'(r)| < 1$ seulement ; écrire $n = 6$ |
| 3 | 5 | SPD (1) ; $J$ et $\rho(J)$ (1,5) ; $\rho(GS) = \rho(J)^2$ justifié par « tridiagonale » (1) ; $\omega_{opt}$ et une itération (1,5) | dire « Gauss-Seidel converge plus vite » sans justification ; utiliser $x^{(0)}$ au lieu de $x^{(1)}$ |
| 4 | 3,5 | tableau juste (1,5) ; $P_3$ (1) ; vérification aux nœuds et $P_3(\frac12)$ (1) | dénominateur $x_2 - x_1$ au lieu de $x_2 - x_0$ |

> [!retenir] Moins de 10 : refais les chapitres 3 (point fixe) et 7 (méthodes itératives), ce sont les deux qui rapportent le plus. Entre 10 et 15 : relis les encadrés « piège » des chapitres où tu as perdu des points. Plus de 15 : fais l'examen blanc du chapitre 10 en 1 h 15.

## Ce qui tombe à l'examen

> [!prof] Ce sujet suit la structure des deux annales : un exercice par thème, des matrices $3\times3$ ou tridiagonales, une fonction à étudier sur un intervalle donné, et une interpolation à 4 points. Les questions de justification (TVI, SPD, contraction, diagonale dominante) rapportent autant que les calculs.

## Flashcards

```cartes
det de Gauss :: $\det A = (-1)^p \prod u_{ii}$, $p$ = nombre de permutations.
A inversible avec paramètre :: Le dernier pivot $u_{nn}$ (fonction du paramètre) doit être non nul.
Choisir entre deux g :: Vérifier $g(I) \subset I$ puis $\max_I |g'| < 1$ ; si $|g'| > 1$ sur $I$, rejeter.
n0 du point fixe :: $k^n(b - a) \le \varepsilon$ ⇔ $n \ge \ln(\varepsilon/(b-a))/\ln k$, arrondi au-dessus.
Tridiagonale :: $\rho(GS) = \rho(J)^2$ et $\omega_{opt} = 2/(1 + \sqrt{1 - \rho(J)^2})$.
Contrôle d'interpolation :: $P_n(x_i) = f(x_i)$ et coefficient dominant = dernière différence divisée.
```

## QCM du chapitre

```qcm
? $A_a = \begin{pmatrix}2&1&1\\4&3&3\\8&7&a\end{pmatrix}$ : $\det A_a$ vaut
+ $2(a - 7)$
- $2(a - 4)$
- $a - 7$
- $2a - 9$
= Pivots $2$, $1$, $a - 7$. $a - 4$ est la valeur de $u_{33}$ avant la dernière élimination.

? Pour $a = 9$, le multiplicateur $l_{32}$ vaut :
- $4$
+ $3$
- $2$
- $7$
= $l_{32} = 3/1$ : on fait $L_3 \leftarrow L_3 - 3L_2$. $4$ est $l_{31}$.

? $f(x) = x^3 - 2x - 5$ sur $[2, 3]$ : l'unicité de la racine vient de
- $f(2)f(3) < 0$
- $f$ est continue
+ $f' > 0$ sur $[2, 3]$
- $f''(x) = 6x > 0$
= La stricte monotonie donne l'unicité ; le TVI ne donne que l'existence.

? Pourquoi rejette-t-on $g_1(x) = (x^3 - 5)/2$ ?
+ $|g_1'| \ge 6$ sur $[2, 3]$
- $g_1(r) \neq r$
- $g_1$ n'est pas continue
- $g_1(2) < 0$
= Une dérivée de module supérieur à 1 éloigne les itérés de la racine.

? Constante de contraction de $g_2(x) = (2x + 5)^{1/3}$ sur $[2, 3]$ :
- $\approx 0.11$, atteinte en $x = 3$
- $\approx 0.67$, le facteur $\frac23$
+ $\approx 0.154$, atteinte en $x = 2$
- $\approx 1.15$, atteinte en $x = 2$
= $g_2'$ est décroissante : son maximum est au bord gauche, $\frac23 \cdot 9^{-2/3}$.

? Newton depuis $x_0 = 2$ : $x_1$ vaut
- $2.5$
- $2.0945$
- $1.9$
+ $2.1$
= $x_1 = 2 - f(2)/f'(2) = 2 - (-1)/10$.

? $A_\alpha$ tridiagonale à paramètre : $\rho(J) = \sqrt2|\alpha|$. Alors $\rho(GS)$ vaut
+ $2\alpha^2$
- $\sqrt2|\alpha|$
- $\alpha^2$
- $4\alpha^2$
= $\rho(GS) = \rho(J)^2$ pour une tridiagonale.

? Polynôme de Newton sur $(-1,-2), (0,1), (1,2), (2,7)$ : coefficient de $x^3$
- $-1$
- $3$
- $7$
+ $1$
= C'est la dernière différence divisée $f[-1, 0, 1, 2] = 1$.
```
