---
id: momentsc
titre: Espérance et variance (cas continu)
seance: C · Variables aléatoires continues
importance: 5
---

## Avant de commencer

Il te faut savoir intégrer un polynôme et connaître la formule de König $V(X)=E(X^2)-E(X)^2$.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut $\int_0^a\left(x-\frac{x^2}a\right)dx$ ?</summary><p>$\frac{a^2}2-\frac{a^3}{3a}=\frac{a^2}2-\frac{a^2}3=\frac{a^2}6$. Multiplié par $\frac2a$, cela donne $E(X)=\frac a3$ pour la densité phare.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « même formule qu'en discret, avec $\int$ à la place de $\sum$ et $f(x)dx$ à la place de $p_i$ ». Rien de nouveau à apprendre, seulement à intégrer proprement.

> [!piege] Intégrer $x f(x)$ sans développer d'abord. Développe, puis intègre terme à terme.

À la fin, tu sais calculer $E$ et $V$ d'une densité donnée et tu as en tête les résultats de la densité $\frac2a(1-\frac xa)$.

## Le cours


```html
<p class="small muted">Source : 4 examens sur 11 (densité $\frac2a(1-\frac xa)$), 5 à 8 pts</p>
$$E(X)=\int_{-\infty}^{+\infty}x f(x)\,dx\qquad E(g(X))=\int g(x)f(x)\,dx\qquad V(X)=E(X^2)-E(X)^2$$
<h3>L'exercice phare : $f(x)=\frac2a\left(1-\frac xa\right)$ sur $[0,a]$</h3>
<h4>1) Fonction de répartition</h4>
<ul><li>Si $x<0$ : $F(x)=0$.</li>
<li>Si $0\le x\le a$ : $F(x)=\int_0^x\frac2a\left(1-\frac ta\right)dt=\frac2a\left[t-\frac{t^2}{2a}\right]_0^x=\frac{2x}a-\frac{x^2}{a^2}=\frac{2x}{a}\left(1-\frac{x}{2a}\right)$.</li>
<li>Si $x>a$ : $F(x)=1$ (vérification : $F(a)=2-1=1$).</li></ul>
<h4>2) Espérance et variance</h4>
$$E(X)=\int_0^a \frac2a\left(x-\frac{x^2}a\right)dx=\frac2a\left(\frac{a^2}2-\frac{a^2}3\right)=\frac a3$$
$$E(X^2)=\int_0^a\frac2a\left(x^2-\frac{x^3}a\right)dx=\frac2a\left(\frac{a^3}3-\frac{a^3}4\right)=\frac{a^2}6,\qquad V(X)=\frac{a^2}6-\frac{a^2}9=\frac{a^2}{18}.$$
<p>La question 3 (le maximum $M_n$) est traitée dans la notion « Min et max ».</p>
<div class="box trap"><b>Piège de calcul.</b> Développe d'abord $x\cdot\frac2a(1-\frac xa)=\frac2a(x-\frac{x^2}a)$, puis intègre terme à terme. Vérifie toujours que $F(a)=1$ : si ce n'est pas le cas, l'erreur est dans l'intégrale.</div>
```

## Niveau examen · la densité $\frac2a(1-\frac xa)$ jusqu'au bout

Le sujet la reprend tous les deux ou trois ans (2016-17, 2017-18, 2020-21 ratt., 2022-23 ratt.). Voici les calculs complets, puis les questions bonus qui départagent les copies.

$$E(X)=\int_0^a x\cdot\frac2a\left(1-\frac xa\right)dx=\frac2a\left[\frac{x^2}2-\frac{x^3}{3a}\right]_0^a=\frac2a\left(\frac{a^2}2-\frac{a^2}3\right)=\frac a3.$$
$$E(X^2)=\frac2a\left[\frac{x^3}3-\frac{x^4}{4a}\right]_0^a=\frac2a\cdot\frac{a^3}{12}=\frac{a^2}6,\qquad V(X)=\frac{a^2}6-\frac{a^2}9=\frac{a^2}{18}.$$

**Questions bonus.**

- *Mode* : $f$ est décroissante sur $[0,a]$, maximale en 0 : le mode est 0.
- *Médiane* : on résout $F(m)=\frac12$ avec $F(x)=\frac{2x}a-\frac{x^2}{a^2}$. En posant $t=\frac ma$ : $t^2-2t+\frac12=0$, donc $t=1-\frac1{\sqrt2}$ (l'autre racine sort de $[0,1]$). $m=a\left(1-\frac1{\sqrt2}\right)\approx0{,}293\,a$.
- *Queue* : $P(X>\frac a2)=1-F(\frac a2)=1-\left(1-\frac14\right)=\frac14$.
- *Ordre* : mode $0<$ médiane $0{,}293a<$ moyenne $0{,}333a$, ce qui est normal pour une densité décroissante (étalée à droite).

> [!retenir] Avec $a=3$ : $E=1$, $V=\frac12$, $\sigma\approx0{,}707$. Garde ce cas en tête pour vérifier tes formules en 10 secondes.

> [!piege] Garder la racine $t=1+\frac1{\sqrt2}$ : elle donne une médiane plus grande que $a$, hors du support. Écris pourquoi tu l'écartes.

```exercice Entraînement niveau examen
? {momentsc} Densité $\frac2a(1-\frac xa)$ avec $a=6$. Calcule $V(X)$.
reponse: 2 ~0.001
= $\frac{a^2}{18}=\frac{36}{18}$.
? {momentsc} Même densité avec $a=6$. Calcule la médiane (3 chiffres).
reponse: 1.757 ~0.002
= $6\left(1-\frac1{\sqrt2}\right)\approx1{,}757$.
```

## Ce qui tombe à l'examen

> [!prof] La densité $f(x)=\frac2a\left(1-\frac xa\right)$ sur $[0,a]$ est tombée **4 fois sur 11** (2016-17 ord., 2017-18, 2020-21 ratt., 2022-23 ratt.), pour 5 à 8 points : répartition, espérance, variance, puis le maximum de $n$ copies.

```etapes
Répartition :: trois zones et le contrôle $F(a)=1$
Espérance :: $\int_0^a xf(x)dx$ développé, résultat $\frac a3$
Variance :: $E(X^2)=\frac{a^2}6$ calculé à part, puis $V=\frac{a^2}{18}$
Maximum :: $G=F^n$ en citant l'indépendance (notion « Min et max »)
```

> [!astuce] Contrôle de vraisemblance : la densité décroît de $\frac2a$ à 0, la masse est donc à gauche et $E(X)$ doit être plus petit que $\frac a2$. $\frac a3$ passe le test.

> [!attention] Ce qui coûte des points : donner $E$ et $V$ sans les intégrales (l'énoncé dit souvent « montrer que »), et oublier de vérifier que $f$ est une densité quand c'est demandé.

## Flashcards

```cartes
{momentsc@22} $f=\frac2a(1-\frac xa)$ : $F(x)$ sur $[0,a]$ :: $\frac{2x}a-\frac{x^2}{a^2}$
{momentsc@23} $f=\frac2a(1-\frac xa)$ : $E(X)$ et $V(X)$ :: $\frac a3$ et $\frac{a^2}{18}$
```

## Réponses courtes

```exercice
? {momentsc} $f(x)=\frac2a(1-\frac xa)$ avec $a=3$. Calcule $E(X)$.
reponse: 1 ~0.001
= $a/3=1$.
? {momentsc} Même densité, $a=3$. Calcule $V(X)$.
reponse: 0.5 ~0.001
= $a^2/18=9/18$.
? {momentsc} Même densité, $a=2$. Calcule $F(1)$.
reponse: 0.75 ~0.001
= $\frac{2}{2}-\frac{1}{4}=0{,}75$.
```

## QCM du chapitre

```qcm
? {momentsc} $V(X)$ se calcule par :
+ $E(X^2)-E(X)^2$
- $E(X)^2-E(X^2)$
- $\int x^2f-\int xf$
= Formule de König.

? {momentsc} Densité $\frac2a(1-\frac xa)$ sur $[0,a]$. $E(X)$ ?
+ $\frac a3$
- $\frac a2$
- $\frac{2a}3$
- $\frac{a^2}6$
= $\frac2a\left(\frac{a^2}2-\frac{a^2}3\right)$.

? {momentsc} Même densité : $V(X)$ ?
- $\frac{a^2}6$
+ $\frac{a^2}{18}$
- $\frac{a^2}9$
- $\frac{a^2}{12}$
= $E(X^2)=\frac{a^2}6$, puis König.

? {momentsc} Même densité : la médiane vaut :
- $\frac a2$
- $a\left(1+\frac1{\sqrt2}\right)$
+ $a\left(1-\frac1{\sqrt2}\right)$
- $\frac a3$
= Racine de $t^2-2t+\frac12=0$ dans $[0,1]$.

? {momentsc} Même densité : $P(X>\frac a2)$ ?
- $\frac12$
- $\frac34$
- $\frac18$
+ $\frac14$
= $1-F(\frac a2)$ avec $F(\frac a2)=1-\frac14$.

? {momentsc} Densité $\frac34x(2-x)$ sur $[0,2]$ : $V(X)$ ?
+ $\frac15$
- $\frac65$
- $\frac13$
- $1$
= $E(X)=1$, $E(X^2)=\frac65$.

? {momentsc} Pour une densité décroissante sur son support, dans quel ordre sont mode, médiane et moyenne ?
- moyenne < médiane < mode
+ mode < médiane < moyenne
- médiane < mode < moyenne
- ils sont égaux
= La distribution est étalée vers la droite.
```

## Pour viser 18+

```exercice
? {momentsc} Densité $\frac2a(1-\frac xa)$ avec $a=6$. Calcule l'écart-type $\sigma(X)$ à 3 décimales.
reponse: 1.414 ~0.002
= $V=\frac{a^2}{18}=2$, donc $\sigma=\sqrt2\approx1{,}414$.
? {momentsc} Même densité, $a=3$. Calcule $P(X\le E(X))$ à 3 décimales.
reponse: 0.556 ~0.002
= $E(X)=1$ et $F(1)=\frac23-\frac19=\frac59\approx0{,}556$ : plus de la moitié de la masse est sous la moyenne.
? {momentsc} $f(x)=2x$ sur $[0,1]$. Calcule $V(X)$ à 4 décimales.
reponse: 0.0556 ~0.0005
= $E(X)=\int_0^12x^2dx=\frac23$, $E(X^2)=\int_0^12x^3dx=\frac12$, $V=\frac12-\frac49=\frac1{18}$.
? {momentsc} $X\sim\mathcal U[2,8]$. Calcule $V(X)$.
reponse: 3 ~0.001
= $V=\frac{(b-a)^2}{12}=\frac{36}{12}=3$.
? {momentsc} $f(x)=\frac34(1-x^2)$ sur $[-1,1]$. Calcule $V(X)$.
reponse: 0.2 ~0.001
= $E(X)=0$ par symétrie, $E(X^2)=\frac34\left(\frac23-\frac25\right)=\frac15$.
? {momentsc} $f(x)=2x$ sur $[0,1]$. Calcule $E\left(\frac1X\right)$.
reponse: 2 ~0.001
= Formule de transfert : $\int_0^1\frac1x\cdot2x\,dx=\int_0^12\,dx=2$.
```
