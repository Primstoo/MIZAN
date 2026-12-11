---
id: tableaux-chaines
titre: Tableaux et chaînes de caractères · parcours, recherche, matrices, string.h
seance: Langage C (Pr Lasfar) · tableaux, chaînes de caractères · devoir 2023-2024 ex. 2 et 4
importance: 5
---

## Avant de commencer

Il faut savoir écrire une boucle `for` (chapitre 3).

```exercice Vérifie ton prérequis
? Combien de tours fait `for (i = 0; i < 5; i++)` ?
reponse: 5
= i = 0, 1, 2, 3, 4.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « casiers numérotés à partir de 0 ».** `int T[5]` réserve 5 casiers : `T[0]` à `T[4]`. Un parcours, c'est `for (i = 0; i < n; i++)`, toujours avec `<`.

> [!piege] Écrire `i <= n` : on lit `T[n]`, une case **qui n'existe pas**. Le C ne prévient pas ; le programme affiche n'importe quoi ou plante.

À la fin, tu parcours un tableau et une matrice, et tu manipules une chaîne avec `string.h`.

## Idée 1 · Tableau à une dimension

```grille int T[5] = {12, 23, 34, 45, 56}
#cols: T[0] T[1] T[2] T[3] T[4]
#rows: valeur
*12 23 34 45 !56
```

```c
#include <stdio.h>
int main(void) {
    int T[] = {12, 23, 34, 45, 56};
    int n = 5, i, s = 0, max = T[0];
    for (i = 0; i < n; i++) {
        s += T[i];
        if (T[i] > max) max = T[i];
    }
    printf("somme %d, moyenne %.1f, max %d\n", s, (float)s / n, max);
    return 0;
}
```

```sortie
somme 170, moyenne 34.0, max 56
```

> [!retenir] Pour une moyenne, on **convertit** avant de diviser : `(float)s / n`. Sinon `170 / 5` va bien, mais `171 / 5` donnerait 34 au lieu de 34,2.

## Idée 2 · Tableau à deux dimensions (devoir 2023-2024, ex. 2)

`int M[3][4]` : 3 lignes, 4 colonnes. On parcourt avec **deux boucles imbriquées**.

```c
#include <stdio.h>
int main(void) {
    int M[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int i, j, s = 0;
    for (i = 0; i < 2; i++)
        for (j = 0; j < 3; j++)
            s += M[i][j];
    printf("somme %d, moyenne %.2f\n", s, s / 6.0);
    return 0;
}
```

```sortie
somme 21, moyenne 3.50
```

## Idée 3 · Chaînes de caractères

Une chaîne est un tableau de `char` terminé par `'\0'`. `char nom[] = "Siham";` occupe **6** cases.

| Fonction (`string.h`) | Rôle |
|---|---|
| `strlen(s)` | longueur sans le `'\0'` |
| `strcpy(d, s)` | copie s dans d |
| `strcat(d, s)` | ajoute s à la fin de d |
| `strcmp(a, b)` | 0 si égales |

```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>
int main(void) {
    char s[] = "bonjour siham";
    int i;
    for (i = 0; s[i] != '\0'; i++) s[i] = toupper(s[i]);
    printf("%s (%zu caracteres)\n", s, strlen(s));
    return 0;
}
```

```sortie
BONJOUR SIHAM (13 caracteres)
```

> [!prof] C'est l'exercice 4 de « Quelques exercices pour réviser » : saisir une chaîne en minuscules et l'afficher en majuscules.

## Ce qui tombe à l'examen

> [!prof] Le devoir surveillé d'algorithmique 2023-2024 (EST Salé, GI) compte quatre exercices courts : une fonction qui teste une propriété d'un entier, un parcours de tableau à deux dimensions, une boucle TANT QUE avec compteur, un parcours avec test. Le TP 1 ajoute les expressions sur pointeurs. On écrit à la main, sans compilateur : chaque erreur de syntaxe ou de borne se paie. Exercice type du devoir : parcourir une matrice pour calculer une somme et une moyenne, ou chercher un élément dans un tableau.

```etapes
Déclarer :: `int T[N];` ou `int M[L][C];`
Parcourir :: `for (i = 0; i < N; i++)`, deux boucles imbriquées pour une matrice
Accumuler :: une variable de somme, de compteur ou de maximum, initialisée avant la boucle
Conclure :: afficher le résultat après la boucle, pas dedans
```

> [!astuce] Initialise un maximum avec la première case `T[0]`, jamais avec 0 : un tableau de nombres négatifs donnerait un faux résultat.

> [!attention] Ce qui coûte des points : `i <= n` (on sort du tableau), et une moyenne calculée en division entière.

## S'exercer

```exercice Exercices types
? Indice de la dernière case de `int T[10]` ?
reponse: 9
= De 0 à 9.

? Combien d'octets occupe `char s[] = "EST"` ?
reponse: 4
= 3 lettres + `'\0'`.

? `strlen("Salé 2026")` si « é » compte pour 2 octets (UTF-8) ?
reponse: 10
= S, a, l, é (2), espace, 2, 0, 2, 6.

? Combien de cases dans `int M[3][4]` ?
reponse: 12
= 3 × 4.
```

## Flashcards

```cartes
Indices de `int T[n]` :: de 0 à n − 1.
Parcours :: `for (i = 0; i < n; i++)`.
Matrice `M[l][c]` :: deux boucles imbriquées.
Fin de chaîne :: `'\0'`.
`strlen` :: longueur sans le `'\0'`.
`strcmp(a, b) == 0` :: chaînes égales.
Moyenne réelle :: `(float)somme / n`.
```

## QCM du chapitre

```qcm
? `int T[5];` : quelle case n'existe pas ?
- T[0]
- T[4]
+ T[5]
= Indices 0 à 4.

? Un parcours correct de T de taille n s'écrit…
+ `for (i = 0; i < n; i++)`
- `for (i = 1; i <= n; i++)`
- `for (i = 0; i <= n; i++)`
= Commence à 0, s'arrête avant n.

? `char s[10] = "abc";` : `strlen(s)` vaut…
- 10
+ 3
- 4
= Le `'\0'` n'est pas compté.

? Pour comparer deux chaînes en C, on utilise…
- `==`
+ `strcmp`
- `strlen`
= `==` compare les adresses.

? `M[1][2]` dans `int M[2][3]` est…
+ la case ligne 1, colonne 2 (dernière case)
- hors du tableau (lignes 1 et 2 seulement)
- la case ligne 2, colonne 3
= Lignes 0-1, colonnes 0-2.

? Moyenne de 171 sur 5 avec `171 / 5` (int) donne…
- 34,2
+ 34
- 35
= Division entière.

? `toupper('a')` renvoie…
+ 'A'
- 'a', sans changement
- 97, le code ASCII de 'a'
= Bibliothèque `ctype.h`.

? Une chaîne se termine par…
- un espace
+ le caractère nul `'\0'`
- un retour à la ligne
= Marqueur de fin.

? `strcat(d, s)`…
- copie s à la place de d
+ ajoute s à la fin de d
- compare d et s
= Concaténation.

? Pour trouver le maximum d'un tableau, on initialise max à…
- 0, la plus petite valeur utile
+ la première case T[0]
- 1000, une valeur très grande
= 0 serait faux si tout est négatif.
```
