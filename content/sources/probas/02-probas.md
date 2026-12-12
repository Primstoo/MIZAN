---
id: probas
titre: Probabilité, conditionnelle, Bayes
seance: A · Bases de probabilité
importance: 2
---

```html
<p class="small muted">Source : TD 2, 4 · cours chapitre 1</p>
<p>Une <b>expérience aléatoire</b> a des résultats imprévisibles. L'ensemble de tous les résultats est l'<b>univers</b> $\Omega$. Un <b>événement</b> est une partie de $\Omega$.</p>
<div class="box"><b>Règles de base</b> (à savoir réciter) :
<ul><li>$0\le P(A)\le 1$, $P(\Omega)=1$, $P(\emptyset)=0$</li>
<li>$P(\bar A)=1-P(A)$</li>
<li>$P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ; si $A\cap B=\emptyset$ (incompatibles), $P(A\cup B)=P(A)+P(B)$</li>
<li>Si $A\subset B$ : $P(A)\le P(B)$ et $P(B\setminus A)=P(B)-P(A)$</li></ul>
« ET » se traduit par un produit (si indépendance ou en conditionnant), « OU » exclusif par une somme.</div>
<h4>Probabilité conditionnelle</h4>
<p>Si $P(B)\neq0$, la probabilité de $A$ <b>sachant</b> que $B$ est réalisé :</p>
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}\qquad\text{donc}\qquad P(A\cap B)=P(B)\,P(A\mid B).$$
<h4>Probabilités totales et Bayes</h4>
<p>Si $A_1,\dots,A_n$ forment un <b>système complet</b> (ils sont disjoints et leur réunion vaut $\Omega$) :</p>
$$P(B)=\sum_{j=1}^n P(A_j)\,P(B\mid A_j)\qquad\qquad P(A_i\mid B)=\frac{P(A_i)\,P(B\mid A_i)}{\sum_{j=1}^n P(A_j)\,P(B\mid A_j)}.$$
<h4>Exemple (cours, 3 urnes)</h4>
<p>On choisit une urne au hasard parmi 3, puis une boule. Si $P(\text{rouge}\mid U_1)=\tfrac12$, $P(\text{rouge}\mid U_2)=\tfrac14$, $P(\text{rouge}\mid U_3)=0$, alors $P(\text{rouge})=\tfrac13(\tfrac12+\tfrac14+0)=\tfrac14$ et $P(U_1\mid\text{rouge})=\dfrac{\frac13\cdot\frac12}{\frac14}=\tfrac23$.</p>
<div class="box trap"><b>Piège.</b> $P(A\mid B)\neq P(B\mid A)$ en général. Bayes sert justement à « retourner » le conditionnement.</div>
```

## Niveau examen · Bayes rédigé comme le correcteur l'attend

**Exemple.** Une maladie touche 2 % d'une population. Un test est positif chez 95 % des malades et chez 3 % des non-malades. On teste une personne au hasard ; le test est positif. Quelle est la probabilité qu'elle soit malade ?

```etapes Rédaction en quatre temps
Nommer :: $M$ = « malade », $T$ = « test positif ». Données : $P(M)=0{,}02$, $P(T\mid M)=0{,}95$, $P(T\mid\overline M)=0{,}03$.
Système complet :: $\{M,\overline M\}$ est un système complet d'événements (on l'écrit, c'est un point du barème).
Probabilités totales :: $P(T)=P(T\mid M)P(M)+P(T\mid\overline M)P(\overline M)=0{,}019+0{,}0294=0{,}0484$.
Bayes :: $P(M\mid T)=\dfrac{P(T\mid M)P(M)}{P(T)}=\dfrac{0{,}019}{0{,}0484}\approx0{,}393$.
```

Moins de 40 % : un test « fiable à 95 % » se trompe souvent quand la maladie est rare, parce que les 3 % de faux positifs portent sur 98 % de la population. Savoir commenter ce résultat en une phrase vaut souvent le dernier point de la question.

> [!piege] Confondre $P(T\mid M)$ (donnée de l'énoncé) et $P(M\mid T)$ (ce qu'on cherche). Écris toujours les données sous la forme « $P(\cdot\mid\cdot)=\dots$ » avant de calculer.

> [!retenir] $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ; $P(A\cap B)=P(A\mid B)P(B)$ ; la formule des probabilités totales exige un **système complet** (événements deux à deux incompatibles dont la réunion est $\Omega$).

```exercice Entraînement niveau examen
? {probas} Même test : calcule $P(\overline M\mid \overline T)$, la probabilité d'être sain quand le test est négatif (4 chiffres).
reponse: 0.9989 ~0.0005
= $P(\overline T)=1-0{,}0484=0{,}9516$ ; $P(\overline T\cap\overline M)=0{,}97\times0{,}98=0{,}9506$ ; quotient $\approx0{,}9989$.
```

## Ce qui tombe à l'examen

> [!prof] Les 11 sujets de la FSABM (2016 à 2024) ne posent presque pas de question à part sur ce chapitre : il sert d'outil dans les exercices sur les lois. Il doit donc être rapide et sûr, pour garder ton temps pour les questions qui rapportent le plus. Usage type : une probabilité conditionnelle ou la formule de Bayes dans un exercice en plusieurs étapes.

```etapes
Nommer les événements :: une lettre par événement, définie en une phrase
Système complet :: vérifier que les cas sont disjoints et couvrent tout
Probabilités totales :: $P(B) = \sum_i P(B \mid A_i)\, P(A_i)$
Bayes :: $P(A_i \mid B) = \frac{P(B \mid A_i)\, P(A_i)}{P(B)}$
```

> [!astuce] Dessine un arbre pondéré : les probabilités totales se lisent en suivant les branches, et Bayes revient à diviser une branche par la somme des branches qui mènent à $B$.

> [!attention] Ce qui coûte des points : confondre $P(A \mid B)$ et $P(B \mid A)$, et des événements jamais définis.

## Flashcards

```cartes
{probas@0} $P(\bar A)$ ? :: $1-P(A)$
{probas@1} $P(A\cup B)$ ? :: $P(A)+P(B)-P(A\cap B)$
{probas@2} Définition de $P(A\mid B)$ :: $\dfrac{P(A\cap B)}{P(B)}$, avec $P(B)\neq0$
{probas@3} Formule de Bayes :: $P(A_i\mid B)=\dfrac{P(A_i)P(B\mid A_i)}{\sum_j P(A_j)P(B\mid A_j)}$
```

## Réponses courtes

```exercice
? {probas} Même données. Calcule $P(A\cup B)$.
reponse: 0.7 ~0.001
= $0{,}5+0{,}4-0{,}2=0{,}7$.
? {probas} Tournoi du TD 3 : chaque partie est gagnée par A avec probabilité 1/2. Probabilité que la finale s'arrête en 2 parties (AA ou BB) ?
reponse: 0.5 ~0.001
= $P(AA)+P(BB)=\frac14+\frac14=\frac12$.
```

## QCM du chapitre

```qcm
? {probas} $P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\cap B)=0{,}2$. Que vaut $P(A\mid B)$ ?
- 0,4
+ 0,5
- 0,8
- 0,2
= $0{,}2/0{,}4=0{,}5$.

? {probas} La formule de Bayes sert à calculer…
- $P(B)$ à partir des $P(A_j)$
+ $P(A_i\mid B)$ quand on connaît les $P(B\mid A_j)$
- $P(A\cap B)$ pour des événements indépendants
- le nombre de cas favorables
= Bayes retourne le conditionnement : on connaît $P(B\mid A_j)$, on veut $P(A_i\mid B)$.

? {probas} Avec $P(M)=0{,}02$, $P(T\mid M)=0{,}95$ et $P(T\mid\overline M)=0{,}03$, que vaut $P(T)$ ?
+ $0{,}0484$
- $0{,}95$
- $0{,}0494$
- $0{,}019$
= Probabilités totales : $0{,}95\times0{,}02+0{,}03\times0{,}98$.

? {probas} Avec les mêmes données, $P(M\mid T)$ vaut environ :
- $0{,}95$
+ $0{,}39$
- $0{,}02$
- $0{,}61$
= Bayes : $\frac{0{,}019}{0{,}0484}$.

? {probas} Que faut-il écrire avant d'appliquer la formule des probabilités totales ?
- Que les événements sont indépendants
- Que $P(T)>\frac12$
+ Que les événements forment un système complet
- Que l'univers est fini
= C'est l'hypothèse de la formule, et un point du barème.

? {probas} $P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\cap B)=0{,}2$. $P(A\cup B)$ ?
- $0{,}9$
- $0{,}2$
- $0{,}1$
+ $0{,}7$
= $0{,}5+0{,}4-0{,}2$.

? {probas} Avec les mêmes valeurs, $P(A\mid B)$ ?
+ $0{,}5$
- $0{,}4$
- $0{,}2$
- $0{,}08$
= $\frac{P(A\cap B)}{P(B)}=\frac{0{,}2}{0{,}4}$.
```
