---
id: fonctions
titre: Les fonctions en C · retour, void, paramètres, prototype
seance: Chapitre 1 (fonctions)
importance: 5
---

## Avant de commencer

Il faut savoir écrire un programme avec `main`, un `if` et un `printf` (chapitre 2).

```exercice Vérifie ton prérequis
? Que vaut `7 % 2` ?
reponse: 1
= 7 est impair.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une machine avec des entrées et une sortie ».** Les paramètres entrent, le corps travaille, `return` renvoie le résultat. Une fonction `void` agit (elle affiche) mais ne renvoie rien.

> [!piege] Utiliser une fonction avant de l'avoir annoncée. Si la définition est **après** `main`, il faut écrire son **prototype** avant `main` (il se termine par un point-virgule).

À la fin, tu sais écrire une fonction avec ou sans valeur de retour, l'appeler depuis `main` et la déclarer par un prototype.

## Idée 1 · Pourquoi des fonctions ?

Une fonction évite de répéter le même code et découpe le problème : `main` lit, appelle une fonction de calcul, puis affiche.

```flux Découpage de la diapo 3
Lire les données -> Appeler la fonction de calcul -> Afficher le résultat
```

## Idée 2 · Avec retour et sans retour

```c
#include <stdio.h>

int carre(int n)                /* avec valeur de retour */
{
    int r = n * n;
    return r;
}

void afficherDouble(int n)      /* void : aucune valeur renvoyée */
{
    printf("Le double est %d\n", 2 * n);
}

int main(void)
{
    int x = 4;
    int resultat = carre(x);    /* on récupère la valeur */
    printf("%d\n", resultat);
    afficherDouble(7);          /* on appelle seulement */
    return 0;
}
```

```sortie
16
Le double est 14
```

| | Avec retour | `void` |
|---|---|---|
| type | `int`, `float`, `double`… | `void` |
| renvoie une valeur ? | oui, par `return` | non |
| appel | `x = carre(a);` | `afficherDouble(a);` |

## Idée 3 · Paramètres, prototype, variables locales

```c
#include <stdio.h>

int somme(int a, int b);              /* prototype : se termine par ; */
void afficherPairImpair(int n);

int main(void)
{
    int x = 4, y = 6;                 /* paramètres effectifs : x et y */
    int s = somme(x, y);
    printf("Somme = %d\n", s);
    afficherPairImpair(s);
    afficherPairImpair(7);
    return 0;
}

int somme(int a, int b)               /* paramètres formels : a et b */
{
    return a + b;
}

void afficherPairImpair(int n)
{
    if (n % 2 == 0) printf("Pair\n");
    else            printf("Impair\n");
}
```

```sortie
Somme = 10
Pair
Impair
```

- **paramètres formels** : les noms dans la définition (`a`, `b`) ;
- **paramètres effectifs** : les valeurs passées à l'appel (`x`, `y`) ;
- une **variable locale** (déclarée dans une fonction) n'existe que dans cette fonction.

> [!retenir] En C, les paramètres sont passés **par valeur** : la fonction reçoit une copie. Modifier `a` dans `somme` ne change pas `x` dans `main`.

## Idée 4 · Les exercices des diapos 21 et 22 corrigés

```c
#include <stdio.h>

int maximum(int a, int b)
{
    if (a > b) return a;
    else       return b;
}

void afficherSigne(int n)
{
    if (n > 0)      printf("positif\n");
    else if (n < 0) printf("negatif\n");
    else            printf("nul\n");
}

int main(void)
{
    int m = maximum(12, 31);
    printf("max = %d\n", m);
    afficherSigne(-3);
    afficherSigne(0);
    return 0;
}
```

```sortie
max = 31
negatif
nul
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours de Hafsa Harrak : ce qui suit s'appuie sur les exercices des diapos. L'épreuve se fait sur papier, sans compilateur : chaque point-virgule, chaque & et chaque indice compte, et le correcteur lit ton code comme une machine. Exercices types (diapos 21 et 22) : écrire une fonction qui renvoie une valeur, une procédure void qui affiche, puis les appeler depuis main.

```etapes
Signature :: type de retour, nom, paramètres avec leur type
Corps :: le calcul, puis return valeur; (rien pour une fonction void)
Prototype :: la signature suivie d'un point-virgule, avant main si la fonction est écrite après
Appel :: résultat = fonction(arguments); dans main, avec des arguments du bon type
```

> [!astuce] Demande-toi si la fonction doit calculer ou afficher. Calculer donne une fonction avec return, et c'est main qui affiche. C'est presque toujours ce qu'attend le correcteur.

> [!attention] Ce qui coûte des points : un printf à la place du return, un prototype sans point-virgule, et une variable locale utilisée hors de sa fonction.

## S'exercer

```exercice Exercices types
? Que renvoie `carre(9)` ?
reponse: 81
= 9 × 9.

? Que renvoie `maximum(-2, -7)` ?
reponse: -2
= -2 > -7.

? Combien de paramètres reçoit `int somme(int a, int b)` ?
reponse: 2
= a et b.

? Après `int x = 3; f(x);` avec `void f(int a) { a = 10; }`, que vaut x ?
reponse: 3
= Passage par valeur : f modifie une copie.
```

## Flashcards

```cartes
Fonction avec retour :: renvoie une valeur par `return`.
Fonction `void` :: agit sans renvoyer de valeur.
Prototype :: `int somme(int a, int b);` avant main.
Paramètres formels :: noms dans la définition.
Paramètres effectifs :: valeurs passées à l'appel.
Variable locale :: n'existe que dans sa fonction.
Passage par valeur :: la fonction reçoit une copie.
```

## QCM du chapitre

```qcm
? Une fonction qui affiche un message sans rien renvoyer a pour type…
+ void
- int
- return
= Pas de valeur de retour.

? Le prototype d'une fonction…
- contient le corps de la fonction
+ se termine par un point-virgule
- s'écrit après main obligatoirement
= Il annonce la fonction.

? Dans `s = somme(x, y);`, x et y sont…
- des paramètres formels
+ des paramètres effectifs
- des variables globales
= Valeurs transmises à l'appel.

? Une fonction `int` doit…
+ renvoyer une valeur avec return
- ne rien renvoyer
- toujours afficher un résultat
= Sinon erreur fréquente « oublier return ».

? Une variable déclarée dans une fonction est…
- globale
+ locale à cette fonction
- visible dans main
= Diapo 19.

? On appelle une fonction void ainsi…
- `x = afficher(n);`
+ `afficher(n);`
- `return afficher(n);`
= Pas de valeur à récupérer.

? `int carre(int n) { return n * n; }` appelée avec 4 renvoie…
+ 16
- 8
- 4
= 4 × 4.

? Si la définition d'une fonction est après main, il faut…
+ écrire son prototype avant main
- la déplacer dans un autre fichier
- la déclarer void
= Sinon le compilateur ne la connaît pas.

? En C, modifier un paramètre int dans une fonction…
- modifie la variable de main
+ ne modifie pas la variable de main
- provoque une erreur
= Passage par valeur.

? Un avantage des fonctions est de…
+ éviter de répéter le même code
- rendre le programme plus long
- supprimer le besoin de main
= Diapo 2.
```
