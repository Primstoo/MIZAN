---
id: exercices-examen-blanc
titre: Exercices des diapos corrigés et examen blanc
seance: Révision · exercices des parties I et II, tableaux, matrices, fonctions
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 6.

```exercice Vérifie ton prérequis
? Combien de boucles imbriquées faut-il pour parcourir une matrice ?
reponse: 2
= Une pour les lignes, une pour les colonnes.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « pseudo-code d'abord, C ensuite ».** À l'examen, écris en deux lignes l'idée (variables, boucle, test), puis traduis ligne par ligne. Tu gagnes des points même si la syntaxe C a une petite faute.

> [!piege] Suivre un programme « de tête ». Pour une question « qu'affiche ce programme ? », fais un **tableau des valeurs** des variables tour par tour.

À la fin, tu as refait tous les exercices des diapos et un sujet complet.

## Idée 1 · Les cinq exercices d'algorithmique (diapo 23)

```etapes Corrigés en pseudo-code
Somme de deux nombres :: `Lire A ; Lire B ; S ← A + B ; Écrire "La somme est :", S`.
Pair ou impair :: `Lire n ; Si (n mod 2 = 0) Alors Écrire("pair") Sinon Écrire("impair") FinSi`.
Maximum de trois :: `max ← a ; Si (b > max) Alors max ← b FinSi ; Si (c > max) Alors max ← c FinSi ; Écrire(max)`.
Moyenne de trois notes :: `Lire n1, n2, n3 ; m ← (n1 + n2 + n3) / 3 ; Écrire(m)`.
Âge positif :: `Répéter Lire(age) Jusqu'à (age > 0)`.
```

Traduction en C (valeurs fixées pour pouvoir exécuter) :

```c
#include <stdio.h>
int main(void)
{
    int a = 12, b = 31, c = 7, max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    printf("Max = %d\n", max);

    float n1 = 12, n2 = 15.5, n3 = 9;
    printf("Moyenne = %.2f\n", (n1 + n2 + n3) / 3);

    int n = 14;
    printf("%d est %s\n", n, (n % 2 == 0) ? "pair" : "impair");
    return 0;
}
```

```sortie
Max = 31
Moyenne = 12.17
14 est pair
```

## Idée 2 · L'exercice sur la matrice 3 × 3 (diapo 21 des matrices)

```c
#include <stdio.h>
int main(void)
{
    int M[3][3] = { {4, 9, 2}, {3, 5, 7}, {8, 1, 6} };
    int i, j, somme = 0, max = M[0][0];
    for (i = 0; i < 3; i++) {
        for (j = 0; j < 3; j++) {
            printf("%d ", M[i][j]);
            somme += M[i][j];
            if (M[i][j] > max) max = M[i][j];
        }
        printf("\n");
    }
    printf("Somme = %d, max = %d, diagonale :", somme, max);
    for (i = 0; i < 3; i++) printf(" %d", M[i][i]);
    printf("\n");
    return 0;
}
```

```sortie
4 9 2 
3 5 7 
8 1 6 
Somme = 45, max = 9, diagonale : 4 5 6
```

## Idée 3 · Examen blanc (1 h 30)

```etapes Énoncé
Exercice 1 (4 pts) :: Écrire un algorithme qui lit un entier N > 0 (saisie contrôlée) et affiche la somme des entiers de 1 à N.
Exercice 2 (4 pts) :: Qu'affiche : `int i, s = 0; for (i = 2; i <= 10; i += 2) { if (i == 8) continue; s += i; } printf("%d", s);` ?
Exercice 3 (6 pts) :: Écrire une fonction `int compter(int t[], int n, int v)` qui renvoie le nombre de cases égales à v, et l'utiliser dans main.
Exercice 4 (6 pts) :: Pour une matrice 3 × 3, écrire le code qui calcule la somme de la diagonale secondaire.
```

```c
#include <stdio.h>

int compter(int t[], int n, int v)
{
    int i, c = 0;
    for (i = 0; i < n; i++)
        if (t[i] == v) c++;
    return c;
}

int main(void)
{
    /* Exercice 1 avec N = 5 (la saisie contrôlée serait un do...while) */
    int N = 5, k, s1 = 0;
    for (k = 1; k <= N; k++) s1 += k;
    printf("Ex1 : %d\n", s1);

    /* Exercice 2 */
    int i, s = 0;
    for (i = 2; i <= 10; i += 2) { if (i == 8) continue; s += i; }
    printf("Ex2 : %d\n", s);

    /* Exercice 3 */
    int t[7] = {3, 1, 3, 3, 2, 5, 3};
    printf("Ex3 : %d\n", compter(t, 7, 3));

    /* Exercice 4 */
    int M[3][3] = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };
    int sd = 0;
    for (i = 0; i < 3; i++) sd += M[i][2 - i];
    printf("Ex4 : %d\n", sd);
    return 0;
}
```

```sortie
Ex1 : 15
Ex2 : 22
Ex3 : 4
Ex4 : 15
```

**Exercice 1 en pseudo-code.** `Répéter Lire(N) Jusqu'à (N > 0) ; S ← 0 ; Pour i de 1 à N Faire S ← S + i FinPour ; Écrire(S)`.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours de Hafsa Harrak : ce qui suit s'appuie sur les exercices des diapos. L'épreuve se fait sur papier, sans compilateur : chaque point-virgule, chaque & et chaque indice compte, et le correcteur lit ton code comme une machine. Fais l'examen blanc en 1 h 30, sur papier, puis tape ton code pour le tester.

```etapes
Lire :: tout le sujet, et noter pour chaque exercice s'il demande du pseudo-code ou du C
Commencer :: par l'exercice le plus sûr pour prendre des points vite
Rédiger :: code indenté, déclarations en haut, une instruction par ligne
Relire :: points-virgules, & dans scanf, bornes des boucles, == dans les tests
```

> [!astuce] Pour « qu'affiche ce programme ? », fais un tableau avec une colonne par variable et une ligne par tour de boucle. C'est la méthode qui évite les erreurs de calcul de tête.

> [!attention] Ce qui coûte des points : du code illisible ou non indenté, et un programme sans int main() ou sans return 0;.

## S'exercer

```exercice Refais le sujet
? Exercice 2 : valeur affichée ?
reponse: 22
= 2 + 4 + 6 + 10 (8 est sauté).

? Somme des entiers de 1 à 10 ?
reponse: 55
= (10 × 11) / 2.

? Nombre de 3 dans `{3, 1, 3, 3, 2, 5, 3}` ?
reponse: 4
= Indices 0, 2, 3, 6.

? Somme de la diagonale secondaire de `{{4,9,2},{3,5,7},{8,1,6}}` ?
reponse: 15
= 2 + 5 + 8.
```

## Flashcards

```cartes
Maximum de trois :: max ← a, puis comparer b et c.
Pair :: `n % 2 == 0`.
Somme 1 à N :: accumulateur dans une boucle for.
Tableau en paramètre :: `int t[]` + la taille n.
Suivre un programme :: tableau des variables tour par tour.
```

## QCM du chapitre

```qcm
? Pour le maximum de trois nombres, on commence par…
+ max ← a
- max ← 0
- max ← a + b + c
= Puis on compare b et c.

? `(n1 + n2 + n3) / 3` avec des float donne…
+ une moyenne réelle
- une division entière
- une erreur
= Au moins un réel dans le calcul.

? Pour une saisie « jusqu'à obtenir une valeur positive », on utilise…
- Pour
+ Répéter … Jusqu'à
- Selon
= Au moins une saisie.

? Dans l'exercice 2, la valeur 8…
- est ajoutée deux fois
+ est sautée par continue
- arrête la boucle
= continue saute la fin du tour.

? Un tableau passé à une fonction s'écrit dans l'en-tête…
+ `int t[], int n`
- `int t, int n`
- `int t[n]` seul
= La fonction ne connaît pas la taille seule.

? La somme de la diagonale secondaire d'une matrice 3 × 3 utilise…
- `M[i][i]`
+ `M[i][2 - i]`
- `M[2][i]`
= j = N − 1 − i.

? `for (i = 2; i <= 10; i += 2)` fait…
- 10 tours
+ 5 tours
- 4 tours
= i = 2, 4, 6, 8, 10.

? `(n % 2 == 0) ? "pair" : "impair"` est…
+ une expression conditionnelle
- une boucle
- une déclaration
= Opérateur ternaire, équivalent compact d'un if/else.

? Pour répondre à « qu'affiche ce programme ? », le plus sûr est de…
+ faire un tableau des valeurs tour par tour
- deviner le résultat final
- compter les lignes du programme
= On suit chaque variable.

? Le carré magique `{{4,9,2},{3,5,7},{8,1,6}}` a une somme totale de…
- 15
+ 45
- 9
= 1 + 2 + … + 9.
```
