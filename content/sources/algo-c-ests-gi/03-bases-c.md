---
id: bases-c
titre: Bases du langage C · types, variables, printf, scanf, opérateurs, if et boucles
seance: Langage C (Pr Oubedda, Pr Lasfar) · éléments du langage, types, structures de contrôle
importance: 5
---

## Avant de commencer

Il faut connaître les structures POUR, TANT QUE et SI du pseudo-code (chapitre 2).

```exercice Vérifie ton prérequis
? En pseudo-code, `17 MOD 5` vaut ?
reponse: 2
= En C, on l'écrit `17 % 5`.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « traduction mot à mot ».** `←` devient `=`, `=` devient `==`, `MOD` devient `%`, `SI … ALORS` devient `if (…) { … }`, `POUR` devient `for`.

> [!piege] Diviser deux `int` : `7 / 2` vaut **3** en C. Pour obtenir 3,5, il faut qu'un des deux soit un réel : `7.0 / 2`.

À la fin, tu écris un programme C complet qui lit, calcule et affiche.

## Idée 1 · Types et formats

| Type | Taille habituelle | Format printf | Exemple |
|---|---|---|---|
| `char` | 1 octet | `%c` | `'A'` |
| `int` | 4 octets | `%d` | `42` |
| `short` | 2 octets | `%d` | `-300` |
| `long` | 8 octets (Linux 64 bits) | `%ld` | `123456789L` |
| `float` | 4 octets | `%f` | `3.14f` |
| `double` | 8 octets | `%f` (printf), `%lf` (scanf) | `3.14` |

```c
#include <stdio.h>
int main(void) {
    printf("%zu %zu %zu %zu\n", sizeof(char), sizeof(short), sizeof(int), sizeof(double));
    unsigned char age = 42;
    double pi = 3.14;
    printf("%d %.2f %c\n", age, pi, 'A' + 2);
    return 0;
}
```

```sortie
1 2 4 8
42 3.14 C
```

> [!attention] La diapo du Pr Lasfar donne `Long` sur 64 bits : c'est vrai sous Linux 64 bits, mais sous Windows (MSys2, Code::Blocks) un `long` fait **32 bits**. Seul `long long` est sûr d'avoir 64 bits.

## Idée 2 · Lire et écrire

`scanf("%d", &n);` range la valeur **à l'adresse** de n : le `&` est obligatoire pour les variables simples.

```c nontest
#include <stdio.h>
int main(void) {
    int n;
    printf("Entrez n : ");
    scanf("%d", &n);
    printf("Le carré de %d est %d\n", n, n * n);
    return 0;
}
```

## Idée 3 · Opérateurs, if, boucles

| Pseudo-code | C |
|---|---|
| `x ← 5` | `x = 5;` |
| `x = y` (test) | `x == y` |
| `≠`, `ET`, `OU`, `NON` | `!=`, `&&`, `\|\|`, `!` |
| `POUR i ← 0 A 20` | `for (i = 0; i <= 20; i++)` |
| `TANT QUE c` | `while (c)` |
| `REPETER … JUSQU'A c` | `do { … } while (!c);` |

```c
#include <stdio.h>
int main(void) {
    int i, s = 0;
    for (i = 0; i <= 20; i++)
        if (i % 2 == 0) s += i;
    printf("somme des pairs <= 20 : %d\n", s);
    printf("%d %.1f %d\n", 7 / 2, 7.0 / 2, 7 % 2);
    return 0;
}
```

```sortie
somme des pairs <= 20 : 110
3 3.5 1
```

> [!prof] Le fichier `for.c` du dossier d'exercices affiche les nombres pairs jusqu'à 20 deux fois : avec `for`, puis avec `while`. Même résultat, deux structures.

## Ce qui tombe à l'examen

> [!prof] Le devoir surveillé d'algorithmique 2023-2024 (EST Salé, GI) compte quatre exercices courts : une fonction qui teste une propriété d'un entier, un parcours de tableau à deux dimensions, une boucle TANT QUE avec compteur, un parcours avec test. Le TP 1 ajoute les expressions sur pointeurs. On écrit à la main, sans compilateur : chaque erreur de syntaxe ou de borne se paie. Le passage du pseudo-code au C coûte des points de syntaxe : formats de printf et scanf, division entière, point-virgule.

```etapes
Types :: int pour un compteur, float ou double pour une moyenne
Lire :: `scanf("%d", &n);` avec le & devant la variable
Écrire :: `printf("%d\n", n);` avec le format qui correspond au type
Diviser :: convertir en réel avant la division pour une moyenne
```

> [!astuce] Retiens le trio de formats : `%d` pour int, `%f` pour float, `%c` pour char. Une ligne de printf avec le mauvais format affiche n'importe quoi, même si le calcul est juste.

> [!attention] Ce qui coûte des points : oublier le & dans scanf, et calculer une moyenne avec `somme / n` entre deux int.

## S'exercer

```exercice Exercices types
? Valeur de `17 / 5` en C (deux int) ?
reponse: 3
= Division entière.

? Valeur de `sizeof(int)` sur un PC actuel ?
reponse: 4
= 4 octets.

? Combien de fois s'exécute le corps de `for (i = 0; i < 10; i += 3)` ?
reponse: 4
= i = 0, 3, 6, 9.

? Valeur de `(5 > 3) && (2 > 4)` en C ?
reponse: 0
= Faux vaut 0.
```

## Flashcards

```cartes
`=` et `==` en C :: affectation / comparaison.
`%` :: reste de la division entière (MOD).
`7 / 2` en C :: 3 (deux int).
`scanf("%d", &n)` :: le & donne l'adresse de n.
Format d'un double dans scanf :: `%lf`.
REPÉTER en C :: `do { … } while (condition de continuation);`.
`&&`, `||`, `!` :: ET, OU, NON.
```

## QCM du chapitre

```qcm
? `if (x = 5)` en C…
- teste si x vaut 5
+ affecte 5 à x et vaut toujours vrai
- provoque une erreur de compilation
= Il fallait `==`.

? Pour lire un `double` avec scanf, on écrit…
- `%d`
+ `%lf`
- `%c`
= `%lf` dans scanf.

? `7.0 / 2` vaut…
- 3
+ 3.5
- 4
= Un opérande réel.

? Le `&` dans `scanf("%d", &n)`…
+ donne l'adresse de n
- multiplie n
- est facultatif
= scanf écrit à cette adresse.

? `i++` équivaut à…
- `i = i * 2`
+ `i = i + 1`
- `i == i + 1`
= Incrémentation.

? `do { … } while (c);` fait au moins…
- 0 tour
+ 1 tour
- 2 tours
= Test à la fin.

? `'A' + 2` affiché avec `%c` donne…
- A2
+ C
- 67
= Code 67.

? Le OU logique s'écrit en C…
- `or`
+ `||`
- `|`
= `|` est le OU bit à bit.

? `int main(void)` doit se terminer par…
+ `return 0;`
- `end;`
- `stop;`
= 0 = fin normale.

? Sous Windows, un `long` fait en général…
+ 32 bits
- 64 bits
- 16 bits
= `long long` pour 64 bits.
```
