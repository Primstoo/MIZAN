---
id: pointeurs
titre: Pointeurs · adresse, *, arithmétique, tableaux (TP 1 corrigé)
seance: Langage C (Pr Lasfar) · pointeurs · TP 1 exercices 1 à 5
importance: 5
---

## Avant de commencer

Il faut savoir qu'une variable occupe une case mémoire qui a une **adresse** (cours d'architecture).

```exercice Vérifie ton prérequis
? Combien d'octets occupe un `int` sur un PC actuel ?
reponse: 4
= C'est aussi le pas d'un pointeur sur int.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « adresse postale ».** `&n` est l'adresse de la maison n ; un pointeur `p` est un papier où l'on a écrit cette adresse ; `*p` veut dire « aller à l'adresse et regarder dans la maison ».

> [!piege] Confondre `*P + 2` (la valeur pointée, **plus 2**) et `*(P + 2)` (la valeur **deux cases plus loin**).

À la fin, tu lis une expression sur pointeurs sans te tromper et tu parcours un tableau avec deux pointeurs.

## Idée 1 · Déclarer, initialiser, déréférencer

```c
#include <stdio.h>
int main(void) {
    int n = 123, *p1;
    p1 = &n;          /* p1 contient l'adresse de n */
    *p1 = 456;        /* on modifie n à travers p1 */
    printf("n = %d, *p1 = %d, p1 == &n : %d\n", n, *p1, p1 == &n);
    return 0;
}
```

```sortie
n = 456, *p1 = 456, p1 == &n : 1
```

| Écriture | Sens |
|---|---|
| `int *p;` | p est un pointeur sur int |
| `p = &n;` | p reçoit l'adresse de n |
| `*p` | la valeur rangée à l'adresse p |
| `%p` | format pour afficher une adresse |

## Idée 2 · Pointeurs et tableaux (TP 1, ex. 3)

Le nom d'un tableau est l'adresse de sa première case : `P = A` équivaut à `P = &A[0]`. `P + i` avance de **i cases** (pas de i octets).

```grille int A[] = {12, 23, 34, 45, 56, 67, 78, 89, 90} ; P = A
#cols: A[0] A[1] A[2] A[3] A[4] A[5] A[6] A[7] A[8]
#rows: valeur
*12 23 !34 45 56 67 78 89 90
```

```c
#include <stdio.h>
int main(void) {
    int A[] = {12, 23, 34, 45, 56, 67, 78, 89, 90};
    int *P = A;
    printf("a) %d\n", *P + 2);
    printf("b) %d\n", *(P + 2));
    printf("d) &A[%ld]\n", (long)(&A[4] - 3 - A));
    printf("e) &A[%ld]\n", (long)(A + 3 - A));
    printf("f) %ld\n", (long)(&A[7] - P));
    printf("g) &A[%ld]\n", (long)(P + (*P - 10) - A));
    printf("h) %d\n", *(P + *(P + 8) - A[7]));
    return 0;
}
```

```sortie
a) 14
b) 34
d) &A[1]
e) &A[3]
f) 7
g) &A[2]
h) 23
```

> [!attention] c) `&P + 1` est l'adresse **qui suit la variable P elle-même** (et non une case de A). Elle n'a pas de sens utile ; c'est une question piège.

## Idée 3 · Deux pointeurs qui parcourent (TP 1, ex. 4 et 5)

```c
#include <stdio.h>
int main(void) {
    int A[] = {5, 3, 5, 8, 5, 1}, n = 6, X = 5;
    int *P1, *P2, AIDE;
    for (P1 = A, P2 = A; P1 < A + n; P1++)   /* ex. 4 : supprimer X */
        if (*P1 != X) { *P2 = *P1; P2++; }
    n = P2 - A;
    for (P1 = A, P2 = A + n - 1; P1 < P2; P1++, P2--) {  /* ex. 5 : inverser */
        AIDE = *P1; *P1 = *P2; *P2 = AIDE;
    }
    for (P1 = A; P1 < A + n; P1++) printf("%d ", *P1);
    printf("(n = %d)\n", n);
    return 0;
}
```

```sortie
1 8 3 (n = 3)
```

```etapes Ex. 2 : permuter n et m avec des pointeurs
Fonction :: `void permuter(int *a, int *b)` reçoit les **adresses**.
Échange :: `int c = *a; *a = *b; *b = c;`.
Appel :: `permuter(&n, &m);` : sans les `&`, la fonction travaillerait sur des copies.
```

## Ce qui tombe à l'examen

> [!prof] Le devoir surveillé d'algorithmique 2023-2024 (EST Salé, GI) compte quatre exercices courts : une fonction qui teste une propriété d'un entier, un parcours de tableau à deux dimensions, une boucle TANT QUE avec compteur, un parcours avec test. Le TP 1 ajoute les expressions sur pointeurs. On écrit à la main, sans compilateur : chaque erreur de syntaxe ou de borne se paie. Question type du TP 1 : donner la valeur de `*P + 2`, `*(P + 2)`, `&T[4] - P`… pour un tableau et un pointeur donnés.

```etapes
Dessiner :: le tableau case par case, avec ses indices
Placer P :: repérer la case pointée
Lire l'expression :: `*P + 2` est la valeur pointée plus 2 ; `*(P + 2)` est la valeur deux cases plus loin
Différence :: `&T[i] - P` compte des cases, pas des octets
```

> [!astuce] Lis `*` comme « le contenu de ». `*(P + 2)` devient « le contenu de la case P + 2 ». Les parenthèses décident de ce qui se fait en premier.

> [!attention] Ce qui coûte des points : confondre `*P + 2` et `*(P + 2)`, et utiliser un pointeur avant de lui donner une adresse.

## S'exercer

```exercice Exercices types
? `int A[] = {12, 23, 34}; int *P = A;` : valeur de `*(P + 1)` ?
reponse: 23
= Deuxième case.

? Même tableau : valeur de `*P + 1` ?
reponse: 13
= $12 + 1$.

? `&A[7] - &A[2]` vaut ?
reponse: 5
= Différence d'indices.

? Si `P` vaut l'adresse 1000 (int de 4 octets), quelle adresse vaut `P + 3` ?
reponse: 1012
= $1000 + 3\times4$.
```

## Flashcards

```cartes
`&n` :: adresse de n.
`*p` :: valeur rangée à l'adresse p.
`P + i` :: adresse de la case i plus loin (i × taille du type).
`*P + 2` contre `*(P + 2)` :: valeur + 2 / valeur 2 cases plus loin.
Nom d'un tableau :: adresse de sa première case.
Différence de deux pointeurs :: nombre de cases entre eux.
Passage par adresse :: `void f(int *a)`, appel `f(&n)`.
```

## QCM du chapitre

```qcm
? `int *p = &n;` : `*p` vaut…
+ la valeur de n
- l'adresse de n
- l'adresse de p
= Déréférencement.

? `*(P + 2)` avec `P = A` vaut…
- `A[0] + 2`
+ `A[2]`
- `&A[2]`
= Deux cases plus loin.

? `A + 3` est…
- la valeur A[3]
+ l'adresse de A[3]
- la valeur A[0] + 3
= Un nom de tableau est une adresse.

? `&A[7] - P` (P = A) vaut…
+ 7
- 28
- 89
= Nombre de cases.

? Pour qu'une fonction modifie une variable de l'appelant, on lui passe…
- sa valeur
+ son adresse
- son nom
= Passage par adresse.

? Le format printf d'une adresse est…
- `%d`
+ `%p`
- `%a`
= Pointeur.

? `P++` sur un pointeur d'int…
+ avance d'une case (4 octets)
- avance d'un octet
- ajoute 1 à la valeur pointée
= Arithmétique des pointeurs.

? `*(P + *(P + 8) - A[7])` vaut…
- 90
+ 23
- 89
= $90 - 89 = 1$, donc `*(P + 1)`.

? Pour inverser un tableau avec deux pointeurs, la boucle tourne tant que…
+ `P1 < P2`
- `P1 != 0`
- `P2 < A + n`
= On s'arrête au milieu.

? Après suppression des X, la nouvelle taille vaut…
- `P1 - A`
+ `P2 - A`
- `n - 1`
= P2 pointe juste après le dernier élément gardé.
```
