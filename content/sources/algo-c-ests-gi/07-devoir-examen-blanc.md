---
id: devoir-algo-gi
titre: Devoir surveillé d'algorithmique 2023-2024 corrigé · examen blanc
seance: Devoir surveillé, matière Algorithme, EST Salé, filière Informatique, 2023-2024
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 6.

```exercice Vérifie ton prérequis
? Combien vaut `12 % 2` ?
reponse: 0
= 12 est pair.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une boucle, un compteur, une condition ».** Les quatre exercices du devoir sont des parcours : de 1 à n, d'un tableau, ou tant qu'on n'est pas arrivé à 1.

> [!piege] Pour la suite de Syracuse, compter les **transformations** et non les nombres affichés : avec 12, on affiche 10 nombres mais on fait 9 transformations.

À la fin, tu as fait les quatre exercices du devoir et un sujet blanc du même format.

## Idée 1 · Le sujet

| Ex. | Énoncé | Chapitre |
|---|---|---|
| 1 | fonction qui renvoie 1 si un entier est parfait, 0 sinon | 6 |
| 2 | somme et moyenne des éléments d'un tableau à deux dimensions | 4 |
| 3 | suite de Syracuse : afficher les entiers jusqu'à 1 et compter les transformations | 2 |
| 4 | afficher les éléments du tableau dont le carré est aussi dans le tableau | 4 |

## Idée 2 · Ex. 3 : la suite de Syracuse

Règle : si n est pair, $n \leftarrow n/2$, sinon $n \leftarrow 3n + 1$ ; on s'arrête à 1.

```c
#include <stdio.h>
int main(void) {
    int n = 12, nb = 0;
    printf("%d ", n);
    while (n != 1) {
        if (n % 2 == 0) n = n / 2;
        else n = 3 * n + 1;
        nb++;
        printf("%d ", n);
    }
    printf("\nLe nombre de transformations necessaires avant d'arriver a 1 est : %d\n", nb);
    return 0;
}
```

```sortie
12 6 3 10 5 16 8 4 2 1 
Le nombre de transformations necessaires avant d'arriver a 1 est : 9
```

C'est exactement l'exemple d'exécution de l'énoncé.

## Idée 3 · Ex. 4 : éléments dont le carré est présent

```c
#include <stdio.h>
int main(void) {
    int T[] = {1, 2, 4, 7, 11, 5, 16, 25, 8}, n = 9, i, j;
    printf("Les elements dont le carre est present : ");
    for (i = 0; i < n; i++)
        for (j = 0; j < n; j++)
            if (j != i && T[j] == T[i] * T[i]) printf("%d ", T[i]);
    printf("\n");
    return 0;
}
```

```sortie
Les elements dont le carre est present : 2 4 5 
```

> [!attention] L'énoncé attend « 2, 4, 5 ». Or 1 a aussi son carré (1) dans le tableau : c'est lui-même. Pour retrouver la réponse attendue, on exige que le carré soit **une autre case** (`j != i`). Dis-le dans ta copie.

## Idée 4 · Ex. 2 en pseudo-code

```text
ALGORITHME SommeMoyenne
VARIABLES M : TABLEAU[1..L, 1..C] DE REEL
          i, j : ENTIER ; S, Moy : REEL
DEBUT
   S ← 0
   POUR i ← 1 A L FAIRE
      POUR j ← 1 A C FAIRE
         S ← S + M[i, j]
      FINPOUR
   FINPOUR
   Moy ← S / (L * C)
   ECRIRE('Somme = ', S, ' Moyenne = ', Moy)
FIN
```

## Ce qui tombe à l'examen

> [!prof] Le devoir surveillé d'algorithmique 2023-2024 (EST Salé, GI) compte quatre exercices courts : une fonction qui teste une propriété d'un entier, un parcours de tableau à deux dimensions, une boucle TANT QUE avec compteur, un parcours avec test. Le TP 1 ajoute les expressions sur pointeurs. On écrit à la main, sans compilateur : chaque erreur de syntaxe ou de borne se paie. Refais le devoir corrigé sur papier, sans ordinateur, puis vérifie tes programmes en les compilant.

```etapes
Lire :: les quatre exercices, en repérant la boucle et la structure de données de chacun
Écrire :: le pseudo-code ou le C, avec déclarations complètes
Tracer :: chaque programme à la main sur un petit exemple
Relire :: points-virgules, accolades, & dans scanf
```

> [!astuce] Pour Syracuse, compte les transformations, pas les nombres affichés : avec 12, on affiche 10 nombres pour 9 transformations.

> [!attention] Ce qui coûte des points : du code juste mais illisible. Indente tes blocs : le correcteur lit à la main.

## S'exercer

```exercice Examen blanc
? Ex. 1. Nombre de transformations de Syracuse en partant de 6 ?
reponse: 8
= 6, 3, 10, 5, 16, 8, 4, 2, 1.

? Ex. 2. Nombre de transformations en partant de 7 ?
reponse: 16
= 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1.

? Ex. 3. Moyenne de la matrice {{2, 4}, {6, 8}} ?
reponse: 5
= $20 / 4$.

? Ex. 4. Dans {3, 9, 81, 5}, combien d'éléments ont leur carré dans le tableau ?
reponse: 2
= 3 (9) et 9 (81).

? Ex. 5. Plus petit nombre parfait supérieur à 100 ?
reponse: 496
= Après 6 et 28.
```

## Flashcards

```cartes
Syracuse :: pair → n/2 ; impair → 3n + 1 ; arrêt à 1.
Transformations pour 12 :: 9.
Moyenne d'une matrice L × C :: somme / (L × C).
Carré présent dans le tableau :: double boucle, test `T[j] == T[i]*T[i]`.
Nombres parfaits :: 6, 28, 496, 8128.
```

## QCM du chapitre

```qcm
? Pour Syracuse, la boucle la plus adaptée est…
- POUR
+ TANT QUE n ≠ 1
- CAS
= On ne connaît pas le nombre de tours.

? Après 5 dans la suite de Syracuse vient…
- 2
+ 16
- 10
= 5 est impair : $3\times5 + 1$.

? Pour l'ex. 4, il faut…
+ deux boucles imbriquées
- une seule boucle
- une instruction CAS
= Chaque élément contre chaque élément.

? La moyenne d'un tableau 3 × 4 se calcule en divisant la somme par…
- 7
+ 12
- 3
= Nombre de cases.

? 1 a son carré dans {1, 2, 4} …
+ oui, mais c'est la même case
- non
- seulement si on trie
= D'où la condition `j != i`.

? Le nombre de transformations pour 1 est…
+ 0
- 1
- infini
= On est déjà arrivé.

? `n % 2 == 0` teste si n est…
- impair
+ pair
- premier
= Reste nul.

? Une fonction qui « retourne 1 si parfait et 0 sinon » a pour type de retour…
+ int
- void
- char*
= Elle renvoie un entier.

? Dans `while (n != 1)`, si l'on oublie de modifier n…
- la boucle s'arrête
+ la boucle ne s'arrête jamais
- n devient 1
= Boucle infinie.

? 8128 est…
- premier
+ parfait
- pair et carré
= Quatrième nombre parfait.
```
