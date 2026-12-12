---
id: normale
titre: Loi normale : transformations et table
seance: E · Lois usuelles continues
importance: 5
---

## Avant de commencer

Il te faut savoir lire la table de $\Phi$ et appliquer la méthode de la fonction de répartition (notion « Loi de $Y=g(X)$ »).

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Avec $\Phi(1)=0{,}8413$, que vaut $\Phi(-1)$ ?</summary><p>$1-0{,}8413=0{,}1587$, par symétrie de la courbe en cloche.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « tout se ramène à $U\sim\mathcal N(0,1)$ » : centre, réduis, lis la table. Et rappelle-toi que dans ce cours le deuxième paramètre est l'écart-type.

> [!piege] Écrire $\mathcal N(am+b,\,a^2\sigma)$ : avec la notation du cours, c'est $a\sigma$.

À la fin, tu sais démontrer la loi de $aX+b$, centrer-réduire, utiliser la table et résoudre un problème inverse.

## Le cours


```html
<p class="small muted">Source : 5 examens sur 11, souvent 10 à 12 pts</p>
<p>$X\sim\mathcal N(m,\sigma)$ (attention : dans ce cours, le 2<sup>e</sup> paramètre est l'<b>écart-type</b> $\sigma$, pas la variance) :</p>
$$f(x)=\frac1{\sigma\sqrt{2\pi}}\exp\left[-\frac{(x-m)^2}{2\sigma^2}\right],\qquad E(X)=m,\ V(X)=\sigma^2.$$
<h3>1-a) Montrer que $Y=aX+b\sim\mathcal N(am+b,\,a\sigma)$ ($a>0$)</h3>
<ol class="steps">
<li>$G(y)=P(Y\le y)=P\left(X\le\frac{y-b}a\right)=F\left(\frac{y-b}a\right)$ car $a>0$.</li>
<li>$g(y)=\frac1af\left(\frac{y-b}a\right)=\frac1{a\sigma\sqrt{2\pi}}\exp\left[-\frac{\left(\frac{y-b}a-m\right)^2}{2\sigma^2}\right]$.</li>
<li>$\left(\frac{y-b}a-m\right)^2=\frac{(y-(am+b))^2}{a^2}$, donc $g(y)=\frac1{(a\sigma)\sqrt{2\pi}}\exp\left[-\frac{(y-(am+b))^2}{2(a\sigma)^2}\right]$.</li>
<li>On reconnaît la densité de $\mathcal N(am+b,\,a\sigma)$.</li></ol>
<h3>1-b) En déduire $Z=\frac{X-m}\sigma\sim\mathcal N(0,1)$</h3>
<p>$Z=\frac1\sigma X-\frac m\sigma$ : c'est $aX+b$ avec $a=\frac1\sigma>0$ et $b=-\frac m\sigma$. Donc $Z\sim\mathcal N\left(\frac m\sigma-\frac m\sigma,\ \frac\sigma\sigma\right)=\mathcal N(0,1)$.</p>
<h3>1-c) Si $Z\sim\mathcal N(0,1)$, alors $\sigma Z+m\sim\mathcal N(m,\sigma)$</h3>
<p>Appliquer 1-a à $Z$ (paramètres $0$ et $1$) avec $a=\sigma>0$, $b=m$ : $\mathcal N(\sigma\cdot0+m,\ \sigma\cdot1)=\mathcal N(m,\sigma)$.</p>
<h3>Utiliser la table</h3>
<p>$\Phi(x)=P(U\le x)$ pour $U\sim\mathcal N(0,1)$, donnée pour $x\ge0$. Pour $x<0$ : $\Phi(-x)=1-\Phi(x)$. Pour une normale quelconque :
$$P(X\le x)=\Phi\left(\frac{x-m}\sigma\right).$$</p>
<h3>Problème inverse (examen 2016-17 et TD 15)</h3>
<p>$P(X<2)=0{,}0668$ et $P(X\ge12)=0{,}1587$. On lit dans la table $\Phi(1{,}5)=0{,}9332$ et $\Phi(1)=0{,}8413$, donc :</p>
<ul><li>$\Phi\left(\frac{2-m}\sigma\right)=0{,}0668=1-0{,}9332$ ⇒ $\frac{2-m}\sigma=-1{,}5$</li>
<li>$1-\Phi\left(\frac{12-m}\sigma\right)=0{,}1587$ ⇒ $\frac{12-m}\sigma=1$</li></ul>
<p>Soustraction : $\frac{10}\sigma=2{,}5$, donc $\sigma=4$, $m=8$. Puis $P\big((X-8)^2<a\big)=P\left(|U|<\frac{\sqrt a}4\right)=2\Phi\left(\frac{\sqrt a}4\right)-1=0{,}95$ ⇒ $\Phi\left(\frac{\sqrt a}4\right)=0{,}975$ ⇒ $\frac{\sqrt a}4=1{,}96$ ⇒ $a=7{,}84^2\approx61{,}47$.</p>
<div class="box trap"><b>Erreur dans le corrigé du TD 15</b> (« exercices_proba », page 19). Avec $P(X<3)=0{,}1587$ et $P(X>12)=0{,}0228$, il faut $\frac{3-m}\sigma=-1$ et $\frac{12-m}\sigma=2$, donc $\sigma=3$ et $m=6$, puis $P(1<X<10)=\Phi(1{,}33)-\Phi(-1{,}67)\approx0{,}9082+0{,}9525-1=0{,}861$. Le corrigé trouve $m=1{,}9$, $\sigma=5{,}05$ et $0{,}51$ : c'est faux (il a lu la table à l'envers). Vérifié par calcul.</div>
```

## Niveau examen · centrer-réduire, lire la table, remonter aux paramètres

Ici $\mathcal N(m,\sigma)$ désigne la loi normale de moyenne $m$ et d'**écart-type** $\sigma$ (convention du cours : vérifie toujours si l'énoncé donne $\sigma$ ou $\sigma^2$).

**1. Les quatre lectures de table à maîtriser** ($U\sim\mathcal N(0,1)$, $\Phi$ sa fonction de répartition) :
- $P(U\le a)=\Phi(a)$ ;
- $P(U>a)=1-\Phi(a)$ ;
- $P(U\le-a)=1-\Phi(a)$ (symétrie, la table ne donne que $a\ge0$) ;
- $P(|U|\le a)=2\Phi(a)-1$.

**Exemple.** $X\sim\mathcal N(60,10)$. $P(50\le X\le65)=P(-1\le U\le0{,}5)=\Phi(0{,}5)-(1-\Phi(1))=0{,}6915-0{,}1587=0{,}5328$.

**2. Le problème inverse à deux quantiles** (tombé plusieurs fois). On sait $P(X<40)=0{,}0228$ et $P(X>70)=0{,}1587$.
```etapes Retrouver m et σ
Lire la table :: $\Phi(-2)=0{,}0228$ et $1-\Phi(1)=0{,}1587$
Écrire le système :: $\frac{40-m}\sigma=-2$ et $\frac{70-m}\sigma=1$
Soustraire :: $\frac{30}\sigma=3$, donc $\sigma=10$
Remplacer :: $m=70-10=60$
```

**3. Les quantiles à connaître par cœur** : $P(|U|\le1{,}96)=0{,}95$, $P(U\le1{,}645)=0{,}95$, $P(|U|\le2{,}576)=0{,}99$. Et la règle 68-95-99,7 : environ 68 % des valeurs à moins d'un écart-type, 95 % à moins de deux, 99,7 % à moins de trois.

**4. Combinaisons linéaires.** Si $X\sim\mathcal N(m_1,\sigma_1)$ et $Y\sim\mathcal N(m_2,\sigma_2)$ sont **indépendantes**, $X-Y\sim\mathcal N\left(m_1-m_2,\sqrt{\sigma_1^2+\sigma_2^2}\right)$ : les **variances** s'additionnent, pas les écarts-types.

> [!piege] Écrire $\sigma_{X+Y}=\sigma_X+\sigma_Y$. C'est faux : $\sigma_{X+Y}=\sqrt{\sigma_X^2+\sigma_Y^2}$ pour des variables indépendantes.

```exercice Entraînement niveau examen
? {normale} $X\sim\mathcal N(60,10)$. Calcule $P(50\le X\le65)$ (4 chiffres, table).
reponse: 0.5328 ~0.001
= $\Phi(0{,}5)-1+\Phi(1)=0{,}6915-0{,}1587$.
? {normale} $X\sim\mathcal N(m,\sigma)$ avec $P(X<40)=0{,}0228$ et $P(X>70)=0{,}1587$. Calcule $\sigma$.
reponse: 10 ~0.01
= Système $40=m-2\sigma$, $70=m+\sigma$.
? {normale} $X\sim\mathcal N(10,3)$ et $Y\sim\mathcal N(8,4)$ indépendantes. Écart-type de $X-Y$ ?
reponse: 5 ~0.001
= $\sqrt{9+16}$.
```

## Ce qui tombe à l'examen

> [!prof] Tombée dans **4 sujets sur 11** : la table et le problème inverse en 2016-17 ord. (5 points), les questions a, b, c en 2019-20, 2021-22 et 2022-23 ratt., chaque fois en exercice 1 enchaîné avec le Khi-deux (10 à 12 points).

```etapes
a) $aX+b$ :: méthode de la répartition, puis faire apparaître $(y-(am+b))^2$ et $(a\sigma)^2$
b) $\frac{X-m}\sigma$ :: cas particulier de a) avec $a=\frac1\sigma$, $b=-\frac m\sigma$
c) $\sigma Z+m$ :: cas particulier de a) appliqué à $\mathcal N(0,1)$
Table :: centrer-réduire, puis $\Phi(-x)=1-\Phi(x)$ si besoin
```

> [!astuce] Les questions b et c se font en deux lignes chacune si a est bien rédigée : écris « d'après a) avec $a=\dots$, $b=\dots$ ». C'est ce que le correcteur attend, pas un nouveau calcul.

> [!attention] Ce qui coûte des points : laisser l'exposant sous la forme $\frac{(\frac{y-b}a-m)^2}{2\sigma^2}$ sans le transformer ; le point est dans la mise en forme qui fait apparaître les nouveaux paramètres.

## Flashcards

```cartes
{normale@48} $\mathcal N(m,\sigma)$ : que représente $\sigma$ ? :: L'écart-type ($V=\sigma^2$)
{normale@49} Loi de $aX+b$ si $X\sim\mathcal N(m,\sigma)$, $a>0$ :: $\mathcal N(am+b,\,a\sigma)$
{normale@50} $\Phi(-x)$ ? :: $1-\Phi(x)$
{normale@51} $P(|U|<c)$ pour $U\sim\mathcal N(0,1)$ :: $2\Phi(c)-1$
{normale@52} Valeurs de table à connaître :: $\Phi(1)=0{,}8413$ ; $\Phi(1{,}5)=0{,}9332$ ; $\Phi(1{,}96)=0{,}975$ ; $\Phi(2)=0{,}9772$
```

## Réponses courtes

```exercice
? {normale} $X\sim\mathcal N(10,2)$. $P(X\le12)$ à 4 décimales (table) ?
reponse: 0.8413 ~0.0006
= $\Phi(1)=0{,}8413$.
? {normale} $X\sim\mathcal N(10,2)$. $P(X\le7)$ à 4 décimales ?
reponse: 0.0668 ~0.0006
= $\Phi(-1{,}5)=1-0{,}9332$.
? {normale} Problème inverse de l'examen 2016-17 : valeur de $\sigma$ ?
reponse: 4 ~0.001
= $10/2{,}5$.
? {normale} TD 15 corrigé juste : $P(1<X<10)$ à 2 décimales ?
reponse: 0.86 ~0.006
= $m=6$, $\sigma=3$ : $\approx0{,}861$.
```

## QCM du chapitre

```qcm
? {normale} $X\sim\mathcal N(m,\sigma)$, $Y=3X-2$. Loi de $Y$ :
- $\mathcal N(3m-2,\,9\sigma)$
+ $\mathcal N(3m-2,\,3\sigma)$
- $\mathcal N(3m,\,3\sigma)$
= $\mathcal N(am+b,\,a\sigma)$ avec le 2e paramètre = écart-type.

? {normale} $X\sim\mathcal N(60,10)$. $P(50\le X\le65)$ vaut :
+ $\Phi(0{,}5)+\Phi(1)-1$
- $\Phi(0{,}5)-\Phi(1)$
- $\Phi(1{,}5)$
- $2\Phi(0{,}5)-1$
= $P(-1\le U\le0{,}5)=\Phi(0{,}5)-\Phi(-1)$.

? {normale} $P(X<40)=0{,}0228$ et $P(X>70)=0{,}1587$. Que valent $m$ et $\sigma$ ?
- $m=55$, $\sigma=15$
+ $m=60$, $\sigma=10$
- $m=60$, $\sigma=5$
- $m=50$, $\sigma=10$
= $\frac{40-m}\sigma=-2$ et $\frac{70-m}\sigma=1$.

? {normale} Quelle valeur $a$ vérifie $P(|U|\le a)=0{,}95$ ?
- $1{,}645$
- $2{,}576$
+ $1{,}96$
- $1$
= $\Phi(1{,}96)=0{,}975$.

? {normale} $X\sim\mathcal N(10,3)$, $Y\sim\mathcal N(8,4)$ indépendantes. Loi de $X-Y$ ?
- $\mathcal N(2,1)$
- $\mathcal N(2,7)$
- $\mathcal N(18,5)$
+ $\mathcal N(2,5)$
= Moyennes qui se soustraient, variances qui s'additionnent : $\sqrt{9+16}$.

? {normale} $P(U\le-1{,}5)$ se lit dans la table comme :
+ $1-\Phi(1{,}5)$
- $-\Phi(1{,}5)$
- $\Phi(1{,}5)-1$
- $\Phi(1{,}5)$
= Symétrie de la loi normale centrée réduite.

? {normale} Environ quelle part des valeurs d'une loi normale est à moins de 2 écarts-types de la moyenne ?
- 68 %
+ 95 %
- 99,7 %
- 50 %
= Règle 68-95-99,7.
```

## Pour viser 18+

```exercice
? {normale} $X\sim\mathcal N(8,4)$. Calcule $P(4<X<12)$ avec la table ($\Phi(1)=0{,}8413$).
reponse: 0.6826 ~0.001
= $P(-1<U<1)=2\Phi(1)-1=0{,}6826$.
? {normale} TD 15 : $P(X<3)=0{,}1587$ et $P(X>12)=0{,}0228$. Valeur de $m$ ?
reponse: 6 ~0.001
= $\frac{3-m}\sigma=-1$ et $\frac{12-m}\sigma=2$, donc $\frac9\sigma=3$, $\sigma=3$ et $m=6$.
? {normale} $X\sim\mathcal N(8,4)$. Trouve $a$ tel que $P\big((X-8)^2<a\big)=0{,}95$ (2 décimales, $\Phi(1{,}96)=0{,}975$).
reponse: 61.47 ~0.05
= $P\left(|U|<\frac{\sqrt a}4\right)=2\Phi\left(\frac{\sqrt a}4\right)-1=0{,}95$, donc $\frac{\sqrt a}4=1{,}96$ et $a=7{,}84^2\approx61{,}47$.
? {normale} $X\sim\mathcal N(1,2)$ et $Y=3X-2$. Calcule $V(Y)$.
reponse: 36 ~0.001
= $Y\sim\mathcal N(1,6)$ : l'écart-type est $3\times2=6$, la variance $36$.
? {normale} $X\sim\mathcal N(50,10)$. Valeur $x$ telle que $P(X\le x)=0{,}975$ ?
reponse: 69.6 ~0.05
= $\frac{x-50}{10}=1{,}96$, donc $x=69{,}6$.
```
