---
id: khideux
titre: Loi du Khi-deux et liens Normale-Gamma
seance: E · Lois usuelles continues
importance: 5
---

## Avant de commencer

Il te faut connaître la loi Gamma ($E=\frac p\theta$, $V=\frac p{\theta^2}$) et la méthode de la répartition pour $Y=U^2$.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> $X\sim\gamma(3,\frac12)$ : que valent $E(X)$ et $V(X)$ ?</summary><p>$E=\frac{3}{1/2}=6$ et $V=\frac3{1/4}=12$. Or $\gamma(3,\frac12)=\chi^2_6$ : on retrouve $n$ et $2n$.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « le Khi-deux est une Gamma déguisée » : $\chi^2_n=\gamma(\frac n2,\frac12)$. Toute question de Khi-deux est une question de Gamma avec $\theta=\frac12$.

> [!piege] Confondre $\chi^2_n$ et $\gamma(n,\frac12)$ : le premier paramètre est $\frac n2$.

À la fin, tu sais passer de la Normale au Khi-deux, de la Gamma au Khi-deux, et calculer $E$ et $V$.

## Le cours


```html
<p class="small muted">Source : Examens 2019-20, 2021-22, 2022-23, 2023-24</p>
<div class="box">$\chi^2_n=\gamma\left(\frac n2,\frac12\right)$, $n$ entier $\ge1$ (degrés de liberté). Donc
$$E(\chi^2_n)=\frac{n/2}{1/2}=n,\qquad V(\chi^2_n)=\frac{n/2}{1/4}=2n.$$</div>
<h3>5-6) Passer de $\gamma(p,1)$ à $\chi^2_{2p}$</h3>
<p>Si $Y\sim\gamma(p,1)$ et $X=2Y$ : $G(x)=P(2Y\le x)=F_Y\left(\frac x2\right)$, donc
$$g(x)=\frac12f_Y\left(\frac x2\right)=\frac12\frac{e^{-x/2}(x/2)^{p-1}}{\Gamma(p)}=\frac{(1/2)^p}{\Gamma(p)}e^{-x/2}x^{p-1},$$
qui est la densité de $\gamma(p,\frac12)=\chi^2_{2p}$.</p>
<h3>Si $X\sim\mathcal N(m,\sigma)$ alors $\left(\frac{X-m}\sigma\right)^2\sim\chi^2_1$</h3>
<p>Indications données à l'examen : $\chi^2_1=\gamma(\frac12,\frac12)$ et $\Gamma(\frac12)=\sqrt\pi$.</p>
<ol class="steps">
<li>$U=\frac{X-m}\sigma\sim\mathcal N(0,1)$ (question précédente). On pose $Y=U^2$, densité de $U$ : $\varphi(u)=\frac1{\sqrt{2\pi}}e^{-u^2/2}$, répartition $\Phi$.</li>
<li>Pour $y\le0$ : $G(y)=0$. Pour $y>0$ : $G(y)=P(-\sqrt y\le U\le\sqrt y)=\Phi(\sqrt y)-\Phi(-\sqrt y)$.</li>
<li>$g(y)=\frac1{2\sqrt y}\big[\varphi(\sqrt y)+\varphi(-\sqrt y)\big]=\frac{\varphi(\sqrt y)}{\sqrt y}=\frac{e^{-y/2}}{\sqrt{2\pi y}}$ (car $\varphi$ est paire).</li>
<li>On réécrit : $\frac{e^{-y/2}}{\sqrt{2\pi}\sqrt y}=\frac{(1/2)^{1/2}}{\sqrt\pi}e^{-y/2}y^{\frac12-1}=\frac{(1/2)^{1/2}}{\Gamma(1/2)}e^{-y/2}y^{\frac12-1}$.</li>
<li>C'est la densité de $\gamma(\frac12,\frac12)=\chi^2_1$.</li></ol>
<h3>Somme de carrés (examen 2019-20)</h3>
<p>$X_1,\dots,X_n$ <b>indépendantes</b> de loi $\mathcal N(0,1)$ : chaque $X_i^2\sim\chi^2_1=\gamma(\frac12,\frac12)$. Par convolution des Gamma de même $\theta=\frac12$ :
$$X_1^2+\dots+X_n^2\sim\gamma\left(\frac n2,\frac12\right)=\chi^2_n.$$
Plus généralement $\chi^2_n+\chi^2_m=\chi^2_{n+m}$ (indépendantes) : en ajoutant un carré de plus, on obtient $\chi^2_{n+1}$.</p>
<div class="box prof">Le nombre de degrés de liberté = nombre de v.a indépendantes qui entrent dans la construction (moins le nombre de relations entre elles).</div>
```

## Niveau examen · de $U^2$ à $\chi^2(n)$, preuve complète

**Étape 1 : $U^2\sim\chi^2(1)$**, avec $U\sim\mathcal N(0,1)$. Pour $y>0$ :
$$G(y)=P(U^2\le y)=P(-\sqrt y\le U\le\sqrt y)=\Phi(\sqrt y)-\Phi(-\sqrt y)=2\Phi(\sqrt y)-1.$$
Pour $y\le0$, $G(y)=0$. On dérive :
$$g(y)=2\cdot\frac1{2\sqrt y}\varphi(\sqrt y)=\frac1{\sqrt y}\cdot\frac1{\sqrt{2\pi}}e^{-y/2}=\frac{(1/2)^{1/2}}{\Gamma(1/2)}\,y^{\frac12-1}e^{-\frac12y}.$$
On a utilisé $\sqrt{2\pi}=\sqrt2\,\Gamma(\frac12)$. C'est la densité de $\gamma\left(\frac12,\frac12\right)$.

**Étape 2 : la somme.** Si $U_1,\dots,U_n$ sont **indépendantes** et de loi $\mathcal N(0,1)$, les $U_i^2$ sont indépendantes de loi $\gamma(\frac12,\frac12)$. La somme de Gamma indépendantes **de même $\theta$** est une Gamma (on additionne les $p$) :
$$\chi^2(n)=\sum_{i=1}^nU_i^2\sim\gamma\left(\frac n2,\frac12\right).$$

**Étape 3 : moments.** $E=\frac{p}\theta=\frac{n/2}{1/2}=n$ et $V=\frac p{\theta^2}=\frac{n/2}{1/4}=2n$.

**Cas $n=2$ et $n=4$, calculables à la main.**
- $\chi^2(2)=\gamma(1,\frac12)=\mathcal E(\frac12)$ : $P(\chi^2_2\le x)=1-e^{-x/2}$.
- $\chi^2(4)=\gamma(2,\frac12)$ : $P(\chi^2_4\le x)=1-e^{-x/2}\left(1+\frac x2\right)$. Par exemple $P(\chi^2_4\le2)=1-2e^{-1}\approx0{,}264$.

> [!piege] Oublier le facteur 2 en dérivant $2\Phi(\sqrt y)-1$, ou oublier la dérivée $\frac1{2\sqrt y}$ de $\sqrt y$. Les deux erreurs donnent une « densité » d'intégrale différente de 1 : vérifie-le si tu as un doute.

```exercice Entraînement niveau examen
? {khideux} $X\sim\chi^2(10)$. Calcule $V(X)$.
reponse: 20 ~0.001
= $V=2n$.
? {khideux} $X\sim\chi^2(4)$. Calcule $P(X\le2)$ (3 chiffres).
reponse: 0.264 ~0.002
= $1-e^{-1}(1+1)$.
```

## Ce qui tombe à l'examen

> [!prof] Le Khi-deux termine l'exercice Normale ou l'exercice Gamma dans **4 sujets sur 11** (2019-20, 2021-22, 2022-23, 2023-24). L'énoncé donne toujours $\chi^2_1=\gamma(\frac12,\frac12)$ et $\Gamma(\frac12)=\sqrt\pi$ : ce sont des indices, pas des décorations.

```etapes
$U^2$ :: $G(y)=\Phi(\sqrt y)-\Phi(-\sqrt y)$ pour $y>0$, et 0 sinon
Dériver :: $\frac1{2\sqrt y}\big(\varphi(\sqrt y)+\varphi(-\sqrt y)\big)$, puis parité de $\varphi$
Réécrire :: remplacer $\sqrt\pi$ par $\Gamma(\frac12)$ et $y^{-1/2}$ par $y^{\frac12-1}$
Somme :: indépendance, puis convolution des Gamma de même $\theta=\frac12$
```

> [!astuce] Quand une indication de l'énoncé n'a pas encore servi, c'est que la question en cours en a besoin. $\Gamma(\frac12)=\sqrt\pi$ sert uniquement à reconnaître la densité de $\chi^2_1$.

> [!attention] Ce qui coûte des points : s'arrêter à $\frac{e^{-y/2}}{\sqrt{2\pi y}}$ sans écrire la forme Gamma ; le correcteur veut voir l'identification.

## Flashcards

```cartes
{khideux@58} $\chi^2_n$ = quelle loi Gamma ? :: $\gamma\left(\frac n2,\frac12\right)$
{khideux@59} $E(\chi^2_n)$ et $V(\chi^2_n)$ :: $n$ et $2n$
{khideux@60} Loi de $2Y$ si $Y\sim\gamma(p,1)$ :: $\gamma(p,\frac12)=\chi^2_{2p}$
{khideux@61} Loi de $\left(\frac{X-m}\sigma\right)^2$ si $X\sim\mathcal N(m,\sigma)$ :: $\chi^2_1$
{khideux@62} $\sum_{i=1}^nX_i^2$, $X_i$ i.i.d. $\mathcal N(0,1)$ :: $\chi^2_n$
```

## Réponses courtes

```exercice
? {khideux} $E(\chi^2_{10})$ ?
reponse: 10 ~0
= $n$.
? {khideux} $V(\chi^2_{10})$ ?
reponse: 20 ~0
= $2n$.
```

## QCM du chapitre

```qcm
? {khideux} $Y\sim\gamma(3,1)$. Loi de $2Y$ :
- $\chi^2_3$
+ $\chi^2_6$
- $\gamma(6,\frac12)$
= $\gamma(p,\frac12)=\chi^2_{2p}$.

? {khideux} $X_1..X_5$ indépendantes $\mathcal N(0,1)$. Loi de $\sum X_i^2$ :
- $\mathcal N(0,5)$
+ $\chi^2_5$
- $\gamma(5,1)$
= $\gamma(\frac52,\frac12)$.

? {khideux} Quelle indication sert à reconnaître $\gamma(\frac12,\frac12)$ ?
- $\Gamma(1)=1$
+ $\Gamma(\frac12)=\sqrt\pi$
- $\Phi(-x)=1-\Phi(x)$
= On remplace $\sqrt\pi$ par $\Gamma(\frac12)$.

? {khideux} $U\sim\mathcal N(0,1)$. Pour $y>0$, $P(U^2\le y)$ vaut :
+ $2\Phi(\sqrt y)-1$
- $\Phi(\sqrt y)$
- $\Phi(y^2)$
- $1-\Phi(\sqrt y)$
= $P(-\sqrt y\le U\le\sqrt y)$.

? {khideux} $\chi^2(n)$ est la loi :
- $\gamma\left(n,\frac12\right)$
+ $\gamma\left(\frac n2,\frac12\right)$
- $\gamma\left(\frac n2,2\right)$
- $\mathcal N(n,2n)$
= Somme de $n$ variables $\gamma(\frac12,\frac12)$ indépendantes.

? {khideux} $X\sim\chi^2(10)$. $E(X)$ et $V(X)$ ?
- $5$ et $10$
- $10$ et $10$
+ $10$ et $20$
- $20$ et $40$
= $E=n$, $V=2n$.

? {khideux} $\chi^2(2)$ est aussi la loi :
- $\mathcal E(2)$
- $\mathcal N(0,2)$
- $\mathcal U[0,2]$
+ $\mathcal E\left(\frac12\right)$
= $\gamma(1,\frac12)=\mathcal E(\frac12)$.

? {khideux} Pour additionner des Gamma indépendantes, quelle condition faut-il ?
+ Le même paramètre $\theta$
- Le même paramètre $p$
- Des paramètres entiers
- Des paramètres $p$ égaux
= On additionne alors les $p$.

? {khideux} $X\sim\chi^2(4)$. $P(X\le2)$ ?
- $1-e^{-1}$
+ $1-2e^{-1}$
- $e^{-1}$
- $1-e^{-2}$
= $1-e^{-x/2}(1+\frac x2)$ en $x=2$.
```

## Pour viser 18+

```exercice
? {khideux} $Y\sim\gamma(4,1)$. $2Y$ suit $\chi^2_k$. Que vaut $k$ ?
reponse: 8 ~0
= $2Y\sim\gamma(4,\frac12)=\chi^2_{2\times4}$.
? {khideux} $X_1,\dots,X_6$ indépendantes de loi $\mathcal N(0,1)$. Calcule $V\left(\sum X_i^2\right)$.
reponse: 12 ~0.001
= $\sum X_i^2\sim\chi^2_6$, de variance $2n=12$.
? {khideux} $X\sim\mathcal N(5,2)$. Calcule $V\left(\left(\frac{X-5}2\right)^2\right)$.
reponse: 2 ~0.001
= C'est une $\chi^2_1$, de variance $2\times1=2$.
? {khideux} Calcule $P(\chi^2_2>2)$ à 4 décimales.
reponse: 0.3679 ~0.0005
= $\chi^2_2=\gamma(1,\frac12)=\mathcal E(\frac12)$, donc $P(\chi^2_2>2)=e^{-2/2}=e^{-1}\approx0{,}3679$.
? {khideux} $X_1,\dots,X_5$ indépendantes de loi $\mathcal E(3)$ et $S_5=\sum X_i$. $2\times3\times S_5$ suit $\chi^2_k$. Que vaut $k$ ?
reponse: 10 ~0
= $3S_5\sim\gamma(5,1)$, puis $2\cdot3S_5\sim\gamma(5,\frac12)=\chi^2_{10}$ (vérifié par simulation : moyenne 10, variance 20).
```
