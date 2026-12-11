---
id: fonctions-c
titre: Fonctions · prototype, paramètres, retour, passage par valeur et par adresse
seance: Langage C (Pr Lasfar) · fonctions · devoir 2023-2024 ex. 1
importance: 5
---

## Avant de commencer

Il faut savoir écrire une boucle et un `if` en C (chapitre 3).

```exercice Vérifie ton prérequis
? Combien vaut `12 % 4` ?
reponse: 0
= 4 divise 12.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « machine à jus ».** Une fonction reçoit des ingrédients (paramètres), fait son travail et rend **un** résultat (`return`). Le `main` ne voit que le résultat.

> [!piege] Croire qu'une fonction `void echange(int a, int b)` modifie les variables de l'appelant. En C, les paramètres sont des **copies** : il faut passer des adresses (chapitre 5).

À la fin, tu découpes un programme en fonctions et tu écris la fonction demandée au devoir.

## Idée 1 · Anatomie d'une fonction

```text
type_retour nom(type1 param1, type2 param2)   ← en-tête
{
    déclarations locales
    instructions
    return valeur;                             ← absent si void
}
```

| Terme | Sens |
|---|---|
| prototype | en-tête suivi de `;`, placé avant `main` |
| paramètres formels | noms dans l'en-tête |
| paramètres effectifs | valeurs passées à l'appel |
| variable locale | n'existe que pendant l'appel |
| `void` | pas de valeur de retour |

## Idée 2 · Devoir 2023-2024, ex. 1 : nombre parfait

Un entier est **parfait** s'il est égal à la somme de ses diviseurs stricts : $6 = 1 + 2 + 3$.

```c
#include <stdio.h>
int parfait(int n);            /* prototype */

int main(void) {
    int n;
    for (n = 2; n <= 10000; n++)
        if (parfait(n)) printf("%d ", n);
    printf("\n");
    return 0;
}

int parfait(int n) {
    int d, s = 0;
    for (d = 1; d <= n / 2; d++)
        if (n % d == 0) s += d;
    return s == n;             /* 1 si parfait, 0 sinon */
}
```

```sortie
6 28 496 8128 
```

> [!retenir] `return s == n;` renvoie directement 1 ou 0 : c'est exactement ce que demande l'énoncé (« retourne 1 si c'est parfait et 0 sinon »).

## Idée 3 · Passage par valeur contre par adresse

```c
#include <stdio.h>
void echange_rate(int a, int b) { int c = a; a = b; b = c; }
void echange(int *a, int *b) { int c = *a; *a = *b; *b = c; }
int main(void) {
    int n = 1, m = 2;
    echange_rate(n, m);
    printf("apres echange_rate : %d %d\n", n, m);
    echange(&n, &m);
    printf("apres echange : %d %d\n", n, m);
    return 0;
}
```

```sortie
apres echange_rate : 1 2
apres echange : 2 1
```

```flux Appel echange(&n, &m)
main : adresses de n et m -> echange : a et b pointent sur n et m -> *a, *b modifiés -> n et m changés dans main
```

Un tableau est **toujours** passé par adresse : `void remplir(int T[], int n)` modifie le tableau de l'appelant.

## Ce qui tombe à l'examen

> [!prof] Le devoir surveillé d'algorithmique 2023-2024 (EST Salé, GI) compte quatre exercices courts : une fonction qui teste une propriété d'un entier, un parcours de tableau à deux dimensions, une boucle TANT QUE avec compteur, un parcours avec test. Le TP 1 ajoute les expressions sur pointeurs. On écrit à la main, sans compilateur : chaque erreur de syntaxe ou de borne se paie. Exercice 1 du devoir : écrire une fonction qui teste une propriété d'un entier (nombre parfait), puis l'appeler dans main.

```etapes
Prototype :: `int estParfait(int n);` avant main
Corps :: calculer, puis `return 1;` ou `return 0;`
Appel :: `if (estParfait(n))` dans main
Modifier une variable de main :: passer son adresse (`int *p`)
```

> [!astuce] Pour un nombre parfait, n'additionne que les diviseurs de 1 à n / 2 : aucun diviseur strict ne dépasse la moitié. C'est plus rapide et c'est la rédaction attendue.

> [!attention] Ce qui coûte des points : une fonction qui affiche au lieu de renvoyer, et une fonction echange qui travaille sur des copies.

## S'exercer

```exercice Exercices types
? Somme des diviseurs stricts de 28 ?
reponse: 28
= $1 + 2 + 4 + 7 + 14$ : 28 est parfait.

? Somme des diviseurs stricts de 12 ?
reponse: 16
= $1 + 2 + 3 + 4 + 6$ : 12 n'est pas parfait.

? Combien de nombres parfaits entre 2 et 10 000 ?
reponse: 4
= 6, 28, 496, 8128.

? `int f(int x) { return 2 * x + 1; }` : valeur de `f(f(1))` ?
reponse: 7
= $f(1) = 3$, $f(3) = 7$.
```

## Flashcards

```cartes
Prototype :: en-tête de la fonction suivi de `;`, avant main.
`void` :: fonction sans valeur de retour.
Paramètre formel / effectif :: nom dans l'en-tête / valeur à l'appel.
Passage par valeur :: la fonction reçoit une copie.
Modifier une variable de l'appelant :: passer son adresse (`int *`).
Tableau en paramètre :: toujours passé par adresse.
Nombre parfait :: égal à la somme de ses diviseurs stricts (6, 28, 496).
```

## QCM du chapitre

```qcm
? Une fonction `void` …
- renvoie 0
+ ne renvoie pas de valeur
- renvoie un pointeur
= `return;` sans valeur.

? Le prototype sert à…
+ déclarer la fonction avant son utilisation
- réserver la mémoire de ses variables
- la rendre plus rapide à l'exécution
= Le compilateur connaît sa signature.

? `void f(int a) { a = 0; }` appelé avec `f(n)` :
- n devient 0
+ n ne change pas
- erreur de compilation
= a est une copie.

? Pour qu'une fonction modifie un tableau de main, on…
- doit renvoyer le tableau modifié avec return
+ passe simplement le tableau (c'est une adresse)
- le déclare en variable globale
= Un tableau est passé par adresse.

? Une variable locale…
+ disparaît à la fin de l'appel
- garde sa valeur entre deux appels
- est visible dans main
= Portée locale.

? `return s == n;` renvoie…
- s
+ 1 ou 0
- n
= Résultat d'une comparaison.

? Les diviseurs stricts de n sont cherchés jusqu'à…
- n
+ n / 2
- n * n
= Aucun diviseur strict n'est plus grand que n/2.

? 496 est…
+ parfait
- premier
- un carré
= $1+2+4+8+16+31+62+124+248$.

? Dans `int max(int a, int b)`, `a` et `b` sont…
- des paramètres effectifs
+ des paramètres formels
- des variables globales
= Noms dans l'en-tête.

? `echange(&n, &m)` permet…
+ d'échanger réellement n et m
- de copier n dans m
- rien
= Passage par adresse.
```
