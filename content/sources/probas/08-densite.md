---
id: densite
titre: Densité, fonction de répartition, probabilités
seance: C · Variables aléatoires continues
importance: 5
---

## Avant de commencer

Il te faut savoir calculer une primitive simple et une intégrale sur un intervalle.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut $\int_0^1 2x\,dx$ ?</summary><p>$[x^2]_0^1=1$ : la fonction $2x$ sur $[0,1]$ est donc bien une densité (positive, d'intégrale 1).</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « aire » : une probabilité est une aire sous $f$, et $F(x)$ est l'aire à gauche de $x$. Dessine toujours le support avant d'intégrer.

> [!piege] Donner $F$ seulement sur le support. Il faut trois zones : avant ($F=0$), sur le support, après ($F=1$).

À la fin, tu sais vérifier une densité, trouver une constante, écrire $F$ par zones et calculer une probabilité, avec la discussion complète.

## Le cours


```html
<p class="small muted">Source : Toutes les questions continues · examens 2019-20, 2022-23 (U[0,1])</p>
<p>Une v.a <b>continue</b> $X$ a une <b>densité</b> $f$ : une fonction $f\ge0$ avec $\int_{-\infty}^{+\infty}f(x)\,dx=1$. Alors $P(a\le X\le b)=\int_a^b f(x)\,dx$ et $P(X=a)=0$ (donc $<$ ou $\le$, c'est pareil).</p>
<div class="box"><b>Fonction de répartition</b> : $F(x)=P(X\le x)=\int_{-\infty}^x f(t)\,dt$, et $F'=f$ là où $f$ est continue.
$$P(a<X\le b)=F(b)-F(a)$$
Propriétés : $0\le F\le1$, $F$ croissante, $\lim_{-\infty}F=0$, $\lim_{+\infty}F=1$, continue à droite.</div>
<h4>Méthode pour calculer $F$ : découper en zones</h4>
<p>Écris toujours les trois cas : à gauche du support ($F=0$), dans le support (on intègre), à droite ($F=1$).</p>
<h3>Exercice qui tombe : $X\sim\mathcal U[0,1]$, $P(x_1\le X\le x_2)$ (4 à 5 pts)</h3>
<p>$f(x)=1$ sur $[0,1]$, 0 ailleurs. $P(x_1\le X\le x_2)=\int_{x_1}^{x_2}f$. Il faut <b>discuter selon la position de $x_1<x_2$</b> :</p>
<div class="tablewrap"><table class="t"><tr><th>Cas</th><th>$P(x_1\le X\le x_2)$</th></tr>
<tr><td>$x_2<0$</td><td>0</td></tr>
<tr><td>$x_1<0\le x_2\le1$</td><td>$x_2$</td></tr>
<tr><td>$0\le x_1<x_2\le1$</td><td>$x_2-x_1$</td></tr>
<tr><td>$0\le x_1\le1<x_2$</td><td>$1-x_1$</td></tr>
<tr><td>$x_1<0$ et $x_2>1$</td><td>1</td></tr>
<tr><td>$x_1>1$</td><td>0</td></tr></table></div>
<div class="box prof">Les points viennent de la <b>discussion complète</b> : beaucoup d'étudiants ne donnent que $x_2-x_1$ et perdent la moitié.</div>
<h4>TD 8 : $F(x)=ax^2$ sur $]0,1]$</h4>
<p>$F$ continue en 1 : $a\cdot1^2=1$, donc $a=1$. $f(x)=F'(x)=2x$ sur $[0,1]$. $P(0{,}25<X<0{,}5)=F(0{,}5)-F(0{,}25)=0{,}25-0{,}0625=0{,}1875$, et on retrouve la même valeur avec $\int_{0{,}25}^{0{,}5}2x\,dx$.</p>
<h4>TD 9 : $f(x)=\tfrac34\sqrt{1-|x|}$ sur $[-1,1]$</h4>
<p>Pour $-1\le x\le0$ : $F(x)=\int_{-1}^x\tfrac34\sqrt{1+t}\,dt=\tfrac12(1+x)^{3/2}$. Pour $0\le x\le1$ : $F(x)=1-\tfrac12(1-x)^{3/2}$ (par symétrie). $F=0$ avant $-1$, $F=1$ après 1.</p>
```

## Niveau examen · trouver la constante, puis les trois zones

**Exemple complet.** $f(x)=c\,x(2-x)$ sur $[0,2]$, 0 ailleurs.

1. *Constante.* $f\ge0$ impose $c\ge0$. $\int_0^2x(2-x)dx=\left[x^2-\frac{x^3}3\right]_0^2=4-\frac83=\frac43$, donc $c=\frac34$.
2. *Répartition, trois zones.*
$$F(x)=\begin{cases}0 & x<0\\ \frac34\left(x^2-\frac{x^3}3\right) & 0\le x\le2\\ 1 & x>2\end{cases}$$
3. *Probabilités.* $P(X\le1)=F(1)=\frac34\cdot\frac23=\frac12$ (logique : $f$ est symétrique autour de 1). $P(\frac12\le X\le1)=F(1)-F(\frac12)=\frac12-\frac5{32}=\frac{11}{32}$.

**La loi uniforme : la discussion complète (2022-23 ord., 5 pts).** $X\sim\mathcal U[a,b]$, on cherche $P(x_1\le X\le x_2)$ avec $x_1\le x_2$. On écrit $P=\frac{\text{longueur de }[x_1,x_2]\cap[a,b]}{b-a}$ et on distingue :

| Cas | $P(x_1\le X\le x_2)$ |
|---|---|
| $x_2<a$ ou $x_1>b$ | 0 |
| $x_1<a\le x_2\le b$ | $\frac{x_2-a}{b-a}$ |
| $a\le x_1\le x_2\le b$ | $\frac{x_2-x_1}{b-a}$ |
| $a\le x_1\le b<x_2$ | $\frac{b-x_1}{b-a}$ |
| $x_1<a$ et $x_2>b$ | 1 |

Exemple : $X\sim\mathcal U[2,6]$, $P(1\le X\le3)=\frac{3-2}4=\frac14$ et $P(3\le X\le8)=\frac{6-3}4=\frac34$.

> [!piege] Ne donner que $\frac{x_2-x_1}{b-a}$ : c'est le seul cas que tout le monde écrit, et il ne vaut qu'une partie des points.

```exercice Entraînement niveau examen
? {densite} $f(x)=c\,x(2-x)$ sur $[0,2]$. Calcule $P(\frac12\le X\le1)$ (4 chiffres).
reponse: 0.3438 ~0.0005
= $c=\frac34$, $F(1)-F(\frac12)=\frac12-\frac5{32}=\frac{11}{32}$.
? {densite} $X\sim\mathcal U[2,6]$. Calcule $P(3\le X\le8)$.
reponse: 0.75 ~0.001
= $[3,8]\cap[2,6]=[3,6]$, longueur 3 sur 4.
```

## Ce qui tombe à l'examen

> [!prof] La densité ouvre presque tous les exercices continus. En question isolée : $\mathcal U[0,1]$ et $P(x_1\le X\le x_2)$ en 2019-20 et 2022-23 (4 à 5 points), « trouver $a$ pour que $f$ soit une densité » dans les contrôles BCG.

```etapes
Densité :: $f\ge0$ et $\int f=1$, les deux écrits
Constante :: résoudre $\int f=1$, puis vérifier le signe de $f$ avec la valeur trouvée
Répartition :: trois zones, avec le contrôle $F(\text{borne droite})=1$
Probabilité :: $F(b)-F(a)$, et discussion de tous les cas quand les bornes sont des lettres
```

> [!astuce] Pour une discussion sur $x_1<x_2$, fais un dessin avec les deux bornes et le support : chaque cas du tableau correspond à une position des deux points.

> [!attention] Ce qui coûte des points : ne donner que $x_2-x_1$ (la moitié des points perdue), et oublier que $P(X=a)=0$ seulement pour une loi continue.

## Flashcards

```cartes
{densite@19} Lien entre $F$ et $f$ (continu) :: $F(x)=\int_{-\infty}^xf(t)dt$ et $F'=f$
{densite@20} $P(a<X\le b)$ avec $F$ :: $F(b)-F(a)$
{densite@21} $\mathcal U[0,1]$ : $P(x_1\le X\le x_2)$ si $0\le x_1\le1<x_2$ :: $1-x_1$
```

## Réponses courtes

```exercice
? {densite} $X\sim\mathcal U[0,1]$. $P(-0{,}5\le X\le 0{,}3)$ ?
reponse: 0.3 ~0.001
= Cas $x_1<0\le x_2\le1$ : $x_2=0{,}3$.
? {densite} $X\sim\mathcal U[0,1]$. $P(0{,}4\le X\le 2)$ ?
reponse: 0.6 ~0.001
= $1-x_1=0{,}6$.
? {densite} $F(x)=ax^2$ sur $]0,1]$. Que vaut $a$ ?
reponse: 1 ~0
= Continuité en 1.
? {densite} $f(x)=2x$ sur $[0,1]$. $P(X\le0{,}5)$ ?
reponse: 0.25 ~0.001
= $F(0{,}5)=0{,}5^2$.
```

## QCM du chapitre

```qcm
? {densite} Pour une v.a continue, $P(X=2)$ vaut…
- $f(2)$
- $P(X\le2)$
+ 0
= Un point a une probabilité nulle.

? {densite} $f(x)=c\,x(2-x)$ sur $[0,2]$. Que vaut $c$ ?
+ $\frac34$
- $\frac43$
- $\frac12$
- $\frac38$
= $\int_0^2x(2-x)dx=\frac43$.

? {densite} Avec cette densité, $P(X\le1)$ ?
- $\frac23$
+ $\frac12$
- $\frac14$
- $\frac34$
= $f$ est symétrique autour de 1.

? {densite} Avec cette densité, $P(\frac12\le X\le1)$ ?
- $\frac5{32}$
- $\frac14$
+ $\frac{11}{32}$
- $\frac{21}{32}$
= $F(1)-F(\frac12)=\frac12-\frac5{32}$.

? {densite} $X\sim\mathcal U[2,6]$. $P(1\le X\le3)$ ?
- $\frac12$
- $\frac13$
- $0$
+ $\frac14$
= Seule la partie $[2,3]$ compte : longueur 1 sur 4.

? {densite} $X\sim\mathcal U[2,6]$. $P(3\le X\le8)$ ?
+ $\frac34$
- $\frac54$
- $1$
- $\frac58$
= Longueur de $[3,6]$ sur 4.

? {densite} Combien de zones faut-il écrire pour $F$ quand $f$ est nulle hors de $[a,b]$ ?
- 1
+ 3
- 2
- 4
= $x<a$, $a\le x\le b$ et $x>b$.
```

## Pour viser 18+

```exercice
? {densite} $f(x)=c\,x^2$ sur $[0,3]$, 0 ailleurs. Quelle valeur de $c$ fait de $f$ une densité ?
reponse: 0.1111 ~0.001
= $\int_0^3cx^2dx=9c=1$ donc $c=\frac19$ (et $f\ge0$).
? {densite} $F(x)=x^2$ sur $[0,1]$ (TD 8). Calcule $P(X>0{,}5)$.
reponse: 0.75 ~0.001
= $1-F(0{,}5)=1-0{,}25=0{,}75$.
? {densite} $f(x)=\frac34\sqrt{1-|x|}$ sur $[-1,1]$ (TD 9). Calcule $P(X\le-0{,}5)$ à 3 décimales.
reponse: 0.177 ~0.001
= $F(x)=\frac12(1+x)^{3/2}$ pour $-1\le x\le0$, donc $F(-0{,}5)=\frac12(0{,}5)^{3/2}\approx0{,}177$.
? {densite} $X\sim\mathcal U[0,1]$, $x_1=0{,}7$, $x_2=1{,}4$. Calcule $P(x_1\le X\le x_2)$.
reponse: 0.3 ~0.001
= Cas $0\le x_1\le1<x_2$ : $1-x_1=0{,}3$.
? {densite} $f(x)=c(1-x^2)$ sur $[-1,1]$. Valeur de $c$ ?
reponse: 0.75 ~0.001
= $\int_{-1}^1(1-x^2)dx=2-\frac23=\frac43$, donc $c=\frac34$.
```
