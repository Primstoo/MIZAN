---
id: tableaux
titre: Les tableaux à une dimension
seance: Chapitre 2 (tableaux) · photo du tableau : recherche d'occurrences
importance: 5
---

## Avant de commencer

Il faut savoir écrire une boucle `for` (chapitre 3).

```exercice Vérifie ton prérequis
? Combien de tours fait `for (i = 0; i < 5; i++)` ?
reponse: 5
= i vaut 0, 1, 2, 3, 4.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une rangée de casiers numérotés à partir de 0 ».** `int notes[5]` crée 5 casiers : `notes[0]` à `notes[4]`. Une boucle `for` les visite un par un.

> [!piege] Écrire `for (i = 0; i <= 5; i++)` pour un tableau de 5 cases : `t[5]` **n'existe pas**. Le compilateur ne dit rien, le programme lit n'importe quoi en mémoire.

À la fin, tu sais déclarer, initialiser, remplir, afficher un tableau, et calculer somme, moyenne, maximum et nombre d'occurrences.

## Idée 1 · Déclarer et initialiser

```grille int t[5] = {1, 2}; (orange = valeurs mises à 0)
#cols: t[0] t[1] t[2] t[3] t[4]
1 2 *0 *0 *0
```

- forme générale : `type nom[taille];` (taille connue à la déclaration) ;
- `int t[5] = {14, 27, 3, 18, 81};` initialisation complète ;
- `int t[5] = {1, 2};` initialisation partielle : les autres cases valent **0** ;
- toutes les cases ont **le même type**.

## Idée 2 · Parcourir : somme, moyenne, maximum

```c
#include <stdio.h>
int main(void)
{
    int t[6] = {12, 15, 10, 18, 14, 9};
    int i, somme = 0, max = t[0];
    for (i = 0; i < 6; i++)
    {
        printf("%d ", t[i]);
        somme = somme + t[i];
        if (t[i] > max)
            max = t[i];
    }
    printf("\nSomme = %d\n", somme);
    printf("Moyenne = %.2f\n", somme / 6.0);
    printf("Max = %d\n", max);
    return 0;
}
```

```sortie
12 15 10 18 14 9 
Somme = 78
Moyenne = 13.00
Max = 18
```

C'est la solution de l'**exercice d'application** de la diapo 13 (6 entiers, affichage, somme, maximum), avec des valeurs fixées au lieu d'une saisie.

> [!retenir] Pour le maximum, on initialise `max` avec **le premier élément**, pas avec 0 : si toutes les valeurs sont négatives, 0 serait faux.

## Idée 3 · Remplir au clavier

```c nontest
int notes[5], i;
for (i = 0; i < 5; i++)
{
    printf("Note %d : ", i + 1);
    scanf("%d", &notes[i]);   /* & devant notes[i] */
}
```

## Idée 4 · Rechercher une valeur (exercice fait au tableau)

Le programme du cours lit la taille `n`, les éléments, une valeur `v`, puis affiche les indices où `v` apparaît et le nombre d'occurrences. Version testée avec des valeurs fixées :

```c
#include <stdio.h>
int main(void)
{
    int t[8] = {4, 7, 4, 1, 9, 4, 7, 2};
    int n = 8, v = 4, i, occurrences = 0;
    printf("Indices ou %d apparait :", v);
    for (i = 0; i < n; i++)
    {
        if (t[i] == v)
        {
            occurrences++;
            printf(" %d", i);
        }
    }
    printf("\nNombre d'occurrences de %d : %d\n", v, occurrences);
    return 0;
}
```

```sortie
Indices ou 4 apparait : 0 2 5
Nombre d'occurrences de 4 : 3
```

> [!prof] Au tableau, le tableau est déclaré `int t[n];` après avoir lu `n` : c'est un tableau à taille variable, autorisé depuis C99. Il ne peut pas être initialisé avec `{…}`.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours de Hafsa Harrak : ce qui suit s'appuie sur les exercices des diapos. L'épreuve se fait sur papier, sans compilateur : chaque point-virgule, chaque & et chaque indice compte, et le correcteur lit ton code comme une machine. Exercices types : remplir un tableau au clavier puis calculer une somme, une moyenne, un maximum, ou chercher une valeur.

```etapes
Déclarer :: int t[N]; avec N la taille annoncée
Remplir :: for (i = 0; i < N; i++) scanf("%d", &t[i]);
Parcourir :: même boucle, avec une variable de cumul initialisée avant (somme = 0, max = t[0])
Afficher :: le résultat après la boucle, pas dedans
```

> [!astuce] Pour un maximum, initialise avec t[0] et pas avec 0 : si toutes les valeurs sont négatives, 0 donnerait un faux maximum.

> [!attention] Ce qui coûte des points : i <= N au lieu de i < N, et une moyenne calculée avec une division entière.

## S'exercer

```exercice Exercices types
? Dernier indice valide de `int t[10];` ?
reponse: 9
= Indices de 0 à 9.

? Valeur de `t[3]` après `int t[5] = {1, 2};` ?
reponse: 0
= Les cases non précisées valent 0.

? Somme des éléments de `{12, 15, 10, 18, 14, 9}` ?
reponse: 78
= Vérifiée par le programme.

? Nombre d'occurrences de 7 dans `{4, 7, 4, 1, 9, 4, 7, 2}` ?
reponse: 2
= Indices 1 et 6.
```

## Flashcards

```cartes
Premier indice d'un tableau C :: 0.
Indices valides de `int t[N]` :: 0 à N − 1.
Initialisation partielle :: les cases restantes valent 0.
Parcours :: `for (i = 0; i < N; i++)`.
Initialiser max :: avec t[0], pas avec 0.
Compter des occurrences :: compteur++ quand `t[i] == v`.
```

## QCM du chapitre

```qcm
? `int notes[5];` crée…
+ 5 cases d'entiers, notes[0] à notes[4]
- 5 cases, notes[1] à notes[5]
- 6 cases, notes[0] à notes[5]
= Indices à partir de 0.

? Après `int t[5] = {1, 2};`, t[4] vaut…
- 2
+ 0
- une valeur au hasard
= Initialisation partielle.

? La bonne boucle pour parcourir `int t[5]` est…
+ `for (i = 0; i < 5; i++)`
- `for (i = 0; i <= 5; i++)`
- `for (i = 1; i <= 5; i++)`
= Indices 0 à 4.

? Pour lire t[i] au clavier, on écrit…
- `scanf("%d", t[i]);`
+ `scanf("%d", &t[i]);`
- `scanf("%d", &t);`
= Adresse de la case.

? Toutes les cases d'un tableau ont…
+ le même type
- des types différents
- le type char
= Déclaré une fois pour toutes.

? Pour chercher le maximum, on initialise max avec…
- 0
+ t[0]
- la taille du tableau
= Sinon faux pour des valeurs négatives.

? `somme / 6` avec somme entière donne…
+ une division entière
- une division réelle
- une erreur de compilation
= Utiliser 6.0 pour une moyenne réelle.

? Accéder à t[5] pour `int t[5]`…
- donne toujours 0
+ sort du tableau, sans erreur signalée
- agrandit le tableau d'une case
= Indice hors limites.

? Un tableau permet de…
+ regrouper des valeurs de même type sous un seul nom
- stocker des valeurs de types différents
- éviter les boucles
= Diapo 4.

? Pour compter les cases égales à v, on…
- remplace t[i] par v
+ incrémente un compteur quand `t[i] == v`
- utilise `t[i] = v` dans le if
= `=` affecterait au lieu de comparer.
```
