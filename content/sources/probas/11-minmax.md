---
id: minmax
titre: Min et max de n variables indépendantes
seance: C · Variables aléatoires continues
importance: 5
---

## Avant de commencer

Il te faut savoir que pour des événements indépendants, $P(A_1\cap\dots\cap A_n)=P(A_1)\cdots P(A_n)$.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Trois ampoules indépendantes tiennent chacune un an avec probabilité 0,9. Probabilité que les trois tiennent ?</summary><p>$0{,}9^3=0{,}729$. Le maximum et le minimum reposent sur ce produit.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « tous » : $M_n\le x$ veut dire que tous sont $\le x$, $m_n>x$ veut dire que tous sont $>x$. Ces deux phrases donnent les deux formules.

> [!piege] Écrire $P(m_n\le x)=F(x)^n$. Pour le minimum, on passe par le complémentaire.

À la fin, tu sais trouver la répartition et la densité du max et du min, et leur espérance pour la loi uniforme.

## Le cours


```html
<p class="small muted">Source : 5 examens sur 11, 3 à 8 pts</p>
<p>$X_1,\dots,X_n$ indépendantes, de même fonction de répartition $F$ et même densité $f$. On note $M_n=\max X_i$ et $m_n=\min X_i$.</p>
<h4>Le maximum</h4>
<p>$M_n\le x$ signifie que <b>tous</b> les $X_i$ sont $\le x$ :</p>
$$G(x)=P(M_n\le x)=P\Big(\bigcap_{i=1}^n\{X_i\le x\}\Big)\overset{\text{indép.}}{=}\prod_{i=1}^nP(X_i\le x)=F(x)^n,\qquad g(x)=n\,f(x)\,F(x)^{n-1}.$$
<h4>Le minimum</h4>
<p>$m_n>x$ signifie que tous les $X_i$ sont $>x$ :</p>
$$H(x)=P(m_n\le x)=1-P(m_n>x)=1-\big(1-F(x)\big)^n,\qquad h(x)=n\,f(x)\,\big(1-F(x)\big)^{n-1}.$$
<h3>Application 1 : densité $\frac2a(1-\frac xa)$ (l'exercice phare)</h3>
<p>Avec $F(x)=\frac{2x}a-\frac{x^2}{a^2}$ sur $[0,a]$ : $G(x)=0$ si $x<0$ ; $G(x)=\left(\frac{2x}a-\frac{x^2}{a^2}\right)^n$ si $0\le x\le a$ ; $G(x)=1$ si $x>a$. Densité :
$$g(x)=n\cdot\frac2a\left(1-\frac xa\right)\left(\frac{2x}a-\frac{x^2}{a^2}\right)^{n-1}\ \text{ sur }[0,a],\quad 0\ \text{sinon.}$$</p>
<h3>Application 2 : loi uniforme sur [0,1] (examen 2016-17 ratt.)</h3>
<p>$F(x)=x$ sur $[0,1]$. Donc $g(x)=nx^{n-1}$ et $h(x)=n(1-x)^{n-1}$ sur $[0,1]$.</p>
$$E(M_n)=\int_0^1 x\cdot nx^{n-1}dx=\frac n{n+1},\qquad E(m_n)=\int_0^1 xn(1-x)^{n-1}dx=\frac1{n+1}.$$
<p><b>$m_n$ et $1-M_n$ ont la même loi</b> : $P(1-M_n\le x)=P(M_n\ge1-x)=1-(1-x)^n=H(x)$. On en déduit $E(m_n)=E(1-M_n)=1-E(M_n)$.</p>
<div class="box trap"><b>Pièges.</b> Écrire le mot « indépendantes » au moment de transformer l'intersection en produit (c'est là que sont les points). Ne pas oublier les zones $x<0$ et $x>a$.</div>
```

## Niveau examen · le minimum d'exponentielles et les questions chiffrées

**Le minimum de $n$ exponentielles indépendantes $\mathcal E(\lambda)$.**
$$P(m_n>x)=\prod_{i=1}^nP(X_i>x)=\left(e^{-\lambda x}\right)^n=e^{-n\lambda x}\ (x\ge0)\quad\Longrightarrow\quad m_n\sim\mathcal E(n\lambda).$$
*Application.* Trois ampoules indépendantes, de durée de vie exponentielle de moyenne 1000 h ($\lambda=\frac1{1000}$). La première panne survient en moyenne après $\frac{1000}3\approx333$ h. La dernière, en moyenne après $1000\left(1+\frac12+\frac13\right)\approx1833$ h (résultat hors programme, utile pour vérifier un calcul). Probabilité que les trois soient grillées avant 1000 h : $P(M_3\le1000)=\left(1-e^{-1}\right)^3\approx0{,}253$.

**Questions chiffrées sur la densité $\frac2a(1-\frac xa)$.** Avec $F(\frac a2)=\frac34$ :
- $P(M_n\le\frac a2)=\left(\frac34\right)^n$ ; pour $n=2$ : $\frac9{16}$.
- $P(m_n>\frac a2)=\left(1-\frac34\right)^n=\left(\frac14\right)^n$ ; pour $n=2$ : $\frac1{16}$.

> [!retenir] Maximum : $F^n$. Minimum : $1-(1-F)^n$. Et le mot « indépendantes » écrit **au moment** de remplacer la probabilité de l'intersection par un produit.

```exercice Entraînement niveau examen
? {minmax} Trois ampoules indépendantes de durée $\mathcal E(\frac1{1000})$. Calcule $P(M_3\le1000)$ (3 chiffres).
reponse: 0.253 ~0.002
= $\left(1-e^{-1}\right)^3$.
? {minmax} Même situation : espérance (en heures) de la première panne $m_3$ (1 décimale).
reponse: 333.3 ~0.2
= $m_3\sim\mathcal E(\frac3{1000})$, espérance $\frac{1000}3$.
```

## Ce qui tombe à l'examen

> [!prof] Tombé en 2016-17 ratt. (8 points, uniforme : max, min et espérances) et en dernière question de la densité $\frac2a(1-\frac xa)$ (2022-23 ratt. et ses variantes).

```etapes
Traduire :: $\{M_n\le x\}=\bigcap_i\{X_i\le x\}$, écrit en toutes lettres
Indépendance :: le mot écrit au moment du produit
Répartition :: les trois zones, comme pour $F$
Densité :: dériver $F^n$ en $nfF^{n-1}$, et 0 hors du support
```

> [!astuce] Pour $\mathcal U[0,1]$, retiens l'image : $n$ points jetés au hasard découpent $[0,1]$ en $n+1$ morceaux de même longueur moyenne $\frac1{n+1}$. D'où $E(m_n)=\frac1{n+1}$ et $E(M_n)=\frac n{n+1}$.

> [!attention] Ce qui coûte des points : oublier le mot « indépendantes » au moment du produit, c'est là que le barème met le point.

## Flashcards

```cartes
{minmax@28} Répartition et densité du max $M_n$ :: $F^n$ et $nfF^{n-1}$
{minmax@29} Répartition du min $m_n$ :: $1-(1-F)^n$
{minmax@30} $\mathcal U[0,1]$ : $E(M_n)$ et $E(m_n)$ :: $\frac n{n+1}$ et $\frac1{n+1}$
```

## Réponses courtes

```exercice
? {minmax} $X_i\sim\mathcal U[0,1]$, $n=4$. $E(M_4)$ ?
reponse: 0.8 ~0.001
= $n/(n+1)=4/5$.
? {minmax} $X_i\sim\mathcal U[0,1]$, $n=4$. $E(m_4)$ ?
reponse: 0.2 ~0.001
= $1/(n+1)$.
? {minmax} $X_i\sim\mathcal U[0,1]$, $n=3$. $P(M_3\le0{,}5)$ ?
reponse: 0.125 ~0.001
= $0{,}5^3$.
```

## QCM du chapitre

```qcm
? {minmax} $P(M_n\le x)$ vaut :
- $1-(1-F(x))^n$
+ $F(x)^n$
- $nF(x)$
= Tous les $X_i\le x$, indépendance, produit.

? {minmax} $X_1,\dots,X_n$ indépendantes de loi $\mathcal E(\lambda)$. Loi de leur minimum ?
+ $\mathcal E(n\lambda)$
- $\mathcal E(\frac\lambda n)$
- $\gamma(n,\lambda)$
- $\mathcal E(\lambda)$
= $P(m_n>x)=e^{-n\lambda x}$.

? {minmax} Trois ampoules de durée moyenne 1000 h, indépendantes. Durée moyenne avant la première panne ?
- 1000 h
+ environ 333 h
- 3000 h
- environ 1833 h
= $m_3\sim\mathcal E(\frac3{1000})$.

? {minmax} Même situation : $P(M_3\le1000)$ ?
- $1-e^{-3}$
- $e^{-3}$
+ $(1-e^{-1})^3$
- $1-(e^{-1})^3$
= Le maximum : $F(1000)^3$.

? {minmax} Densité $\frac2a(1-\frac xa)$, $n=2$. $P(M_2\le\frac a2)$ ?
- $\frac34$
- $\frac14$
- $\frac1{16}$
+ $\frac9{16}$
= $F(\frac a2)^2=\left(\frac34\right)^2$.

? {minmax} Même densité, $n=2$. $P(m_2>\frac a2)$ ?
+ $\frac1{16}$
- $\frac9{16}$
- $\frac14$
- $\frac7{16}$
= $\left(1-F(\frac a2)\right)^2=\left(\frac14\right)^2$.

? {minmax} Pour le minimum, quel événement transforme-t-on en intersection ?
- « le minimum est au plus $x$ »
+ « le minimum dépasse $x$ »
- « le maximum dépasse $x$ »
- « le minimum vaut exactement $x$ »
= $m_n>x$ signifie que tous les $X_i$ sont $>x$.
```

## Pour viser 18+

```exercice
? {minmax} Densité $\frac2a(1-\frac xa)$ avec $a=2$, $n=2$. Calcule $P(M_2\le1)$.
reponse: 0.5625 ~0.001
= $F(1)=1-\frac14=\frac34$, donc $G(1)=F(1)^2=\frac9{16}=0{,}5625$.
? {minmax} $X_i\sim\mathcal U[0,1]$, $n=3$. Calcule $P(m_3>0{,}5)$.
reponse: 0.125 ~0.001
= Tous les $X_i$ dépassent 0,5 : $(1-0{,}5)^3=0{,}125$.
? {minmax} $X_1,X_2,X_3$ indépendantes de loi $\mathcal E(1)$. Calcule $E(\min(X_1,X_2,X_3))$ à 3 décimales.
reponse: 0.333 ~0.002
= $P(m_3>x)=(e^{-x})^3=e^{-3x}$ : le minimum suit $\mathcal E(3)$, d'espérance $\frac13$.
? {minmax} $X_i\sim\mathcal U[0,1]$, $n=5$. Calcule $E(M_5-m_5)$ à 3 décimales.
reponse: 0.667 ~0.002
= $\frac n{n+1}-\frac1{n+1}=\frac46$ (vérifié par simulation : 0,666).
? {minmax} Densité $\frac2a(1-\frac xa)$ avec $a=3$ et $n=2$. Calcule la densité $g$ de $M_2$ en $x=1$, à 4 décimales.
reponse: 0.4938 ~0.0005
= $g(x)=2f(x)F(x)$ avec $f(1)=\frac49$ et $F(1)=\frac59$ : $\frac{40}{81}\approx0{,}4938$.
```
