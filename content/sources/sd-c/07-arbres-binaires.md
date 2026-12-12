---
id: arbres-binaires
titre: Arbres et arbres binaires · vocabulaire et parcours
seance: Chapitre IV · Arbres (1)
importance: 5
---

## Avant de commencer

Les parcours d'arbre sont **récursifs**. Il faut savoir suivre une fonction qui s'appelle elle-même.

```exercice Vérifie ton prérequis
? `void f(int n) { if (n > 0) { f(n - 1); printf("%d ", n); } }` Qu'affiche `f(3)` ?
= `1 2 3`. L'appel `f(3)` lance d'abord `f(2)`, qui lance `f(1)`, qui lance `f(0)` (rien). Les `printf` se font au retour : 1, puis 2, puis 3.
```

## Comment aborder ce chapitre

> [!astuce] Retiens les parcours par **la place de la racine** : avant (préfixe, RGD), au milieu (infixe, GRD), après (postfixe, GDR). Gauche passe toujours avant droite.

> [!piege] Appliquer l'ordre une seule fois à la racine puis lister « à l'œil ». L'ordre s'applique **à chaque sous-arbre**, récursivement. Fais-le nœud par nœud.

À la fin, tu sais donner taille, hauteur, feuilles, degré d'un arbre et écrire ses trois parcours en profondeur et son parcours en largeur.

## Idée 1 · Le vocabulaire sur un exemple

L'arbre du cours (notation parenthésée `1(2(4,5(,8)),3(6,7))`) :

```html
<svg viewBox="0 0 420 230" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Arbre binaire : racine 1, fils 2 et 3 ; 2 a pour fils 4 et 5 ; 5 a un fils droit 8 ; 3 a pour fils 6 et 7">
<g stroke="currentColor" stroke-width="2"><line x1="210" y1="30" x2="110" y2="90"/><line x1="210" y1="30" x2="310" y2="90"/><line x1="110" y1="90" x2="60" y2="150"/><line x1="110" y1="90" x2="160" y2="150"/><line x1="160" y1="150" x2="200" y2="205"/><line x1="310" y1="90" x2="260" y2="150"/><line x1="310" y1="90" x2="360" y2="150"/></g>
<g font-family="sans-serif" font-size="15" text-anchor="middle">
<circle cx="210" cy="30" r="17" fill="#D9824F"/><text x="210" y="35" fill="#fff">1</text>
<circle cx="110" cy="90" r="17" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/><text x="110" y="95" fill="currentColor">2</text>
<circle cx="310" cy="90" r="17" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/><text x="310" y="95" fill="currentColor">3</text>
<circle cx="60" cy="150" r="17" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/><text x="60" y="155" fill="currentColor">4</text>
<circle cx="160" cy="150" r="17" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/><text x="160" y="155" fill="currentColor">5</text>
<circle cx="260" cy="150" r="17" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/><text x="260" y="155" fill="currentColor">6</text>
<circle cx="360" cy="150" r="17" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/><text x="360" y="155" fill="currentColor">7</text>
<circle cx="200" cy="205" r="17" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="2"/><text x="200" y="210" fill="currentColor">8</text>
<text x="20" y="35" fill="currentColor" font-size="12" text-anchor="start">niveau 0</text><text x="20" y="95" fill="currentColor" font-size="12" text-anchor="start">1</text><text x="20" y="210" fill="currentColor" font-size="12" text-anchor="start">3</text>
</g></svg>
```

| Terme | Définition | Ici |
|---|---|---|
| Racine | nœud sans père | 1 |
| Feuille | nœud sans fils | 4, 8, 6, 7 |
| Nœud interne | pas une feuille | 1, 2, 3, 5 |
| Degré d'un nœud | nombre de fils | d°(5) = 1, d°(2) = 2 |
| Taille | nombre de nœuds | 8 |
| Profondeur (niveau) d'un nœud | nombre de liens depuis la racine | h(8) = 3 |
| Hauteur de l'arbre | profondeur maximale | 3 |
| Ancêtres de 8 | nœuds sur le chemin depuis la racine | 5, 2, 1 |

Un **arbre binaire** : chaque nœud a au plus 2 fils, et on distingue **gauche** et **droit**. Ici 8 est le fils **droit** de 5 : d'où la virgule dans `5(,8)`.

> [!attention] Le cours appelle « hauteur d'un nœud » ce qui est la **profondeur** (distance à la racine), puis dit qu'un arbre vide a une hauteur « nulle ». Plus loin, la fonction `hauteur` retourne **-1** pour un arbre vide, et la correction du TD3 retourne **0**. Les deux conventions existent : à l'examen, **écris laquelle tu prends** (avec -1, une feuille a hauteur 0 ; avec 0, une feuille a hauteur 1).

## Idée 2 · Représentation chaînée en C

Chaque nœud : une valeur, l'adresse du fils gauche, l'adresse du fils droit. L'arbre est désigné par un pointeur sur la racine ; arbre vide = `NULL`.

```c nontest
typedef struct noeud {
    int donnee;
    struct noeud *gauche;   /* fils gauche */
    struct noeud *droit;    /* fils droit  */
} ArbreB;
```

> [!attention] Diapos 151 et 153 : la structure est déclarée `struct nœud` (avec œ, invalide en C) puis pointe vers `struct noeud`, et `ajouterNoeud` écrit `Noeud->droite` alors que le champ s'appelle `droit`. Utilise **un seul nom** partout (`noeud`, `droit`). On y trouve aussi `prinft` pour `printf`.

## Idée 3 · Les trois parcours en profondeur (DFS)

```etapes Parcours préfixe (RGD) de l'arbre ci-dessus
Racine 1 :: on affiche 1, puis on parcourt le sous-arbre gauche (2), puis le droit (3).
Sous-arbre 2 :: affiche 2, puis gauche 4 (feuille : affiche 4), puis droit 5.
Sous-arbre 5 :: affiche 5, gauche vide, droit 8 : affiche 8.
Sous-arbre 3 :: affiche 3, puis 6, puis 7.
Résultat :: 1 2 4 5 8 3 6 7
```

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct noeud { int donnee; struct noeud *gauche, *droit; } ArbreB;

ArbreB *ajouterNoeud(int v) {
    ArbreB *n = malloc(sizeof(ArbreB));
    n->donnee = v; n->gauche = n->droit = NULL;
    return n;
}
int estVide(ArbreB *A) { return A == NULL; }
void prefixe(ArbreB *A) {
    if (!estVide(A)) { printf("%d ", A->donnee); prefixe(A->gauche); prefixe(A->droit); }
}
void infixe(ArbreB *A) {
    if (!estVide(A)) { infixe(A->gauche); printf("%d ", A->donnee); infixe(A->droit); }
}
void postfixe(ArbreB *A) {
    if (!estVide(A)) { postfixe(A->gauche); postfixe(A->droit); printf("%d ", A->donnee); }
}
/* parcours en largeur avec une file (tableau de pointeurs) */
void largeur(ArbreB *A) {
    ArbreB *file[100]; int debut = 0, fin = 0;
    if (A == NULL) return;
    file[fin++] = A;                         /* enfiler la racine */
    while (debut < fin) {                    /* tant que la file n'est pas vide */
        ArbreB *c = file[debut++];           /* défiler */
        printf("%d ", c->donnee);
        if (c->gauche) file[fin++] = c->gauche;
        if (c->droit)  file[fin++] = c->droit;
    }
}
int taille(ArbreB *A) { return A ? 1 + taille(A->gauche) + taille(A->droit) : 0; }
int feuilles(ArbreB *A) {
    if (!A) return 0;
    if (!A->gauche && !A->droit) return 1;
    return feuilles(A->gauche) + feuilles(A->droit);
}
void liberer(ArbreB *A) {                    /* postfixe : les fils avant le père */
    if (A) { liberer(A->gauche); liberer(A->droit); free(A); }
}
int main(void) {
    ArbreB *N[9];
    for (int i = 1; i <= 8; i++) N[i] = ajouterNoeud(i);
    N[1]->gauche = N[2]; N[1]->droit = N[3];
    N[2]->gauche = N[4]; N[2]->droit = N[5];
    N[5]->droit = N[8];
    N[3]->gauche = N[6]; N[3]->droit = N[7];
    printf("prefixe  : "); prefixe(N[1]);  printf("\n");
    printf("infixe   : "); infixe(N[1]);   printf("\n");
    printf("postfixe : "); postfixe(N[1]); printf("\n");
    printf("largeur  : "); largeur(N[1]);  printf("\n");
    printf("taille %d, feuilles %d\n", taille(N[1]), feuilles(N[1]));
    liberer(N[1]);
    return 0;
}
```

```sortie
prefixe  : 1 2 4 5 8 3 6 7 
infixe   : 4 2 5 8 1 6 3 7 
postfixe : 4 8 5 2 6 7 3 1 
largeur  : 1 2 3 4 5 6 7 8 
taille 8, feuilles 4
```

On retrouve les résultats des diapos : 12458367, 42581637, 48526731.

> [!prof] Usages cités par le prof : préfixe pour **copier** un arbre, infixe pour écrire une expression arithmétique, postfixe pour **libérer la mémoire** (on libère les fils avant le père).

## Idée 4 · Le parcours en largeur (BFS)

```flux Algorithme du cours
Enfiler la racine -> Défiler un nœud -> Le traiter -> Enfiler son fils gauche puis son fils droit -> Recommencer tant que la file n'est pas vide
```

Niveau par niveau, de gauche à droite : 1 2 3 4 5 6 7 8. Pas de récursion : c'est une **file** qui retient les nœuds à visiter (le DFS itératif, lui, utilise une **pile**).

## Niveau examen · les parcours à la main, sans hésiter

**1. Les trois parcours sur un même arbre.** Méthode sûre : fais le tour de l'arbre en longeant les branches, et écris un nœud quand tu passes **à sa gauche** (préfixe), **en dessous** (infixe) ou **à sa droite** (postfixe).

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct N { int v; struct N *g, *d; } N;

N *nv(int v, N *g, N *d) { N *n = malloc(sizeof(N)); n->v = v; n->g = g; n->d = d; return n; }
void pre(N *r) { if (r) { printf("%d ", r->v); pre(r->g); pre(r->d); } }
void inf(N *r) { if (r) { inf(r->g); printf("%d ", r->v); inf(r->d); } }
void post(N *r) { if (r) { post(r->g); post(r->d); printf("%d ", r->v); } }
int taille(N *r) { return r ? 1 + taille(r->g) + taille(r->d) : 0; }
int feuilles(N *r) { if (!r) return 0; if (!r->g && !r->d) return 1; return feuilles(r->g) + feuilles(r->d); }
int hauteur(N *r) { if (!r) return -1; int a = hauteur(r->g), b = hauteur(r->d); return 1 + (a > b ? a : b); }

int main(void) {
    /*        1
            /   \
           2     3
          / \     \
         4   5     6
            /
           7          */
    N *r = nv(1, nv(2, nv(4, NULL, NULL), nv(5, nv(7, NULL, NULL), NULL)), nv(3, NULL, nv(6, NULL, NULL)));
    pre(r); printf("| "); inf(r); printf("| "); post(r); printf("\n");
    printf("taille %d, feuilles %d, hauteur %d\n", taille(r), feuilles(r), hauteur(r));
    return 0;
}
```

```sortie
1 2 4 5 7 3 6 | 4 2 7 5 1 3 6 | 4 7 5 2 6 3 1 
taille 7, feuilles 3, hauteur 3
```

> [!astuce] Deux contrôles rapides : le préfixe **commence** par la racine (1), le postfixe **finit** par la racine. En infixe, la racine sépare le sous-arbre gauche (4 2 7 5) du droit (3 6).

**2. Les conventions de hauteur.** Le cours compte les **liens** (arbre vide = −1, une feuille = 0) : ici 3, le chemin 1 → 2 → 5 → 7. Le TD3 compte les **niveaux** (arbre vide = 0) : il donnerait 4. Sur la copie, **écris la convention** que tu utilises dans un commentaire.

**3. Lire une fonction récursive inconnue.** Question fréquente : « que calcule `mystere` ? ». On regarde le cas de base, puis la condition qui ajoute 1.

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct N { int v; struct N *g, *d; } N;

N *nv(int v, N *g, N *d) { N *n = malloc(sizeof(N)); n->v = v; n->g = g; n->d = d; return n; }
void pre(N *r) { if (r) { printf("%d ", r->v); pre(r->g); pre(r->d); } }
void inf(N *r) { if (r) { inf(r->g); printf("%d ", r->v); inf(r->d); } }
void post(N *r) { if (r) { post(r->g); post(r->d); printf("%d ", r->v); } }
int taille(N *r) { return r ? 1 + taille(r->g) + taille(r->d) : 0; }
int feuilles(N *r) { if (!r) return 0; if (!r->g && !r->d) return 1; return feuilles(r->g) + feuilles(r->d); }
int hauteur(N *r) { if (!r) return -1; int a = hauteur(r->g), b = hauteur(r->d); return 1 + (a > b ? a : b); }

int mystere(N *r) {
    if (r == NULL) return 0;
    if ((r->g == NULL) != (r->d == NULL)) return 1 + mystere(r->g) + mystere(r->d);
    return mystere(r->g) + mystere(r->d);
}

int main(void) {
    /*        1
            /   \
           2     3
          / \     \
         4   5     6
            /
           7          */
    N *r = nv(1, nv(2, nv(4, NULL, NULL), nv(5, nv(7, NULL, NULL), NULL)), nv(3, NULL, nv(6, NULL, NULL)));
    printf("%d\n", mystere(r));
    return 0;
}
```

```sortie
2
```

La condition `(r->g == NULL) != (r->d == NULL)` est vraie quand **exactement un** des fils manque : `mystere` compte les nœuds qui n'ont qu'un seul fils. Ici 3 (qui n'a que 6) et 5 (qui n'a que 7) : 2.

**4. Reconstruire un arbre à partir de deux parcours.** Le préfixe donne la racine (premier élément) ; dans l'infixe, elle sépare le gauche du droit ; on recommence sur chaque morceau. Avec préfixe 1 2 4 5 7 3 6 et infixe 4 2 7 5 1 3 6, on retrouve exactement l'arbre ci-dessus.

> [!retenir] Taille, nombre de feuilles, hauteur, somme, maximum : toutes ces fonctions ont la même forme. Cas de base sur NULL, puis combinaison des deux appels récursifs. Ne commence jamais par tester `r->g->v` : `r->g` peut être NULL.

## Ce qui tombe à l'examen

> [!prof] Les parcours ont été utilisés à l'examen 2024-2025 dans l'exercice ABR (« affiche l'arbre » = parcours infixe). Les questions classiques : donner les trois parcours d'un arbre dessiné, écrire `hauteur`, compter les nœuds ou les feuilles.

> [!retenir] Les trois parcours ne diffèrent que par la **place de la racine** : avant (préfixe, RGD), au milieu (infixe, GRD), après (postfixe, GDR). Le code est le même, seul le `printf` bouge.

> [!astuce] Pour écrire un parcours à la main sans erreur, fais le tour de l'arbre en longeant les branches par la gauche, et note chaque nœud quand tu passes **à sa gauche** (préfixe), **en dessous** (infixe) ou **à sa droite** (postfixe).

> [!piege] La hauteur dépend de la convention : le cours compte les liens (arbre vide = −1, une feuille = 0), le TD3 compte les niveaux (arbre vide = 0, une feuille = 1). Écris toujours la convention en une ligne avant ta réponse.

## S'exercer

```exercice Parcours à la main
? Donne les trois parcours de l'arbre A(B(D,E(H,I)),C(F,G)) (exemple des diapos).
= Préfixe : A B D E H I C F G. Infixe : D B H E I A F C G. Postfixe : D H I E B F G C A.

? Donne la notation parenthésée de l'arbre : racine 1, fils gauche 2 (fils gauche 4, fils droit 5 qui a un fils gauche 8), fils droit 3 (6, 7 qui a 9 et 10).
= `1(2(4,5(8,)),3(6,7(9,10)))` (arbre B des diapos).

? Combien de nœuds a l'arbre A(B(D,E(H,I)),C(F,G)) ?
reponse: 9
= A, B, C, D, E, F, G, H, I.

? Écris `int hauteur(ArbreB *A)` avec la convention « arbre vide = -1 ».
= `if (A == NULL) return -1; int hg = hauteur(A->gauche), hd = hauteur(A->droit); return 1 + (hg > hd ? hg : hd);`
```

## Flashcards

```cartes
Feuille :: Nœud sans fils.
Nœud interne :: Nœud qui n'est pas une feuille.
Degré d'un nœud :: Nombre de ses fils.
Degré (arité) d'un arbre :: Le plus grand degré de ses nœuds.
Taille d'un arbre :: Nombre de nœuds.
Préfixe :: RGD : Racine, Gauche, Droit.
Infixe :: GRD : Gauche, Racine, Droit.
Postfixe :: GDR : Gauche, Droit, Racine.
Parcours en largeur :: Niveau par niveau, de gauche à droite, avec une file.
Quel parcours pour libérer un arbre ? :: Postfixe : les fils avant le père.
```

## QCM du chapitre

```qcm
? Dans un arbre binaire, chaque nœud a :
- exactement 2 fils
+ au plus 2 fils
- au moins 1 fils
= 0, 1 ou 2 fils.

? Le parcours préfixe de `1(2,3)` est :
+ 1 2 3
- 2 1 3
- 2 3 1
= Racine d'abord.

? Le parcours infixe de `1(2,3)` est :
- 1 2 3
+ 2 1 3
- 2 3 1
= Gauche, racine, droit.

? Le parcours postfixe de `1(2,3)` est :
- 1 2 3
- 2 1 3
+ 2 3 1
= La racine en dernier.

? Le parcours en largeur utilise :
- une pile
+ une file
- un tri
= On enfile les fils, on défile dans l'ordre d'arrivée.

? Dans `1(2(4,5(,8)),3(6,7))`, 8 est :
- le fils gauche de 5
+ le fils droit de 5
- le fils droit de 2
= La virgule avant 8 indique un fils gauche vide.

? Hauteur de l'arbre `1(2(4,5(,8)),3(6,7))` (racine au niveau 0) :
- 2
+ 3
- 4
= Le chemin 1-2-5-8 compte 3 liens.

? Combien de feuilles dans `1(2(4,5(,8)),3(6,7))` ?
- 3
+ 4
- 5
= 4, 8, 6, 7.

? Pour libérer un arbre, on utilise :
- le préfixe
- l'infixe
+ le postfixe
= On ne peut pas libérer un père avant d'avoir lu l'adresse de ses fils.

? Un arbre vide est représenté en C par :
+ un pointeur racine égal à NULL
- un nœud de valeur 0
- un nœud sans fils
= Convention du cours.

? Sur l'arbre 1(2(4, 5(7, ·)), 3(·, 6)), quel est le parcours **préfixe** ?
+ `1 2 4 5 7 3 6`
- `4 2 7 5 1 3 6`
- `4 7 5 2 6 3 1`
- `1 2 3 4 5 6 7`
= Racine, puis sous-arbre gauche, puis sous-arbre droit.

? Sur le même arbre, quel est le parcours **infixe** ?
- `1 2 4 5 7 3 6`
+ `4 2 7 5 1 3 6`
- `4 2 5 7 1 3 6`
- `4 7 5 2 6 3 1`
= Gauche, racine, droite : 7 est le fils gauche de 5, il vient avant 5.

? Sur le même arbre, quel est le parcours **postfixe** ?
- `1 2 4 5 7 3 6`
- `4 7 5 2 3 6 1`
+ `4 7 5 2 6 3 1`
- `7 4 5 2 6 3 1`
= Gauche, droite, racine : 6 sort avant 3, qui sort avant 1.

? Quelle est la hauteur de cet arbre avec la convention du cours (arbre vide = −1) ?
- 4
- 2
- 7
+ 3
= Le plus long chemin 1 → 2 → 5 → 7 compte 3 liens.

? Combien de feuilles a cet arbre ?
+ 3
- 4
- 2
- 7
= 4, 7 et 6 n'ont aucun fils.

? Que renvoie `mystere(r)` sur cet arbre (nœuds à un seul fils) ?
- `3`
+ `2`
- `1`
- `0`
= Les nœuds 3 et 5 ont exactement un fils.

? Préfixe 1 2 4 5 7 3 6 et infixe 4 2 7 5 1 3 6 : quels nœuds forment le sous-arbre gauche de la racine ?
- 2 et 3
- 4 et 2
+ 4, 2, 7 et 5
- 3 et 6
= La racine 1 sépare l'infixe : tout ce qui est à sa gauche est dans le sous-arbre gauche.

? Pourquoi ne pas écrire `if (r->g->v > 0)` au début d'une fonction récursive sur un arbre ?
- La comparaison est interdite sur un champ
- Il faut écrire `r.g.v`
- Le compilateur refuse les double ->
+ `r` ou `r->g` peut valoir NULL
= Il faut d'abord traiter le cas de base r == NULL, puis tester l'existence du fils.
```

## Pour viser 18+

```exercice Compter dans un arbre
? Combien de feuilles a l'arbre A(B(D,E(H,I)),C(F,G)) ?
reponse: 5
= **5** : D, H, I, F, G. Un nœud est une feuille quand ses deux fils sont NULL.
? Quel est le nombre maximal de nœuds d'un arbre binaire de hauteur 3 (convention du cours : une feuille seule a la hauteur 0) ?
indice: Le niveau k contient au plus 2 puissance k nœuds.
reponse: 15
= Niveaux 0 à 3 : 1 + 2 + 4 + 8 = **15** = 2⁴ − 1. Formule à retenir : 2 puissance (h + 1), moins 1.
? Donne le parcours en largeur de A(B(D,E(H,I)),C(F,G)), sans espaces.
reponse: ABCDEFGHI
= Niveau par niveau, de gauche à droite : A ; B C ; D E F G ; H I. Il s'écrit avec une **file** (chapitre 6).
? Combien de nœuds se trouvent à la profondeur 2 dans cet arbre ?
reponse: 4
= D, E, F, G : **4**. La racine est à la profondeur 0.
```
