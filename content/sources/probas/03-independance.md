---
id: independance
titre: Indépendance d'événements
seance: A · Bases de probabilité
importance: 2
---

```html
<p class="small muted">Source : TD 2</p>
<div class="box">$A$ et $B$ sont <b>indépendants</b> $\iff P(A\cap B)=P(A)\,P(B)$.</div>
<p>Pour trois événements, on distingue :</p>
<ul><li><b>Deux à deux</b> : $P(A\cap B)=P(A)P(B)$, $P(A\cap C)=P(A)P(C)$, $P(B\cap C)=P(B)P(C)$.</li>
<li><b>Mutuellement</b> (dans leur ensemble) : les trois égalités <b>et</b> $P(A\cap B\cap C)=P(A)P(B)P(C)$.</li></ul>
<p>Deux à deux n'implique pas mutuellement. Contre-exemple du cours : deux pièces, $A$ = « 1<sup>re</sup> pile », $B$ = « 2<sup>e</sup> pile », $C$ = « une seule pile ». Chaque paire est indépendante ($1/4=1/2\times1/2$) mais $A\cap B\cap C=\emptyset$.</p>
<h4>Démonstration classique (TD 2-II) : si $A$, $B$ indépendants, alors $A$ et $\bar B$ aussi</h4>
<ol class="steps">
<li>$A=(A\cap B)\cup(A\cap\bar B)$, union disjointe, donc $P(A)=P(A\cap B)+P(A\cap\bar B)$.</li>
<li>$P(A\cap\bar B)=P(A)-P(A)P(B)=P(A)\,(1-P(B))=P(A)\,P(\bar B)$.</li>
<li>Même raisonnement pour $\bar A$ et $\bar B$ : $P(\bar A\cap\bar B)=1-P(A\cup B)=\dots=P(\bar A)P(\bar B)$.</li></ol>
<div class="box trap"><b>Piège.</b> Incompatibles ($A\cap B=\emptyset$) n'est pas indépendants. Si $P(A)>0$ et $P(B)>0$, deux événements incompatibles sont même forcément <b>dépendants</b> ($0\neq P(A)P(B)$).</div>
```

## Niveau examen · deux à deux ne veut pas dire mutuellement

**Le contre-exemple à connaître.** On lance deux pièces équilibrées. $A$ = « première pièce face », $B$ = « deuxième pièce face », $C$ = « les deux pièces donnent le même côté ».

- $P(A)=P(B)=P(C)=\frac12$.
- $P(A\cap B)=P(\{FF\})=\frac14=P(A)P(B)$, et de même $P(A\cap C)=P(\{FF\})=\frac14$, $P(B\cap C)=\frac14$ : **indépendants deux à deux**.
- Mais $P(A\cap B\cap C)=P(\{FF\})=\frac14\neq\frac18=P(A)P(B)P(C)$ : **pas mutuellement indépendants**.

**Incompatibles n'est pas indépendants.** Si $P(A)>0$, $P(B)>0$ et $A\cap B=\emptyset$, alors $P(A\cap B)=0\neq P(A)P(B)$ : deux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants.

**Preuve qui tombe : si $A$ et $B$ sont indépendants, $A$ et $\overline B$ aussi.**
$$P(A\cap\overline B)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\big(1-P(B)\big)=P(A)P(\overline B).$$

**Application : systèmes de composants.** Trois composants indépendants fonctionnent chacun avec probabilité 0,9. En **série** (tous doivent marcher) : $0{,}9^3=0{,}729$. En **parallèle** (un seul suffit) : $1-0{,}1^3=0{,}999$.

> [!retenir] Pour prouver l'indépendance mutuelle de trois événements, il faut **quatre** égalités : les trois paires et le triplet.

```exercice Entraînement niveau examen
? {independance} Quatre composants indépendants, fiabilité 0,8 chacun, montés en parallèle. Probabilité que le système fonctionne (4 chiffres) ?
reponse: 0.9984 ~0.0001
= $1-0{,}2^4=1-0{,}0016$.
```

## Ce qui tombe à l'examen

> [!prof] Les 11 sujets de la FSABM (2016 à 2024) ne posent presque pas de question à part sur ce chapitre : il sert d'outil dans les exercices sur les lois. Il doit donc être rapide et sûr, pour garder ton temps pour les questions qui rapportent le plus. Usage type : justifier un produit de probabilités, par exemple pour la loi du maximum de variables indépendantes.

```etapes
Définition :: $A$ et $B$ indépendants si $P(A \cap B) = P(A)\, P(B)$
Vérifier :: calculer les deux membres séparément
Plusieurs événements :: l'indépendance mutuelle demande l'égalité pour toutes les intersections
Rédiger :: écrire le mot « indépendants » au moment où tu fais le produit
```

> [!astuce] Le correcteur cherche le mot « indépendants » juste avant chaque produit : sans lui, le produit n'est pas justifié et la ligne perd ses points.

> [!attention] Ce qui coûte des points : confondre indépendants et incompatibles, et un produit fait sans citer l'indépendance.

## Flashcards

```cartes
{independance@4} $A$, $B$ indépendants $\iff$ ? :: $P(A\cap B)=P(A)P(B)$
```

## QCM du chapitre

```qcm
? {independance} $P(A)=0{,}3$, $P(B)=0{,}5$, $A$ et $B$ indépendants. $P(A\cap B)$ ?
- 0,8
+ 0,15
- 0,2
- 0
= Produit : $0{,}15$.

? {independance} $A$ et $B$ incompatibles, de probabilités non nulles. Sont-ils indépendants ?
- Oui toujours
+ Non, jamais
- Ça dépend
= $P(A\cap B)=0\neq P(A)P(B)>0$.

? {independance} Trois événements indépendants deux à deux sont-ils mutuellement indépendants ?
- Oui, d'après la définition
+ Pas forcément
- Oui, si $P(A)=P(B)=P(C)$
= Il faut en plus $P(A\cap B\cap C)=P(A)P(B)P(C)$.

? {independance} Deux pièces : $A$ = 1re face, $B$ = 2e face, $C$ = mêmes côtés. $P(A\cap B\cap C)$ ?
+ $\frac14$
- $\frac18$
- $\frac12$
- $0$
= $A\cap B\cap C=\{FF\}$.

? {independance} Ces trois événements sont :
- mutuellement indépendants
+ indépendants par paires seulement
- dépendants par paires
- incompatibles par paires
= Les paires vérifient le produit, le triplet non ($\frac14\neq\frac18$).

? {independance} $A$ et $B$ incompatibles avec $P(A)>0$ et $P(B)>0$. Sont-ils indépendants ?
- Oui, toujours
- Seulement si $P(A)=P(B)$
+ Non, jamais
- On ne peut pas savoir
= $P(A\cap B)=0$ alors que $P(A)P(B)>0$.

? {independance} Trois composants indépendants de fiabilité 0,9 **en série**. Fiabilité du système ?
- $0{,}999$
- $0{,}9$
- $0{,}271$
+ $0{,}729$
= Tous doivent fonctionner : $0{,}9^3$.

? {independance} Les mêmes composants **en parallèle** ?
+ $0{,}999$
- $0{,}729$
- $0{,}27$
- $0{,}9$
= Il suffit qu'un seul fonctionne : $1-0{,}1^3$.

? {independance} Combien d'égalités faut-il vérifier pour l'indépendance mutuelle de trois événements ?
- 3
+ 4
- 1
- 8
= Les trois paires et le triplet.
```
