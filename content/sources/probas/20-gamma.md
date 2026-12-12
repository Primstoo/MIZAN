---
id: gamma
titre: Loi Gamma
seance: E · Lois usuelles continues
importance: 5
---

## Avant de commencer

Il te faut savoir faire une intégration par parties et un changement de variable $y=\theta x$.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut $\int_0^{+\infty}e^{-x}dx$ ?</summary><p>1. C'est $\Gamma(1)$, le point de départ de la récurrence $\Gamma(p)=(p-1)!$.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « une seule intégrale à connaître, $\Gamma$ » : toutes les espérances de la loi Gamma se ramènent à $\Gamma(p+1)$ ou $\Gamma(p+2)$ par le changement $y=\theta x$.

> [!piege] Oublier de justifier que le crochet de l'intégration par parties est nul en 0 (il faut $p>1$) et en $+\infty$.

À la fin, tu sais traiter l'exercice Gamma du sujet 2023-24 question par question.

## Le cours


```html
<p class="small muted">Source : Examens 2022-23 ord. (10 pts) et 2023-24 ord. (12 pts)</p>
<p>$X\sim\gamma(p,\theta)$ ($p>0$, $\theta>0$) : v.a positive de densité
$$f(x)=\frac{\theta^p}{\Gamma(p)}e^{-\theta x}x^{p-1}\ (x\ge0),\qquad \Gamma(p)=\int_0^{+\infty}e^{-x}x^{p-1}dx.$$
<p>Cas particulier : $\gamma(1,\theta)=\mathcal E(\theta)$.</p>
<h3>1-a) $\Gamma(p)=(p-1)!$</h3>
<ol class="steps">
<li>Intégration par parties avec $u=x^{p-1}$, $v'=e^{-x}$ (pour $p>1$) :
$\Gamma(p)=\big[-e^{-x}x^{p-1}\big]_0^{+\infty}+(p-1)\int_0^{+\infty}e^{-x}x^{p-2}dx$.</li>
<li>Le crochet vaut 0 (en $+\infty$ l'exponentielle l'emporte ; en 0, $x^{p-1}\to0$ car $p>1$). Donc $\Gamma(p)=(p-1)\Gamma(p-1)$.</li>
<li>$\Gamma(1)=\int_0^{+\infty}e^{-x}dx=1$.</li>
<li>Par récurrence, pour $p\in\mathbb N^*$ : $\Gamma(p)=(p-1)(p-2)\cdots1\cdot\Gamma(1)=(p-1)!$</li></ol>
<p class="small muted">L'énoncé écrit « $\forall p>1$ » ; la factorielle n'a de sens que pour $p$ entier. Précise-le en une ligne.</p>
<h3>1-b) $E(X)=\frac p\theta$ et $V(X)=\frac p{\theta^2}$</h3>
<p>Changement de variable $y=\theta x$ ($dx=dy/\theta$) :
$$E(X)=\frac{\theta^p}{\Gamma(p)}\int_0^{+\infty}e^{-\theta x}x^pdx=\frac{\theta^p}{\Gamma(p)}\int_0^{+\infty}e^{-y}\frac{y^p}{\theta^p}\frac{dy}\theta=\frac1\theta\frac{\Gamma(p+1)}{\Gamma(p)}=\frac p\theta,$$
car $\Gamma(p+1)=p\,\Gamma(p)$. De même $E(X^2)=\frac1{\theta^2}\frac{\Gamma(p+2)}{\Gamma(p)}=\frac{p(p+1)}{\theta^2}$, d'où $V(X)=\frac{p(p+1)-p^2}{\theta^2}=\frac p{\theta^2}$.</p>
<h3>2) Loi de $Y=\theta X$</h3>
<p>$G(y)=P(\theta X\le y)=F\left(\frac y\theta\right)$ donc $g(y)=\frac1\theta f\left(\frac y\theta\right)=\frac1\theta\frac{\theta^p}{\Gamma(p)}e^{-y}\frac{y^{p-1}}{\theta^{p-1}}=\frac{e^{-y}y^{p-1}}{\Gamma(p)}$ pour $y\ge0$ : <b>$Y\sim\gamma(p,1)$</b>.</p>
<h3>3-a) $E(Y)=p$ et $V(Y)=p$</h3>
<p>Formules précédentes avec $\theta=1$, ou bien $E(Y)=\theta E(X)=p$ et $V(Y)=\theta^2V(X)=p$.</p>
<h3>3-b) Passer de $\gamma(p,1)$ à $\gamma(p,\theta)$</h3>
<p>Si $Y\sim\gamma(p,1)$, alors $X=\frac Y\theta\sim\gamma(p,\theta)$ : $F_X(x)=P(Y\le\theta x)=F_Y(\theta x)$, donc $f_X(x)=\theta f_Y(\theta x)=\theta\frac{e^{-\theta x}(\theta x)^{p-1}}{\Gamma(p)}=\frac{\theta^p}{\Gamma(p)}e^{-\theta x}x^{p-1}$.</p>
<h3>4) Loi de $\theta S_n$ avec $X_i\sim\mathcal E(\theta)$ indépendantes</h3>
<p><b>Convolution</b> (cours) : si $X\sim\gamma(p,\theta)$ et $Y\sim\gamma(q,\theta)$ sont indépendantes, $X+Y\sim\gamma(p+q,\theta)$. Comme $X_i\sim\gamma(1,\theta)$, $S_n\sim\gamma(n,\theta)$, puis d'après la question 2, $\theta S_n\sim\gamma(n,1)$.</p>
<div class="box prof">Variante possible : prouver la somme avec la fonction génératrice : $M_{S_n}(t)=\prod M_{X_i}(t)=\left(\frac\theta{\theta-t}\right)^n$, qui est celle de $\gamma(n,\theta)$.</div>
<p>Les questions 5 et 6 (Khi-deux) sont dans la notion suivante.</p>
```

## Niveau examen · les calculs de $\Gamma$ qui débloquent l'exercice

**La fonction $\Gamma$.** $\Gamma(p)=\int_0^{+\infty}x^{p-1}e^{-x}dx$ pour $p>0$.

1. $\Gamma(1)=\int_0^\infty e^{-x}dx=1$.
2. **Relation de récurrence** (IPP avec $u=x^p$, $v'=e^{-x}$) :
$$\Gamma(p+1)=\big[-x^pe^{-x}\big]_0^{+\infty}+p\int_0^\infty x^{p-1}e^{-x}dx=p\,\Gamma(p).$$
Le crochet est nul en 0 (car $p>0$) et en $+\infty$ (croissances comparées) : **ces deux justifications valent des points**.
3. Donc $\Gamma(n)=(n-1)!$ pour $n$ entier : $\Gamma(5)=24$.
4. $\Gamma\left(\frac12\right)=\sqrt\pi$. *Preuve* : le changement $x=t^2$ donne $\Gamma(\frac12)=2\int_0^\infty e^{-t^2}dt=2\cdot\frac{\sqrt\pi}2$ (intégrale de Gauss).
5. Conséquence : $\Gamma\left(\frac52\right)=\frac32\cdot\frac12\cdot\sqrt\pi=\frac34\sqrt\pi$.

**Lien avec la loi $\gamma(p,\theta)$.** Densité $f(x)=\frac{\theta^p}{\Gamma(p)}x^{p-1}e^{-\theta x}$ pour $x>0$. Le changement $y=\theta x$ ramène toute intégrale à une valeur de $\Gamma$ :
$$E(X^k)=\frac{\theta^p}{\Gamma(p)}\int_0^\infty x^{p+k-1}e^{-\theta x}dx=\frac{\Gamma(p+k)}{\Gamma(p)\theta^k}.$$
Avec $k=1$ : $E=\frac p\theta$ ; avec $k=2$ : $E(X^2)=\frac{p(p+1)}{\theta^2}$, donc $V=\frac p{\theta^2}$.

> [!astuce] Devant une intégrale du type $\int_0^\infty x^ae^{-bx}dx$, ne fais pas d'IPP en série : pose $y=bx$, tu obtiens $\frac{\Gamma(a+1)}{b^{a+1}}$ en une ligne.

```exercice Entraînement niveau examen
? {gamma} Calcule $\int_0^\infty x^3e^{-2x}\,dx$.
reponse: 0.375 ~0.001
= $\frac{\Gamma(4)}{2^4}=\frac6{16}$.
? {gamma} $X\sim\gamma(3,2)$. Calcule $E(X^2)$.
reponse: 3 ~0.001
= $\frac{p(p+1)}{\theta^2}=\frac{12}4$.
```

## Ce qui tombe à l'examen

> [!prof] L'exercice le plus lourd en points : 10 points en 2022-23 ord., 12 points en 2023-24 ord., avec exactement les mêmes questions 1 à 4. S'il retombe, c'est plus de la moitié de la note.

```etapes
1-a) IPP :: poser $u$ et $v'$, justifier le crochet nul aux deux bornes, puis récurrence
1-b) Moments :: changement $y=\theta x$, $\Gamma(p+1)=p\Gamma(p)$, König
2) $\theta X$ :: méthode de la répartition, reconnaître $\gamma(p,1)$
3) Sens inverse :: $\frac Y\theta\sim\gamma(p,\theta)$
4) Somme :: $\mathcal E(\theta)=\gamma(1,\theta)$, indépendance, convolution, puis question 2
```

> [!astuce] Retiens $E=\frac p\theta$ et $V=\frac p{\theta^2}$ comme « l'exponentielle fois $p$ » : $\mathcal E(\theta)$ a $E=\frac1\theta$ et $V=\frac1{\theta^2}$, et une $\gamma(p,\theta)$ entière se comporte comme une somme de $p$ exponentielles.

> [!attention] Ce qui coûte des points : en 2022-23, l'énoncé dit « montrer que $E(X)=\frac p\theta$ » ; recopier le résultat sans l'intégrale ne rapporte rien.

## Flashcards

```cartes
{gamma@53} Densité de $\gamma(p,\theta)$ :: $\frac{\theta^p}{\Gamma(p)}e^{-\theta x}x^{p-1}$, $x\ge0$
{gamma@54} $\Gamma(p)$ pour $p$ entier ; $\Gamma(\frac12)$ :: $(p-1)!$ ; $\sqrt\pi$
{gamma@55} $\gamma(p,\theta)$ : $E$ et $V$ :: $\frac p\theta$ et $\frac p{\theta^2}$
{gamma@56} Loi de $\theta X$ si $X\sim\gamma(p,\theta)$ :: $\gamma(p,1)$
{gamma@57} Somme de $n$ exponentielles $\mathcal E(\theta)$ indépendantes :: $\gamma(n,\theta)$
```

## Réponses courtes

```exercice
? {gamma} $\Gamma(5)$ ?
reponse: 24 ~0
= $4!$.
? {gamma} $X\sim\gamma(3,2)$. $E(X)$ ?
reponse: 1.5 ~0.001
= $p/\theta$.
? {gamma} $X\sim\gamma(3,2)$. $V(X)$ ?
reponse: 0.75 ~0.001
= $p/\theta^2=3/4$.
```

## QCM du chapitre

```qcm
? {gamma} $X\sim\gamma(p,\theta)$. Loi de $\theta X$ :
- $\gamma(p,\theta^2)$
+ $\gamma(p,1)$
- $\gamma(\theta p,1)$
= Question 2 de l'examen.

? {gamma} $X_1,\dots,X_n$ indépendantes $\mathcal E(\theta)$. Loi de $S_n$ :
- $\mathcal E(n\theta)$
+ $\gamma(n,\theta)$
- $\gamma(1,n\theta)$
= Convolution des Gamma de même $\theta$.

? {gamma} $\Gamma(5)$ vaut :
+ $24$
- $120$
- $5$
- $4$
= $\Gamma(n)=(n-1)!$.

? {gamma} $\Gamma\left(\frac12\right)$ vaut :
- $\frac{\sqrt\pi}2$
+ $\sqrt\pi$
- $\pi$
- $1$
= Changement $x=t^2$ et intégrale de Gauss.

? {gamma} $\Gamma\left(\frac52\right)$ vaut :
- $\frac32\sqrt\pi$
- $2\sqrt\pi$
+ $\frac34\sqrt\pi$
- $\frac12\sqrt\pi$
= $\frac32\cdot\frac12\cdot\Gamma(\frac12)$.

? {gamma} $\int_0^\infty x^3e^{-2x}dx$ vaut :
- $\frac34$
- $6$
- $\frac3{16}$
+ $\frac38$
= $\frac{\Gamma(4)}{2^4}=\frac6{16}$.

? {gamma} Dans l'IPP de $\Gamma(p+1)$, pourquoi le crochet est-il nul en 0 ?
+ Car $p>0$, donc $x^p\to0$
- Car $e^{-x}\to0$
- Car $\Gamma(0)=1$
- Il n'est pas nul
= C'est une des deux justifications attendues.

? {gamma} $X\sim\gamma(3,2)$. $V(X)$ ?
- $\frac32$
+ $\frac34$
- $3$
- $\frac38$
= $\frac p{\theta^2}=\frac34$.
```

## Pour viser 18+

```exercice
? {gamma} Calcule $\Gamma\left(\frac72\right)$ à 3 décimales, sachant $\Gamma(\frac12)=\sqrt\pi$.
reponse: 3.323 ~0.002
= $\Gamma(\frac72)=\frac52\cdot\frac32\cdot\frac12\Gamma(\frac12)=\frac{15}8\sqrt\pi\approx3{,}323$.
? {gamma} $X\sim\gamma(4,2)$. Calcule $E(X^2)$.
reponse: 5 ~0.001
= $E(X^2)=\frac{p(p+1)}{\theta^2}=\frac{20}4=5$.
? {gamma} $X_1,\dots,X_5$ indépendantes de loi $\mathcal E(3)$. Calcule $V(S_5)$ à 3 décimales.
reponse: 0.556 ~0.002
= $S_5\sim\gamma(5,3)$, donc $V=\frac5{9}\approx0{,}556$.
? {gamma} $X\sim\gamma(2,1)$. Calcule $P(X>1)$ à 4 décimales.
reponse: 0.7358 ~0.0005
= $\int_1^{+\infty}xe^{-x}dx=[-(x+1)e^{-x}]_1^{+\infty}=2e^{-1}\approx0{,}7358$.
? {gamma} $X\sim\gamma(3,2)$ et $Y=2X$. Calcule la densité de $Y$ en $y=1$, à 4 décimales.
reponse: 0.1839 ~0.0005
= Question 2 : $Y=\theta X\sim\gamma(3,1)$, densité $\frac{e^{-y}y^2}{\Gamma(3)}$, donc $\frac{e^{-1}}2\approx0{,}1839$.
```
