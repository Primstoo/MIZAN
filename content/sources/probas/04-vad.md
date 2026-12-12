---
id: vad
titre: V.a discrète : loi, espérance, variance
seance: B · Variables aléatoires discrètes
importance: 4
---

## Avant de commencer

Il te faut savoir calculer une somme finie et développer $(a+b)^2$.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut $(1-p)^2+2p(1-p)+p^2$ ?</summary><p>$\big((1-p)+p\big)^2=1^2=1$ : c'est l'identité remarquable, et c'est exactement la vérification « la somme vaut 1 » de l'exercice d'examen.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « tableau » : une ligne pour les valeurs $x_i$, une pour les $p_i$, une pour $x_ip_i$, une pour $x_i^2p_i$. Les sommes des deux dernières lignes te donnent $E(X)$ et $E(X^2)$ sans rien oublier.

> [!piege] Écrire $V(aX+b)=aV(X)+b$. La constante disparaît et $a$ passe au carré : $V(-3X+1)=9V(X)$.

À la fin, tu sais vérifier qu'une suite est une loi, calculer $E$, $V$ et l'effet d'une transformation affine, en moins de 10 minutes.

## Le cours


```html
<p class="small muted">Source : Examens 2020-21 ord., 2022-23 ratt. (4 pts)</p>
<p>Une <b>variable aléatoire discrète</b> $X$ associe un nombre à chaque résultat ; elle prend des valeurs $x_1,x_2,\dots$ en nombre fini ou dénombrable. Sa <b>loi</b> est la liste des couples $(x_i,\,p_i)$ avec $p_i=P(X=x_i)$.</p>
<div class="box"><b>Vérifier qu'une suite est une loi de probabilité</b> : deux conditions, toutes deux à écrire.
$$\text{(1) } 0\le p_i\le 1\ \text{ pour tout } i\qquad\text{(2) }\sum_i p_i=1$$</div>
<h4>Les formules à connaître par cœur</h4>
$$E(X)=\sum_i x_i\,p_i\qquad E(g(X))=\sum_i g(x_i)\,p_i\qquad V(X)=E(X^2)-\big(E(X)\big)^2$$
$$E(aX+b)=aE(X)+b\qquad V(aX+b)=a^2\,V(X)\qquad \sigma(X)=\sqrt{V(X)}$$
<p>Fonction de répartition : $F(x)=P(X\le x)=\sum_{x_i\le x}p_i$. C'est une fonction en escalier, croissante, de 0 à 1.</p>
<h3>L'exercice qui tombe (4 pts)</h3>
<p>$P(X=0)=(1-p)^2$, $P(X=1)=2p(1-p)$, $P(X=2)=p^2$ avec $0\le p\le1$.</p>
<ol class="steps">
<li><b>C'est une loi.</b> Chaque terme est un produit de nombres de $[0,1]$ donc dans $[0,1]$ (pour $2p(1-p)$ : son maximum vaut $1/2$ en $p=1/2$). Somme : $(1-p)^2+2p(1-p)+p^2=\big((1-p)+p\big)^2=1$.</li>
<li>$E(X)=0\cdot(1-p)^2+1\cdot2p(1-p)+2p^2=2p$.</li>
<li>$E(X^2)=2p(1-p)+4p^2=2p+2p^2$, donc $V(X)=2p+2p^2-4p^2=2p(1-p)$.</li>
<li>$Y=-3X+1$ : $E(Y)=-3E(X)+1=1-6p$ et $V(Y)=(-3)^2V(X)=18p(1-p)$.</li></ol>
<div class="box prof"><b>Remarque qui rapporte.</b> Cette loi est la binomiale $\mathcal B(2,p)$ : on retrouve $E=np=2p$ et $V=np(1-p)$. Le dire en une ligne montre que tu as compris.</div>
<div class="box trap"><b>Pièges.</b> $V(-3X+1)=9V(X)$, jamais $-3V(X)$ ; la constante $+1$ disparaît dans la variance. Et $V(X)=E(X^2)-E(X)^2$, pas $E(X)^2-E(X^2)$.</div>
```

## Niveau examen · les variantes de l'exercice 1

**Preuve de $V(aX+b)=a^2V(X)$** (à savoir refaire si l'énoncé dit « montrer ») :
$$V(aX+b)=E\Big[\big(aX+b-E(aX+b)\big)^2\Big]=E\Big[\big(aX+b-aE(X)-b\big)^2\Big]=a^2E\Big[\big(X-E(X)\big)^2\Big]=a^2V(X).$$

**Variante : trouver la constante.** $P(X=k)=ck$ pour $k\in\{1,2,3,4\}$.

1. Loi : $c\ge0$ et $c(1+2+3+4)=10c=1$, donc $c=\frac1{10}$.
2. $E(X)=\frac{1\cdot1+2\cdot2+3\cdot3+4\cdot4}{10}=\frac{30}{10}=3$.
3. $E(X^2)=\frac{1+8+27+64}{10}=10$, donc $V(X)=10-9=1$.
4. $Y=2X-5$ : $E(Y)=2\cdot3-5=1$ et $V(Y)=4\cdot1=4$.

**La fonction de répartition de $\mathcal B(2,p)$, avec $p=\frac13$.** $P(X=0)=\frac49$, $P(X=1)=\frac49$, $P(X=2)=\frac19$.
$$F(x)=\begin{cases}0 & x<0\\ \frac49 & 0\le x<1\\ \frac89 & 1\le x<2\\ 1 & x\ge2\end{cases}$$
Les intervalles sont **fermés à gauche** : $F(1)=\frac89$, pas $\frac49$.

> [!piege] Sur la variante « trouver $c$ », oublier d'écrire $c\ge0$ : la positivité fait partie des deux conditions.

```exercice Entraînement niveau examen
? {vad} $P(X=k)=ck$ pour $k=1,\dots,4$. Calcule $V(2X-5)$.
reponse: 4 ~0.001
= $c=\frac1{10}$, $E(X)=3$, $E(X^2)=10$, $V(X)=1$, puis $2^2\times1$.
? {vad} $X\sim\mathcal B(2,\frac13)$. Calcule $F(1{,}5)$ (4 chiffres).
reponse: 0.8889 ~0.0005
= $P(X=0)+P(X=1)=\frac49+\frac49=\frac89$.
```

## Ce qui tombe à l'examen

> [!prof] Tombé 2 fois sur 11 sujets (2020-21 ord., 2022-23 ratt.), toujours en **exercice 1, sur 4 points**, avec la même loi $(1-p)^2,\ 2p(1-p),\ p^2$. C'est le cadeau du sujet : à faire en premier, en 10 minutes.

```etapes
Loi :: écrire les deux conditions (positivité et somme égale à 1), chacune avec sa justification
Espérance :: poser le calcul $\sum x_ip_i$ en entier, puis simplifier
Variance :: König $E(X^2)-E(X)^2$, avec $E(X^2)$ calculé à part
Transformée :: $E(aX+b)=aE(X)+b$ et $V(aX+b)=a^2V(X)$, formules citées avant de remplacer
```

> [!astuce] Reconnaître $\mathcal B(2,p)$ te donne un contrôle gratuit : $E=2p$ et $V=2p(1-p)$. Si ton calcul ne donne pas ça, l'erreur est dans ton tableau.

> [!attention] Ce qui coûte des points : oublier la positivité (on ne vérifie que la somme), et le signe de $a$ gardé dans la variance.

## Flashcards

```cartes
{vad@7} Deux conditions pour qu'une suite $(p_i)$ soit une loi :: $p_i\ge0$ et $\sum p_i=1$
{vad@8} $E(aX+b)$ et $V(aX+b)$ :: $aE(X)+b$ et $a^2V(X)$
{vad@9} Formule de König :: $V(X)=E(X^2)-E(X)^2$
```

## Réponses courtes

```exercice
? {vad} Avec la loi $(1-p)^2,\ 2p(1-p),\ p^2$ et $p=0{,}3$ : calcule $E(-3X+1)$.
reponse: -0.8 ~0.001
= $1-6p=1-1{,}8=-0{,}8$.
? {vad} Même loi, $p=0{,}3$ : calcule $V(-3X+1)$.
reponse: 3.78 ~0.001
= $18p(1-p)=18\times0{,}3\times0{,}7=3{,}78$.
? {vad} TD 1 : $X(a)=X(b)=X(c)=X(d)=-1$, $X(e)=0$ avec $P(\{a,b\})=2/5$, $P(\{c,d\})=1/5$, $P(\{e\})=2/5$. Donne $P(X=-1)$ en décimal.
reponse: 0.6 ~0.001
= $2/5+1/5=3/5=0{,}6$.
```

## QCM du chapitre

```qcm
? {vad} $V(-3X+1)$ vaut :
- $-3V(X)+1$
- $9V(X)+1$
+ $9V(X)$
- $-3V(X)$
= $V(aX+b)=a^2V(X)$.

? {vad} Pour montrer qu'une suite $(p_i)$ est une loi de probabilité, on vérifie…
- seulement $\sum p_i=1$
+ $p_i\ge0$ et $\sum p_i=1$
- $E(X)$ existe
- que $F$ est continue
= Positivité (donc $\le1$) et somme égale à 1.

? {vad} $P(X=k)=ck$ pour $k\in\{1,2,3,4\}$. Que vaut $c$ ?
+ $\frac1{10}$
- $\frac14$
- $\frac1{4}\cdot\frac1{10}$
- $10$
= $c(1+2+3+4)=1$.

? {vad} Avec cette loi, $E(X)$ ?
- $2{,}5$
+ $3$
- $\frac{10}4$
- $1$
= $\frac{1+4+9+16}{10}$.

? {vad} Avec cette loi, $V(X)$ ?
- $10$
- $\frac{5}4$
+ $1$
- $7$
= $E(X^2)=10$, donc $10-3^2$.

? {vad} $V(X)=1$. Que vaut $V(2X-5)$ ?
- $-1$
- $2$
- $-3$
+ $4$
= $V(aX+b)=a^2V(X)$ : la constante disparaît.

? {vad} $X\sim\mathcal B(2,\frac13)$. Que vaut $F(1)$ ?
+ $\frac89$
- $\frac49$
- $\frac13$
- $1$
= $F(1)=P(X\le1)=\frac49+\frac49$.

? {vad} Pour la loi $(1-p)^2,\ 2p(1-p),\ p^2$, que vaut $P(X\ge1)$ ?
- $p^2$
+ $1-(1-p)^2$
- $2p(1-p)$
- $1-p^2$
= Complémentaire de $X=0$.
```

## Pour viser 18+

```exercice
? {vad} $P(X=k)=c\,k$ pour $k\in\{1,2,3,4\}$. Quelle valeur de $c$ fait de cette suite une loi ?
reponse: 0.1 ~0.001
= $c(1+2+3+4)=10c=1$ donc $c=\frac1{10}$, et chaque $p_k=\frac k{10}\ge0$.
? {vad} Même loi ($c=\frac1{10}$). Calcule $E(X)$.
reponse: 3 ~0.001
= $E(X)=\frac{1^2+2^2+3^2+4^2}{10}=\frac{30}{10}=3$.
? {vad} Même loi. Calcule $V(-2X+5)$.
reponse: 4 ~0.001
= $E(X^2)=\frac{1+8+27+64}{10}=10$, $V(X)=10-9=1$, puis $V(-2X+5)=(-2)^2\times1=4$.
? {vad} Loi $(1-p)^2,\ 2p(1-p),\ p^2$ : pour quelle valeur de $p$ a-t-on $E(X)=0{,}8$ ?
reponse: 0.4 ~0.001
= $E(X)=2p=0{,}8$ donc $p=0{,}4$.
```
