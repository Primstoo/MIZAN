---
id: polynomes-division
titre: Polynômes · degré, Taylor, division euclidienne et Hörner
seance: Chapitre 2 · 2.1 à 2.3.2 · TD 2 (exercices 1 à 6)
importance: 5
---

## Avant de commencer

Il faut savoir dériver $X^n$ et faire une division posée entre entiers.

```exercice Vérifie ton prérequis
? Dérivée seconde de $X^3$ évaluée en $X = 1$ ?
reponse: 6
= $(X^3)'' = 6X$, qui vaut 6 en 1.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « division posée de l'école primaire ».** On divise le terme de plus haut degré, on multiplie, on soustrait, et on recommence tant que le reste a un degré trop grand.

> [!piege] Oublier les termes absents. Pour diviser $X^4 + 3X^3 - 6X^2 + 4$, écris le $0 \cdot X$ : sinon les colonnes se décalent, surtout dans le tableau de Hörner.

À la fin, tu sais faire une division euclidienne, une division suivant les puissances croissantes, un tableau de Hörner, et utiliser la formule de Taylor.

## Idée 1 · Degré et dérivées

Le degré $d^\circ P$ est la plus grande puissance de coefficient non nul. Règles : $d^\circ(PQ) = d^\circ P + d^\circ Q$ et $d^\circ(P + Q) \le \max(d^\circ P, d^\circ Q)$.

**Formule de Mac-Laurin** (en 0) et **de Taylor** (en $a$), pour $P$ de degré $n$ :

$$P(X) = \sum_{k=0}^{n} \frac{P^{(k)}(a)}{k!}(X - a)^k$$

**Exemple (TD 2, ex. 4).** $P = X^3 + 5X^2 + 10X + 10$. Mac-Laurin : le coefficient de $X^k$ vaut $\frac{P^{(k)}(0)}{k!}$, donc $P(0) = 10$, $P'(0) = 10$, $P''(0) = 2 \times 5 = 10$, $P'''(0) = 6$.

## Idée 2 · La division euclidienne

Pour $A$ et $B \ne 0$, il existe un unique couple $(Q, R)$ tel que $A = BQ + R$ avec $d^\circ R < d^\circ B$.

```etapes TD 2, ex. 2.3 : $A = X^4 + 3X^3 - 6X^2 + 0X + 4$ par $B = X^2 - 2$
Premier terme :: $X^4 \div X^2 = X^2$ ; on retire $X^2 B = X^4 - 2X^2$ ; reste $3X^3 - 4X^2 + 4$.
Deuxième terme :: $3X^3 \div X^2 = 3X$ ; on retire $3X^3 - 6X$ ; reste $-4X^2 + 6X + 4$.
Troisième terme :: $-4X^2 \div X^2 = -4$ ; on retire $-4X^2 + 8$ ; reste $6X - 4$.
Conclusion :: $Q = X^2 + 3X - 4$, $R = 6X - 4$ (degré 1 < 2).
```

Autres résultats de l'exercice 2 : $X^2 = (X+1)(X-1) + 1$ ; $2X^5 + 4X^4 - 1 = (2X^3 + 2X + 1)(X^2 + 2X - 1) - 5X^2$.

**Reste par $X - a$** : c'est $P(a)$. C'est ce qui résout l'exercice 1 : $P = (X^2 + 1)(aX + b)$, $P(1) = 2$ et $P(-1) = -6$ donnent $a = 2$, $b = -1$, donc $P = 2X^3 - X^2 + 2X - 1$.

## Idée 3 · Le tableau de Hörner

Il divise par $X - a$ très vite. On descend le premier coefficient, puis à chaque colonne : **multiplier par $a$ et ajouter**.

```grille Hörner de X³ + 5X² + 10X + 10 en a = −1 (orange = reste)
#cols: X³ X² X 1
#rows: coefficients ×(−1) somme
1 5 10 10
. −1 −4 −6
1 4 6 *4
```

Le dernier nombre est le reste $P(-1) = 4$ ; les autres donnent le quotient $X^2 + 4X + 6$. On recommence sur le quotient : restes successifs $4$, $3$, $2$, $1$, d'où

$$P = (X+1)^3 + 2(X+1)^2 + 3(X+1) + 4$$

et par Taylor : $P(-1) = 4$, $P'(-1) = 3$, $P''(-1) = 2 \times 2 = 4$, $P'''(-1) = 6$.

> [!retenir] Si les restes successifs de Hörner en $a$ sont $0, 0, \dots, 0$ puis non nul, le nombre de zéros est l'**ordre de multiplicité** de la racine $a$.

## Idée 4 · Division suivant les puissances croissantes

On range les polynômes par puissances **croissantes** et on divise jusqu'à l'ordre $k$ : $A = BQ + X^{k+1}R$ avec $d^\circ Q \le k$ (il faut $B(0) \ne 0$).

**TD 2, ex. 6.1.** $1 - X + 2X^2 - 3X^3$ par $1 + X - X^2$ à l'ordre 3 : $Q = 1 - 2X + 5X^2 - 10X^3$, reste $X^4(15 - 10X)$.

**Reste par un produit (ex. 3 et 5).** Le reste par $(X-a)^2$ est $R = P(a) + P'(a)(X - a)$. Avec $P(2) = P'(2) = P(-1) = 3$ et $X^3 - 3X^2 + 4 = (X-2)^2(X+1)$ : $R = X^2 - X + 1$.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD : chaque type d'exercice ci-dessous y figure. L'examen est fait d'exercices à rédiger. Le correcteur note la méthode ligne par ligne, un résultat juste sans justification rapporte peu. Questions types : division euclidienne de deux polynômes, tableau de Hörner, formule de Taylor en un point.

```etapes
Ordonner :: écrire les deux polynômes par puissances décroissantes, avec des zéros pour les termes absents
Diviser :: diviser le terme de plus haut degré, multiplier, soustraire, recommencer
S'arrêter :: quand le degré du reste est strictement inférieur à celui du diviseur
Vérifier :: $A = BQ + R$ en un point simple comme $X = 1$
```

> [!astuce] Pour diviser par $X - a$, Hörner donne le quotient et le reste $P(a)$ en une seule ligne. Ne pose pas une division complète quand le diviseur est de degré 1.

> [!attention] Ce qui coûte des points : un terme absent oublié qui décale toutes les colonnes, et une erreur de signe dans la soustraction.

## S'exercer

```exercice Exercices types
? Reste de la division de $X^2$ par $X + 1$ ?
reponse: 1
= $X^2 = (X+1)(X-1) + 1$.

? Reste de la division de $P = X^3 + 5X^2 + 10X + 10$ par $X + 1$ ?
reponse: 4
= C'est $P(-1) = -1 + 5 - 10 + 10 = 4$.

? Valeur de $P''(-1)$ pour ce même $P$ ?
reponse: 4
= Coefficient de $(X+1)^2$ égal à 2, donc $P''(-1) = 2 \times 2! = 4$.

? Degré de $(X^3 + 1)(X^2 - 4)$ ?
reponse: 5
= $3 + 2$.
```

## Flashcards

```cartes
Division euclidienne :: $A = BQ + R$, $d^\circ R < d^\circ B$.
Reste par $X - a$ :: $P(a)$.
Reste par $(X-a)^2$ :: $P(a) + P'(a)(X - a)$.
Taylor :: $P = \sum \frac{P^{(k)}(a)}{k!}(X - a)^k$.
Hörner :: multiplier par $a$, ajouter, colonne par colonne.
Puissances croissantes :: $A = BQ + X^{k+1}R$, il faut $B(0) \ne 0$.
Degré d'un produit :: somme des degrés.
```

## QCM du chapitre

```qcm
? Dans une division euclidienne, le reste vérifie…
+ $d^\circ R < d^\circ B$
- $d^\circ R = d^\circ B$
- $d^\circ R > d^\circ Q$
= Condition d'unicité.

? Le reste de la division de $P$ par $X - 3$ vaut…
- $P(-3)$
+ $P(3)$
- $P'(3)$
= Théorème du reste.

? Le degré de $(X^2 + 1)^3$ est…
- 5
+ 6
- 9
= $3 \times 2$.

? Dans Mac-Laurin, le coefficient de $X^k$ est…
+ $\frac{P^{(k)}(0)}{k!}$
- $P^{(k)}(0)$
- $k!\,P^{(k)}(0)$
= Formule de Taylor en 0.

? Le tableau de Hörner sert à diviser par…
- $X^2 + 1$
+ $X - a$
- n'importe quel polynôme
= Division par un binôme de degré 1.

? Dans Hörner, à chaque colonne, on…
+ multiplie par $a$ puis on ajoute
- ajoute $a$ puis on multiplie
- divise par $a$
= Règle du tableau.

? La division suivant les puissances croissantes exige…
- $d^\circ B = 1$
+ $B(0) \ne 0$
- $A(0) = 0$
= Le terme constant de B sert de pivot.

? Si $P = (X+1)^3 + 2(X+1)^2 + 3(X+1) + 4$, alors $P'(-1)$ vaut…
- 4
+ 3
- 6
= Coefficient de $(X+1)$.

? Le reste de la division par $(X - a)(X - b)$ a un degré…
+ au plus 1
- égal à 2
- au moins 2
= Inférieur au degré du diviseur.

? Trois restes nuls successifs dans Hörner en $a$ signifient que $a$ est…
- racine simple
- racine double
+ racine d'ordre au moins 3
= Chaque zéro ajoute un facteur $X - a$.
```
