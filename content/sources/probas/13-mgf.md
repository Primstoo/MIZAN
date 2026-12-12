---
id: mgf
titre: Fonction génératrice des moments
seance: C · Variables aléatoires continues
importance: 3
---

```html
<p class="small muted">Source : Examens 2017-18 et 2020-21 (8 pts)</p>
$$M_X(t)=E\big(e^{tX}\big)=\int_{-\infty}^{+\infty}e^{tx}f(x)\,dx\quad(\text{continu}),\qquad =\sum_k e^{tk}P(X=k)\quad(\text{discret}).$$
<p>Elle « génère » les moments : $M_X'(0)=E(X)$, $M_X''(0)=E(X^2)$.</p>
<h3>Les trois calculs demandés à l'examen</h3>
<h4>a) Uniforme sur $[a,b]$</h4>
<p>$M_X(t)=\int_a^b\frac{e^{tx}}{b-a}dx$. Si $t=0$ : $M_X(0)=1$. Si $t\neq0$ :
$$M_X(t)=\frac{e^{tb}-e^{ta}}{t(b-a)}.$$</p>
<h4>b) Exponentielle de paramètre $\theta$</h4>
<p>$M_X(t)=\int_0^{+\infty}e^{tx}\theta e^{-\theta x}dx=\theta\int_0^{+\infty}e^{(t-\theta)x}dx$. L'intégrale converge seulement si $t-\theta<0$ :
$$M_X(t)=\frac{\theta}{\theta-t}\quad\text{si } t<\theta,\qquad M_X(t)=+\infty\quad\text{si } t\ge\theta.$$</p>
<h4>c) Normale centrée réduite</h4>
<p>On complète le carré : $tx-\frac{x^2}2=-\frac12(x-t)^2+\frac{t^2}2$.
$$M_X(t)=\frac1{\sqrt{2\pi}}\int e^{-\frac{(x-t)^2}2}e^{\frac{t^2}2}dx=e^{t^2/2}\underbrace{\int\frac1{\sqrt{2\pi}}e^{-s^2/2}ds}_{=1}=e^{t^2/2}\quad(s=x-t).$$</p>
<div class="box trap"><b>Pièges.</b> Tes notes manuscrites écrivent $\frac{-\theta}{t-\theta}$ : c'est juste, c'est la même chose que $\frac\theta{\theta-t}$. Le piège est d'oublier la condition $t<\theta$ (l'intégrale diverge si $t\ge\theta$) et le cas $t=0$ pour l'uniforme (on ne peut pas diviser par $t$).</div>
```

## Niveau examen · les fonctions génératrices discrètes et leur usage

Le sujet demande surtout les trois lois continues (uniforme, exponentielle, normale). Les lois discrètes reviennent dans les questions « montrer que la somme de deux Poisson indépendantes est une Poisson » : connaître leurs $M_X$ fait gagner la question en trois lignes.

| Loi | $M_X(t)=E(e^{tX})$ | Calcul en une ligne |
|---|---|---|
| $\mathcal B(p)$ | $1-p+pe^t$ | $(1-p)e^0+pe^t$ |
| $\mathcal B(n,p)$ | $(1-p+pe^t)^n$ | somme de $n$ Bernoulli indépendantes |
| $\mathcal P(\lambda)$ | $e^{\lambda(e^t-1)}$ | $\sum e^{tk}e^{-\lambda}\frac{\lambda^k}{k!}=e^{-\lambda}e^{\lambda e^t}$ |
| $\mathcal E(\theta)$ | $\frac\theta{\theta-t}$, $t<\theta$ | $\theta\int_0^{\infty}e^{-(\theta-t)x}dx$ |
| $\gamma(p,\theta)$ | $\left(\frac\theta{\theta-t}\right)^p$, $t<\theta$ | même calcul avec $\Gamma(p)$ |

**Les deux propriétés à citer.**
- $M_X'(0)=E(X)$, $M_X''(0)=E(X^2)$. Exemple Poisson : $M'(t)=\lambda e^te^{\lambda(e^t-1)}$, donc $E(X)=\lambda$ ; $M''(0)=\lambda+\lambda^2$, donc $V(X)=\lambda$.
- Si $X$ et $Y$ sont **indépendantes**, $M_{X+Y}(t)=M_X(t)M_Y(t)$ (car $e^{t(X+Y)}=e^{tX}e^{tY}$ et l'espérance d'un produit de variables indépendantes est le produit des espérances).

**Application.** $X\sim\mathcal P(2)$ et $Y\sim\mathcal P(3)$ indépendantes : $M_{X+Y}(t)=e^{2(e^t-1)}e^{3(e^t-1)}=e^{5(e^t-1)}$. Comme la fonction génératrice caractérise la loi, $X+Y\sim\mathcal P(5)$.

> [!retenir] La phrase « la fonction génératrice des moments caractérise la loi » est le dernier pas de la preuve. Sans elle, on a seulement montré que deux fonctions sont égales.

```exercice Entraînement niveau examen
? {mgf} $X\sim\mathcal B(10;0{,}3)$. Calcule $M_X''(0)$, c'est-à-dire $E(X^2)$.
reponse: 11.1 ~0.01
= $E(X^2)=V(X)+E(X)^2=2{,}1+9$.
? {mgf} $X\sim\mathcal E(2)$. Calcule $M_X(1)$.
reponse: 2 ~0.001
= $\frac2{2-1}$.
```

## Ce qui tombe à l'examen

> [!prof] Tombée en 2017-18 et en 2020-21 ord. (8 points) avec la même question : calculer $M_X(t)=E(e^{tX})$ pour $\mathcal U[a,b]$, $\mathcal E(\theta)$ et $\mathcal N(0,1)$.

```etapes
Définir :: $M_X(t)=\int e^{tx}f(x)\,dx$, écrit avant tout calcul
Uniforme :: $\frac{e^{bt}-e^{at}}{t(b-a)}$ pour $t\ne0$, et $M_X(0)=1$ à part
Exponentielle :: $\frac\theta{\theta-t}$ avec la condition $t<\theta$ (sinon l'intégrale diverge)
Normale :: forme canonique $tx-\frac{x^2}2=-\frac{(x-t)^2}2+\frac{t^2}2$, puis $e^{t^2/2}$
```

> [!astuce] Les trois résultats se contrôlent en 5 secondes : $M_X(0)$ doit valoir 1 et $M_X'(0)$ doit redonner l'espérance ($\frac{a+b}2$, $\frac1\theta$, 0).

> [!attention] Ce qui coûte des points : oublier le cas $t=0$ pour l'uniforme et la condition $t<\theta$ pour l'exponentielle. Le barème donne un point à chacun.

## Flashcards

```cartes
{mgf@33} Fonction génératrice des moments :: $M_X(t)=E(e^{tX})$
{mgf@34} $M_X(t)$ pour $\mathcal U[a,b]$ :: $\frac{e^{tb}-e^{ta}}{t(b-a)}$ si $t\neq0$, 1 si $t=0$
{mgf@35} $M_X(t)$ pour $\mathcal E(\theta)$ :: $\frac\theta{\theta-t}$ si $t<\theta$
{mgf@36} $M_X(t)$ pour $\mathcal N(0,1)$ :: $e^{t^2/2}$
```

## Réponses courtes

```exercice
? {mgf} $X\sim\mathcal E(2)$. $M_X(1)$ ?
reponse: 2 ~0.001
= $\frac{2}{2-1}=2$.
? {mgf} $X\sim\mathcal N(0,1)$. $M_X(2)$ arrondi à 2 décimales ?
reponse: 7.38905609893065 ~0.01
= $e^{2}\approx7{,}39$.
```

## QCM du chapitre

```qcm
? {mgf} Pour $X\sim\mathcal E(\theta)$, $M_X(t)$ est finie pour…
- $t>\theta$
+ $t<\theta$
- tout $t$
= Il faut $t-\theta<0$.

? {mgf} $M_X(0)$ vaut toujours :
- 0
+ 1
- $E(X)$
= $E(e^0)=1$.

? {mgf} Fonction génératrice des moments de $\mathcal P(\lambda)$ ?
+ $e^{\lambda(e^t-1)}$
- $e^{\lambda t}$
- $\frac\lambda{\lambda-t}$
- $(1-\lambda+\lambda e^t)$
= $\sum_k e^{tk}e^{-\lambda}\frac{\lambda^k}{k!}=e^{-\lambda}e^{\lambda e^t}$.

? {mgf} Fonction génératrice des moments de $\mathcal B(n,p)$ ?
- $n(1-p+pe^t)$
+ $(1-p+pe^t)^n$
- $e^{np(e^t-1)}$
- $(pe^t)^n$
= Somme de $n$ Bernoulli indépendantes.

? {mgf} $X\sim\mathcal P(2)$, $Y\sim\mathcal P(3)$ indépendantes. Loi de $X+Y$ ?
- $\mathcal P(6)$
- $\mathcal P(2{,}5)$
+ $\mathcal P(5)$
- $\mathcal B(5;0{,}5)$
= $M_{X+Y}=e^{5(e^t-1)}$.

? {mgf} Pourquoi $M_{X+Y}=M_XM_Y$ exige-t-il l'indépendance ?
- Parce que $e^{t(X+Y)}=e^{tX}+e^{tY}$
- Parce que $E$ est linéaire
- Il ne l'exige pas
+ Il faut $E(e^{tX}e^{tY})=E(e^{tX})E(e^{tY})$
= L'espérance d'un produit n'est le produit des espérances que pour des variables indépendantes.

? {mgf} $X\sim\mathcal E(2)$. Pour quels $t$ la fonction $M_X(t)$ est-elle définie ?
+ $t<2$
- $t>2$
- tout $t$ réel
- $t\neq0$
= L'intégrale $\int_0^\infty e^{-(2-t)x}dx$ converge si $2-t>0$.

? {mgf} Pour Poisson, $M''(0)=\lambda+\lambda^2$. Que vaut $V(X)$ ?
- $\lambda^2$
+ $\lambda$
- $\lambda+\lambda^2$
- $2\lambda$
= $V=E(X^2)-E(X)^2=\lambda+\lambda^2-\lambda^2$.
```
