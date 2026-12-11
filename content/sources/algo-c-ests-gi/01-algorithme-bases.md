---
id: algo-bases
titre: Algorithme · structure, variables, types, affectation, lecture et écriture
seance: Chapitre 1 (Pr Lasfar) · « Algorithmique 1 » (organigramme, algorithme Facture)
importance: 4
---

## Avant de commencer

Il faut savoir suivre une recette pas à pas : on fait une action, puis la suivante.

```exercice Vérifie ton prérequis
? On fait `x ← 3` puis `x ← x + 4`. Que vaut x ?
reponse: 7
= La 2e affectation utilise l'ancienne valeur 3.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « boîtes étiquetées ».** Une variable est une boîte avec un nom et un type. `x ← 5` range 5 dans la boîte x et **écrase** l'ancien contenu.

> [!piege] Confondre l'affectation `←` et l'égalité mathématique. `x ← x + 1` n'est pas une équation impossible : c'est « prends x, ajoute 1, range le résultat dans x ».

À la fin, tu écris un algorithme simple complet : en-tête, déclarations, lecture, calcul, affichage.

## Idée 1 · De l'énoncé au programme

```flux Résolution informatique d'un problème (Pr Lasfar)
énoncé -> analyse -> algorithme (pseudo-langage) -> programme source -> compilation -> programme objet -> exécution -> résultats
```

Un **algorithme** est la description, dans un pseudo-langage universel, des opérations nécessaires pour résoudre un problème, en un temps fini. On le traduit ensuite en C, Python…

## Idée 2 · Structure d'un algorithme

```text
ALGORITHME Facture
CONST TR = 0.02
VARIABLES PU, MB, R, MBR : REEL
          Q : ENTIER
DEBUT
   ECRIRE('Prix unitaire et quantité ?')
   LIRE(PU, Q)
   MB ← PU * Q
   R ← MB * TR
   MBR ← MB - R
   ECRIRE('Montant net : ', MBR)
FIN
```

| Partie | Rôle |
|---|---|
| en-tête `ALGORITHME nom` | nomme l'algorithme |
| `CONST`, `VARIABLES` | déclarent noms et types (ENTIER, REEL, CARACTERE, CHAINE, BOOLEEN) |
| corps `DEBUT … FIN` | les instructions, dans l'ordre |

> [!retenir] Ordre type d'un algorithme simple : **données à saisir → traitements → affichage des résultats** (diapo « Algorithme Facture »).

## Idée 3 · Expressions et opérateurs

| Opérateur | Sens | Exemple |
|---|---|---|
| `+ - * /` | arithmétique | `7 / 2 = 3.5` |
| `DIV`, `MOD` | quotient et reste entiers | `7 DIV 2 = 3`, `7 MOD 2 = 1` |
| `= ≠ < > ≤ ≥` | comparaison | résultat VRAI ou FAUX |
| `ET`, `OU`, `NON` | logique | `(x > 0) ET (x < 10)` |

```etapes Échanger deux variables a et b
Pourquoi une 3e boîte ? :: `a ← b` écrase a : il faut le garder avant.
Sauvegarder :: `c ← a`.
Copier :: `a ← b`.
Restituer :: `b ← c`.
```

## Ce qui tombe à l'examen

> [!prof] Le devoir surveillé d'algorithmique 2023-2024 (EST Salé, GI) compte quatre exercices courts : une fonction qui teste une propriété d'un entier, un parcours de tableau à deux dimensions, une boucle TANT QUE avec compteur, un parcours avec test. Le TP 1 ajoute les expressions sur pointeurs. On écrit à la main, sans compilateur : chaque erreur de syntaxe ou de borne se paie. Ce chapitre fournit la structure de chaque réponse : déclarations, lecture, traitement, écriture.

```etapes
Déclarer :: chaque variable avec son type, avant DÉBUT
Lire :: les données avec LIRE (ou scanf)
Traiter :: les calculs, avec des affectations
Écrire :: le résultat avec ÉCRIRE (ou printf)
```

> [!astuce] Commence ta copie par la liste des variables et de leur rôle (« n : l'entier lu, s : la somme »). Le correcteur suit ton algorithme plus vite, et toi aussi.

> [!attention] Ce qui coûte des points : utiliser une variable non déclarée ou non initialisée, et confondre `←` et `=`.

## S'exercer

```exercice Exercices types
? `x ← 17 MOD 5` : valeur de x ?
reponse: 2
= $17 = 3\times5 + 2$.

? `x ← 17 DIV 5` : valeur de x ?
reponse: 3
= Quotient entier.

? `a ← 2`, `b ← a * 3`, `a ← b - a` : valeur de a ?
reponse: 4
= $b = 6$, puis $a = 6 - 2$.

? Facture avec PU = 100, Q = 5, TR = 0,02 : montant net ?
reponse: 490
= $500 - 10$.
```

## Flashcards

```cartes
Algorithme :: suite finie d'opérations décrites en pseudo-langage pour résoudre un problème.
`x ← v` :: range v dans x (écrase l'ancienne valeur).
DIV / MOD :: quotient entier / reste.
Structure :: en-tête, déclarations, DEBUT … FIN.
Échange de deux variables :: passer par une variable auxiliaire.
Ordre d'un algorithme simple :: lire, calculer, afficher.
```

## QCM du chapitre

```qcm
? `x ← x + 1` signifie…
- x est égal à x + 1
+ on ajoute 1 à x
- erreur de syntaxe
= Affectation.

? `10 MOD 3` vaut…
+ 1
- 3
- 3,33
= Reste de la division.

? La partie `VARIABLES` sert à…
- afficher des résultats
+ déclarer les noms et les types
- lire au clavier
= Déclaration.

? `LIRE(N)`…
+ range dans N la valeur tapée par l'utilisateur
- affiche à l'écran la valeur actuelle de N
- remet N à zéro avant la suite
= Instruction d'entrée.

? Pour échanger a et b, il faut au minimum…
- 2 affectations : a ← b puis b ← a
+ 3 affectations et une variable de plus
- 1 affectation double (a, b) ← (b, a)
= `c ← a ; a ← b ; b ← c`.

? Le pseudo-langage est…
- compris directement par la machine
+ indépendant du langage de programmation
- du langage C
= On le traduit ensuite.

? `(x > 0) ET (x < 10)` est vrai pour…
- x = 0
+ x = 5
- x = 10
= Strictement entre 0 et 10.

? Le programme source est transformé en programme objet par…
+ la compilation
- l'exécution
- l'analyse
= Schéma de résolution.

? `7 / 2` en pseudo-code (réels) vaut…
- 3
+ 3,5
- 1
= Division réelle.

? Une constante…
- peut changer quand l'utilisateur la saisit
+ garde la même valeur pendant tout l'algorithme
- n'a pas de type, seulement une valeur
= Exemple : TR = 0,02.
```
