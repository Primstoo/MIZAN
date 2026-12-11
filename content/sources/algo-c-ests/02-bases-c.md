---
id: bases-c
titre: Les bases du langage C · types, formats, opérateurs, tests
seance: Partie II · diapos 1 à 22
importance: 5
---

## Avant de commencer

Il faut savoir écrire un petit algorithme en pseudo-code (chapitre 1).

```exercice Vérifie ton prérequis
? Combien de structures de contrôle distingue le cours (séquence, test, …) ?
reponse: 3
= Séquence, test et boucle.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « traduction mot à mot ».** La logique de l'algorithme ne change pas : `Lire(N)` devient `scanf("%d", &N);`, `A ← B + C` devient `A = B + C;`.

> [!piege] Écrire `if (x = 5)` au lieu de `if (x == 5)`. En C, `=` **affecte** et `==` **compare**. Le premier range 5 dans x et le test est toujours vrai.

À la fin, tu sais écrire un programme C complet, choisir le bon format de `printf` et `scanf`, et écrire un test `if` ou `switch`.

## Idée 1 · La structure d'un programme

Un programme C contient des directives (`#include`, `#define`), des déclarations, des fonctions, dont la fonction principale `main`, point d'entrée de l'exécution.

```c
#include <stdio.h>
#define PI 3.14

int main(void)
{
    float rayon = 2;
    float surface = rayon * rayon * PI;   /* calcul */
    printf("Surface = %.2f\n", surface);
    return 0;
}
```

```sortie
Surface = 12.56
```

Le langage C est **structuré**, **compilé** (traduit avant exécution), **procédural** et **portable**.

## Idée 2 · Types et formats

| Type | Taille usuelle | `scanf` | `printf` |
|---|---|---|---|
| `char` | 1 octet | `%c` | `%c` |
| `int` | 4 octets (2 sur de vieux compilateurs) | `%d` | `%d` |
| `float` | 4 octets | `%f` | `%f` |
| `double` | 8 octets | `%lf` | `%f` |
| chaîne `char nom[20]` | 20 octets | `%s` | `%s` |

> [!attention] La diapo 22 écrit « d%f » pour afficher un `double` : c'est une coquille, le format est `%f` (`%lf` est aussi accepté par `printf` depuis C99).

`scanf` a besoin de **l'adresse** de la variable : `scanf("%d", &age);`. Une variable doit être **déclarée avant** d'être utilisée.

## Idée 3 · Opérateurs et correspondance avec le pseudo-code

| Pseudo-code | C |
|---|---|
| `←` | `=` |
| `=` (comparaison) | `==` |
| `≠` | `!=` |
| `mod` | `%` |
| `ET` | `&&` |
| `NON` | `!` |

`OU` s'écrit avec deux barres verticales : `a || b`.

```c
#include <stdio.h>
int main(void)
{
    int a = 17, b = 5;
    printf("%d %d\n", a / b, a % b);   /* entre deux int : division entière */
    printf("%.1f\n", a / 5.0);          /* un réel dans le calcul : division réelle */
    printf("%d\n", (a > 10) && (b != 5));
    return 0;
}
```

```sortie
3 2
3.4
0
```

**Bibliothèques.** `<stdio.h>` (`printf`, `scanf`), `<math.h>` (`sqrt(25)` = 5, `pow(2, 3)` = 8, `fabs(-4.5)` = 4.5), `<string.h>` (`strlen("Bonjour")` = 7), `<stdlib.h>` (`abs`, `atoi`, `exit`). Les **mots réservés** (`int`, `for`, `if`…) ne peuvent pas servir de noms : `int for = 5;` est faux.

## Idée 4 · Tests : `if`, `else`, `switch`

```c
#include <stdio.h>
int main(void)
{
    int n = 7;
    if (n % 2 == 0)
        printf("pair\n");
    else
        printf("impair\n");

    char couleur = 'j';
    switch (couleur) {
        case 'v': printf("passer\n"); break;
        case 'j': printf("attention\n"); break;
        case 'r': printf("stop\n"); break;
        default:  printf("erreur\n");
    }
    return 0;
}
```

```sortie
impair
attention
```

> [!piege] Dans un `switch`, oublier `break` fait « tomber » dans les cas suivants : tous les `printf` qui suivent s'exécutent.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours de Hafsa Harrak : ce qui suit s'appuie sur les exercices des diapos. L'épreuve se fait sur papier, sans compilateur : chaque point-virgule, chaque & et chaque indice compte, et le correcteur lit ton code comme une machine. Exercice type : traduire un petit algorithme en C complet, avec la saisie, un test et l'affichage.

```etapes
En-tête :: #include <stdio.h> puis int main() {
Déclarations :: une variable par donnée, avec le bon type (int, float, char)
Saisie :: scanf avec le bon format (%d, %f, %c) et le & devant la variable
Test et affichage :: if, else ou switch, puis printf, et return 0; avant l'accolade finale
```

> [!astuce] Garde une table de correspondance en tête : ← devient =, = devient ==, ET devient &&, OU devient ||, Écrire devient printf. Tu traduis alors ligne par ligne sans réfléchir.

> [!attention] Ce qui coûte des points : = à la place de == dans un if, le & oublié dans scanf, et le break oublié dans un switch.

## S'exercer

```exercice Exercices types
? Qu'affiche `printf("%d", 17 / 5);` ?
reponse: 3
= Division entière entre deux int.

? Qu'affiche `printf("%d", 17 % 5);` ?
reponse: 2
= Le reste.

? Combien d'octets occupe un `double` en général ?
reponse: 8
= `float` 4, `double` 8.

? Que renvoie `strlen("Bonjour")` ?
reponse: 7
= 7 caractères (le `\0` final n'est pas compté).
```

## Flashcards

```cartes
Point d'entrée d'un programme C :: la fonction `main`.
Format d'un int :: `%d`.
`scanf` d'un double :: `%lf`.
`=` et `==` :: affectation et comparaison.
`mod` en C :: `%`.
ET, OU, NON en C :: `&&`, `||`, `!`.
`scanf("%d", &x)` :: le `&` donne l'adresse de x.
`switch` sans `break` :: les cas suivants s'exécutent aussi.
```

## QCM du chapitre

```qcm
? La fonction par laquelle commence l'exécution est…
+ main
- printf
- include
= Point d'entrée.

? En C, la comparaison « égal » s'écrit…
- =
+ ==
- :=
= `=` est l'affectation.

? Pour lire un int, on écrit…
- `scanf("%d", x);`
+ `scanf("%d", &x);`
- `scanf(x);`
= Il faut l'adresse.

? Le format `scanf` d'un double est…
- `%d`
- `%f`
+ `%lf`
= `%f` est pour float.

? `17 / 5` entre deux int vaut…
+ 3
- 3.4
- 4
= Division entière.

? `||` signifie…
- ET
+ OU
- NON
= Disjonction.

? `sqrt` se trouve dans…
- la bibliothèque stdio.h
+ la bibliothèque math.h
- la bibliothèque string.h
= Fonctions mathématiques.

? `int for = 5;` est…
- correct
+ incorrect : for est un mot réservé
- correct si for est en majuscules dans le programme
= Mot réservé.

? Dans un `switch`, `break` sert à…
+ sortir du switch après un cas
- recommencer le switch
- ignorer le cas suivant
= Sinon on « tombe » dans les cas suivants.

? Le C est un langage…
- interprété
+ compilé
- sans types
= Traduit avant l'exécution.
```
