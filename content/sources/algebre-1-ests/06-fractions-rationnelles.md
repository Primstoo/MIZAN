---
id: fractions-rationnelles
titre: Fractions rationnelles · décomposition en éléments simples
seance: Chapitre 3 · TD 3 (exercices 4 à 8)
importance: 5
---

## Avant de commencer

Il faut savoir factoriser le dénominateur en irréductibles (chapitre précédent).

```exercice Vérifie ton prérequis
? Combien de facteurs irréductibles a $X^4 - 1$ dans $\mathbb R[X]$ ?
reponse: 3
= $(X - 1)(X + 1)(X^2 + 1)$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « on écrit la forme, puis on trouve les nombres ».** On ne devine jamais la décomposition : on écrit sa **forme** avec des inconnues, puis on les trouve une par une avec des astuces (multiplier et remplacer, limite en l'infini, valeur particulière).

> [!piege] Oublier la **partie entière**. Si le degré du numérateur est supérieur ou égal à celui du dénominateur, il faut d'abord faire la division euclidienne.

À la fin, tu sais décomposer une fraction rationnelle en éléments simples dans $\mathbb R(X)$ et dans $\mathbb C(X)$.

## Idée 1 · Vocabulaire

$F = \frac{A}{B}$ sous forme **irréductible** ($A \wedge B = 1$).

- **pôles** : racines de $B$ ; l'ordre d'un pôle est sa multiplicité dans $B$ ;
- **degré** : $d^\circ F = d^\circ A - d^\circ B$ ;
- **partie entière** $E$ : quotient de la division euclidienne de $A$ par $B$ ; elle est nulle si $d^\circ F < 0$.

**Exemple du cours.** $F = \frac{6X^5 + 5X^4 - 4X^3 - 5X^2 - 2}{2X^3 + 3X^2 - 5} = 3X^2 - 2X + 1 + \frac{7X^2 - 10X + 3}{2X^3 + 3X^2 - 5}$.

## Idée 2 · La forme de la décomposition

| Facteur du dénominateur | Éléments simples |
|---|---|
| $(X - a)^n$ | $\frac{a_1}{X - a} + \frac{a_2}{(X - a)^2} + \dots + \frac{a_n}{(X - a)^n}$ |
| $(X^2 + pX + q)^n$, $\Delta < 0$ (seulement dans $\mathbb R(X)$) | $\frac{b_1 X + c_1}{X^2 + pX + q} + \dots + \frac{b_n X + c_n}{(X^2 + pX + q)^n}$ |

```flux Plan de travail
Partie entière (si besoin) -> Factoriser le dénominateur -> Écrire la forme -> Calculer les coefficients -> Vérifier avec une valeur
```

## Idée 3 · Les astuces pour trouver les coefficients

```etapes Méthodes du cours
Multiplier et remplacer :: pour le coefficient du plus haut exposant $(X - a)^n$ : on multiplie $F$ par $(X - a)^n$ puis on remplace $X$ par $a$.
Limite de $XF$ en $+\infty$ :: donne la somme des coefficients des $\frac{1}{X - a}$ (et des $b_k$ des termes en $\frac{bX + c}{\dots}$) (méthode (b)).
Valeurs particulières :: $F(0)$, $F(2)$… donnent des équations pour les derniers coefficients (méthode (b)).
Puissances croissantes :: pour un pôle d'ordre élevé, on pose $Y = X - a$ et on divise suivant les puissances croissantes (méthode (a)).
Parité et conjugaison :: si $F$ est paire ou impaire, ou réelle avec des pôles conjugués, les coefficients se déduisent les uns des autres (méthodes (c), (d), (e)).
```

**Exemple (TD 3, ex. 4.1).** $F = \frac{2X^3 + X^2 - X + 1}{(X - 1)^2}$.

- partie entière : division par $X^2 - 2X + 1$, quotient $2X + 5$, reste $7X - 4$ ;
- $\frac{7X - 4}{(X-1)^2} = \frac{a}{X - 1} + \frac{b}{(X - 1)^2}$ ; multiplier par $(X-1)^2$ et faire $X = 1$ : $b = 3$ ; puis $a = 7$ (coefficient de $X$).

$$F = 2X + 5 + \frac{7}{X - 1} + \frac{3}{(X - 1)^2}$$

## Idée 4 · Dans $\mathbb R(X)$ puis dans $\mathbb C(X)$

**TD 3, ex. 5.** $F = \frac{6X^3 + 3X^2 - 5}{X^4 - 1}$ (degré $-1$ : pas de partie entière).

```etapes Corrigé
Dans $\mathbb R(X)$ :: forme $\frac{a}{X - 1} + \frac{b}{X + 1} + \frac{cX + d}{X^2 + 1}$.
Pôle 1 :: $a = \frac{6 + 3 - 5}{(1+1)(1+1)} = 1$.
Pôle $-1$ :: $b = \frac{-6 + 3 - 5}{(-2)(2)} = 2$.
Reste :: $\lim XF = 6 = a + b + c$ donne $c = 3$ ; $F(0) = 5 = -a + b + d$ donne $d = 4$.
Résultat :: $F = \frac{1}{X - 1} + \frac{2}{X + 1} + \frac{3X + 4}{X^2 + 1}$.
Dans $\mathbb C(X)$ :: $\frac{3X + 4}{X^2 + 1} = \frac{\frac32 - 2i}{X - i} + \frac{\frac32 + 2i}{X + i}$ (coefficients conjugués).
```

**Autres résultats de la série 3.**

- ex. 4.2 : $\frac{X^3 - 2X + 1}{X^3 - X^2} = 1 + \frac{1}{X} - \frac{1}{X^2}$ ;
- ex. 6 : $\frac{X^2 + 1}{(X-1)^2(X+1)(X^2 - 2X + 2)} = \frac{1}{(X-1)^2} + \frac{1}{2(X-1)} + \frac{1}{10(X+1)} - \frac{3X + 1}{5(X^2 - 2X + 2)}$ ;
- ex. 7.1 : $\frac{4 - X}{(X-2)^3(X^2 - 5X + 7)} = \frac{2}{(X-2)^3} + \frac{1}{(X-2)^2} - \frac{1}{X-2} + \frac{X - 4}{X^2 - 5X + 7}$ ;
- ex. 8 : $X^5 - 3X^4 + 5X^3 - 7X^2 + 6X - 2 = (X - 1)^3(X^2 + 2)$, et $\frac{X^2 + 3}{\dots} = \frac{4}{3(X-1)^3} - \frac{2}{9(X-1)^2} + \frac{1}{27(X-1)} - \frac{X - 5}{27(X^2 + 2)}$.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD : chaque type d'exercice ci-dessous y figure. L'examen est fait d'exercices à rédiger. Le correcteur note la méthode ligne par ligne, un résultat juste sans justification rapporte peu. Exercice type : décomposer une fraction rationnelle en éléments simples dans $\mathbb R(X)$, puis dans $\mathbb C(X)$.

```etapes
Partie entière :: division euclidienne si le degré du numérateur est au moins celui du dénominateur
Factoriser le dénominateur :: dans le corps demandé
Écrire la forme :: un terme par puissance de chaque facteur
Coefficients :: multiplier par un facteur puis évaluer en sa racine, puis limite en l'infini ou valeur particulière
```

> [!astuce] Après avoir trouvé les coefficients faciles, multiplie par $X$ et fais tendre $X$ vers l'infini : cela donne une relation entre les coefficients restants, sans aucun développement.

> [!attention] Ce qui coûte des points : la partie entière oubliée, et un élément de seconde espèce écrit $\frac{a}{X^2 + 1}$ au lieu de $\frac{aX + b}{X^2 + 1}$.

## S'exercer

```exercice Exercices types
? Coefficient de $\frac{1}{(X-1)^2}$ dans la décomposition de $\frac{7X - 4}{(X - 1)^2}$ ?
reponse: 3
= Multiplier par $(X - 1)^2$ et remplacer $X$ par 1 : $7 - 4 = 3$.

? Coefficient de $\frac{1}{X + 1}$ dans $\frac{6X^3 + 3X^2 - 5}{X^4 - 1}$ ?
reponse: 2
= $\frac{-6 + 3 - 5}{(-2)(2)} = 2$.

? Degré de la partie entière de $\frac{6X^5 + \dots}{2X^3 + \dots}$ ?
reponse: 2
= $5 - 3 = 2$.

? Coefficient de $\frac{1}{X^2}$ dans $\frac{X^3 - 2X + 1}{X^3 - X^2}$ ?
reponse: -1
= Multiplier par $X^2$ puis $X = 0$ : $\frac{1}{0 - 1} = -1$.
```

## Flashcards

```cartes
Partie entière :: quotient de la division euclidienne de A par B.
Pôle d'ordre n :: racine de multiplicité n du dénominateur.
Élément simple de 1re espèce :: $\frac{a}{(X - a)^k}$.
Élément simple de 2e espèce :: $\frac{bX + c}{(X^2 + pX + q)^k}$, $\Delta < 0$.
Coefficient du plus haut exposant :: multiplier par $(X-a)^n$, puis $X = a$.
$\lim_{X \to +\infty} XF$ :: somme des coefficients en $\frac{1}{X - a}$ et des $b$.
Dans $\mathbb C(X)$, $F$ réelle :: les coefficients des pôles conjugués sont conjugués.
```

## QCM du chapitre

```qcm
? La partie entière d'une fraction de degré négatif est…
+ nulle
- égale à 1
- le numérateur
= Pas de division nécessaire.

? Un pôle de $F = \frac{A}{B}$ est…
- une racine de A
+ une racine de B
- une racine de A et de B
= Avec $A \wedge B = 1$.

? Pour le pôle 1 d'ordre 2, la forme contient…
- $\frac{a}{X - 1}$ seulement
+ $\frac{a}{X - 1} + \frac{b}{(X - 1)^2}$
- $\frac{aX + b}{(X - 1)^2}$
= Une puissance par ordre.

? Dans $\mathbb R(X)$, le facteur $X^2 + 1$ donne l'élément…
+ $\frac{cX + d}{X^2 + 1}$
- $\frac{c}{X^2 + 1}$
- $\frac{c}{X - i}$
= Numérateur de degré 1.

? Pour trouver $b$ dans $\frac{b}{(X-1)^2}$, on…
- remplace X par 0 dans F
+ multiplie par $(X-1)^2$ puis $X = 1$
- calcule la limite de XF en +∞
= Le terme d'ordre le plus haut.

? La partie entière de $\frac{2X^3 + X^2 - X + 1}{(X - 1)^2}$ est…
- $2X$
+ $2X + 5$
- $2X^2 + 5$
= Quotient de la division euclidienne.

? $\frac{X^3 - 2X + 1}{X^3 - X^2}$ a une partie entière égale à…
+ 1
- 0
- $X$
= Même degré, coefficients dominants égaux.

? Dans $\mathbb C(X)$, $X^2 - 2X + 2$ a pour racines…
- $1 \pm 2i$
+ $1 \pm i$
- $-1 \pm i$
= $\Delta = -4$.

? Pour une fraction réelle, les coefficients associés à $i$ et $-i$ sont…
- égaux
+ conjugués
- opposés
= Méthode (e).

? La méthode (a) du cours utilise…
- la limite de XF en l'infini
+ la division selon les puissances croissantes
- la parité de F et ses symétries
= Pour un pôle d'ordre élevé.
```
