---
id: annales-examen-blanc
titre: Sujets 2023-2024 corrigés et examen blanc
seance: Exercices « Contrôle », « Normal » et « Rattrapage » des séries 1 à 3
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 6.

```exercice Vérifie ton prérequis
? Combien de racines complexes (comptées avec multiplicité) a un polynôme de degré 7 ?
reponse: 7
= Dans $\mathbb C$, un polynôme de degré $n$ a exactement $n$ racines.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « les questions s'enchaînent ».** Dans les sujets du prof, chaque question sert la suivante : le pgcd sert à factoriser, la factorisation sert à décomposer. Si tu bloques, utilise le résultat donné dans l'énoncé.

> [!piege] Laisser une factorisation à moitié : « en produit de polynômes irréductibles **unitaires** » veut dire sortir le coefficient dominant devant, et casser tout ce qui peut l'être.

À la fin, tu as fait tous les exercices tombés en 2023-2024 que reprennent les séries de TD.

## Idée 1 · Polynômes (série 2, ex. 9 à 13)

```etapes Contrôle 2023-2024, ex. 9 : $A = X^5 + X^4 + X^3 + X^2 + X + 1$, $B = X^3 - 1$
Pgcd :: $A = (X + 1)(X^2 + X + 1)(X^2 - X + 1)$ et $B = (X - 1)(X^2 + X + 1)$, donc $A \wedge B = X^2 + X + 1$.
Bézout :: $A - (X^2 + X + 1)B = 2(X^2 + X + 1)$, donc $U = \frac12$, $V = -\frac{X^2 + X + 1}{2}$.
Ppcm :: $A \vee B = (X - 1)(X + 1)(X^2 + X + 1)(X^2 - X + 1) = X^6 - 1$.
```

```etapes Contrôle 2023-2024, ex. 10 : $P = (X - 1)^2(2X^2 + 2)$, $Q = X^3 - 2X^2 + X - 2$
Racines réelles de P :: 1, racine double ($2X^2 + 2$ n'a pas de racine réelle). L'énoncé écrit « racines de A » : il s'agit de P.
Hörner sur Q en 2 :: coefficients $1, -2, 1, -2$ → $1, 0, 1$, reste $0$ ; puis $1, 2$, reste $5 \ne 0$ : 2 est racine **simple**.
Factorisations unitaires :: $P = 2(X - 1)^2(X^2 + 1)$ et $Q = (X - 2)(X^2 + 1)$.
Premiers entre eux ? :: Non, ils ont le facteur commun $X^2 + 1$.
```

```etapes Normal 2023-2024, ex. 11 : $A = X^5 - 3X^4 + 4X^3 - 4X + 4$, $B = X^3 - 2X + 4$
Pgcd :: $A \wedge B = X^2 - 2X + 2$.
Divisions :: $A = (X^2 - 2X + 2)(X^3 - X^2 + 2)$ et $B = (X^2 - 2X + 2)(X + 2)$.
Dans $\mathbb R[X]$ :: $X^3 - X^2 + 2 = (X + 1)(X^2 - 2X + 2)$, donc $A = (X + 1)(X^2 - 2X + 2)^2$ et $B = (X + 2)(X^2 - 2X + 2)$.
Dans $\mathbb C[X]$ :: $X^2 - 2X + 2 = (X - 1 - i)(X - 1 + i)$.
```

```etapes Rattrapage 2023-2024, ex. 12 et 13
Ex. 12 :: Hörner en 2 donne trois restes nuls puis un non nul : $n = 3$, quotient $X^4 - 2X^2 + 1 = (X - 1)^2(X + 1)^2$, d'où $A = (X - 2)^3(X - 1)^2(X + 1)^2$.
Ex. 13, cas général :: $P = aX^{2n} + bX + 1$ divisible par $(X + 1)^2$ ⟺ $P(-1) = P'(-1) = 0$ : $a - b + 1 = 0$ et $-2na + b = 0$, donc $a = \frac{1}{2n - 1}$, $b = \frac{2n}{2n - 1}$.
Ex. 13, $n = 2$ :: $a = \frac13$, $b = \frac43$ ; $P = \frac13(X + 1)^2(X^2 - 2X + 3)$ ; $P' = \frac43(X + 1)(X^2 - X + 1)$ ; $P \wedge P' = X + 1$.
```

## Idée 2 · Fractions rationnelles (série 3, ex. 9 à 11)

```etapes Corrigés
Normal, ex. 9 :: $X^4 - 1 = (X-1)(X+1)(X^2+1)$ ; partie entière nulle ; $F = \frac{1}{X - 1} + \frac{2}{X + 1} + \frac{3X + 4}{X^2 + 1}$.
Normal, ex. 10 :: avec $Y = X - 3$, $X^2 - 6X + 10 = Y^2 + 1$ et $\frac{1}{Y^6(Y^2 + 1)} = \frac{1}{Y^6} - \frac{1}{Y^4} + \frac{1}{Y^2} - \frac{1}{Y^2 + 1}$.
Rattrapage, ex. 11 :: $G = \frac{X + 2}{X^2 - 1} = \frac{3}{2(X - 1)} - \frac{1}{2(X + 1)}$, puis $F = G(X^2) = \frac{3}{4(X-1)} - \frac{3}{4(X+1)} - \frac{1}{2(X^2 + 1)}$.
Rattrapage, ex. 11 dans $\mathbb C(X)$ :: $-\frac{1}{2(X^2 + 1)} = \frac{i/4}{X - i} - \frac{i/4}{X + i}$.
```

## Idée 3 · Complexes (série 1, ex. 8, Contrôle 2023-2024)

$u = \frac{\sqrt6 - i\sqrt2}{2} = \sqrt2\,e^{-i\pi/6}$, $v = 1 - i = \sqrt2\,e^{-i\pi/4}$, $w = \frac{u}{v} = e^{i\pi/12}$, d'où $\cos\frac{\pi}{12} = \frac{\sqrt6 + \sqrt2}{4}$ et $\sin\frac{\pi}{12} = \frac{\sqrt6 - \sqrt2}{4}$ (détail au chapitre 2).

## Idée 4 · Examen blanc (1 h 30)

```etapes Énoncé
Exercice 1 (6 pts) :: Résoudre dans $\mathbb C$ : $z^2 - (1 + 2i)z - 1 + i = 0$. Donner le module et un argument de chaque solution.
Exercice 2 (7 pts) :: $P = X^4 - 2X^3 + 2X^2 - 2X + 1$. Montrer par Hörner que 1 est racine double, puis factoriser P dans $\mathbb R[X]$ et dans $\mathbb C[X]$.
Exercice 3 (7 pts) :: Décomposer $F = \frac{X + 3}{(X - 1)^2(X^2 + 1)}$ en éléments simples dans $\mathbb R(X)$.
```

```etapes Corrigé
Exercice 1 :: $\Delta = (1 + 2i)^2 - 4(-1 + i) = -3 + 4i + 4 - 4i = 1$, $\delta = 1$ : $z_1 = 1 + i = \sqrt2\,e^{i\pi/4}$ et $z_2 = i = e^{i\pi/2}$.
Exercice 2 :: Hörner en 1 : $1, -2, 2, -2, 1$ → $1, -1, 1, -1$, reste 0 ; puis $1, 0, 1$, reste 0 ; puis reste $2 \ne 0$. Donc $P = (X - 1)^2(X^2 + 1)$ dans $\mathbb R[X]$, et $(X - 1)^2(X - i)(X + i)$ dans $\mathbb C[X]$.
Exercice 3 :: forme $\frac{a}{X - 1} + \frac{b}{(X - 1)^2} + \frac{cX + d}{X^2 + 1}$ ; $b = \frac{4}{2} = 2$ ; $\lim XF = 0$ donne $a + c = 0$ ; $F(0) = 3 = -a + b + d$ et $F(-1) = \frac{2}{4 \cdot 2} = \frac14 = -\frac{a}{2} + \frac{b}{4} + \frac{d - c}{2}$ ; on trouve $a = -\frac32$, $c = \frac32$, $d = -\frac12$ : $F = -\frac{3}{2(X-1)} + \frac{2}{(X-1)^2} + \frac{3X - 1}{2(X^2 + 1)}$.
```

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD : chaque type d'exercice ci-dessous y figure. L'examen est fait d'exercices à rédiger. Le correcteur note la méthode ligne par ligne, un résultat juste sans justification rapporte peu. Fais l'examen blanc en 1 h 30, sans document, puis compare ta copie au corrigé ligne par ligne.

```etapes
Lire :: tout le sujet et repérer les trois blocs (complexes, polynômes, fractions)
Commencer :: par le bloc où tu es le plus sûr
Rédiger :: annoncer la méthode, faire le calcul, encadrer le résultat
Vérifier :: une racine, un produit ou une décomposition se contrôlent en une ligne
```

> [!astuce] Garde cinq minutes à la fin pour remplacer $X$ par une valeur simple dans chaque décomposition et chaque factorisation. Une erreur repérée ainsi vaut souvent tout l'exercice.

> [!attention] Ce qui coûte des points : une factorisation laissée à moitié, et un résultat sans la phrase qui conclut.

## S'exercer

```exercice Refais les sujets
? Degré du pgcd de $A = X^5 + X^4 + X^3 + X^2 + X + 1$ et $B = X^3 - 1$ ?
reponse: 2
= $X^2 + X + 1$.

? Ordre de multiplicité de 2 dans $A = X^7 - 6X^6 + \dots - 8$ (rattrapage, ex. 12) ?
reponse: 3
= Trois restes nuls dans Hörner.

? Valeur de $a$ pour $n = 2$ (rattrapage, ex. 13), arrondie à 0,01 ?
reponse: 0.33 ~0.01
= $a = \frac{1}{2n - 1} = \frac13$.

? Coefficient de $\frac{1}{(X-1)^2}$ dans l'exercice 3 de l'examen blanc ?
reponse: 2
= $\frac{1 + 3}{1 + 1} = 2$.

? Examen blanc, exercice 1 : module de $z_1$ arrondi à 0,01 ?
reponse: 1.41 ~0.01
= $|1 + i| = \sqrt2$.
```

## Flashcards

```cartes
$X^6 - 1$ dans $\mathbb R[X]$ :: $(X-1)(X+1)(X^2+X+1)(X^2-X+1)$.
$X^4 - 1$ dans $\mathbb R[X]$ :: $(X-1)(X+1)(X^2+1)$.
$X^3 - 1$ :: $(X - 1)(X^2 + X + 1)$.
Divisible par $(X + 1)^2$ :: $P(-1) = 0$ et $P'(-1) = 0$.
Astuce $G(X^2)$ :: décomposer G, puis remplacer X par $X^2$ et redécomposer.
```

## QCM du chapitre

```qcm
? $X^2 + X + 1$ et $X^2 - X + 1$ sont dans $\mathbb R[X]$…
+ irréductibles
- factorisables en degré 1
- égaux
= $\Delta = -3$.

? Pour que $(X + 1)^2$ divise P, il faut…
- $P(-1) = 0$
+ $P(-1) = 0$ et $P'(-1) = 0$
- $P'(-1) = 0$
= Racine au moins double.

? Si deux polynômes ont un facteur commun $X^2 + 1$, ils sont…
- premiers entre eux
+ non premiers entre eux
- égaux
= Leur pgcd n'est pas 1.

? Le ppcm de $X^5 + X^4 + X^3 + X^2 + X + 1$ et $X^3 - 1$ est…
+ $X^6 - 1$
- $X^8 - 1$
- $X^2 + X + 1$
= $(X-1)(X+1)(X^2+X+1)(X^2-X+1)$.

? « Irréductibles unitaires » impose de…
- garder le coefficient dominant dans un facteur
+ sortir le coefficient dominant devant
- multiplier par le coefficient dominant
= $P = 2(X-1)^2(X^2+1)$.

? $\frac{1}{Y^6(Y^2 + 1)}$ contient le terme…
- $\frac{1}{Y^5}$
+ $-\frac{1}{Y^4}$
- $\frac{1}{Y^3}$
= Seulement des puissances paires.

? $X^2 - 2X + 2$ dans $\mathbb C[X]$ vaut…
+ $(X - 1 - i)(X - 1 + i)$
- $(X - 1 - 2i)(X - 1 + 2i)$
- $(X + 1 - i)(X + 1 + i)$
= Racines $1 \pm i$.

? Pour $P = aX^4 + bX + 1$ divisible par $(X+1)^2$, on trouve…
- $a = 1$, $b = 2$
+ $a = \frac13$, $b = \frac43$
- $a = \frac43$, $b = \frac13$
= $a - b + 1 = 0$ et $-4a + b = 0$.

? Les solutions de $z^2 - (1+2i)z - 1 + i = 0$ sont…
- $1$ et $2i$
+ $1 + i$ et $i$
- $-1 - i$ et $-i$
= $\Delta = 1$.

? Dans $\mathbb C(X)$, une fraction n'a que des éléments simples…
+ de première espèce $\frac{a}{(X - a)^k}$
- de deuxième espèce $\frac{bX + c}{(X^2 + q)^k}$
- polynomiaux, sans pôle
= Tout se factorise en degré 1.
```
