---
id: couplec
titre: Couple de v.a continues
seance: C · Variables aléatoires continues
importance: 2
---

```html
<p class="small muted">Source : Examen 2016-17 ratt. (6 pts) · TD 10</p>
<p>La loi d'un couple continu est donnée par une densité $f(x,y)\ge0$ avec $\iint f=1$.</p>
<ul><li>$F(x,y)=P(X\le x,Y\le y)=\int_{-\infty}^x\int_{-\infty}^y f(u,v)\,dv\,du$</li>
<li>Marginales : $f_X(x)=\int f(x,y)\,dy$ et $f_Y(y)=\int f(x,y)\,dx$</li>
<li>Indépendance $\iff f(x,y)=f_X(x)f_Y(y)$ partout</li>
<li>Loi conditionnelle : $f_{Y\mid X=x}(y)=\dfrac{f(x,y)}{f_X(x)}$</li></ul>
<h3>Examen : $f(x,y)=\frac{xy}2$ sur $0\le y\le x\le2$</h3>
<p>Dessine le triangle : $x$ de 0 à 2, et pour chaque $x$, $y$ de 0 à $x$.</p>
<ol class="steps">
<li>Pour $0\le y\le x\le2$ : $F(x,y)=\int_0^y\int_v^x\frac{uv}2\,du\,dv=\int_0^y\frac v4(x^2-v^2)\,dv=\frac{x^2y^2}8-\frac{y^4}{16}$. Contrôle : $F(2,2)=2-1=1$.</li>
<li>$f_X(x)=\int_0^x\frac{xy}2dy=\frac{x^3}4$ sur $[0,2]$ ; $f_Y(y)=\int_y^2\frac{xy}2dx=\frac{y(4-y^2)}4$ sur $[0,2]$.</li>
<li>$f_X(x)f_Y(y)\neq f(x,y)$ (par exemple en $x=1$, $y=1{,}5$ : $f=0$ mais le produit est non nul) : <b>pas indépendantes</b>. Un support triangulaire donne toujours des variables dépendantes.</li>
<li>$f_{Y\mid X=x}(y)=\dfrac{xy/2}{x^3/4}=\dfrac{2y}{x^2}$ pour $0\le y\le x$.</li></ol>
<h3>TD 10 : $f(x,y)=k(x+y)$ sur $[0,1]^2$</h3>
<p>$\iint (x+y)=1$ donc $k=1$. $F(x,y)=\frac{xy(x+y)}2$ sur $[0,1]^2$. $f_X(x)=x+\frac12$, $f_Y(y)=y+\frac12$. Non indépendantes. $f_{Y\mid X=x}(y)=\dfrac{x+y}{x+\frac12}$.</p>
```

## Niveau examen · un couple continu traité de bout en bout

**Exemple.** $f(x,y)=x+y$ sur $[0,1]^2$, 0 ailleurs.

1. *C'est une densité* : $f\ge0$ et $\int_0^1\!\int_0^1(x+y)\,dy\,dx=\int_0^1\left(x+\frac12\right)dx=\frac12+\frac12=1$.
2. *Marginales* : $f_X(x)=\int_0^1(x+y)\,dy=x+\frac12$ sur $[0,1]$, et de même $f_Y(y)=y+\frac12$.
3. *Indépendance* : $f_X(x)f_Y(y)=\left(x+\frac12\right)\left(y+\frac12\right)\neq x+y$ (en $(0,0)$ : $\frac14\neq0$). **Pas indépendantes.**
4. *Espérances* : $E(X)=\int_0^1x\left(x+\frac12\right)dx=\frac13+\frac14=\frac7{12}$ ; $E(XY)=\int\!\!\int xy(x+y)=\frac16+\frac16=\frac13$.
5. *Covariance* : $\frac13-\frac{49}{144}=-\frac1{144}$, faible mais non nulle.
6. *Probabilité d'une zone* : $P(X+Y\le1)=\int_0^1\int_0^{1-x}(x+y)\,dy\,dx=\int_0^1\frac{1-x^2}2\,dx=\frac13$.

```etapes Calculer P((X,Y) ∈ D) sans se tromper de bornes
Dessiner :: le carré du support et la zone $D$ (ici sous la droite $y=1-x$)
Choisir l'ordre :: $x$ dehors de 0 à 1, puis $y$ de 0 à la frontière $1-x$
Intégrer en y :: $\int_0^{1-x}(x+y)dy=x(1-x)+\frac{(1-x)^2}2=\frac{1-x^2}2$
Intégrer en x :: $\int_0^1\frac{1-x^2}2dx=\frac12\left(1-\frac13\right)=\frac13$
```

> [!piege] Prendre les bornes $[0,1]$ pour $y$ alors que la zone est un triangle. Le dessin d'abord : c'est 30 secondes qui évitent une question à zéro.

> [!retenir] Pour un support **rectangulaire** et une densité **produit** $g(x)h(y)$, l'indépendance est immédiate. Si le support est un triangle, il n'y a jamais indépendance.

```exercice Entraînement niveau examen
? {couplec} $f(x,y)=x+y$ sur $[0,1]^2$. Calcule $P(X\le\frac12,Y\le\frac12)$.
reponse: 0.125 ~0.001
= $\int_0^{1/2}\!\int_0^{1/2}(x+y)\,dy\,dx=2\times\frac12\times\frac18\times\frac12$, soit $\frac18$.
? {couplec} Même densité : calcule $E(X)$ (4 chiffres).
reponse: 0.5833 ~0.0005
= $\int_0^1x\left(x+\frac12\right)dx=\frac7{12}$.
```

## Ce qui tombe à l'examen

> [!prof] Tombé en 2016-17 ratt. (6 points) : $f(x,y)=\frac{xy}2$ sur le triangle $0\le y\le x\le2$ ; fonction de répartition, marginales, indépendance, loi de $Y$ sachant $X=x$.

```etapes
Dessiner :: le domaine, pour lire les bornes des intégrales
Marginales :: $f_X(x)=\int_0^x f\,dy$ et $f_Y(y)=\int_y^2 f\,dx$
Indépendance :: un point où $f=0$ mais $f_Xf_Y>0$
Conditionnelle :: $\frac{f(x,y)}{f_X(x)}$ sur $0\le y\le x$
```

> [!astuce] Si le domaine n'est pas un rectangle, la réponse est « pas indépendantes » avant tout calcul : le produit des marginales serait non nul sur un rectangle entier. Il reste à donner le point qui le prouve.

## Flashcards

```cartes
{couplec@31} Marginale $f_X$ d'un couple continu :: $\int f(x,y)dy$
{couplec@32} Densité conditionnelle $f_{Y\mid X=x}$ :: $\dfrac{f(x,y)}{f_X(x)}$
```

## Réponses courtes

```exercice
? {couplec} $f(x,y)=k(x+y)$ sur $[0,1]^2$. Valeur de $k$ ?
reponse: 1 ~0
= $\iint(x+y)=\frac12+\frac12=1$.
? {couplec} $f(x,y)=\frac{xy}2$ sur $0\le y\le x\le2$. $f_X(2)$ ?
reponse: 2 ~0.001
= $x^3/4=8/4$.
```

## QCM du chapitre

```qcm
? {couplec} Un couple de densité non nulle seulement sur un triangle peut-il être indépendant ?
- Oui, comme sur un rectangle
+ Non
- Oui, si la densité y est constante
= Le produit des marginales serait non nul sur tout un rectangle.

? {couplec} $f(x,y)=x+y$ sur $[0,1]^2$. Densité marginale de $X$ ?
+ $x+\frac12$ sur $[0,1]$
- $x$ sur $[0,1]$
- $2x$ sur $[0,1]$
- $x+1$ sur $[0,1]$
= $\int_0^1(x+y)\,dy=x+\frac12$.

? {couplec} Avec cette densité, $X$ et $Y$ sont-elles indépendantes ?
- Oui, car le support est un rectangle
+ Non : $f(0,0)=0$ mais $f_X(0)f_Y(0)=\frac14$
- Oui, car $f$ est symétrique
- On ne peut pas conclure
= Un support rectangulaire ne suffit pas : il faut une densité produit.

? {couplec} Avec cette densité, $P(X+Y\le1)$ ?
- $\frac12$
- $\frac16$
+ $\frac13$
- $\frac23$
= $\int_0^1\frac{1-x^2}2dx$.

? {couplec} Avec cette densité, $E(X)$ ?
- $\frac12$
- $\frac13$
- $\frac{5}{12}$
+ $\frac7{12}$
= $\frac13+\frac14$.

? {couplec} Avec cette densité, $\text{Cov}(X,Y)$ ?
+ $-\frac1{144}$
- $0$
- $\frac1{144}$
- $-\frac1{12}$
= $E(XY)=\frac13$ et $E(X)E(Y)=\frac{49}{144}$.

? {couplec} Pour $P(X+Y\le1)$ sur $[0,1]^2$, quelles bornes pour $y$ à $x$ fixé ?
- de 0 à 1
+ de 0 à $1-x$
- de $x$ à 1
- de $1-x$ à 1
= La zone est le triangle sous la droite $y=1-x$.
```
