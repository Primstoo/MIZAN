---
id: autresdiscretes
titre: Binomiale négative, hypergéométrique, différences
seance: D · Lois usuelles discrètes
importance: 2
---

```html
<p class="small muted">Source : Examen 2020-21 ord. (8 pts)</p>
<h4>Binomiale négative $\mathcal{BN}(n,p)$</h4>
<p>Épreuves indépendantes jusqu'à obtenir <b>$n$ succès</b>. $Y$ = nombre d'épreuves. $\{Y=y\}$ : $n-1$ succès parmi les $y-1$ premières, puis un succès.</p>
$$P(Y=y)=C_{y-1}^{n-1}p^n(1-p)^{y-n},\ y\ge n,\qquad E(Y)=\frac np,\ V(Y)=\frac{n(1-p)}{p^2}.$$
<p>C'est une somme de $n$ géométriques indépendantes.</p>
<h4>Hypergéométrique $\mathcal H(N,n,N_A)$</h4>
<p>$n$ tirages <b>sans remise</b> dans $N$ objets dont $N_A$ de type A. $X$ = nombre d'objets A tirés.</p>
$$P(X=k)=\frac{C_{N_A}^k\,C_{N-N_A}^{n-k}}{C_N^n},\qquad \max\{0,\,n-(N-N_A)\}\le k\le\min\{n,\,N_A\},\qquad E(X)=n\frac{N_A}N.$$
<h3>Exercice d'examen : les représentants</h3>
<p>On choisit $n$ étudiants parmi $N$, dont $N_1$ garçons. $X$ = nombre de garçons choisis.</p>
<ol class="steps"><li>Choix simultané, sans remise : $X\sim\mathcal H(N,n,N_1)$.</li>
<li>$k\le n$ et $k\le N_1$ ; il y a $n-k$ filles, donc $n-k\le N-N_1$. D'où $m=\max\{0,\,n-(N-N_1)\}$ et $M=\min\{n,\,N_1\}$.</li>
<li>$P(X=k)=\dfrac{C_{N_1}^kC_{N-N_1}^{n-k}}{C_N^n}$ pour $m\le k\le M$.</li></ol>
<h4>Les différences demandées</h4>
<div class="tablewrap"><table class="t"><tr><th>Paire</th><th>Ce qui est fixé</th><th>Ce qui est aléatoire</th></tr>
<tr><td>Binomiale / binomiale négative</td><td>Binomiale : le nombre d'épreuves $n$. BN : le nombre de succès $n$.</td><td>Binomiale : le nombre de succès. BN : le nombre d'épreuves.</td></tr>
<tr><td>Géométrique / binomiale négative</td><td colspan="2">La géométrique est le cas $n=1$ de la BN (attente du <b>premier</b> succès, au lieu du $n$-ième).</td></tr>
<tr><td>Binomiale / hypergéométrique</td><td colspan="2">Binomiale : tirages <b>avec remise</b>, indépendants, $p$ constant. Hypergéométrique : <b>sans remise</b>, tirages dépendants. Avec remise, $\mathcal H$ devient $\mathcal B(n,\frac{N_A}N)$.</td></tr></table></div>
<div class="box trap">Le poly dit que les indicatrices $X_i$ de l'hypergéométrique sont « indépendantes » : c'est inexact (sans remise, elles sont dépendantes). Le calcul de $E(X)$ reste juste, car la linéarité de l'espérance n'a pas besoin d'indépendance. Ne recopie pas cette phrase.</div>
```

## Niveau examen · la loi hypergéométrique bien comprise

**Cadre.** Une population de $N$ objets contient $m$ « succès ». On tire $n$ objets **sans remise** (ou d'un seul coup). $X$ = nombre de succès tirés.
$$P(X=k)=\frac{\binom mk\binom{N-m}{n-k}}{\binom Nn}.$$

**Moments.** Avec $p=\frac mN$ :
$$E(X)=np,\qquad V(X)=np(1-p)\,\frac{N-n}{N-1}.$$
L'espérance est la même qu'en binomiale ; la variance est **plus petite**, d'un facteur $\frac{N-n}{N-1}$ (le facteur d'exhaustivité). Sans remise, on ne peut pas retirer deux fois la même pièce : les résultats sont moins dispersés.

**Exemple.** Lot de 20 pièces dont 6 défectueuses ; on en contrôle 5.
- $P(X=0)=\frac{\binom{14}5}{\binom{20}5}=\frac{2002}{15504}\approx0{,}129$.
- $E(X)=5\times0{,}3=1{,}5$.
- $V(X)=5\times0{,}3\times0{,}7\times\frac{15}{19}\approx0{,}829$, contre $1{,}05$ en binomiale.

**Preuve de $E(X)=np$ sans calcul.** On numérote les tirages et on pose $X_i=1$ si le $i$-ème objet tiré est un succès. Par symétrie, chaque $X_i$ suit $\mathcal B\left(\frac mN\right)$ (le $i$-ème objet a la même chance que le premier d'être un succès). Par linéarité, $E(X)=n\frac mN$. Les $X_i$ ne sont pas indépendantes : c'est pourquoi la variance diffère.

> [!retenir] Si $N$ est grand devant $n$ (en pratique $n\le\frac N{10}$), le facteur $\frac{N-n}{N-1}$ est proche de 1 et l'hypergéométrique s'approche par $\mathcal B(n,\frac mN)$.

```exercice Entraînement niveau examen
? {autresdiscretes} Lot de 20 pièces dont 6 défectueuses, on en contrôle 5 sans remise. Calcule $V(X)$ (3 chiffres).
reponse: 0.829 ~0.002
= $5\times0{,}3\times0{,}7\times\frac{15}{19}$.
? {autresdiscretes} Même lot : calcule $P(X=0)$ (3 chiffres).
reponse: 0.129 ~0.002
= $\frac{\binom{14}5}{\binom{20}5}=\frac{2002}{15504}$.
```

## Ce qui tombe à l'examen

> [!prof] Tombé en 2020-21 ord. (8 points) : loi hypergéométrique du nombre de garçons choisis, valeurs extrêmes $m$ et $M$, $P(X=k)$, puis les différences entre binomiale, binomiale négative, géométrique et hypergéométrique.

```etapes
Reconnaître :: tirage sans remise dans une population à deux catégories
Bornes :: $M=\min(n,N_1)$ et $m=\max(0,\,n-N+N_1)$, chacune justifiée par une phrase
Loi :: $P(X=k)=\frac{C_{N_1}^k\,C_{N-N_1}^{n-k}}{C_N^n}$
Différences :: ce qui est fixé et ce qui est compté (succès ou épreuves), avec ou sans remise
```

> [!astuce] Une phrase par loi suffit pour la question des différences : « binomiale : on compte les succès en $n$ épreuves fixées » ; « binomiale négative : on compte les épreuves pour $r$ succès » ; « géométrique : cas $r=1$ » ; « hypergéométrique : comme la binomiale mais sans remise ».

## Flashcards

```cartes
{autresdiscretes@42} Binomiale négative : $P(Y=y)$ :: $C_{y-1}^{n-1}p^n(1-p)^{y-n}$, $y\ge n$
{autresdiscretes@43} Hypergéométrique : $P(X=k)$ :: $\frac{C_{N_A}^kC_{N-N_A}^{n-k}}{C_N^n}$
{autresdiscretes@44} Hypergéométrique : bornes de $k$ :: $\max\{0,n-(N-N_A)\}\le k\le\min\{n,N_A\}$
```

## Réponses courtes

```exercice
? {autresdiscretes} $N=10$, $N_1=4$ garçons, $n=8$ choisis. Valeur minimale $m$ du nombre de garçons ?
reponse: 2 ~0
= $\max(0,8-6)=2$.
? {autresdiscretes} Même situation. Valeur maximale $M$ ?
reponse: 4 ~0
= $\min(8,4)=4$.
? {autresdiscretes} $\mathcal{BN}(10,\frac13)$ : $E(Y)$ ?
reponse: 30 ~0
= $n/p$.
```

## QCM du chapitre

```qcm
? {autresdiscretes} Laquelle fixe le nombre de succès et rend aléatoire le nombre d'épreuves ?
- Binomiale
+ Binomiale négative
- Hypergéométrique
= BN : on attend le $n$-ième succès.

? {autresdiscretes} Lot de 20 pièces dont 6 défectueuses, 5 contrôlées sans remise. $E(X)$ ?
+ $1{,}5$
- $1{,}2$
- $3$
- $0{,}3$
= $n\frac mN=5\times\frac6{20}$.

? {autresdiscretes} Comparée à la binomiale de mêmes $n$ et $p$, la variance hypergéométrique est :
- plus grande
+ plus petite
- égale
- parfois négative
= Facteur $\frac{N-n}{N-1}<1$.

? {autresdiscretes} Quel est le facteur d'exhaustivité ?
- $\frac nN$
- $\frac{N-1}{N-n}$
+ $\frac{N-n}{N-1}$
- $\frac mN$
= Il corrige la variance binomiale pour un tirage sans remise.

? {autresdiscretes} Même lot : $P(X=0)$ vaut :
- $0{,}7^5$
- $\frac{\binom65}{\binom{20}5}$
- $\frac{14}{20}$
+ $\frac{\binom{14}5}{\binom{20}5}$
= On choisit les 5 pièces parmi les 14 bonnes.

? {autresdiscretes} Quand peut-on remplacer l'hypergéométrique par une binomiale ?
+ Quand $N$ est grand devant $n$
- Quand on tire presque toute la population
- Quand $m=N$
- Jamais
= Le facteur d'exhaustivité tend alors vers 1.
```
