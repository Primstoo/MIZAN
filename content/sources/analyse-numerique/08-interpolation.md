---
id: interpolation
titre: Interpolation polynomiale · Lagrange et Newton (annale)
seance: Hors chapitres fournis · tombé à l'examen 2023/2024
importance: 3
---

> [!attention] **Ce chapitre ne vient pas des chapitres 0 à 4 du Pr Laaribi** : aucun cours d'interpolation n'est dans les supports fournis. Mais l'examen 2023/2024 (exercice 4) le demande. Ce chapitre est une rédaction ToumaiLearn des méthodes standard. Demande au prof si l'interpolation est au programme cette année.

## Avant de commencer

Il te faut savoir développer un produit de polynômes et résoudre un petit système.

```exercice Vérifie ton prérequis
? Développe $(x - 1)(x - 2)$.
= $x^2 - 3x + 2$.
```

## Comment aborder ce chapitre

> [!astuce] **Par $n + 1$ points d'abscisses distinctes passe un unique polynôme de degré $\le n$.** Lagrange et Newton donnent **le même** polynôme, écrit de deux façons.

> [!piege] Recalculer tout Lagrange quand on ajoute un point. Avec Newton, on ajoute **un seul terme** : c'est exactement la question piège de l'annale.

À la fin, tu sais écrire le polynôme de Lagrange et celui de Newton (différences divisées), et expliquer lequel réutilise les calculs.

## Idée 1 · Lagrange

$$P(x) = \sum_{i=0}^{n} y_i\,L_i(x), \qquad L_i(x) = \prod_{j \neq i} \frac{x - x_j}{x_i - x_j}$$

$L_i$ vaut 1 en $x_i$ et 0 aux autres nœuds.

```etapes Lagrange sur (0,0), (1,2), (2,36)
L0 :: $\frac{(x-1)(x-2)}{(0-1)(0-2)} = \frac{(x-1)(x-2)}{2}$, mais $y_0 = 0$ : il disparaît.
L1 :: $\frac{x(x-2)}{(1)(-1)} = -x(x-2)$.
L2 :: $\frac{x(x-1)}{(2)(1)} = \frac{x(x-1)}{2}$.
Somme :: $P = 2\cdot(-x^2 + 2x) + 36\cdot\frac{x^2 - x}{2} = 16x^2 - 14x$.
```

## Idée 2 · Newton et les différences divisées

$$P(x) = f[x_0] + f[x_0,x_1](x - x_0) + f[x_0,x_1,x_2](x-x_0)(x-x_1) + \cdots$$

avec $f[x_i, x_{i+1}] = \dfrac{f(x_{i+1}) - f(x_i)}{x_{i+1} - x_i}$, puis on recommence sur les colonnes.

```grille Tableau des différences divisées (annale 2023/24)
#cols: x f ordre1 ordre2 ordre3
0 *0 ~ ~ ~
1 2 *2 ~ ~
2 36 34 *16 ~
3 252 216 91 *25
```

Les coefficients sont la **diagonale** : $0, 2, 16, 25$.

```python
from fractions import Fraction as F
xs = [0, 1, 2, 3]
ys = [0, 2, 36, 252]

def diff_divisees(xs, ys):
    c = [F(y) for y in ys]
    n = len(xs)
    for k in range(1, n):
        for i in range(n - 1, k - 1, -1):
            c[i] = (c[i] - c[i - 1]) / (xs[i] - xs[i - k])
    return c

def newton_eval(c, xs, x):
    p = c[-1]
    for k in range(len(c) - 2, -1, -1):
        p = p * (x - xs[k]) + c[k]
    return p

c3 = diff_divisees(xs[:3], ys[:3])
c4 = diff_divisees(xs, ys)
print("coefficients 3 points :", [str(v) for v in c3])
print("coefficients 4 points :", [str(v) for v in c4])
print("P3 aux noeuds :", [str(newton_eval(c4, xs, x)) for x in xs])

import numpy as np
print("P2 =", np.polyfit(xs[:3], ys[:3], 2).round(6))
print("P3 =", np.polyfit(xs, ys, 3).round(6))
```

```sortie
coefficients 3 points : ['0', '2', '16']
coefficients 4 points : ['0', '2', '16', '25']
P3 aux noeuds : ['0', '2', '36', '252']
P2 = [ 16. -14.   0.]
P3 = [ 25. -59.  36.   0.]
```

Donc $P_2(x) = 2x + 16x(x-1) = 16x^2 - 14x$ et $P_3(x) = P_2(x) + 25\,x(x-1)(x-2) = 25x^3 - 59x^2 + 36x$.

> [!retenir] Ajouter un point avec Newton = ajouter **un terme** $f[x_0,\ldots,x_n]\prod(x - x_j)$. Avec Lagrange, tous les $L_i$ changent : on ne peut **pas** réutiliser les calculs (réponse à la question 2 de l'annale).

## Niveau examen · Lagrange et Newton sur le même jeu de points, et l'erreur

L'annale 2023/24 demande **les deux formes** du polynôme d'interpolation. Elles doivent donner le **même** polynôme : c'est ton meilleur contrôle.

**Énoncé type.** $f(x) = \sqrt{x}$ aux nœuds $x_0 = 1$, $x_1 = 4$, $x_2 = 9$. Donne $P_2$ et estime $\sqrt5$.

```etapes Copie modèle (Newton)
Tableau :: $f[1] = 1$, $f[4] = 2$, $f[9] = 3$.
Ordre 1 :: $f[1, 4] = \frac{2 - 1}{4 - 1} = \frac13$ ; $f[4, 9] = \frac{3 - 2}{9 - 4} = \frac15$.
Ordre 2 :: $f[1, 4, 9] = \frac{1/5 - 1/3}{9 - 1} = \frac{-2/15}{8} = -\frac{1}{60}$.
Polynôme :: $P_2(x) = 1 + \frac13(x - 1) - \frac{1}{60}(x - 1)(x - 4)$.
Estimation :: $P_2(5) = 1 + \frac43 - \frac{4}{60} = \frac{34}{15} \approx 2.2667$ ($\sqrt5 \approx 2.2361$, erreur $0.031$).
```

**Même chose avec Lagrange.** $L_0(x) = \frac{(x - 4)(x - 9)}{(1 - 4)(1 - 9)} = \frac{(x-4)(x-9)}{24}$, $L_1(x) = \frac{(x - 1)(x - 9)}{(4 - 1)(4 - 9)} = -\frac{(x-1)(x-9)}{15}$, $L_2(x) = \frac{(x-1)(x-4)}{(9-1)(9-4)} = \frac{(x-1)(x-4)}{40}$.

En $x = 5$ : $L_0 = -\frac{4}{24}$, $L_1 = \frac{16}{15}$, $L_2 = \frac{16}{40}$, donc $P_2(5) = -\frac16 + \frac{32}{15} + \frac{6}{5} = \frac{34}{15}$. **Même valeur** : les calculs sont justes.

```python
from fractions import Fraction as F
xs, ys = [F(1), F(4), F(9)], [F(1), F(2), F(3)]
d1 = [(ys[1] - ys[0]) / (xs[1] - xs[0]), (ys[2] - ys[1]) / (xs[2] - xs[1])]
d2 = (d1[1] - d1[0]) / (xs[2] - xs[0])
print("diff. divisees :", ys[0], d1[0], d2)
P = lambda x: ys[0] + d1[0] * (x - 1) + d2 * (x - 1) * (x - 4)
def lagrange(x):
    s = 0
    for i in range(3):
        L = 1
        for j in range(3):
            if j != i: L *= (x - xs[j]) / (xs[i] - xs[j])
        s += ys[i] * L
    return s
print(P(F(5)), lagrange(F(5)), round(float(P(F(5))), 4), round(5 ** 0.5, 4))
```

```sortie
diff. divisees : 1 1/3 -1/60
34/15 34/15 2.2667 2.2361
```

| | Lagrange | Newton |
|---|---|---|
| Calcul | une base $L_i$ par nœud | un tableau de différences divisées |
| Ajouter un point | tout refaire | ajouter **un** terme |
| Évaluer en un point | direct | schéma de Horner emboîté |
| À l'examen | rapide pour 3 points | plus sûr pour 4 points ou plus |

**L'erreur d'interpolation (pour aller plus loin, hors chapitres fournis).** Si $f$ est $n + 1$ fois dérivable :

$$f(x) - P_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^{n}(x - x_i).$$

Ici $f'''(x) = \frac38 x^{-5/2} \le \frac38$ sur $[1, 9]$, donc $|\sqrt5 - P_2(5)| \le \frac{3/8}{6}|(5-1)(5-4)(5-9)| = 1$. La vraie erreur est $0.031$ : la borne est grossière parce que $f'''$ est maximale en $x = 1$, loin de $x = 5$.

> [!piege] Confondre l'ordre des nœuds dans les différences divisées : $f[x_0, x_1, x_2] = \dfrac{f[x_1, x_2] - f[x_0, x_1]}{x_2 - x_0}$, avec au dénominateur les **deux extrêmes**, pas deux voisins ($9 - 1$ ici, pas $9 - 4$).

> [!astuce] Avant de développer $P_n$, vérifie qu'il passe par les nœuds : $P_2(1) = 1$, $P_2(4) = 1 + 1 = 2$, $P_2(9) = 1 + \frac83 - \frac{40}{60} = 3$. Trois substitutions de 10 secondes sauvent l'exercice entier.
```exercice Ajouter un point
? On ajoute le nœud $x_3 = 16$ ($f = 4$) aux nœuds $1, 4, 9$ de $\sqrt x$. Calcule $f[1, 4, 9, 16]$ sous forme de fraction, puis donne-la en décimal à $10^{-5}$ près.
indice: Dénominateurs : $16 - 9$, puis $16 - 4$, puis $16 - 1$.
reponse: 0.00079 ~0.00001
= $f[9, 16] = \frac{4 - 3}{7} = \frac17$ ; $f[4, 9, 16] = \frac{1/7 - 1/5}{16 - 4} = \frac{-2/35}{12} = -\frac{1}{210}$ ; $f[1, 4, 9, 16] = \frac{-1/210 + 1/60}{16 - 1} = \frac{1/84}{15} = \frac{1}{1260} \approx 0.00079$. $P_3 = P_2 + \frac{1}{1260}(x-1)(x-4)(x-9)$, et $P_3(5) = \frac{34}{15} - \frac{16}{1260} \approx 2.2540$ : plus proche de $\sqrt5$.
```

## Ce qui tombe à l'examen

> [!prof] L'interpolation n'est pas dans les chapitres fournis, mais l'annale 2023/24 lui consacre un exercice entier : polynôme de Lagrange **et** de Newton par 4 points. Demande au prof si elle est au programme cette année.

> [!retenir] Les deux formes donnent **le même polynôme** (unicité). Fais Newton par le tableau des différences divisées, puis vérifie un point avec Lagrange ou directement : $P(x_i) = y_i$.

> [!astuce] Contrôle express : le coefficient dominant de $P_n$ est la dernière différence divisée $f[x_0, \ldots, x_n]$. Si ton développement ne le retrouve pas, il y a une erreur.

## S'exercer

```exercice Annale 2023/24, exercice 4
? Polynôme de Lagrange par $(0,0)$, $(1,2)$, $(2,36)$ : coefficient de $x^2$ ?
reponse: 16
= $P_2(x) = 16x^2 - 14x$.

? Polynôme de Newton par les 4 points : coefficient de $x^3$ ?
reponse: 25
= Différence divisée d'ordre 3 : $f[0,1,2,3] = 25$, donc $P_3 = 25x^3 - 59x^2 + 36x$.
```

## Flashcards

```cartes
Unicité de l'interpolation :: $n+1$ points d'abscisses distinctes ⇒ un unique polynôme de degré $\le n$.
Polynôme de base de Lagrange :: $L_i(x) = \prod_{j\neq i}(x - x_j)/(x_i - x_j)$.
Différence divisée d'ordre 1 :: $f[x_i,x_{i+1}] = (f(x_{i+1}) - f(x_i))/(x_{i+1} - x_i)$.
Forme de Newton :: $P(x) = \sum_k f[x_0..x_k]\prod_{j<k}(x - x_j)$.
Avantage de Newton sur Lagrange :: Ajouter un point = ajouter un seul terme.
Lagrange et Newton donnent-ils le même polynôme ? :: Oui, par unicité ; seule l'écriture change.
```

## QCM du chapitre

```qcm
? Par 4 points d'abscisses distinctes passe un unique polynôme de degré :
- exactement 4
+ au plus 3
- au plus 4
= $n + 1$ points, degré $\le n$.

? $L_i(x_j)$ vaut, pour $j \neq i$ :
+ 0
- 1
- $x_j$
= $L_i$ s'annule aux autres nœuds.

? $f[0,1]$ pour $f(0) = 0$, $f(1) = 2$ :
- 1
+ 2
- 0
= $(2 - 0)/(1 - 0)$.

? Pour ajouter un point, la forme la plus pratique est :
- Lagrange
+ Newton
- Lagrange ou Newton, c'est équivalent
= Un seul terme à ajouter.

? Lagrange et Newton sur les mêmes points donnent :
+ le même polynôme
- des polynômes différents
- des degrés différents
= Unicité.

? Le polynôme par $(0,0)$, $(1,2)$, $(2,36)$ est :
- $18x^2 - 16x$
+ $16x^2 - 14x$
- $17x^2 - 15x$
= Vérifie : $P(1) = 2$, $P(2) = 64 - 28 = 36$.

? Dans le tableau des différences divisées, les coefficients de Newton sont :
- les termes de la dernière ligne du tableau
+ le premier terme de chaque colonne
- la colonne des $f(x_i)$
= $f[x_0], f[x_0,x_1], \ldots$

? $f[0,1,2,3]$ dans l'annale vaut :
- 91
+ 25
- 216
= $(91 - 16)/(3 - 0) = 25$.

? Le coefficient dominant de $P_3$ est égal à :
+ la différence divisée d'ordre 3
- $f(3)$
- la somme des $y_i$
= Le terme $f[x_0..x_3]x^3$ est le seul en $x^3$.

? L'interpolation de Lagrange est-elle dans les chapitres 0–4 fournis ?
- Oui, au chapitre 2 avec la dichotomie
+ Non, elle n'apparaît que dans l'examen 2023/24
- Oui, dans le dernier chapitre fourni
= À vérifier avec le prof pour cette année.

? $f[1, 4, 9]$ pour $f(x) = \sqrt x$ vaut :
+ $-\frac{1}{60}$
- $-\frac{2}{15}$
- $-\frac{1}{40}$
- $\frac{1}{60}$
= $\frac{1/5 - 1/3}{9 - 1} = -\frac{2/15}{8}$. $-\frac{2}{15}$ oublie la division par $9 - 1$ ; $-\frac{1}{40}$ divise par $9 - 4$.

? Au dénominateur de $f[x_0, x_1, x_2]$ on met :
- $x_2 - x_1$
+ $x_2 - x_0$
- $x_1 - x_0$
- $(x_2 - x_1)(x_1 - x_0)$
= Les deux nœuds extrêmes de la différence.

? $P_2(5)$ pour $\sqrt x$ aux nœuds $1, 4, 9$ vaut :
- $\frac73$
- $\frac{9}{4}$
+ $\frac{34}{15}$
- $\sqrt5$
= $1 + \frac43 - \frac{1}{15} = \frac{34}{15} \approx 2.267$.

? Lagrange et Newton sur les mêmes nœuds donnent :
- Deux polynômes différents
- Le même polynôme seulement si les nœuds sont équidistants
- Le même polynôme au degré près
+ Le même polynôme, écrit dans deux bases
= Le polynôme d'interpolation de degré $\le n$ est **unique**. Les deux formes servent de contrôle mutuel.

? Avantage de Newton quand on ajoute un nœud :
+ On ajoute un seul terme au polynôme
- On n'a rien à recalculer du tout
- Le degré ne change pas
- Les $L_i$ restent les mêmes
= $P_{n+1} = P_n + f[x_0, \ldots, x_{n+1}]\prod(x - x_i)$.

? Le coefficient dominant de $P_n$ (forme développée) est :
- $f(x_n)$
+ $f[x_0, \ldots, x_n]$
- $f[x_0, x_1]$
- $\frac{f(x_n) - f(x_0)}{x_n - x_0}$
= La dernière différence divisée : contrôle rapide d'un développement.

? Terme d'erreur de l'interpolation de degré $n$ :
- $\frac{f^{(n)}(\xi)}{n!}\prod(x - x_i)$
- $f^{(n+1)}(x)\,(x - x_0)^{n+1}$
+ $\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod(x - x_i)$
- $\frac{f(x) - P_n(x)}{n+1}$
= Hors chapitres fournis, mais c'est la formule qui permet de majorer l'erreur.

? Vérification la plus rapide d'un $P_n$ calculé :
- Le dériver
- Calculer son intégrale
- Vérifier son degré seulement
+ Le substituer aux nœuds
= $P_n(x_i) = f(x_i)$ pour chaque nœud : si une égalité échoue, il y a une erreur.

? Pour 3 nœuds, le polynôme d'interpolation est de degré :
+ au plus 2
- exactement 3
- au plus 3
- exactement 2
= $n + 1$ nœuds donnent un degré $\le n$. Il peut être plus petit si les points sont alignés.
```

## Pour viser 18+

```exercice Lagrange et Newton
? Polynôme d'interpolation par $(0,1)$, $(1,3)$, $(2,7)$. Que vaut $P(3)$ ?
reponse: 13
= Différences divisées : $f[0,1] = 2$, $f[1,2] = 4$, $f[0,1,2] = 1$. $P(x) = 1 + 2x + x(x-1) = x^2 + x + 1$, donc $P(3) = 13$.
? Même tableau : que vaut $f[x_0, x_1, x_2]$ ?
reponse: 1
= $(4 - 2)/(2 - 0) = 1$ : c'est le coefficient de $x^2$, comme prévu.
```
