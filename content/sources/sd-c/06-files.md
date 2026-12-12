---
id: files
titre: Files (FIFO) · liste chaînée et tableau
seance: Chapitre III · Piles et files (2)
importance: 4
---

## Avant de commencer

Une file ajoute **en queue** et retire **en tête**. Il te faut l'insertion en queue et la suppression en tête d'une liste simple.

```exercice Vérifie ton prérequis
? Dans une liste simple qui ne garde que la tête, combien coûte l'insertion en queue ?
= O(n) : il faut parcourir jusqu'au dernier. La file garde donc **deux** pointeurs, `tete` et `queue`, pour enfiler en O(1).
```

## Comment aborder ce chapitre

> [!astuce] Pense à la file d'attente à la scolarité de la FSABM : on entre par l'arrière, on sort par l'avant. Deux repères : `tete` (qui sort) et `queue` (qui vient d'arriver).

> [!piege] Oublier de remettre `queue` à NULL quand on défile le **dernier** élément. La tête vaut NULL mais `queue` pointe sur un nœud libéré : le prochain `enfiler` écrit dans de la mémoire libérée.

À la fin, tu sais écrire une file chaînée complète et expliquer la limite de la file en tableau statique.

## Idée 1 · FIFO avec deux pointeurs

```html
<svg viewBox="0 0 600 130" style="width:100%;max-width:600px;display:block;margin:10px auto" role="img" aria-label="File 10, 20, 30 : tete pointe sur 10, queue pointe sur 30 ; on défile à gauche, on enfile à droite">
<g font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<rect x="130" y="50" width="45" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="152" y="70">10</text><rect x="175" y="50" width="20" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="250" y="50" width="45" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="272" y="70">20</text><rect x="295" y="50" width="20" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="370" y="50" width="45" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="392" y="70">30</text><rect x="415" y="50" width="20" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="490" y="70">NULL</text><text x="152" y="20">tete</text><text x="392" y="20">queue</text>
<text x="60" y="70" fill="#D9824F">← défiler</text><text x="540" y="115" fill="#D9824F">enfiler →</text>
</g>
<g stroke="#D9824F" stroke-width="2"><line x1="185" y1="65" x2="248" y2="65"/><line x1="305" y1="65" x2="368" y2="65"/><line x1="425" y1="65" x2="465" y2="65"/><line x1="152" y1="26" x2="152" y2="48"/><line x1="392" y1="26" x2="392" y2="48"/></g>
</svg>
```

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Noeud { int data; struct Noeud *next; } Noeud;
typedef struct File { Noeud *tete; Noeud *queue; } File;

void initialiser(File *f) { f->tete = f->queue = NULL; }
int estVide(File *f) { return f->tete == NULL; }
void enfiler(File *f, int valeur) {
    Noeud *n = malloc(sizeof(Noeud));
    if (n == NULL) { printf("Erreur d'allocation !\n"); return; }
    n->data = valeur; n->next = NULL;
    if (estVide(f)) f->tete = f->queue = n;
    else { f->queue->next = n; f->queue = n; }
}
int defiler(File *f) {
    if (estVide(f)) { printf("Erreur : File vide !\n"); return -1; }
    Noeud *temp = f->tete;
    int valeur = temp->data;
    f->tete = f->tete->next;
    if (f->tete == NULL) f->queue = NULL;   /* la file devient vide */
    free(temp);
    return valeur;
}
void afficherFile(File *f) {
    if (estVide(f)) { printf("File vide !\n"); return; }
    printf("File : ");
    for (Noeud *t = f->tete; t; t = t->next) printf("%d -> ", t->data);
    printf("NULL\n");
}
void libererFile(File *f) { while (!estVide(f)) defiler(f); }

int main(void) {
    File f; initialiser(&f);
    enfiler(&f, 10); enfiler(&f, 20); enfiler(&f, 30);
    afficherFile(&f);
    printf("Defile : %d\n", defiler(&f));
    afficherFile(&f);
    libererFile(&f);
    afficherFile(&f);
    printf("queue NULL ? %d\n", f.queue == NULL);
    return 0;
}
```

```sortie
File : 10 -> 20 -> 30 -> NULL
Defile : 10
File : 20 -> 30 -> NULL
File vide !
queue NULL ? 1
```

> [!attention] Le « programme complet » de la diapo utilise `f->front` dans `afficherFile` alors que la structure a les champs `tete` et `queue` : ça ne compile pas. Le commentaire de `enfiler` parle aussi de `rear` : c'est `queue`.

## Idée 2 · File en tableau statique : `debut` et `fin`

```etapes File tableau (MAX = 4) : enfiler 1, 2, 3 puis défiler
Initialisation :: `debut = 0`, `fin = -1`. Vide si `debut > fin`.
Enfiler 1, 2, 3 :: `fin` passe à 0, 1, 2. Cases : [1, 2, 3, _].
Défiler :: on lit `elements[0] = 1`, puis `debut = 1`. Cases utiles : 2, 3.
Le problème :: pleine si `fin == MAX - 1`. Après 1 enfilement de plus, la file est « pleine » alors que la case 0 est libre.
```

```grille Après défilement : la case 0 est perdue (grisée), debut en bleu, fin en orange
#cols: 0 1 2 3
~1 !2 3 *4
```

> [!retenir] La file en tableau du cours ne réutilise pas les cases libérées au début. Elle convient pour un nombre total d'enfilements inférieur à `MAX`.

> [!attention] Hors support : la solution classique est la **file circulaire** (`fin = (fin + 1) % MAX`), qui réutilise les cases du début. Elle n'est pas dans le cours ; ne l'utilise à l'examen que si on te la demande.

## Idée 3 · Coûts

| Opération | Complexité |
|---|---|
| Enfiler | O(1) |
| Défiler | O(1) |
| Vérifier si vide | O(1) |
| Afficher | O(n) |
| Libérer | O(n) |

La file sert aussi au **parcours en largeur** d'un arbre (chapitre 7).

## Niveau examen · la file circulaire et le cas « la file se vide »

**1. File en tableau circulaire : tout se joue avec le modulo.** On garde l'indice du premier (`debut`) et le nombre d'éléments (`nb`). La case où l'on écrit est `(debut + nb) % N`, et `debut` avance de 1 modulo N à chaque retrait. Avec un compteur `nb`, plus d'ambiguïté entre file vide et file pleine.

```c
#include <stdio.h>
#include <stdlib.h>

#define N 4
typedef struct { int t[N]; int debut, nb; } File;     /* file circulaire */

void init(File *f) { f->debut = 0; f->nb = 0; }
int enfiler(File *f, int x) {
    if (f->nb == N) return 0;
    f->t[(f->debut + f->nb) % N] = x; f->nb++;
    return 1;
}
int defiler(File *f) {
    int x = f->t[f->debut];
    f->debut = (f->debut + 1) % N; f->nb--;
    return x;
}

int main(void) {
    File f; init(&f);
    for (int i = 1; i <= 4; i++) enfiler(&f, i * 10);
    printf("%d ", enfiler(&f, 50));
    printf("%d %d ", defiler(&f), defiler(&f));
    enfiler(&f, 60); enfiler(&f, 70);
    printf("| debut=%d, case de 70 = %d | ", f.debut, (f.debut + f.nb - 1) % N);
    while (f.nb) printf("%d ", defiler(&f));
    printf("\n");
    return 0;
}
```

```sortie
0 20 10 | debut=2, case de 70 = 1 | 30 40 60 70 
```

Lecture : la file est pleine après 4 ajouts (50 est refusé, 0). On retire 10 et 20, debut passe à 2. 60 va en case (2 + 2) % 4 = 0 et 70 en case 1 : les cases libérées au début du tableau sont réutilisées. L'ordre de sortie reste 30 40 60 70.

> [!attention] Dans `printf("%d %d ", defiler(&f), defiler(&f));`, l'ordre d'évaluation des arguments n'est **pas garanti** en C : gcc l'évalue ici de droite à gauche, d'où « 20 10 ». Sur une copie, appelle `defiler` dans des instructions séparées.

**2. File chaînée : remettre la queue à NULL quand la file se vide.** Sinon la queue pointe sur un nœud libéré, et le prochain `enfiler` écrit dans la mémoire rendue.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct el { int v; struct el *next; } el;
typedef struct { el *tete, *queue; } File;

void enfiler(File *f, int x) {
    el *n = malloc(sizeof(el)); n->v = x; n->next = NULL;
    if (f->queue == NULL) f->tete = n; else f->queue->next = n;
    f->queue = n;
}
int defiler(File *f) {
    el *p = f->tete; int x = p->v;
    f->tete = p->next;
    if (f->tete == NULL) f->queue = NULL;   /* la file vient de se vider */
    free(p);
    return x;
}

int main(void) {
    File f = {NULL, NULL};
    enfiler(&f, 3); printf("%d ", defiler(&f));
    enfiler(&f, 8); enfiler(&f, 5);
    printf("%d %d\n", defiler(&f), defiler(&f));
    printf("%s\n", f.queue == NULL ? "queue remise à NULL" : "queue pendante");
    return 0;
}
```

```sortie
3 5 8
queue remise à NULL
```

> [!retenir] Chaînée : on **enfile en queue** et on **défile en tête**, les deux en O(1). C'est le seul choix qui donne O(1) des deux côtés avec une liste simple : défiler en queue demanderait de retrouver l'avant-dernier.

## Ce qui tombe à l'examen

> [!prof] La file n'est pas tombée à l'examen 2024-2025. Si elle tombe, la question type est d'écrire `enfiler` et `defiler` en version chaînée, avec les deux pointeurs `tete` et `queue`.

> [!retenir] Le cas qui fait perdre des points : défiler le **dernier** élément. Il faut remettre `queue` à NULL en plus de `tete`, sinon `queue` pointe sur un nœud libéré et le prochain `enfiler` plante.

> [!astuce] Moyen mnémotechnique : on **entre par la queue** et on **sort par la tête**, comme dans une vraie file d'attente.

> [!piege] Écrire un `enfiler` qui parcourt la liste jusqu'au dernier nœud : ça marche, mais c'est O(n). Le pointeur `queue` existe justement pour enfiler en O(1).

## S'exercer

```exercice Exercices types
? Écris `int tailleFile(File *f)`.
= `int c = 0; for (Noeud *t = f->tete; t != NULL; t = t->next) c++; return c;`

? File chaînée vide. On fait : enfiler 4, enfiler 7, défiler, enfiler 9, défiler. Quelle valeur est en tête ?
reponse: 9
= Après enfiler 4, 7 : [4, 7]. Défiler → [7]. Enfiler 9 → [7, 9]. Défiler → [9].

? Que se passe-t-il si on enlève la ligne `if (f->tete == NULL) f->queue = NULL;` ?
= Après avoir défilé le dernier élément, `queue` pointe sur un nœud libéré. `estVide` dit vrai (tête NULL), donc le prochain `enfiler` fait `tete = queue = n` : ça marche par chance ici, mais toute fonction qui lit `queue` sur une file vide lit de la mémoire libérée. On remet toujours `queue` à NULL.
```

## Flashcards

```cartes
Principe de la file :: FIFO : premier entré, premier sorti.
Les 2 pointeurs d'une file chaînée :: `tete` (on défile) et `queue` (on enfile).
File chaînée vide :: `tete == NULL`.
Enfiler dans une file vide :: `tete = queue = nouveau`.
Défiler le dernier élément :: Remettre aussi `queue` à NULL.
File tableau : initialisation :: `debut = 0`, `fin = -1`.
File tableau vide :: `debut > fin`.
Défaut de la file tableau du cours :: Les cases libérées au début ne sont pas réutilisées.
```

## QCM du chapitre

```qcm
? On enfile A, B, C puis on défile. On obtient :
+ A
- C
- B
= Premier entré, premier sorti.

? Pourquoi garder un pointeur `queue` ?
- pour défiler en O(1)
+ pour enfiler en O(1)
- pour afficher à l'envers
= Sans lui, il faudrait parcourir jusqu'au dernier.

? Enfiler dans une file vide :
- `queue->next = n`
+ `tete = queue = n`
- `tete = n` seulement
= Le nœud est à la fois premier et dernier.

? Défiler retire l'élément :
+ en tête
- en queue
- au milieu
= On sort par l'avant.

? Après avoir défilé le seul élément, il faut :
- libérer la structure File
+ mettre `queue` à NULL
- mettre `tete` à `queue`
= Sinon `queue` pointe sur de la mémoire libérée.

? Dans la file tableau du cours, la file est vide quand :
- `fin == -1` seulement
+ `debut > fin`
- `debut == 0`
= Après des défilements, debut dépasse fin.

? Complexité de « Défiler » :
+ O(1)
- O(n)
- O(log n)
= Tableau du cours.

? Quelle erreur contient le programme complet de la diapo ?
- `malloc` non casté
+ `f->front` au lieu de `f->tete`
- `free` manquant dans `defiler`
= La structure n'a pas de champ `front`.

? Quel parcours d'arbre utilise une file ?
- le parcours préfixé
+ le parcours en largeur
- le parcours postfixé
= On traite les nœuds niveau par niveau.

? Avec MAX = 3 (tableau) : enfiler 1, 2, 3, défiler, puis enfiler 4. Résultat :
- 4 est placé en case 0
+ « File pleine ! » car fin == MAX - 1
- 4 remplace 3
= La case 0 libérée n'est pas réutilisée.

? File circulaire de taille 4 contenant 10 20 30 40. Que renvoie `enfiler(&f, 50)` ?
+ 0, la file est pleine
- 1, 50 écrase 10
- 1, la file s'agrandit
- 0, la file est vide
= nb vaut N : l'ajout est refusé.

? Après deux retraits (10 puis 20), debut vaut 2. Dans quelle case est écrit le prochain élément ?
- Case 4
+ Case 0
- Case 2
- Case 3
= (debut + nb) % N = (2 + 2) % 4 = 0.

? Dans quel ordre sortent ensuite 30, 40, 60 et 70 ?
- 60 70 30 40
- 70 60 40 30
+ 30 40 60 70
- 30 60 40 70
= Une file garde l'ordre d'arrivée, même si 60 et 70 sont rangés au début du tableau.

? Pourquoi éviter `printf("%d %d", defiler(&f), defiler(&f));` ?
- defiler ne peut pas être appelé dans printf
- Le second appel renvoie toujours 0
- Cela provoque une erreur de compilation
+ L'ordre d'évaluation des arguments n'est pas garanti
= gcc peut évaluer le second argument en premier : les valeurs apparaissent inversées.

? Dans une file chaînée, que faut-il faire quand `defiler` retire le dernier élément ?
+ Remettre aussi `queue` à NULL
- Remettre `tete` à l'ancien premier
- Ne rien faire de plus
- Libérer la structure File elle-même
= Sinon queue pointe sur un nœud libéré et le prochain enfiler écrit dedans.

? Avec une liste simple et deux pointeurs tete et queue, où enfile-t-on et où défile-t-on ?
- On enfile en tête, on défile en queue
+ On enfile en queue, on défile en tête
- On enfile et on défile en tête
- On enfile et on défile en queue
= Défiler en queue demanderait de retrouver l'avant-dernier nœud : O(n).

? Quelle formule fait avancer `debut` dans une file circulaire de taille N ?
- `debut = debut + 1`
- `debut = (debut - 1) % N`
+ `debut = (debut + 1) % N`
- `debut = N - debut`
= Le modulo ramène l'indice à 0 après la dernière case.
```

## Pour viser 18+

```exercice File en tableau du cours
? File tableau du cours avec MAX = 6 (debut = 0, fin = -1). On enfile 1, 2, 3, 4, 5, on défile deux fois, puis on enfile 6. Quelle valeur est en tête ?
reponse: 3
= Les deux défilements retirent 1 et 2 : **debut = 2**, la tête vaut **3**. Après l'enfilement de 6, fin = 5.
? Combien d'éléments contient alors la file ?
reponse: 4
= **4** = fin − debut + 1 = 5 − 2 + 1 (valeurs 3, 4, 5, 6).
? Combien de cases du tableau sont libres mais inutilisables dans la version du cours ?
reponse: 2
= **2** (les cases 0 et 1). Comme fin = MAX − 1, la file se déclare pleine alors qu'il reste deux places : c'est exactement le défaut que corrige la file circulaire.
```
