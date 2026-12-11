---
id: boucles
titre: Les boucles en C · for, while, do...while, break et continue
seance: Partie II · diapos 23 à 31
importance: 5
---

## Avant de commencer

Il faut connaître les trois boucles du pseudo-code : Pour, TantQue, Répéter (chapitre 1).

```exercice Vérifie ton prérequis
? Combien de fois au minimum s'exécute le corps de `Répéter … Jusqu'à` ?
reponse: 1
= Le test est fait après le corps.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « qu'est-ce que je connais avant d'entrer ? ».** Le nombre de tours → `for`. Une condition → `while`. Une action à faire au moins une fois (une saisie) → `do...while`.

> [!piege] Oublier de faire évoluer la variable testée dans un `while` : la condition reste vraie pour toujours, c'est une **boucle infinie**.

À la fin, tu sais écrire et suivre à la main les trois boucles du C, et utiliser `break` et `continue`.

## Idée 1 · La boucle `for`

```flux Ordre d'exécution
Initialisation (une seule fois) -> Condition testée -> Corps -> Modification (i++) -> Condition testée -> …
```

```c
#include <stdio.h>
int main(void)
{
    int i, s = 0;
    for (i = 1; i <= 5; i++)
    {
        s = s + i;      /* accumulation */
    }
    printf("s = %d\n", s);
    return 0;
}
```

```sortie
s = 15
```

## Idée 2 · `while` et `do...while`

```c
#include <stdio.h>
int main(void)
{
    int compteur = 1;
    while (compteur <= 3)
    {
        printf("Iteration %d\n", compteur);
        compteur++;     /* sans cette ligne : boucle infinie */
    }

    int k = 10;
    do {
        printf("k = %d\n", k);   /* exécuté une fois même si k > 5 */
    } while (k < 5);
    return 0;
}
```

```sortie
Iteration 1
Iteration 2
Iteration 3
k = 10
```

La **saisie contrôlée** de la diapo 29 utilise `do...while` : on redemande tant que la valeur est mauvaise.

```c nontest
int nombre;
do
{
    printf("Entrez un nombre positif : ");
    scanf("%d", &nombre);
}
while (nombre <= 0);   /* ne pas oublier le point-virgule */
```

| Boucle | Test | Exécutions du corps | Exemple typique |
|---|---|---|---|
| `for` | avant | nombre connu | répéter 10 fois |
| `while` | avant | 0 ou plus | tant que le mot de passe est faux |
| `do...while` | après | au moins 1 | saisir puis vérifier |

## Idée 3 · `break` et `continue`

```c
#include <stdio.h>
int main(void)
{
    int i;
    for (i = 1; i <= 10; i++) {
        if (i == 5) break;      /* sort de la boucle */
        printf("%d ", i);
    }
    printf("| apres break : i = %d\n", i);

    for (i = 1; i <= 7; i++) {
        if (i == 5) continue;   /* saute la fin de ce tour */
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```

```sortie
1 2 3 4 | apres break : i = 5
1 2 3 4 6 7 
```

> [!attention] La diapo 31 écrit « 1 → 2 → 3 → 4 → arrêt » pour `break`. Précision : `i` prend bien la valeur 5 (c'est là que le test `i == 5` est vrai), puis la boucle s'arrête ; après la boucle, `i` vaut 5.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours de Hafsa Harrak : ce qui suit s'appuie sur les exercices des diapos. L'épreuve se fait sur papier, sans compilateur : chaque point-virgule, chaque & et chaque indice compte, et le correcteur lit ton code comme une machine. Exercices types : afficher une suite de valeurs avec for, et faire une saisie contrôlée avec do...while.

```etapes
Choisir :: for si le nombre de tours est connu, while sinon, do...while pour une saisie contrôlée
Écrire l'en-tête :: initialisation, condition, évolution de la variable
Écrire le corps :: ce qui se répète à chaque tour
Vérifier à la main :: dérouler le premier et le dernier tour pour contrôler les bornes
```

> [!astuce] Pour une saisie contrôlée (une note entre 0 et 20), écris toujours do { scanf } while (note < 0 || note > 20); : la question revient tant que la valeur est hors limites.

> [!attention] Ce qui coûte des points : un point-virgule juste après for (...) ou while (...), qui vide la boucle, et une erreur d'une unité sur les bornes.

## S'exercer

```exercice Exercices types
? Combien de fois s'exécute le corps de `for (i = 0; i < 10; i++)` ?
reponse: 10
= i va de 0 à 9.

? Valeur de s après `s = 0; for (i = 1; i <= 4; i++) s = s + i * i;` ?
reponse: 30
= 1 + 4 + 9 + 16.

? Combien de fois s'exécute le corps de `while (x < 0)` si x vaut 3 au départ ?
reponse: 0
= Le test est faux dès le début.

? Valeur de i après `for (i = 1; i <= 10; i++) if (i == 5) break;` ?
reponse: 5
= On sort quand i vaut 5.
```

## Flashcards

```cartes
`for` :: initialisation ; condition ; modification.
`while` :: test avant : 0 ou plusieurs tours.
`do...while` :: test après : au moins un tour, `;` après le while.
Boucle infinie :: la variable testée n'évolue pas.
`break` :: arrête la boucle immédiatement.
`continue` :: passe directement au tour suivant.
Saisie contrôlée :: `do { scanf } while (valeur invalide);`
```

## QCM du chapitre

```qcm
? Dans `for (init; cond; modif)`, l'initialisation est exécutée…
+ une seule fois, au début
- à chaque tour
- à la fin
= Diapo 24.

? Quelle boucle exécute toujours son corps au moins une fois ?
- for
- while
+ do...while
= Test après le corps.

? Pour une saisie contrôlée, on utilise plutôt…
- for
+ do...while
- switch
= On saisit d'abord, on vérifie ensuite.

? `continue` dans une boucle…
- arrête la boucle
+ passe au tour suivant
- recommence la boucle depuis le début
= La boucle continue.

? `break` dans une boucle…
+ arrête la boucle
- passe au tour suivant
- arrête le programme
= On sort de la boucle seulement.

? Après `do { … } while (cond)`, il faut…
- rien
+ un point-virgule
- une accolade
= `while (cond);`

? `for (i = 1; i <= 5; i++) s = s + i;` avec s = 0 donne…
- 10
+ 15
- 5
= 1 + 2 + 3 + 4 + 5.

? Une boucle `while` dont la variable testée ne change jamais est…
- correcte
+ potentiellement infinie
- refusée par le compilateur
= Le compilateur ne la détecte pas.

? Pour répéter tant qu'un mot de passe est faux, on choisit…
- for
+ while (ou do...while)
- switch
= Nombre de tours inconnu.

? `for` peut être réécrite avec…
+ while
- switch
- if
= Diapo 30.
```
