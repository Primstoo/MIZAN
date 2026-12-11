---
id: pgcd-factorisation
titre: Pgcd, Bézout, ppcm, racines et factorisation
seance: Chapitre 2 · 2.3.3 à 2.6 · TD 2 (exercices 7 et 8)
importance: 5
---

## Avant de commencer

Il faut savoir faire une division euclidienne de polynômes (chapitre précédent).

```exercice Vérifie ton prérequis
? Reste de la division de $X^3 - 1$ par $X - 1$ ?
reponse: 0
= $1^3 - 1 = 0$ : $X - 1$ divise $X^3 - 1$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « comme pour les entiers ».** Le pgcd de deux polynômes se trouve avec l'algorithme d'Euclide, exactement comme le pgcd de 84 et 36. Le **dernier reste non nul**, rendu unitaire, est le pgcd.

> [!piege] Confondre factorisation dans $\mathbb R[X]$ et dans $\mathbb C[X]$. $X^2 + 1$ est **irréductible dans $\mathbb R[X]$** mais se casse en $(X - i)(X + i)$ dans $\mathbb C[X]$.

À la fin, tu sais calculer un pgcd, trouver $U$ et $V$ de Bézout, un ppcm, et factoriser en irréductibles.

## Idée 1 · L'algorithme d'Euclide

```etapes TD 2, ex. 7 : $P = 2X^3 - 4X^2 - X + 2$, $Q = X^3 - 3X^2 + 3X - 2$
Première division :: $P = 2Q + (2X^2 - 7X + 6)$.
Deuxième division :: $Q = \left(\frac{X}{2} + \frac14\right)(2X^2 - 7X + 6) + \frac74(X - 2)$.
Troisième division :: $2X^2 - 7X + 6 = (X - 2)(2X - 3)$, reste nul.
Pgcd :: dernier reste non nul rendu unitaire : $P \wedge Q = X - 2$.
```

Vérification par factorisation : $P = (X - 2)(2X^2 - 1)$ et $Q = (X - 2)(X^2 - X + 1)$.

## Idée 2 · Bézout et ppcm

**Bézout** : il existe $U, V$ tels que $UP + VQ = P \wedge Q$. On les obtient en « remontant » les divisions d'Euclide.

**Exercice 7.2.** $U = -\frac{2X + 1}{7}$, $V = \frac{4X + 6}{7}$ (on vérifie en développant : $UP + VQ = X - 2$).

**Ppcm** : $P \vee Q = \frac{PQ}{P \wedge Q}$ à un facteur près, pris unitaire. Ici $P \vee Q = (X - 2)\left(X^2 - \frac12\right)(X^2 - X + 1)$.

**Premiers entre eux** : $P \wedge Q = 1$ (aucune racine commune dans $\mathbb C$).

## Idée 3 · Racines et multiplicité

$a$ est racine d'ordre $m$ de $P$ si $(X - a)^m$ divise $P$ mais pas $(X - a)^{m+1}$. Équivalent :

$$P(a) = P'(a) = \dots = P^{(m-1)}(a) = 0 \quad \text{et} \quad P^{(m)}(a) \ne 0$$

En pratique : Hörner en $a$ jusqu'à obtenir un reste non nul.

## Idée 4 · Irréductibles et factorisation

| Dans | Irréductibles |
|---|---|
| $\mathbb C[X]$ | les polynômes de degré 1 |
| $\mathbb R[X]$ | degré 1, et degré 2 avec $\Delta < 0$ |

```etapes TD 2, ex. 8
$X^6 - 1$ dans $\mathbb R[X]$ :: $(X^3 - 1)(X^3 + 1) = (X - 1)(X^2 + X + 1)(X + 1)(X^2 - X + 1)$.
$X^6 - 1$ dans $\mathbb C[X]$ :: les six racines sixièmes de l'unité $e^{ik\pi/3}$ : $(X-1)(X+1)(X-j)(X-\bar j)(X+j)(X+\bar j)$ avec $j = e^{2i\pi/3}$.
$Q = -X^8 + 2X^4 - 1$ :: $-(X^4 - 1)^2 = -(X - 1)^2(X + 1)^2(X^2 + 1)^2$ dans $\mathbb R[X]$, et $X^2 + 1 = (X - i)(X + i)$ dans $\mathbb C[X]$.
Pgcd et ppcm :: $P \wedge Q = (X - 1)(X + 1) = X^2 - 1$ ; $P \vee Q = (X-1)^2(X+1)^2(X^2+1)^2(X^2+X+1)(X^2-X+1)$.
```

> [!retenir] Pgcd = facteurs **communs** avec le **plus petit** exposant. Ppcm = **tous** les facteurs avec le **plus grand** exposant.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD : chaque type d'exercice ci-dessous y figure. L'examen est fait d'exercices à rédiger. Le correcteur note la méthode ligne par ligne, un résultat juste sans justification rapporte peu. Exercices types : pgcd et relation de Bézout de deux polynômes, ordre de multiplicité d'une racine, factorisation dans $\mathbb R[X]$ puis dans $\mathbb C[X]$.

```etapes
Pgcd :: algorithme d'Euclide, divisions successives jusqu'à un reste nul ; le pgcd est le dernier reste non nul, rendu unitaire
Bézout :: remonter les divisions pour écrire $D = AU + BV$
Multiplicité :: Hörner répété, ou $P(a) = P'(a) = \dots = 0$ et $P^{(k)}(a) \neq 0$
Factoriser :: sortir les racines trouvées, puis casser les facteurs de degré 2 selon le corps demandé
```

> [!astuce] Le ppcm vient sans nouveau calcul : $\mathrm{pgcd}(A, B) \times \mathrm{ppcm}(A, B) = AB$, au coefficient dominant près.

> [!attention] Ce qui coûte des points : un pgcd non unitaire, et un facteur $X^2 + 1$ laissé dans une factorisation demandée dans $\mathbb C[X]$.

## S'exercer

```exercice Exercices types
? Degré du pgcd de $X^6 - 1$ et $-X^8 + 2X^4 - 1$ ?
reponse: 2
= $X^2 - 1$.

? Ordre de multiplicité de 1 dans $(X - 1)^2(2X^2 + 2)$ ?
reponse: 2
= $2X^2 + 2$ ne s'annule pas en 1.

? Combien de facteurs irréductibles de degré 2 dans la factorisation de $X^6 - 1$ dans $\mathbb R[X]$ ?
reponse: 2
= $X^2 + X + 1$ et $X^2 - X + 1$.

? Degré du ppcm de $P = (X-2)(2X^2-1)$ et $Q = (X-2)(X^2-X+1)$ ?
reponse: 5
= $3 + 3 - 1$.
```

## Flashcards

```cartes
Pgcd par Euclide :: dernier reste non nul, rendu unitaire.
Bézout :: $UP + VQ = P \wedge Q$.
Ppcm :: $P \vee Q = \frac{PQ}{P \wedge Q}$, unitaire.
Premiers entre eux :: $P \wedge Q = 1$.
Racine d'ordre $m$ :: $P(a) = \dots = P^{(m-1)}(a) = 0$, $P^{(m)}(a) \ne 0$.
Irréductibles de $\mathbb R[X]$ :: degré 1, et degré 2 à $\Delta < 0$.
Irréductibles de $\mathbb C[X]$ :: degré 1 seulement.
```

## QCM du chapitre

```qcm
? Le pgcd s'obtient comme…
+ le dernier reste non nul de l'algorithme d'Euclide
- le premier reste de l'algorithme d'Euclide
- le quotient de la dernière division
= Puis on le rend unitaire.

? Un polynôme unitaire a…
- un terme constant égal à 1
+ un coefficient dominant égal à 1
- des racines toutes égales à 1
= Ex. $X^2 - \frac12$.

? $X^2 + 1$ dans $\mathbb R[X]$ est…
+ irréductible
- égal à $(X-1)(X+1)$
- de degré 1
= $\Delta = -4 < 0$.

? Dans $\mathbb C[X]$, les irréductibles sont…
- de degré 2
+ de degré 1
- de degré 1 ou 2
= Tout polynôme se scinde dans $\mathbb C$.

? $P \wedge Q = 1$ signifie…
- P et Q sont égaux
+ P et Q sont premiers entre eux
- P divise exactement Q
= Aucun facteur commun.

? Le ppcm prend chaque facteur avec…
- le plus petit exposant
+ le plus grand exposant
- la somme des exposants
= Le pgcd prend le plus petit.

? $a$ est racine double de $P$ si…
+ $P(a) = P'(a) = 0$ et $P''(a) \ne 0$
- $P(a) = 0$ et $P'(a) \ne 0$
- $P'(a) = 0$ seulement
= Ordre 2.

? $X^3 - 1$ se factorise dans $\mathbb R[X]$ en…
- $(X - 1)^3$
+ $(X - 1)(X^2 + X + 1)$
- $(X - 1)(X^2 - X + 1)$
= $X^2 + X + 1$ a $\Delta = -3$.

? Bézout affirme qu'il existe U et V tels que…
- $UP = VQ$
+ $UP + VQ = P \wedge Q$
- $UP - VQ = P \vee Q$
= Identité de Bézout.

? $(X^2 - 1)$ et $(X + 1)^2$ ont pour pgcd…
- $1$
+ $X + 1$
- $(X + 1)^2$
= Facteur commun $X + 1$ avec l'exposant 1.
```
