---
id: piles
titre: Piles (LIFO) · tableau et liste chaînée
seance: Chapitre III · Piles et files (1)
importance: 5
---

## Avant de commencer

Une pile est une liste où l'on ne touche qu'**un seul bout**. Il te faut l'insertion et la suppression en tête d'une liste simple (chapitre 2).

```exercice Vérifie ton prérequis
? Dans une liste simple, quelle insertion et quelle suppression sont en O(1) ?
= L'insertion **en tête** et la suppression **en tête**. C'est pour ça que le sommet d'une pile chaînée est la tête de la liste.
```

## Comment aborder ce chapitre

> [!astuce] Pense à une pile d'assiettes : on pose sur le dessus, on prend sur le dessus. Le seul repère est le **sommet**.

> [!piege] Dans la version tableau, `top` est l'indice du **dernier élément**, pas le nombre d'éléments. Pile vide : `top == -1`. Pile pleine : `top == MAX_SIZE - 1`.

À la fin, tu sais écrire une pile en tableau et en liste chaînée, avec `empiler`, `depiler`, `sommet`, `estVide`, `viderPile`.

## Idée 1 · LIFO : dernier entré, premier sorti

Exemple du cours : on empile 6, 3, 16, on dépile, puis on empile 87.

```html
<svg viewBox="0 0 600 170" style="width:100%;max-width:600px;display:block;margin:10px auto" role="img" aria-label="Evolution de la pile : 6 ; 6 3 ; 6 3 16 ; après dépilement 6 3 ; puis 6 3 87">
<g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle">
<g transform="translate(20,0)"><rect x="0" y="110" width="70" height="28" fill="none" stroke="currentColor" stroke-width="2"/><text x="35" y="129">6</text><text x="35" y="160">push 6</text></g>
<g transform="translate(135,0)"><rect x="0" y="110" width="70" height="28" fill="none" stroke="currentColor" stroke-width="2"/><text x="35" y="129">6</text><rect x="0" y="82" width="70" height="28" fill="none" stroke="#D9824F" stroke-width="2"/><text x="35" y="101">3</text><text x="35" y="160">push 3</text></g>
<g transform="translate(250,0)"><rect x="0" y="110" width="70" height="28" fill="none" stroke="currentColor" stroke-width="2"/><text x="35" y="129">6</text><rect x="0" y="82" width="70" height="28" fill="none" stroke="currentColor" stroke-width="2"/><text x="35" y="101">3</text><rect x="0" y="54" width="70" height="28" fill="none" stroke="#D9824F" stroke-width="2"/><text x="35" y="73">16</text><text x="35" y="160">push 16</text></g>
<g transform="translate(365,0)"><rect x="0" y="110" width="70" height="28" fill="none" stroke="currentColor" stroke-width="2"/><text x="35" y="129">6</text><rect x="0" y="82" width="70" height="28" fill="none" stroke="#D9824F" stroke-width="2"/><text x="35" y="101">3</text><text x="35" y="40" fill="#D9824F">16 sort</text><text x="35" y="160">pop</text></g>
<g transform="translate(480,0)"><rect x="0" y="110" width="70" height="28" fill="none" stroke="currentColor" stroke-width="2"/><text x="35" y="129">6</text><rect x="0" y="82" width="70" height="28" fill="none" stroke="currentColor" stroke-width="2"/><text x="35" y="101">3</text><rect x="0" y="54" width="70" height="28" fill="none" stroke="#D9824F" stroke-width="2"/><text x="35" y="73">87</text><text x="35" y="160">push 87</text></g>
</g></svg>
```

Opérations : **empiler** (push), **dépiler** (pop), **sommet** (peek, lire sans retirer), **estVide**, **estPleine** (tableau seulement). Usages du cours : annuler (Undo), historique d'un navigateur, parcours en profondeur.

## Idée 2 · Pile en tableau : un indice `top`

```c
#include <stdio.h>
#define MAX_SIZE 100

typedef struct { int data[MAX_SIZE]; int top; } Pile;

void init(Pile *s) { s->top = -1; }
int estVide(Pile *s) { return s->top == -1; }
void empile(Pile *s, int value) {
    if (s->top == MAX_SIZE - 1) { printf("La pile est pleine.\n"); return; }
    s->top++;
    s->data[s->top] = value;
}
int depile(Pile *s) {
    if (estVide(s)) { printf("La pile est vide.\n"); return -1; }
    return s->data[s->top--];
}
int peek(Pile *s) {
    if (estVide(s)) { printf("La pile est vide.\n"); return -1; }
    return s->data[s->top];
}
void afficherPile(Pile *s) {
    printf("Pile : ");
    for (int i = s->top; i >= 0; i--) printf("%d ", s->data[i]);
    printf("\n");
}
int main(void) {
    Pile p; init(&p);
    empile(&p, 6); empile(&p, 3); empile(&p, 16);
    printf("depile : %d\n", depile(&p));
    empile(&p, 87);
    afficherPile(&p);
    printf("sommet : %d, top = %d\n", peek(&p), p.top);
    return 0;
}
```

```sortie
depile : 16
Pile : 87 3 6 
sommet : 87, top = 2
```

> [!attention] Dans les diapos, `peek` et `depile` font `return ;` (sans valeur) quand la pile est vide, alors qu'elles retournent un `int`. C'est un comportement indéfini. Retourne une valeur d'erreur, comme `-1` (choix fait aussi dans la version chaînée du cours).

## Idée 3 · Pile chaînée : le sommet est la tête

```flux Pile chaînée après empiler 10, 20, 30
pile (sommet) -> 30 -> 20 -> 10 -> NULL
```

Empiler = insérer en tête, dépiler = supprimer en tête. Pas de limite de taille, pas de `estPleine`.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Noeud { int donnee; struct Noeud *suivant; } Noeud;

void initialiser(Noeud **pile) { *pile = NULL; }
int estVide(Noeud *pile) { return pile == NULL; }
Noeud *empiler(Noeud *pile, int valeur) {
    Noeud *n = malloc(sizeof(Noeud));
    if (n == NULL) { printf("Erreur d'allocation\n"); return pile; }
    n->donnee = valeur; n->suivant = pile;
    return n;
}
int depiler(Noeud **pile) {
    if (estVide(*pile)) { printf("pile vide\n"); return -1; }
    Noeud *temp = *pile;
    int val = temp->donnee;
    *pile = temp->suivant;
    free(temp);
    return val;
}
int sommet(Noeud *pile) { return estVide(pile) ? -1 : pile->donnee; }
int taille_pile(Noeud *pile) {
    int c = 0;
    for (; pile != NULL; pile = pile->suivant) c++;
    return c;
}
void afficher(Noeud *pile) {
    printf("Pile :");
    for (; pile != NULL; pile = pile->suivant) printf(" %d", pile->donnee);
    printf("\n");
}
Noeud *viderPile(Noeud *pile) {
    while (!estVide(pile)) depiler(&pile);
    return NULL;
}
int main(void) {
    Noeud *pile;
    initialiser(&pile);
    pile = empiler(pile, 10); pile = empiler(pile, 20); pile = empiler(pile, 30);
    afficher(pile);
    printf("taille %d, sommet %d\n", taille_pile(pile), sommet(pile));
    printf("depile : %d\n", depiler(&pile));
    afficher(pile);
    pile = viderPile(pile);
    printf("vide ? %d\n", estVide(pile));
    return 0;
}
```

```sortie
Pile : 30 20 10
taille 3, sommet 30
depile : 30
Pile : 20 10
vide ? 1
```

> [!attention] Diapo `push` : en cas d'échec de `malloc`, elle fait `return ;` dans une fonction qui retourne `Noeud*`. On retourne plutôt `pile` inchangée. La diapo écrit aussi `Nœud**` (avec œ) dans `pop` : ce n'est pas un identifiant C valide, c'est `Noeud`.

## Niveau examen · simuler une pile sans se tromper d'ordre

**1. Une trace d'opérations.** C'est la question la plus rentable : on dessine la pile **verticalement**, sommet en haut, et on barre ce qui sort.

```c
#include <stdio.h>
#include <stdlib.h>

#define MAX 50
typedef struct { int t[MAX]; int top; } Pile;      /* top = -1 : pile vide */

void init(Pile *p) { p->top = -1; }
int vide(Pile *p) { return p->top == -1; }
void push(Pile *p, int x) { if (p->top < MAX - 1) p->t[++p->top] = x; }
int pop(Pile *p) { return p->t[p->top--]; }
int sommet(Pile *p) { return p->t[p->top]; }

int main(void) {
    Pile p; init(&p);
    push(&p, 4); push(&p, 7);
    printf("%d ", pop(&p));
    push(&p, 1); push(&p, 9);
    printf("%d ", pop(&p));
    printf("%d ", pop(&p));
    push(&p, 5);
    while (!vide(&p)) printf("%d ", pop(&p));
    printf("\n");
    return 0;
}
```

```sortie
7 9 1 5 4 
```

Lecture : après 4, 7 la pile vaut [4 7], pop rend 7 ; on empile 1 et 9 : [4 1 9] ; pop rend 9 puis 1 ; on empile 5 : [4 5] ; on vide : 5 puis 4.

**2. Évaluer une expression postfixée.** On empile les nombres ; à chaque opérateur, on dépile **d'abord le second opérande**, puis le premier. L'ordre compte pour `-` et `/`.

```c
#include <stdio.h>
#include <stdlib.h>

#define MAX 50
typedef struct { int t[MAX]; int top; } Pile;      /* top = -1 : pile vide */

void init(Pile *p) { p->top = -1; }
int vide(Pile *p) { return p->top == -1; }
void push(Pile *p, int x) { if (p->top < MAX - 1) p->t[++p->top] = x; }
int pop(Pile *p) { return p->t[p->top--]; }
int sommet(Pile *p) { return p->t[p->top]; }

int evaluer(const char *s) {          /* chiffres d'un caractère, opérateurs + - * */
    Pile p; init(&p);
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c >= '0' && c <= '9') push(&p, c - '0');
        else if (c != ' ') {
            int b = pop(&p), a = pop(&p);       /* b d'abord : c'est le second opérande */
            push(&p, c == '+' ? a + b : c == '-' ? a - b : a * b);
        }
    }
    return pop(&p);
}

int main(void) {
    printf("%d %d %d\n", evaluer("2 3 4 * +"), evaluer("2 3 + 4 *"), evaluer("9 5 -"));
    return 0;
}
```

```sortie
14 20 4
```

> [!piege] Écrire `int a = pop(&p), b = pop(&p);` puis `a - b` : pour « 9 5 - » on calcule 5 − 9 = −4 au lieu de 4. Le premier dépilé est **le second** opérande.

**3. Vérifier un parenthésage.** Ouvrante : on empile ; fermante : la pile ne doit pas être vide et le sommet doit être l'ouvrante correspondante ; à la fin, la pile doit être **vide**.

```c
#include <stdio.h>
#include <stdlib.h>

#define MAX 50
typedef struct { int t[MAX]; int top; } Pile;      /* top = -1 : pile vide */

void init(Pile *p) { p->top = -1; }
int vide(Pile *p) { return p->top == -1; }
void push(Pile *p, int x) { if (p->top < MAX - 1) p->t[++p->top] = x; }
int pop(Pile *p) { return p->t[p->top--]; }
int sommet(Pile *p) { return p->t[p->top]; }

int equilibre(const char *s) {
    Pile p; init(&p);
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[') push(&p, c);
        else if (c == ')' || c == ']') {
            if (vide(&p)) return 0;
            char o = pop(&p);
            if ((c == ')' && o != '(') || (c == ']' && o != '[')) return 0;
        }
    }
    return vide(&p);
}

int main(void) {
    printf("%d %d %d %d\n", equilibre("([()])"), equilibre("([)]"), equilibre("(()"), equilibre("())("));
    return 0;
}
```

```sortie
1 0 0 0
```

Les trois échecs correspondent aux trois tests : mauvaise paire (`([)]`), ouvrante non fermée (`(()`), fermante sans ouvrante (`())(`).

> [!retenir] Convention du cours : pile vide quand `top == -1`, pile pleine quand `top == MAX - 1`. `push` fait `t[++top] = x` (on monte puis on écrit), `pop` fait `return t[top--]` (on lit puis on descend). Inverser les deux donne un décalage d'une case.

## Ce qui tombe à l'examen

> [!prof] La pile a été travaillée en TD2 et TP2 (pile chaînée complète). Elle n'était pas dans l'examen 2024-2025, mais c'est la structure la plus probable pour un troisième exercice : elle se code en peu de lignes et se vérifie bien.

```etapes Simuler une pile sur ta copie
Dessine :: une colonne verticale, le sommet en haut, et écris `top` à côté.
Empiler :: `top++` puis on écrit la valeur (version tableau) ; nouveau nœud devant la tête (version chaînée).
Dépiler :: on lit la valeur du sommet, puis `top--` ; on sauve la tête, on avance, on `free`.
Contrôle :: à la fin, le nombre d'éléments vaut `top + 1`.
```

> [!retenir] Les deux tests à écrire **avant** toute opération : `estVide` avant `depiler` et `sommet`, `estPleine` avant `empiler` (version tableau seulement).

> [!astuce] Pour aller plus loin (hors programme) : la pile sert à vérifier les parenthèses d'une expression et à évaluer une expression postfixée. Ce sont les deux exemples d'utilisation qu'on donne le plus souvent quand on te demande « à quoi sert une pile ? ».

## S'exercer

```exercice Exercices types (TD2, TP2)
? Écris `Noeud* inverse_pile(Noeud *pile)` (TD2 / TP2 question 8).
indice: Dépile tout dans une nouvelle pile.
= `Noeud *r = NULL; while (!estVide(pile)) r = empiler(r, depiler(&pile)); return r;` Le sommet devient la base.

? Écris `copierPile` qui renvoie une copie **indépendante** dans le même ordre (TP2 question 11).
= Deux passages : on parcourt la pile en empilant dans une pile `tmp` (ordre inversé), puis on parcourt `tmp` en empilant dans `copie` (ordre rétabli), et on vide `tmp`. On n'a pas le droit de faire `copie = pile` : ce serait le même chaînage.

? Pile tableau vide puis : empile 5, empile 8, depile, empile 2, empile 9. Que vaut `top` ?
reponse: 2
= 3 éléments (5, 2, 9) aux indices 0, 1, 2 : top = 2.
```

## Flashcards

```cartes
Principe de la pile :: LIFO : dernier entré, premier sorti.
Pile tableau vide :: `top == -1`.
Pile tableau pleine :: `top == MAX_SIZE - 1`.
Empiler (tableau) :: Vérifier pleine, `top++`, `data[top] = v`.
Dépiler (tableau) :: Vérifier vide, lire `data[top]`, `top--`.
Pile chaînée : où est le sommet ? :: En tête de liste (insertion/suppression en O(1)).
`peek` / sommet :: Lire l'élément du sommet sans le retirer.
Trois usages des piles :: Undo, historique du navigateur, parcours en profondeur.
viderPile :: Dépiler jusqu'à ce que la pile soit vide (libère chaque nœud).
```

## QCM du chapitre

```qcm
? On empile 1, 2, 3 puis on dépile une fois. On obtient :
- 1
- 2
+ 3
= Le dernier entré sort en premier.

? Dans la pile tableau du cours, `init` fait :
+ `s->top = -1;`
- `s->top = 0;`
- `s->top = MAX_SIZE;`
= -1 signifie « aucun élément ».

? Avec `top = 4`, combien d'éléments contient la pile ?
- 4
+ 5
- 3
= Indices 0 à 4.

? Pourquoi le sommet d'une pile chaînée est-il la tête ?
- par simple convention, la queue marcherait aussi bien
+ parce que l'insertion et la suppression en tête sont en O(1)
- parce que le pointeur de queue vaut NULL
= En queue, il faudrait parcourir toute la liste.

? Quelle opération n'existe que pour la pile en tableau ?
- estVide
+ estPleine
- sommet
= La pile chaînée n'a pas de taille maximale.

? `peek` :
- retire le sommet
+ lit le sommet sans le retirer
- vide la pile
= C'est la définition du cours.

? Dans `depiler` (chaînée), l'ordre correct est :
+ sauver le nœud, lire la valeur, avancer la tête, `free`
- `free`, lire la valeur, avancer la tête
- avancer la tête, `free` de la tête
= Après `free`, on ne peut plus lire le nœud.

? Pourquoi `depiler` prend-il `Noeud **pile` ?
- pour aller plus vite
+ parce qu'il modifie le sommet du `main`
- parce qu'il retourne un pointeur
= Il change la tête et retourne la valeur.

? Le parcours en profondeur utilise :
+ une pile
- une file
- un tableau trié
= Explicite (DFS itératif) ou implicite (pile d'appels récursifs).

? Diapo `peek` : `return ;` dans une fonction `int` est :
- correct, le compilateur renvoie 0 par défaut
+ une erreur (valeur de retour indéfinie)
- obligatoire quand la pile est vide
= Il faut retourner une valeur d'erreur, par exemple -1.

? Pile vide. push 4, push 7, pop, push 1, push 9, pop, pop, push 5, puis on vide la pile. Quelle suite de valeurs est affichée ?
+ `7 9 1 5 4`
- `7 1 9 5 4`
- `7 9 1 4 5`
- `4 7 1 9 5`
= Dernier entré, premier sorti : 7, puis 9 et 1, puis 5 et 4.

? Que vaut l'expression postfixée `2 3 4 * +` ?
- `20`
+ `14`
- `24`
- `9`
= 3 × 4 = 12, puis 2 + 12.

? Que vaut l'expression postfixée `2 3 + 4 *` ?
- `14`
- `24`
+ `20`
- `9`
= 2 + 3 = 5, puis 5 × 4.

? En évaluant `9 5 -`, on écrit `a = pop(); b = pop(); push(a - b);`. Quel résultat obtient-on ?
- 4
- 14
- -14
+ -4
= a reçoit 5 (le sommet) et b reçoit 9 : 5 − 9. Le premier dépilé est le second opérande.

? `equilibre` renvoie 1 si le parenthésage est correct. Que renvoie-t-elle pour `([()])`, `([)]`, `(()` et `())(` ?
+ `1 0 0 0`
- `1 1 0 0`
- `1 0 1 0`
- `0 0 0 0`
= Seule la première chaîne est correcte : mauvaise paire, ouvrante restante, fermante sans ouvrante.

? Avec la convention du cours, quand la pile tableau est-elle pleine ?
- `top == MAX`
+ `top == MAX - 1`
- `top == 0`
- `top == -1`
= Les indices valides vont de 0 à MAX − 1.

? Pourquoi une pile chaînée empile-t-elle en tête de liste ?
- Parce que la queue n'existe pas
- Pour garder les valeurs triées
+ Pour que push et pop coûtent O(1)
- Pour économiser un pointeur next
= La tête est accessible directement : pas de parcours.

? Quelle structure inverse l'ordre d'une suite lue une fois ?
- Une file
- Une liste tableau triée
- Un ABR
+ Une pile
= On empile tout, puis on dépile : l'ordre est inversé.
```

## Pour viser 18+

```exercice Simulations de pile
? Pile tableau vide (top = -1). Empiler 5, 3, 8 ; dépiler ; empiler 1, 6 ; dépiler. Que vaut top ?
reponse: 2
= La pile contient 5, 3, 1 (de bas en haut) : **top = 2**, l'indice du dernier élément, et il y a top + 1 = 3 éléments.
? Quelle valeur est au sommet à ce moment ?
reponse: 1
= **1** : le 6 a été dépilé juste après avoir été empilé.
? Hors programme. On évalue l'expression postfixée « 5 3 + 2 * 4 - » avec une pile. Quel résultat ?
indice: Un nombre : on l'empile. Un opérateur : on dépile deux valeurs b puis a, et on empile a op b.
reponse: 12
= 5 3 + → 8 ; 8 2 * → 16 ; 16 4 - → **12**. Attention à l'ordre : la première valeur dépilée est l'opérande de **droite**.
? Hors programme. Quelle hauteur maximale atteint la pile en vérifiant les parenthèses de « (()(())) » ?
reponse: 3
= On empile à chaque « ( » et on dépile à chaque « ) ». La pile atteint **3** au 6e caractère, et elle est vide à la fin : l'expression est bien parenthésée.
```
