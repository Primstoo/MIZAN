---
id: liste-simple
titre: Listes simplement chaînées
seance: Chapitre II · Listes (1)
importance: 5
---

## Avant de commencer

Tu dois savoir allouer avec `malloc`, libérer avec `free`, et accéder à un champ par pointeur avec `->`.

```exercice Vérifie ton prérequis
? `node *p = malloc(sizeof(node));` Comment écrire 12 dans le champ `data` du nœud pointé par `p` ?
= `p->data = 12;` (équivalent à `(*p).data = 12;`).
```

## Comment aborder ce chapitre

> [!astuce] **Dessine avant de coder.** Une case pour la donnée, une case pour `next`, une flèche. Chaque ligne de code déplace une flèche : vérifie-la sur ton dessin.

> [!piege] Avancer la tête elle-même pour parcourir (`liste = liste->next`). Tu perds l'adresse du début : la liste est perdue. On parcourt **toujours** avec un pointeur temporaire `p`.

À la fin, tu sais écrire de mémoire : la structure, l'insertion en tête et en queue, l'affichage, la recherche, la suppression et la libération.

## Idée 1 · Un nœud = une donnée + l'adresse du suivant

```html
<svg viewBox="0 0 600 110" style="width:100%;max-width:600px;display:block;margin:10px auto" role="img" aria-label="Pointeur liste vers le nœud 2, puis 4, puis 6, puis 7 qui pointe vers NULL">
<g font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<text x="35" y="30">liste</text><rect x="15" y="40" width="40" height="30" fill="none" stroke="#D9824F" stroke-width="2"/>
<rect x="100" y="40" width="45" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="122" y="60">2</text><rect x="145" y="40" width="25" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="215" y="40" width="45" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="237" y="60">4</text><rect x="260" y="40" width="25" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="330" y="40" width="45" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="352" y="60">6</text><rect x="375" y="40" width="25" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="445" y="40" width="45" height="30" fill="none" stroke="currentColor" stroke-width="2"/><text x="467" y="60">7</text><rect x="490" y="40" width="25" height="30" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="565" y="60">NULL</text>
<text x="122" y="95">tête</text><text x="467" y="95">queue</text><text x="157" y="30" font-size="11">next</text><text x="122" y="30" font-size="11">data</text>
</g>
<g stroke="#D9824F" stroke-width="2"><line x1="35" y1="55" x2="98" y2="55"/><line x1="157" y1="55" x2="213" y2="55"/><line x1="272" y1="55" x2="328" y2="55"/><line x1="387" y1="55" x2="443" y2="55"/><line x1="502" y1="55" x2="540" y2="55"/></g>
</svg>
```

Le premier nœud est la **tête**, le dernier la **queue** (son `next` vaut `NULL`). La liste est désignée par l'adresse de sa tête. Liste vide : `node *liste = NULL;`.

```c nontest
typedef struct node {
    int data;
    struct node *next;   /* pointeur vers un nœud du même type */
} node;
```

> [!attention] Sur la diapo, le `;` manque après `struct node * next`. Sans lui, le code ne compile pas.

## Idée 2 · Insérer en tête et en queue

```etapes Insertion en tête de 12
Allouer :: `newNode = malloc(sizeof(node));`
Remplir :: `newNode->data = 12;`
Chaîner :: `newNode->next = *liste;` le nouveau pointe sur l'ancienne tête.
Mettre à jour la tête :: `*liste = newNode;` C'est pour ça qu'on passe `node **liste` : on modifie le pointeur du `main`.
```

En queue : on crée le nœud avec `next = NULL`, puis soit la liste est vide (il devient la tête), soit on cherche le dernier avec `for (p = *liste; p->next != NULL; p = p->next);` et on fait `p->next = newNode`.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct node { int data; struct node *next; } node;

void inserer_en_tete(node **liste, int donnee) {
    node *newNode = malloc(sizeof(node));
    newNode->data = donnee;
    newNode->next = *liste;
    *liste = newNode;
}

void inserer_en_queue(node **liste, int donnee) {
    node *newNode = malloc(sizeof(node)), *p;
    if (newNode == NULL) { printf("Erreur"); return; }
    newNode->data = donnee;
    newNode->next = NULL;
    if (*liste == NULL) *liste = newNode;
    else {
        for (p = *liste; p->next != NULL; p = p->next);
        p->next = newNode;
    }
}

void afficherListe(node *liste) {
    node *p = liste;
    while (p != NULL) { printf("%d -> ", p->data); p = p->next; }
    printf("NULL\n");
}

int main(void) {
    node *liste = NULL;
    inserer_en_queue(&liste, 4);
    inserer_en_tete(&liste, 2);
    inserer_en_queue(&liste, 6);
    inserer_en_queue(&liste, 7);
    afficherListe(liste);
    return 0;
}
```

```sortie
2 -> 4 -> 6 -> 7 -> NULL
```

> [!retenir] Si une fonction doit **changer la tête**, deux styles du prof : passer `node **liste`, ou retourner la nouvelle tête (`liste = inserer(liste, x);`). Avec un simple `node *liste` sans retour, la modification est perdue.

## Idée 3 · Rechercher et supprimer

Rechercher = parcourir et comparer, retourner l'adresse du nœud ou `NULL`.

```grille Supprimer en queue : on garde precedent un cran derrière temp
#cols: 2 4 6 7
#rows: début étape2 étape3 fin
!2 4 6 7
2 !4 6 7
2 4 !6 *7
2 4 !6 ~7
```

(bleu : `precedent`, orange : `temp`, grisé : nœud libéré ; `precedent->next = NULL`.)

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct node { int data; struct node *next; } node;

void inserer_en_tete(node **liste, int d) {
    node *n = malloc(sizeof(node)); n->data = d; n->next = *liste; *liste = n;
}
void afficherListe(node *liste) {
    for (node *p = liste; p != NULL; p = p->next) printf("%d -> ", p->data);
    printf("NULL\n");
}
node *rechercher(node *tete, int valeur) {
    node *temp = tete;
    while (temp != NULL) {
        if (temp->data == valeur) return temp;
        temp = temp->next;
    }
    return NULL;
}
void supprimer_tete(node **liste) {
    if (*liste != NULL) {
        node *p = *liste;
        *liste = (*liste)->next;
        free(p);
    }
}
void supprimerFin(node **tete) {
    if (*tete == NULL) return;
    if ((*tete)->next == NULL) { free(*tete); *tete = NULL; return; } /* un seul nœud */
    node *temp = *tete, *precedent = NULL;
    while (temp->next != NULL) { precedent = temp; temp = temp->next; }
    precedent->next = NULL;
    free(temp);
}
node *liberer(node *tete) {
    while (tete != NULL) { node *s = tete->next; free(tete); tete = s; }
    return NULL;
}

int main(void) {
    node *L = NULL;
    for (int v = 7; v >= 1; v -= 2) inserer_en_tete(&L, v);
    afficherListe(L);
    printf("6 %s\n", rechercher(L, 6) ? "trouvé" : "absent");
    printf("5 %s\n", rechercher(L, 5) ? "trouvé" : "absent");
    supprimer_tete(&L);
    supprimerFin(&L);
    afficherListe(L);
    supprimerFin(&L); supprimerFin(&L); supprimerFin(&L);
    afficherListe(L);
    L = liberer(L);
    return 0;
}
```

```sortie
1 -> 3 -> 5 -> 7 -> NULL
6 absent
5 trouvé
3 -> 5 -> NULL
NULL
```

> [!attention] La fonction `supprimerFin` de la diapo plante si la liste n'a **qu'un seul nœud** : `precedent` reste `NULL` et `precedent->next = NULL` déréférence `NULL`. La version ci-dessus traite ce cas à part (et remet la tête à `NULL`).

## Niveau examen · les cas que le correcteur teste

Le sujet 2024-2025 demande la liste simple en entier (moitié des points). Le Pr Farchane vérifie surtout trois choses : **la tête est-elle vraiment modifiée**, **les cas limites sont-ils traités** (liste vide, élément en tête, élément absent), **la mémoire est-elle bien libérée**. Toutes les sorties ci-dessous viennent de l'exécution (gcc -std=c11).

**1. Le bug n°1 des copies : la tête passée par valeur.** La fonction reçoit une **copie** du pointeur ; changer cette copie ne change rien chez l'appelant.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct node { int data; struct node *next; } node;

void insererTeteFaux(node *l, int x) {     /* tête passée par valeur */
    node *n = malloc(sizeof(node));
    n->data = x; n->next = l;
    l = n;                                  /* ne modifie que la copie locale */
}
int main(void) {
    node *liste = NULL;
    insererTeteFaux(liste, 5);
    insererTeteFaux(liste, 8);
    printf("%s\n", liste == NULL ? "liste toujours vide" : "liste modifiée");
    return 0;
}
```

```sortie
liste toujours vide
```

Deux corrections acceptées : `void insererTete(node **l, int x)` avec `*l = n;`, ou `node *insererTete(node *l, int x)` qui **retourne** la nouvelle tête, appelée par `l = insererTete(l, x);`.

**2. Supprimer la première occurrence : quatre cas en une seule boucle.** On avance avec deux pointeurs, `prec` et `p`. À la sortie de la boucle, `p == NULL` couvre à la fois la liste vide et l'élément absent ; `prec == NULL` signale l'élément en tête.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct node { int data; struct node *next; } node;

void insererTete(node **l, int x) {
    node *n = malloc(sizeof(node));
    n->data = x; n->next = *l; *l = n;
}
void insererQueue(node **l, int x) {
    node *n = malloc(sizeof(node)), *p;
    n->data = x; n->next = NULL;
    if (*l == NULL) { *l = n; return; }
    for (p = *l; p->next != NULL; p = p->next);
    p->next = n;
}
void afficher(node *l) {
    for (node *p = l; p != NULL; p = p->next) printf("%d ", p->data);
    printf("\n");
}
void liberer(node **l) {
    while (*l != NULL) { node *s = (*l)->next; free(*l); *l = s; }
}

int supprimer(node **l, int x) {           /* première occurrence ; 1 si trouvée */
    node *p = *l, *prec = NULL;
    while (p != NULL && p->data != x) { prec = p; p = p->next; }
    if (p == NULL) return 0;                /* liste vide ou x absent */
    if (prec == NULL) *l = p->next;         /* x est en tête */
    else prec->next = p->next;              /* x au milieu ou en queue */
    free(p);
    return 1;
}

int main(void) {
    node *l = NULL;
    int t[] = {4, 7, 4, 9};
    for (int i = 0; i < 4; i++) insererQueue(&l, t[i]);
    printf("%d ", supprimer(&l, 4)); afficher(l);
    printf("%d ", supprimer(&l, 9)); afficher(l);
    printf("%d ", supprimer(&l, 5)); afficher(l);
    liberer(&l);
    printf("%s\n", l == NULL ? "vide" : "non vide");
    return 0;
}
```

```sortie
1 7 4 9 
1 7 4 
0 7 4 
vide
```

```etapes Écrire une suppression sans oublier de cas
Parcours :: avancer prec et p tant que p != NULL et p->data != x.
Absent ou vide :: si p == NULL, retourner 0 (rien à libérer).
En tête :: si prec == NULL, la tête devient p->next.
Ailleurs :: sinon prec->next = p->next (on « saute » p).
Libérer :: free(p) en dernier, puis retourner 1.
```

**3. Libérer : sauver le suivant avant `free`.** Après `free(p)`, lire `p->next` est un comportement indéfini : ça « marche » parfois en TP et plante le jour J. La boucle de `liberer` ci-dessus garde le suivant dans `s` avant de libérer, et remet la tête à `NULL`.

**4. Le classique « pour viser 18+ » : inverser la liste en place.** Trois pointeurs, aucune allocation.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct node { int data; struct node *next; } node;

void insererTete(node **l, int x) {
    node *n = malloc(sizeof(node));
    n->data = x; n->next = *l; *l = n;
}
void insererQueue(node **l, int x) {
    node *n = malloc(sizeof(node)), *p;
    n->data = x; n->next = NULL;
    if (*l == NULL) { *l = n; return; }
    for (p = *l; p->next != NULL; p = p->next);
    p->next = n;
}
void afficher(node *l) {
    for (node *p = l; p != NULL; p = p->next) printf("%d ", p->data);
    printf("\n");
}
void liberer(node **l) {
    while (*l != NULL) { node *s = (*l)->next; free(*l); *l = s; }
}

void inverser(node **l) {
    node *prec = NULL, *p = *l, *suiv;
    while (p != NULL) {
        suiv = p->next;     /* 1. sauver la suite */
        p->next = prec;     /* 2. retourner la flèche */
        prec = p;           /* 3. avancer les deux pointeurs */
        p = suiv;
    }
    *l = prec;
}

int main(void) {
    node *l = NULL;
    for (int i = 1; i <= 4; i++) insererQueue(&l, i * 10);
    inverser(&l);
    afficher(l);
    return 0;
}
```

```sortie
40 30 20 10 
```

> [!retenir] Ordre des insertions : **insérer en tête 1, 2, 3 donne 3 2 1** (la dernière insérée est devant) ; insérer en queue garde l'ordre d'arrivée. C'est la question piège la plus fréquente sur une trace.

> [!astuce] Sur ta copie, dessine 3 cases et des flèches pour **chaque** cas limite avant d'écrire le code. Un schéma avec `prec`, `p` et la flèche modifiée convainc le correcteur que tu as compris, même si une ligne de code est imparfaite.

## Ce qui tombe à l'examen

> [!prof] L'examen 2024-2025 a consacré **un exercice entier** à la liste simplement chaînée : définir le nœud, créer une liste vide, insérer, supprimer, rechercher, afficher, libérer. C'est le chapitre le plus rentable du module avec les ABR.

```etapes Rédiger une fonction de liste qui rapporte tous les points
Signature :: dis si tu **retournes la nouvelle tête** (`Noeud* f(Noeud *tete, …)`) ou si tu passes `Noeud **liste`. Choisis une méthode et garde-la partout.
Cas liste vide :: commence toujours par `if (tete == NULL)` : c'est le premier point que regarde le correcteur.
Cas général :: un parcours `while (p->next != NULL)` pour s'arrêter **avant** le nœud visé quand on doit modifier son `next`.
Mémoire :: `malloc` vérifié à l'insertion, `free` à la suppression, et on sauve l'adresse **avant** de la perdre.
```

> [!retenir] Les quatre fonctions à savoir écrire sans réfléchir : insertion en tête (3 lignes), insertion en queue (parcours jusqu'au dernier), suppression d'une valeur (cas tête à part), libération (`while` avec un pointeur de sauvegarde).

> [!piege] `free(p); p = p->next;` : on lit un nœud déjà libéré. L'ordre correct est `suivant = p->next; free(p); p = suivant;`. C'est l'erreur la plus fréquente sur les copies.

## S'exercer

```exercice Exercices types (TD1, examen 2025)
? Écris `int compter(node *tete)` qui retourne le nombre de nœuds (TD1, ex. 1.2).
= `int count = 0; for (node *p = tete; p != NULL; p = p->next) count++; return count;`

? Écris une fonction qui inverse une liste simplement chaînée (TD1, ex. 1.3).
indice: Trois pointeurs : `inverse` (déjà retourné), `temp` (reste à traiter), `actuel`.
= `node *inverse = NULL, *temp = tete, *actuel;`
`while (temp != NULL) { actuel = temp; temp = temp->next; actuel->next = inverse; inverse = actuel; }`
`return inverse;` Chaque nœud est retiré du début et posé devant `inverse`.

? Pourquoi `void inserer(node *liste, int x)` qui fait `liste = nouveau;` ne modifie pas la liste du `main` ?
= Le paramètre est une **copie** du pointeur. Il faut passer `node **liste` ou retourner la nouvelle tête.
```

## Flashcards

```cartes
Champs d'un nœud de liste simple :: Une donnée (`data`) et un pointeur `next` vers le nœud suivant.
Comment représenter une liste vide ? :: `node *liste = NULL;`
Le `next` de la queue vaut… :: `NULL`.
4 étapes de l'insertion en tête :: Allouer, remplir, `nouveau->next = tête`, tête = nouveau.
Boucle pour atteindre le dernier nœud :: `for (p = liste; p->next != NULL; p = p->next);`
Pourquoi `node **liste` ? :: Pour pouvoir modifier le pointeur de tête du `main`.
Cas oublié dans supprimerFin de la diapo :: La liste à un seul nœud (precedent reste NULL).
Libérer une liste :: Sauver `next`, `free` du nœud courant, passer au suivant sauvé.
```

## QCM du chapitre

```qcm
? Que contient le champ `next` du dernier nœud ?
- l'adresse de la tête
+ `NULL`
- 0 dans le champ data
= Dans une liste non circulaire, la fin est marquée par NULL.

? Quelle est la complexité de l'insertion en tête ?
+ O(1)
- O(n)
- O(log n)
= Aucun parcours : on change deux pointeurs.

? Quelle est la complexité de l'insertion en queue sans pointeur de queue ?
- O(1)
+ O(n)
- O(n²)
= Il faut parcourir jusqu'au dernier nœud.

? Dans l'insertion en tête, quelle instruction vient juste avant `*liste = newNode;` ?
- `free(newNode);`
+ `newNode->next = *liste;`
- `(*liste)->next = newNode;`
= On accroche d'abord le nouveau à l'ancienne tête, sinon on la perd.

? Pourquoi parcourir avec un pointeur `p` et pas avec `liste` ?
- c'est plus rapide
+ pour ne pas perdre l'adresse de la tête
- parce que `liste` est constant
= Si on avance `liste`, le début est perdu.

? `rechercher` retourne quoi si la valeur est absente ?
- -1
+ `NULL`
- l'adresse de la queue
= Elle retourne un `node*`.

? Dans `supprimer_tete`, pourquoi sauver `p = *liste` avant d'avancer ?
+ pour pouvoir faire `free(p)` sur l'ancienne tête
- pour pouvoir afficher la tête supprimée
- pour la remettre ensuite en queue de liste
= Après `*liste = (*liste)->next`, on n'aurait plus son adresse.

? La condition de la boucle `for (p = liste; p->next != NULL; p = p->next);` sur une liste vide :
- s'arrête tout de suite
+ plante (déréférence NULL)
- retourne NULL
= `p` vaut NULL et `p->next` est invalide : d'où le test `if (*liste == NULL)` avant.

? Après `supprimerFin` (version corrigée) sur une liste d'un nœud, la tête vaut :
- l'ancien nœud
+ `NULL`
- indéfinie
= Le nœud est libéré et la tête remise à NULL.

? Quel oubli provoque une fuite mémoire ?
- oublier `printf`
+ ne pas appeler `free` sur les nœuds
- utiliser `->` au lieu de `.`
= Chaque `malloc` doit avoir son `free`.

? On insère en tête 1, puis 2, puis 3, puis on insère 9 en queue. Qu'affiche `afficher(l)` ?
+ `3 2 1 9`
- `1 2 3 9`
- `9 3 2 1`
- `3 2 1`
= Chaque insertion en tête passe devant : 3 2 1, puis 9 va au bout.

? Après `insererTeteFaux(liste, 5)` (tête passée par valeur, `liste` vaut NULL au départ), que vaut `liste` chez l'appelant ?
- Un nœud contenant 5
+ Toujours NULL
- Une adresse invalide
- Le programme ne compile pas
= La fonction n'a modifié que sa copie locale du pointeur.

? Liste 4 7 4 9. Que donne `supprimer(&l, 4)` suivi de `afficher(l)` ?
- `1 7 9`
- `1 4 7 9`
+ `1 7 4 9`
- `2 7 9`
= Seule la première occurrence (en tête) est supprimée ; la fonction renvoie 1.

? Dans `supprimer`, la boucle s'arrête avec `p == NULL`. Qu'est-ce que cela signifie ?
- x est en tête de liste
- x est le dernier élément
- La liste a un seul élément
+ La liste est vide ou x est absent
= La boucle a parcouru toute la liste sans trouver x (ou il n'y avait rien à parcourir).

? Dans `supprimer`, à quoi sert le test `prec == NULL` ?
+ À savoir si x est en tête
- À savoir si la liste est vide
- À savoir si x est absent
- À éviter un double free
= Si prec n'a jamais avancé, p est la tête : il faut modifier *l.

? Quelle boucle de libération est correcte ?
- `while (p) { free(p); p = p->next; }`
+ `while (p) { s = p->next; free(p); p = s; }`
- `free(l);` suffit pour toute la liste
- `for (p = l; p; p = p->next) free(p);`
= Il faut sauver le suivant avant free : lire p->next après free est indéfini.

? Après `inverser(&l)` sur la liste 10 20 30 40, qu'affiche `afficher(l)` ?
- `10 20 30 40`
- `40 10 20 30`
+ `40 30 20 10`
- `40`
= Chaque flèche est retournée ; la tête devient l'ancien dernier.

? `mystere(l, 5)` renvoie le nombre d'éléments strictement supérieurs à s. Sur la liste 3 8 5 12 6, que renvoie-t-il ?
- `4`
- `2`
- `5`
+ `3`
= 8, 12 et 6 sont > 5 ; 5 n'est pas strictement supérieur.

? Quel est le coût d'une insertion en queue **sans** pointeur de queue, dans une liste de n éléments ?
+ O(n)
- O(1)
- O(log n)
- O(n²)
= Il faut parcourir toute la liste pour trouver le dernier nœud.
```

## Pour viser 18+

```exercice Simuler une liste à la main
? Liste vide. On insère en tête 5, puis 8, puis 2, puis on insère 7 en queue. Quelle est la 3e valeur affichée ?
indice: Chaque insertion en tête passe devant les précédentes.
reponse: 5
= Affichage : **2 8 5 7**. La 3e valeur est **5**. Les insertions en tête apparaissent dans l'ordre inverse de leur arrivée.
? On supprime ensuite la valeur 5 de cette liste, puis on inverse la liste. Quelle est la nouvelle tête ?
reponse: 7
= Après suppression : 2 8 7. Après inversion : **7** 8 2. L'ancienne queue devient la tête.
? Combien de free faut-il pour libérer entièrement une liste de 6 nœuds ?
reponse: 6
= **6** : un `free` par `malloc`. `free(tete)` seul ne libère que le premier nœud et perd l'adresse des cinq autres (fuite de mémoire).
```
