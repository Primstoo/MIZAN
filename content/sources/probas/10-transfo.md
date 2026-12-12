---
id: transfo
titre: Loi de Y = g(X) : la méthode de la fonction de répartition
seance: C · Variables aléatoires continues
importance: 5
---

## Avant de commencer

Il te faut savoir dériver une fonction composée : $[F(u(y))]'=u'(y)\,f(u(y))$.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut la dérivée de $F(\sqrt y)$ ?</summary><p>$\frac1{2\sqrt y}f(\sqrt y)$, avec $f=F'$. C'est l'étape « dériver » de la méthode, utilisée pour $Y=X^2$ et le Khi-deux.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « on ne transforme jamais la densité directement, on passe par $F$ ». Quatre étapes, toujours les mêmes : $G(y)=P(Y\le y)$, isoler $X$, dériver, reconnaître.

> [!piege] Écrire $g(y)=f(g^{-1}(y))$ en oubliant le facteur de dérivation $\frac1{|a|}$ ou $\frac1{2\sqrt y}$.

À la fin, tu sais trouver la loi de $aX+b$, $|X|$, $X^2$, $\ln|X|$, et tu sais reconnaître la loi obtenue.

## Le cours


```html
<p class="small muted">Source : Cœur des exercices Gamma et Normale (10 à 12 pts) · TD 12</p>
<p>Presque toutes les questions « donner la loi de $Y$ » ou « montrer que $Y\sim\dots$ » se font avec <b>une seule méthode</b> :</p>
<ol class="steps">
<li>Écrire $G(y)=P(Y\le y)$.</li>
<li>Remplacer $Y$ par $g(X)$ et <b>isoler $X$</b> : on obtient $G(y)$ en fonction de $F$.</li>
<li>Dériver : $g_Y(y)=G'(y)$ (dérivée d'une composée : $[F(u(y))]'=u'(y)\,f(u(y))$).</li>
<li>Remplacer $f$ par sa formule et <b>reconnaître</b> une densité connue.</li></ol>
<h4>Cas 1 : $Y=aX+b$</h4>
<p>Si $a>0$ : $G(y)=P(aX+b\le y)=P\left(X\le\frac{y-b}a\right)=F\left(\frac{y-b}a\right)$, donc $g(y)=\frac1a f\left(\frac{y-b}a\right)$.<br>
Si $a<0$ : l'inégalité change de sens, $G(y)=1-F\left(\frac{y-b}a\right)$, $g(y)=-\frac1af\left(\frac{y-b}a\right)$.<br>
Les deux cas ensemble : $g(y)=\dfrac1{|a|}f\left(\dfrac{y-b}a\right)$.</p>
<h4>Cas 2 : $Z=|X|$</h4>
<p>Pour $z\le0$ : $H(z)=0$. Pour $z>0$ : $H(z)=P(-z\le X\le z)=F(z)-F(-z)$, donc $h(z)=f(z)+f(-z)$.</p>
<h4>Cas 3 : $T=\ln|X|$</h4>
<p>$K(t)=P(|X|\le e^t)=F(e^t)-F(-e^t)$, donc $k(t)=e^t\big(f(e^t)+f(-e^t)\big)$ pour tout $t\in\mathbb R$.</p>
<h4>Cas 4 : $T=\ln|aX+b|$ (TD 16-II)</h4>
<p>$K(t)=P(|aX+b|\le e^t)$. Pour $a>0$ : $K(t)=F\left(\frac{e^t-b}a\right)-F\left(\frac{-e^t-b}a\right)$, et dans tous les cas $k(t)=\dfrac{e^t}{|a|}\left[f\left(\frac{e^t-b}a\right)+f\left(\frac{-e^t-b}a\right)\right]$.</p>
<h4>Cas 5 : $Y=U^2$ (sert pour le Khi-deux)</h4>
<p>Pour $y>0$ : $G(y)=P(-\sqrt y\le U\le\sqrt y)=F(\sqrt y)-F(-\sqrt y)$, donc $g(y)=\frac1{2\sqrt y}\big(f(\sqrt y)+f(-\sqrt y)\big)$.</p>
<div class="box prof"><b>Ce que le correcteur attend.</b> La ligne $G(y)=P(Y\le y)$ écrite explicitement, la discussion sur le signe de $a$ quand il n'est pas imposé, et la conclusion « on reconnaît la densité de … ».</div>
```

## Niveau examen · trois transformations à savoir faire seul

La méthode est toujours la même : **$G(y)=P(Y\le y)$, on isole $X$, on reconnaît $F$, on dérive**. Ce qui change, c'est le sens des inégalités et le support.

**1. $Y=-\frac1\lambda\ln X$ avec $X\sim\mathcal U(0,1)$.** Pour $y\ge0$ :
$$G(y)=P\left(-\tfrac1\lambda\ln X\le y\right)=P(\ln X\ge-\lambda y)=P\big(X\ge e^{-\lambda y}\big)=1-e^{-\lambda y}.$$
Pour $y<0$, $G(y)=0$. On reconnaît $Y\sim\mathcal E(\lambda)$ : c'est ainsi qu'un ordinateur simule une exponentielle.

**2. $Y=X^2$ avec $X\sim\mathcal U[-1,1]$** (transformation non monotone). Pour $0\le y\le1$ :
$$G(y)=P(-\sqrt y\le X\le\sqrt y)=\frac{2\sqrt y}2=\sqrt y,\qquad g(y)=\frac1{2\sqrt y}.$$
$G(y)=0$ si $y<0$, $1$ si $y>1$. Contrôle : $E(Y)=\int_0^1\frac y{2\sqrt y}dy=\frac13=E(X^2)$.

**3. $Y=aX+b$ avec $a<0$.** L'inégalité **change de sens** en divisant par $a$ :
$$G(y)=P\left(X\ge\tfrac{y-b}a\right)=1-F\left(\tfrac{y-b}a\right),\qquad g(y)=-\frac1af\left(\tfrac{y-b}a\right)=\frac1{|a|}f\left(\tfrac{y-b}a\right).$$

> [!piege] Pour $Y=X^2$, écrire $P(X^2\le y)=P(X\le\sqrt y)$ : on oublie la moitié négative. Et oublier que $G(y)=0$ pour $y<0$.

> [!retenir] Avant de dériver, écris toujours les zones de $y$ : là où $G$ vaut 0, là où elle vaut 1, et la formule entre les deux.

```exercice Entraînement niveau examen
? {transfo} $X\sim\mathcal U[-1,1]$ et $Y=X^2$. Calcule $P(Y\le\frac14)$.
reponse: 0.5 ~0.001
= $G(\frac14)=\sqrt{\frac14}$.
? {transfo} $X\sim\mathcal U(0,1)$ et $Y=-\frac12\ln X$. Calcule $E(Y)$.
reponse: 0.5 ~0.001
= $Y\sim\mathcal E(2)$, donc $E(Y)=\frac12$.
```

## Ce qui tombe à l'examen

> [!prof] Cette méthode est le cœur des exercices Normale et Gamma (10 à 12 points) : « montrer que $aX+b\sim\mathcal N(am+b,a\sigma)$ », « loi de $\theta X$ », « loi de $2Y$ », « loi de $U^2$ ». Elle sert dans **6 sujets sur 11**.

```etapes
Écrire :: $G(y)=P(Y\le y)$, toujours en premier
Isoler $X$ :: en disant pourquoi l'inégalité garde son sens ($a>0$, $\theta>0$)
Dériver :: avec le facteur de la composée
Reconnaître :: réécrire la densité sous la forme exacte de la loi annoncée, puis conclure « on reconnaît… »
```

> [!astuce] Contrôle express : intègre mentalement le résultat. Si ta densité finale n'a pas de facteur $\frac1a$ ou $\frac1{2\sqrt y}$, elle n'intègre pas à 1, donc elle est fausse.

> [!attention] Ce qui coûte des points : ne pas traiter les $y$ hors du support ($G(y)=0$ pour $y\le0$ dans le cas $Y=X^2$), et sauter la ligne $G(y)=P(Y\le y)$.

## Flashcards

```cartes
{transfo@24} Méthode pour la loi de $Y=g(X)$ :: Écrire $G(y)=P(Y\le y)$, isoler $X$, dériver, reconnaître
{transfo@25} Densité de $Y=aX+b$ :: $\frac1{|a|}f\left(\frac{y-b}a\right)$
{transfo@26} Densité de $|X|$ ($z>0$) :: $f(z)+f(-z)$
{transfo@27} Densité de $\ln|X|$ :: $e^t\left(f(e^t)+f(-e^t)\right)$
```

## Réponses courtes

```exercice
? {transfo} $X$ de densité $f$, $Y=2X+1$. On a $g(5)=\frac1{2}f(c)$. Que vaut $c$ ?
reponse: 2 ~0
= $\frac{y-b}a=\frac{5-1}2=2$.
```

## QCM du chapitre

```qcm
? {transfo} $Y=aX+b$ avec $a<0$. $G(y)$ vaut :
- $F(\frac{y-b}a)$
+ $1-F(\frac{y-b}a)$
- $F(ay+b)$
= Diviser par $a<0$ change le sens : $P(X\ge\frac{y-b}a)$.

? {transfo} Densité de $|X|$ pour $z>0$ :
- $f(z)-f(-z)$
+ $f(z)+f(-z)$
- $2f(z)$ toujours
= Dérivée de $F(z)-F(-z)$ : $f(z)+f(-z)$ ($2f(z)$ seulement si $f$ est paire).

? {transfo} Première ligne à écrire pour trouver la loi de $Y=g(X)$ :
- $g_Y(y)=f(g(y))$
+ $G(y)=P(Y\le y)$
- $E(Y)=g(E(X))$
= On part toujours de la fonction de répartition.

? {transfo} $X\sim\mathcal U(0,1)$ et $Y=-\frac1\lambda\ln X$. Loi de $Y$ ?
+ $\mathcal E(\lambda)$
- $\mathcal U(0,\lambda)$
- $\mathcal N(0,\lambda)$
- $\gamma(2,\lambda)$
= $G(y)=1-e^{-\lambda y}$ pour $y\ge0$.

? {transfo} $X\sim\mathcal U[-1,1]$, $Y=X^2$. Densité de $Y$ sur $]0,1]$ ?
- $2y$
+ $\frac1{2\sqrt y}$
- $\sqrt y$
- $\frac12$
= $G(y)=\sqrt y$, on dérive.

? {transfo} Même $Y=X^2$ : $E(Y)$ ?
- $\frac12$
- $0$
+ $\frac13$
- $\frac23$
= $E(X^2)$ pour la loi uniforme sur $[-1,1]$.

? {transfo} Pour $Y=X^2$, quelle écriture est correcte pour $y\ge0$ ?
- $P(X^2\le y)=P(X\le\sqrt y)$
- $P(X^2\le y)=P(X\le y^2)$
- $P(X^2\le y)=F(y)^2$
+ $P(X^2\le y)=P(-\sqrt y\le X\le\sqrt y)$
= La transformation n'est pas monotone : deux bornes.

? {transfo} $Y=aX+b$ avec $a<0$. $G(y)$ vaut :
+ $1-F\left(\frac{y-b}a\right)$
- $F\left(\frac{y-b}a\right)$
- $F(ay+b)$
- $aF(y)+b$
= Diviser par $a<0$ change le sens de l'inégalité.

? {transfo} Même $Y=X^2$, $X\sim\mathcal U[-1,1]$ : $P(Y\le\frac14)$ ?
- $\frac14$
+ $\frac12$
- $\frac1{16}$
- $\frac34$
= $\sqrt{\frac14}$.
```

## Pour viser 18+

```exercice
? {transfo} $X\sim\mathcal U[0,1]$ et $Y=-\ln X$. Tu montres que $Y\sim\mathcal E(1)$. Calcule $P(Y>2)$ à 4 décimales.
reponse: 0.1353 ~0.0005
= $G(y)=P(-\ln X\le y)=P(X\ge e^{-y})=1-e^{-y}$ pour $y\ge0$. Donc $P(Y>2)=e^{-2}\approx0{,}1353$.
? {transfo} $X\sim\mathcal U[0,1]$ et $Y=X^2$. Calcule $P(Y\le0{,}25)$.
reponse: 0.5 ~0.001
= $G(y)=P(X\le\sqrt y)=\sqrt y$ sur $[0,1]$, donc $\sqrt{0{,}25}=0{,}5$.
? {transfo} $X$ de densité $f$ et $Y=-2X+3$. On a $g(1)=\frac12f(c)$. Que vaut $c$ ?
reponse: 1 ~0.001
= $g(y)=\frac1{|a|}f\left(\frac{y-b}a\right)$ avec $a=-2$, $b=3$ : $\frac{1-3}{-2}=1$.
? {transfo} $X\sim\mathcal U[-1,1]$ et $Z=|X|$. Calcule $E(Z)$.
reponse: 0.5 ~0.001
= $h(z)=f(z)+f(-z)=\frac12+\frac12=1$ sur $[0,1]$ : $Z\sim\mathcal U[0,1]$ et $E(Z)=\frac12$.
? {transfo} $X\sim\mathcal E(2)$ et $Y=3X$. $Y$ suit une loi exponentielle de paramètre $\lambda$. Que vaut $\lambda$ (3 décimales) ?
reponse: 0.667 ~0.002
= $G(y)=F\left(\frac y3\right)=1-e^{-2y/3}$ : $\lambda=\frac23$. Multiplier par 3 divise le paramètre par 3.
? {transfo} $U\sim\mathcal N(0,1)$ et $Y=U^2$. Calcule la densité de $Y$ en $y=1$, à 4 décimales.
reponse: 0.242 ~0.001
= $g(y)=\frac{\varphi(\sqrt y)}{\sqrt y}=\frac{e^{-y/2}}{\sqrt{2\pi y}}$, donc $g(1)=\frac{e^{-1/2}}{\sqrt{2\pi}}\approx0{,}2420$.
```
