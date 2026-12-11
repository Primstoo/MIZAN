---
id: matrices
titre: Les matrices (tableaux à deux dimensions)
seance: Chapitre 3 (matrices)
importance: 5
---

## Avant de commencer

Il faut savoir parcourir un tableau à une dimension (chapitre 4).

```exercice Vérifie ton prérequis
? Dernier indice valide de `int t[3];` ?
reponse: 2
= 0, 1, 2.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tableau de ligne × colonne ».** `M[i][j]` : **i = ligne, j = colonne**. Deux boucles imbriquées : la boucle externe choisit la ligne, la boucle interne parcourt ses colonnes.

> [!piege] Calculer une moyenne avec `somme / 6` quand `somme` est un `int` : la division est **entière**. Écris `somme / 6.0`.

À la fin, tu sais déclarer, remplir et afficher une matrice, calculer la somme d'une ligne, d'une colonne, le maximum, et parcourir les diagonales.

## Idée 1 · Déclarer, initialiser, accéder

```grille int M[2][3] = {{1, 2}, {4}}; (orange = mis à 0)
#cols: j=0 j=1 j=2
#rows: i=0 i=1
1 2 *0
4 *0 *0
```

- `type nom[lignes][colonnes];` ex. `float notes[30][3];` (30 étudiants, 3 matières) ;
- chaque `{…}` intérieur est une **ligne** ; les cases non précisées valent 0 ;
- pour `int M[3][4]`, la dernière case est `M[2][3]`.

## Idée 2 · Parcours complet : affichage, somme, moyenne, maximum

```c
#include <stdio.h>
int main(void)
{
    int M[2][3] = { {1, 2, 3}, {4, 5, 6} };
    int i, j, somme = 0, max = M[0][0];
    for (i = 0; i < 2; i++)
    {
        for (j = 0; j < 3; j++)
        {
            printf("%d ", M[i][j]);
            somme += M[i][j];
            if (M[i][j] > max) max = M[i][j];
        }
        printf("\n");          /* passe à la ligne suivante */
    }
    printf("Somme = %d, max = %d\n", somme, max);
    printf("Moyenne (somme / 6)   = %.2f\n", (float)(somme / 6));
    printf("Moyenne (somme / 6.0) = %.2f\n", somme / 6.0);
    return 0;
}
```

```sortie
1 2 3 
4 5 6 
Somme = 21, max = 6
Moyenne (somme / 6)   = 3.00
Moyenne (somme / 6.0) = 3.50
```

> [!attention] La diapo 15 écrit `moyenne = somme / 6;` et annonce 3.50. Avec `int somme`, ce code donne **3.00** (division entière, puis conversion). La diapo le signale à côté (« utiliser 6.0 ») : c'est bien `somme / 6.0` qu'il faut écrire.

## Idée 3 · Une ligne, une colonne

```c
#include <stdio.h>
int main(void)
{
    int M[2][3] = { {1, 2, 3}, {4, 5, 6} };
    int i, j, sl = 0, sc = 0;
    for (j = 0; j < 3; j++) sl += M[1][j];   /* ligne 1 fixée */
    for (i = 0; i < 2; i++) sc += M[i][2];   /* colonne 2 fixée */
    printf("Ligne 1 : %d, colonne 2 : %d\n", sl, sc);
    return 0;
}
```

```sortie
Ligne 1 : 15, colonne 2 : 9
```

## Idée 4 · Matrice carrée et diagonales

```grille Diagonale principale (orange, i = j) et secondaire (bleu, j = N − 1 − i)
#cols: 0 1 2
#rows: 0 1 2
*1 2 !3
4 *5 6
!7 8 *9
```

```c
#include <stdio.h>
int main(void)
{
    int M[3][3] = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };
    int i;
    for (i = 0; i < 3; i++) printf("%d ", M[i][i]);
    printf("| ");
    for (i = 0; i < 3; i++) printf("%d ", M[i][2 - i]);
    printf("\n");
    return 0;
}
```

```sortie
1 5 9 | 3 5 7 
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours de Hafsa Harrak : ce qui suit s'appuie sur les exercices des diapos. L'épreuve se fait sur papier, sans compilateur : chaque point-virgule, chaque & et chaque indice compte, et le correcteur lit ton code comme une machine. Exercice type (diapo 21) : remplir une matrice, l'afficher, calculer une somme ou une moyenne, puis travailler sur une ligne, une colonne ou une diagonale.

```etapes
Déclarer :: int m[L][C];
Parcourir :: deux boucles imbriquées, i pour les lignes et j pour les colonnes
Une ligne ou une colonne :: une seule boucle, l'autre indice reste fixe
Diagonales :: m[i][i] pour la principale, m[i][n - 1 - i] pour la secondaire
```

> [!astuce] Pour afficher une matrice en forme de tableau, mets le printf("\n") après la boucle des colonnes, dans la boucle des lignes. Le correcteur vérifie souvent ce détail.

> [!attention] Ce qui coûte des points : inverser i et j, et oublier la division réelle (6.0) pour une moyenne.

## S'exercer

```exercice Exercices types
? Combien de cases a `int M[3][4];` ?
reponse: 12
= 3 × 4.

? Somme de la ligne 1 de `{{1,2,3},{4,5,6}}` ?
reponse: 15
= 4 + 5 + 6.

? Somme de la diagonale principale de `{{1,2,3},{4,5,6},{7,8,9}}` ?
reponse: 15
= 1 + 5 + 9.

? Valeur affichée par `printf("%.2f", (float)(21 / 6));` ?
reponse: 3
= Division entière : 3, affichée 3.00.
```

## Flashcards

```cartes
`M[i][j]` :: i = ligne, j = colonne.
Parcours d'une matrice :: deux boucles for imbriquées.
Afficher ligne par ligne :: `printf("\n")` après la boucle interne.
Diagonale principale :: `M[i][i]`.
Diagonale secondaire (taille N) :: `M[i][N - 1 - i]`.
Moyenne réelle :: `somme / 6.0`, pas `somme / 6`.
```

## QCM du chapitre

```qcm
? Dans `M[i][j]`, i désigne…
+ la ligne
- la colonne
- la taille
= Diapo 8.

? `int M[2][3]` contient…
- 5 cases
+ 6 cases
- 3 cases
= 2 lignes × 3 colonnes.

? La dernière case de `int M[3][4]` est…
- M[3][4]
+ M[2][3]
- M[4][3]
= Indices à partir de 0.

? Pour parcourir toute une matrice, il faut en général…
+ deux boucles imbriquées
- une seule boucle
- un switch
= Une par dimension.

? Les éléments de la diagonale principale vérifient…
+ i = j
- i + j = 0
- j = N − 1 − i
= La dernière formule est la diagonale secondaire.

? Avec `int somme = 21;`, `somme / 6` vaut…
- 3.5
+ 3
- 4
= Division entière.

? Pour sommer la colonne 2, on fixe…
- la ligne 2 et on fait varier j
+ la colonne 2 et on fait varier i
- i = 2 et j = 2 en même temps
= `M[i][2]`.

? Une matrice est carrée si…
+ elle a autant de lignes que de colonnes
- tous ses éléments sont égaux
- elle a 4 cases
= Ex. 3 × 3.

? Après `int M[2][3] = {{1, 2}, {4}};`, M[1][2] vaut…
- 4
+ 0
- 2
= Case non précisée.

? Pour afficher une matrice sous forme de tableau, on place `printf("\n")`…
- dans la boucle interne
+ après la boucle interne
- avant les deux boucles
= Une fois par ligne.
```
