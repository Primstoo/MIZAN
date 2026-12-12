---
id: binomiale
titre: Bernoulli, binomiale (et uniforme, Dirac)
seance: D · Lois usuelles discrètes
importance: 3
---

```html
<p class="small muted">Source : Base des exercices discrets</p>
<div class="tablewrap"><table class="t"><tr><th>Loi</th><th>Valeurs</th><th>$P(X=k)$</th><th>$E$</th><th>$V$</th></tr>
<tr><td>Dirac $\delta_a$</td><td>$a$</td><td>1</td><td>$a$</td><td>0</td></tr>
<tr><td>Uniforme sur $\{x_1..x_n\}$</td><td>$x_i$</td><td>$1/n$</td><td>$\bar x$</td><td>$\frac1n\sum x_i^2-\bar x^2$</td></tr>
<tr><td>Bernoulli $\mathcal B(p)$</td><td>0, 1</td><td>$P(X=1)=p$</td><td>$p$</td><td>$p(1-p)$</td></tr>
<tr><td>Binomiale $\mathcal B(n,p)$</td><td>$0..n$</td><td>$C_n^kp^k(1-p)^{n-k}$</td><td>$np$</td><td>$np(1-p)$</td></tr></table></div>
<p><b>Binomiale</b> = nombre de succès en $n$ épreuves <b>indépendantes</b> et identiques. On écrit $X=X_1+\dots+X_n$ (Bernoulli indépendantes), d'où $E=np$ et $V=np(1-p)$.</p>
<p><b>Somme</b> : si $X_1\sim\mathcal B(n_1,p)$ et $X_2\sim\mathcal B(n_2,p)$ indépendantes, $X_1+X_2\sim\mathcal B(n_1+n_2,p)$ (même $p$ obligatoire).</p>
<h4>Exemple du cours</h4>
<p>On lance un dé 100 fois, succès = « 3 ou 6 » ($p=1/3$). $X\sim\mathcal B(100,\frac13)$, $E(X)=\frac{100}3\approx33{,}3$, $V(X)=100\cdot\frac13\cdot\frac23\approx22{,}2$, $\sigma\approx4{,}71$.</p>
<div class="box trap"><b>Piège</b> (exercice du poly) : $P(X=1{,}5)=0$ pour une binomiale, car 1,5 n'est pas une valeur possible.</div>
```

## Niveau examen · reconnaître, justifier, calculer

**La justification complète** (le barème donne un point à chaque morceau) : « on répète $n$ fois, **de manière indépendante**, une même épreuve à **deux issues** dont le succès a la **même probabilité** $p$ ; $X$ compte le nombre de succès, donc $X\sim\mathcal B(n,p)$. »

**$E$ et $V$ sans calcul de série.** On écrit $X=X_1+\dots+X_n$ où $X_i\sim\mathcal B(p)$ vaut 1 si la $i$-ème épreuve est un succès.
- Linéarité : $E(X)=\sum E(X_i)=np$ (vrai même sans indépendance).
- Indépendance : $V(X)=\sum V(X_i)=np(1-p)$.

**Exemple chiffré.** Un QCM de 10 questions à 4 choix ($p=0{,}25$)… prenons $p=0{,}3$ pour une machine qui produit 30 % de pièces défectueuses, et un lot de 10 pièces tirées avec remise.
- $P(X=3)=\binom{10}3(0{,}3)^3(0{,}7)^7\approx0{,}2668$.
- $P(X\ge1)=1-0{,}7^{10}\approx0{,}9718$.
- $P(X\le2)\approx0{,}3828$.
- $E(X)=3$, $V(X)=2{,}1$.

**Le mode.** La valeur la plus probable est l'entier $k$ tel que $(n+1)p-1\le k\le(n+1)p$ ; ici $(n+1)p=3{,}3$ donc $k=3$.

> [!piege] Tirage **sans remise** dans un petit lot : ce n'est plus binomial (les tirages ne sont pas indépendants), c'est hypergéométrique. Le mot « remise » décide de la loi.

> [!astuce] Contrôle express : $P(X=k+1)/P(X=k)=\frac{n-k}{k+1}\cdot\frac p{1-p}$. Ce rapport permet de calculer toutes les probabilités de proche en proche sans recalculer les combinaisons.

```exercice Entraînement niveau examen
? {binomiale} $X\sim\mathcal B(10;0{,}3)$. Calcule $P(X\ge1)$ (4 chiffres).
reponse: 0.9718 ~0.0005
= $1-0{,}7^{10}$.
? {binomiale} $X\sim\mathcal B(10;0{,}3)$. Calcule $P(X=3)$ (4 chiffres).
reponse: 0.2668 ~0.0005
= $120\times0{,}027\times0{,}7^7$.
```

## Ce qui tombe à l'examen

> [!prof] Dans les sujets de la FSABM, la binomiale revient surtout sous la forme d'une « loi en $p$ » de type $B(2, p)$, puis d'une transformation affine $aX + b$.

```etapes
Reconnaître :: $n$ épreuves identiques et indépendantes, deux issues, $X$ compte les succès
Loi :: $P(X = k) = \binom{n}{k}\, p^k (1 - p)^{n - k}$ pour $k$ de 0 à $n$
Moments :: $E(X) = np$ et $V(X) = np(1 - p)$
Transformation affine :: $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^2 V(X)$
```

> [!astuce] Avant de conclure, vérifie que la somme des probabilités vaut 1. Pour $B(2, p)$ : $(1 - p)^2 + 2p(1 - p) + p^2 = 1$.

> [!attention] Ce qui coûte des points : écrire $V(aX + b) = aV(X)$, et oublier de citer l'indépendance des épreuves.

## Flashcards

```cartes
{binomiale@37} Binomiale $\mathcal B(n,p)$ : $P(X=k)$, $E$, $V$ :: $C_n^kp^k(1-p)^{n-k}$, $np$, $np(1-p)$
```

## Réponses courtes

```exercice
? {binomiale} $X\sim\mathcal B(20;0{,}1)$. $E(X)$ ?
reponse: 2 ~0
= $np$.
? {binomiale} $X\sim\mathcal B(20;0{,}1)$. $P(X=0)$ à 4 décimales ?
reponse: 0.12157665459056935 ~0.0005
= $0{,}9^{20}\approx0{,}1216$.
? {binomiale} $X\sim\mathcal B(20;0{,}1)$. $P(X=1{,}5)$ ?
reponse: 0 ~0
= Valeur impossible.
? {binomiale} $V(X)$ pour $\mathcal B(100,\frac13)$, à 2 décimales ?
reponse: 22.22222222222222 ~0.01
= $100\cdot\frac13\cdot\frac23=22{,}22$.
```


## QCM du chapitre

```qcm
? {binomiale} $X\sim\mathcal B(10;0{,}3)$. $P(X\ge1)$ vaut :
+ $1-0{,}7^{10}$
- $0{,}3^{10}$
- $1-0{,}3^{10}$
- $10\times0{,}3\times0{,}7^9$
= Complémentaire de « aucun succès ».

? {binomiale} Comment obtenir $V(X)=np(1-p)$ sans série ?
- Dériver $(1-p+pe^t)^n$ une seule fois
+ Écrire $X$ comme somme de $n$ Bernoulli indépendantes
- Utiliser $V(X)=E(X)^2$
- Appliquer la formule de Bayes
= Chaque Bernoulli a une variance $p(1-p)$ et les variances s'additionnent par indépendance.

? {binomiale} $X\sim\mathcal B(10;0{,}3)$. Valeur la plus probable ?
- 2
- 4
+ 3
- 3,3
= $(n+1)p=3{,}3$, donc $k=3$.

? {binomiale} On tire 5 pièces **sans remise** dans un lot de 20. Le nombre de défectueuses suit :
- une loi binomiale
- une loi de Poisson
- une loi géométrique
+ une loi hypergéométrique
= Sans remise, les tirages ne sont plus indépendants.

? {binomiale} Quel ingrédient de la justification est le plus souvent oublié ?
+ L'indépendance des répétitions
- Le nombre $n$ de répétitions
- La valeur de $p$
- Le nom de la loi
= Sans indépendance, la loi n'est pas binomiale.

? {binomiale} $X\sim\mathcal B(10;0{,}3)$. $E(X)$ et $V(X)$ ?
- $3$ et $3$
+ $3$ et $2{,}1$
- $3$ et $0{,}21$
- $0{,}3$ et $2{,}1$
= $np$ et $np(1-p)$.
```
