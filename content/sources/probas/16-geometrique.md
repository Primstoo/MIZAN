---
id: geometrique
titre: Loi géométrique (de Pascal)
seance: D · Lois usuelles discrètes
importance: 3
---

```html
<p class="small muted">Source : Examens 2021-22 ratt. et 2022-23 ord. (5 pts)</p>
<p>On répète des épreuves <b>indépendantes</b> de probabilité de succès $p$ <b>jusqu'au premier succès</b>. $X$ = nombre d'épreuves nécessaires (succès compris).</p>
$$P(X=k)=p\,(1-p)^{k-1},\ k\in\mathbb N^*,\qquad E(X)=\frac1p,\qquad V(X)=\frac{1-p}{p^2}.$$
<p>$\{X=k\}$ = $k-1$ échecs puis un succès : $\underbrace{\bar A\cdots\bar A}_{k-1}A$.</p>
<p>Formule utile : $P(X>k)=(1-p)^k$ (les $k$ premiers essais sont des échecs), donc $P(X\le k)=1-(1-p)^k$.</p>
<h3>L'exercice des cartes (examen)</h3>
<p>$n$ cartes numérotées de 1 à $n$, tirages <b>avec remise</b> jusqu'à obtenir la carte $n$.</p>
<ol class="steps">
<li>Chaque tirage est une épreuve de Bernoulli indépendante, succès = « tirer la carte $n$ », $p=\frac1n$. Donc $X\sim\mathcal G(\frac1n)$.</li>
<li>$P(X=k)=\frac1n\left(1-\frac1n\right)^{k-1}=\dfrac{(n-1)^{k-1}}{n^k}$, $k\ge1$.</li>
<li>$P(X\le50)=1-P(X>50)=1-\left(1-\frac1n\right)^{50}$. Pour $n=100$ : $1-0{,}99^{50}\approx0{,}395$.</li></ol>
<p>Version du cours : $P(X=21)=\frac{99^{20}}{100^{21}}\approx0{,}0082$ ; $P(X\le60)=1-0{,}99^{60}\approx0{,}453$.</p>
<div class="box prof">Si tu préfères la somme : $P(X>50)=\sum_{k\ge51}p(1-p)^{k-1}=p(1-p)^{50}\cdot\frac1{1-(1-p)}=(1-p)^{50}$. C'est la démarche du poly ; montre-la pour avoir tous les points.</div>
```

## Niveau examen · les tirages jusqu'au premier succès

**Exemple.** On tire une carte avec remise dans un jeu de 32 jusqu'à obtenir un cœur ($p=\frac14$). $X$ = rang du premier cœur.

1. *Loi* : $P(X=k)=\left(\frac34\right)^{k-1}\frac14$ pour $k\ge1$ ($k-1$ échecs puis un succès, tirages **indépendants**).
2. *Vérifier que c'est une loi* : $\sum_{k\ge1}\frac14\left(\frac34\right)^{k-1}=\frac14\cdot\frac1{1-\frac34}=1$.
3. *Queue* : $P(X>k)=\left(\frac34\right)^k$ (les $k$ premiers tirages sont des échecs). $P(X>3)=\frac{27}{64}$.
4. *Moments* : $E(X)=\frac1p=4$ tirages en moyenne, $V(X)=\frac{1-p}{p^2}=12$.
5. *Sans mémoire* : $P(X>5\mid X>2)=\frac{P(X>5)}{P(X>2)}=\left(\frac34\right)^3=P(X>3)$. Avoir déjà raté 2 fois ne rapproche pas du succès.

**Preuve de $E(X)=\frac1p$.** On dérive la série géométrique $\sum_{k\ge0}x^k=\frac1{1-x}$ : $\sum_{k\ge1}kx^{k-1}=\frac1{(1-x)^2}$. Avec $x=1-p$ : $E(X)=p\sum kq^{k-1}=\frac p{p^2}=\frac1p$.

> [!piege] Deux conventions existent : rang du premier succès ($k\ge1$, $E=\frac1p$) ou nombre d'échecs avant le succès ($k\ge0$, $E=\frac{1-p}p$). Recopie celle de l'énoncé avant tout calcul.

> [!astuce] $P(X>k)=q^k$ est la formule la plus utile de la loi géométrique : elle donne en une ligne la répartition, l'absence de mémoire et le minimum de plusieurs géométriques.

```exercice Entraînement niveau examen
? {geometrique} Tirages avec remise, $p=\frac14$. Calcule $P(X>3)$ (4 chiffres).
reponse: 0.4219 ~0.0005
= $\left(\frac34\right)^3=\frac{27}{64}$.
? {geometrique} Même loi : calcule $V(X)$.
reponse: 12 ~0.001
= $\frac{1-p}{p^2}=\frac{3/4}{1/16}$.
```

## Ce qui tombe à l'examen

> [!prof] Les cartes tirées avec remise jusqu'à la carte $n$ : 2021-22 ratt. et 2022-23 ord. (5 points). Loi géométrique $\mathcal G(\frac1n)$, puis $P(X\le50)$ avec $n=100$.

```etapes
Justifier :: tirages indépendants (remise) et même probabilité $\frac1n$
Loi :: $k-1$ échecs puis un succès, $P(X=k)=(1-\frac1n)^{k-1}\frac1n$
Probabilité cumulée :: passer par le complémentaire $P(X>50)=(1-\frac1n)^{50}$
Application :: $1-0{,}99^{50}\approx0{,}395$
```

> [!astuce] $P(X>k)=(1-p)^k$ se lit directement : « les $k$ premiers tirages sont ratés ». Tu évites une somme de 50 termes.

## Flashcards

```cartes
{geometrique@40} Géométrique $\mathcal G(p)$ : $P(X=k)$, $E$, $V$ :: $p(1-p)^{k-1}$, $\frac1p$, $\frac{1-p}{p^2}$
{geometrique@41} Géométrique : $P(X>k)$ :: $(1-p)^k$
```

## Réponses courtes

```exercice
? {geometrique} Cartes, $n=100$. $P(X\le50)$ à 3 décimales ?
reponse: 0.39499393286246365 ~0.002
= $1-0{,}99^{50}\approx0{,}395$.
? {geometrique} $X\sim\mathcal G(0{,}2)$. $E(X)$ ?
reponse: 5 ~0
= $1/p$.
? {geometrique} $X\sim\mathcal G(0{,}5)$. $P(X=3)$ ?
reponse: 0.125 ~0.001
= $0{,}5\times0{,}5^2$.
```

## QCM du chapitre

```qcm
? {geometrique} Les tirages des cartes se font avec remise. Pourquoi est-ce indispensable pour la loi géométrique ?
+ Pour que $p$ reste constant et les épreuves indépendantes
- Pour que $X$ prenne un nombre fini de valeurs
- Ce n'est pas indispensable, la loi reste la même
= Sans remise, la probabilité changerait à chaque tirage.

? {geometrique} Rang du premier cœur, tirages avec remise, $p=\frac14$. $E(X)$ ?
+ $4$
- $3$
- $\frac14$
- $12$
= $E(X)=\frac1p$.

? {geometrique} Même situation : $P(X>3)$ ?
- $\frac{9}{64}$
+ $\frac{27}{64}$
- $\frac{1}{64}$
- $\frac34$
= Trois échecs : $\left(\frac34\right)^3$.

? {geometrique} Même situation : $P(X>5\mid X>2)$ ?
- $P(X>5)$
- $P(X>2)$
+ $P(X>3)$
- $1$
= Absence de mémoire.

? {geometrique} Même situation : $V(X)$ ?
- $4$
- $\frac3{16}$
- $16$
+ $12$
= $\frac{1-p}{p^2}$.

? {geometrique} Pour prouver $E(X)=\frac1p$, on utilise :
+ la dérivée de la série géométrique
- le binôme de Newton
- une intégration par parties
- la formule de Stirling
= $\sum kx^{k-1}=\frac1{(1-x)^2}$.

? {geometrique} Si $X$ compte les échecs **avant** le premier succès, $E(X)$ vaut :
- $\frac1p$
+ $\frac{1-p}p$
- $\frac p{1-p}$
- $1-p$
= C'est la loi précédente décalée de 1.
```
