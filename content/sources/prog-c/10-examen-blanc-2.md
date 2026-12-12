---
id: examen-blanc-2
titre: Examen blanc n°2 corrigé
seance: Révision · deuxième sujet au format du Pr Safi (1 h 30)
importance: 4
---

## Avant de commencer

Ce sujet reprend **les quatre types d'exercices** de l'examen blanc du Pr Safi, avec des variantes : mêmes réflexes, données nouvelles. Fais d'abord l'examen blanc du chapitre « Révision ».

```exercice Vérifie ton prérequis
? Écris l'en-tête d'une fonction qui reçoit un tableau d'entiers et sa taille, et renvoie un entier.
= `int f(int *t, int n)` ou `int f(int t[], int n)` : les deux sont équivalents en paramètre.
```

## Comment aborder ce chapitre

> [!astuce] Chronomètre 1 h 30, sans machine. Écris chaque fonction **avec son appel dans main** : le correcteur note les deux.

> [!piege] Le piège de ce sujet est dans l'exercice IV : supprimer en avançant toujours `i` saute un élément sur deux quand deux valeurs à supprimer se suivent.

À la fin, tu sais traiter un sujet complet et tu sais où partent les points.

> [!attention] Le barème ci-dessous est **supposé** (aucun barème officiel reçu) : il suit la répartition à parts égales de l'examen blanc du prof.

## Le sujet

**Exercice I · Questions de cours (4 points)**

1. Quelle est la différence entre un passage par valeur et un passage par adresse ? Donne un exemple d'appel de chaque.
2. Que vaut une variable locale `static` au deuxième appel de sa fonction ? Et une variable locale ordinaire non initialisée ?
3. Pourquoi `A++` est-il refusé quand `A` est un tableau, alors que `p++` est accepté quand `p = A` ?
4. Que fait `malloc(n * sizeof(int))` ? Quelles sont les deux précautions à prendre ?

**Exercice II · Moyenne et pointeurs (5 points)**

Écris `int au_dessus(int *t, int n, float *moy)` qui calcule la moyenne des `n` valeurs **en formalisme pointeur**, la range à l'adresse `moy`, et renvoie le nombre de valeurs **strictement** supérieures à la moyenne. Appelle-la dans `main` sur `{12, 7, 15, 9, 17}`.

**Exercice III · Chaînes sans strlen (6 points)**

Sans utiliser `string.h`, écris :
- `int longueur(char *s)` ;
- `int palindrome(char *s)` qui renvoie 1 si le mot se lit pareil dans les deux sens, 0 sinon ;
- `void inverser(char *s)` qui inverse le mot **sur place**.

Teste avec `radar`, `kayak` et `bonjour`.

**Exercice IV · Suppression et trace (5 points)**

a) Écris `int supprimer(int t[], int n, int v)` qui retire **toutes** les occurrences de `v` en décalant les éléments vers la gauche, et renvoie la nouvelle taille. Teste sur `{4, 2, 4, 4, 7, 1}` avec `v = 4`.

b) Donne le contenu de `A` et la valeur de `p - A` après :

```c nontest
int A[] = {5, 10, 15, 20};
int *p = A;
*p++ = 1;
(*p)++;
p += 2;
*p = *(p - 1) + 1;
```

## Corrigé · Exercice I

```etapes Réponses attendues
Valeur / adresse :: Par valeur, la fonction reçoit une **copie** : `f(x)` ne peut pas changer `x`. Par adresse, elle reçoit `&x` dans un `int *p` et modifie `x` avec `*p` : `echange(&a, &b)`. (1 pt)
static / locale :: Une locale `static` garde la valeur laissée par l'appel précédent (elle n'est initialisée qu'une fois, à 0 par défaut). Une locale ordinaire non initialisée contient une valeur **indéterminée**. (1 pt)
A++ / p++ :: Le nom d'un tableau désigne une adresse **fixe** : ce n'est pas une variable, on ne peut pas la modifier. `p` est une **variable** pointeur : elle peut avancer. (1 pt)
malloc :: Réserve `n` entiers (en octets : `n * sizeof(int)`) dans le tas et renvoie leur adresse. Précautions : tester le retour contre `NULL`, et libérer avec `free` une seule fois. (1 pt)
```

## Corrigé · Exercice II

```c
#include <stdio.h>
/* renvoie le nombre de valeurs strictement au-dessus de la moyenne,
   et range la moyenne à l'adresse moy */
int au_dessus(int *t, int n, float *moy)
{
    int *p, s = 0, nb = 0;
    for (p = t; p < t + n; p++) s += *p;
    *moy = (float)s / n;              /* division réelle */
    for (p = t; p < t + n; p++)
        if (*p > *moy) nb++;
    return nb;
}
int main(void)
{
    int notes[] = {12, 7, 15, 9, 17};
    float m;
    int k = au_dessus(notes, 5, &m);
    printf("moyenne = %.2f, au-dessus : %d\n", m, k);
    return 0;
}
```

```sortie
moyenne = 12.00, au-dessus : 2
```

| Point de barème | Points |
|---|---|
| parcours en formalisme pointeur (`p < t + n`, `*p`) | 1,5 |
| moyenne en division réelle (`(float)s / n`) | 1 |
| écriture du résultat par `*moy` | 1 |
| comptage strict et `return` | 0,5 |
| appel correct dans main avec `&m` | 1 |

> [!piege] `*moy = s / n;` fait une division **entière** avant la conversion : avec une somme de 61, on obtiendrait 12.00 au lieu de 12.20.

## Corrigé · Exercice III

```c
#include <stdio.h>
int longueur(char *s)
{
    int n = 0;
    while (s[n] != '\0') n++;
    return n;
}
int palindrome(char *s)
{
    int i = 0, j = longueur(s) - 1;
    while (i < j) {
        if (s[i] != s[j]) return 0;
        i++; j--;
    }
    return 1;
}
void inverser(char *s)
{
    char *d = s, *f = s + longueur(s) - 1, c;
    while (d < f) { c = *d; *d = *f; *f = c; d++; f--; }
}
int main(void)
{
    char m1[] = "radar", m2[] = "kayak", m3[] = "bonjour";
    printf("%s:%d %s:%d %s:%d\n", m1, palindrome(m1), m2, palindrome(m2), m3, palindrome(m3));
    inverser(m3);
    printf("inverse : %s (%d lettres)\n", m3, longueur(m3));
    return 0;
}
```

```sortie
radar:1 kayak:1 bonjour:0
inverse : ruojnob (7 lettres)
```

> [!retenir] Les trois réflexes : la boucle `while (s[n] != '\0')` pour la longueur, **deux indices qui se rapprochent** (`i < j`) pour comparer ou échanger, et un `char m[] = "…"` (modifiable) et non `char *m = "…"` (constante) quand on veut inverser sur place.

Barème supposé : longueur 1,5 · palindrome 2 · inverser 2 · main 0,5.

## Corrigé · Exercice IV

**a) Suppression par décalage**

```c
#include <stdio.h>
int supprimer(int t[], int n, int v)
{
    int i = 0, j;
    while (i < n) {
        if (t[i] == v) {
            for (j = i; j < n - 1; j++) t[j] = t[j + 1];   /* décalage à gauche */
            n--;                                          /* i ne bouge pas */
        } else
            i++;
    }
    return n;
}
int main(void)
{
    int t[] = {4, 2, 4, 4, 7, 1};
    int n = supprimer(t, 6, 4);
    printf("nouvelle taille %d : ", n);
    for (int i = 0; i < n; i++) printf("%d ", t[i]);
    printf("\n");
    return 0;
}
```

```sortie
nouvelle taille 3 : 2 7 1 
```

La version fausse, celle que beaucoup écrivent, fait toujours avancer `i` :

```c
#include <stdio.h>
int main(void)
{
    int t[] = {4, 4, 2}, n = 3, i, j;
    for (i = 0; i < n; i++)            /* version fausse : i avance toujours */
        if (t[i] == 4) {
            for (j = i; j < n - 1; j++) t[j] = t[j + 1];
            n--;
        }
    for (i = 0; i < n; i++) printf("%d ", t[i]);
    printf("\n");
    return 0;
}
```

```sortie
4 2 
```

Le deuxième 4 glisse dans la case 0, que la boucle a déjà quittée : il reste dans le tableau.

**b) Trace**

```c
#include <stdio.h>
int main(void)
{
    int A[] = {5, 10, 15, 20};
    int *p = A;
    *p++ = 1;            /* A[0] = 1, puis p passe sur A[1] */
    (*p)++;              /* A[1] passe à 11 */
    p += 2;              /* p sur A[3] */
    *p = *(p - 1) + 1;   /* A[3] = A[2] + 1 */
    for (int i = 0; i < 4; i++) printf("%d ", A[i]);
    printf("| p - A = %ld\n", (long)(p - A));
    return 0;
}
```

```sortie
1 11 15 16 | p - A = 3
```

| Instruction | A | p sur |
|---|---|---|
| départ | 5 10 15 20 | A[0] |
| `*p++ = 1` | **1** 10 15 20 | A[1] |
| `(*p)++` | 1 **11** 15 20 | A[1] |
| `p += 2` | 1 11 15 20 | A[3] |
| `*p = *(p - 1) + 1` | 1 11 15 **16** | A[3] |

Barème supposé : a) 3 points (décalage 1,5, `i` qui ne bouge pas 1, retour de la taille 0,5) · b) 2 points (0,5 par ligne juste).

## S'auto-corriger

```exercice Exercice II
? Combien de notes de {12, 7, 15, 9, 17} sont strictement au-dessus de la moyenne ?
reponse: 2
= Somme 60, moyenne 12.0 ; 15 et 17 sont au-dessus (12 n'est pas strictement au-dessus).
```

```exercice Exercice IV a
? Quelle nouvelle taille renvoie supprimer({4, 2, 4, 4, 7, 1}, 6, 4) ?
reponse: 3
= Il reste 2, 7, 1.
```

```exercice Exercice IV b
? Que vaut A[3] à la fin de la trace ?
reponse: 16
= A[2] vaut 15, donc A[3] = 15 + 1 = 16.
```

## Flashcards

```cartes
Passage par adresse :: la fonction reçoit &x dans un int *p et modifie x par *p
Moyenne réelle :: (float)somme / n, le cast avant la division
Longueur sans strlen :: while (s[n] != '\0') n++;
Palindrome :: i = 0, j = longueur - 1, comparer puis rapprocher tant que i < j
Supprimer par décalage :: décaler t[j] = t[j + 1], n--, et ne pas avancer i
*p++ = v :: écrit v dans la case pointée, puis avance p
```

## QCM du chapitre

```qcm
? Une fonction reçoit int x. Elle fait x = 0. Dans main, la variable passée :
+ garde sa valeur
- vaut 0
- devient indéterminée
- est libérée
= Passage par valeur : la fonction modifie sa copie.

? Pour renvoyer deux résultats d'une fonction, on peut :
- écrire return a, b; en fin de fonction
+ en renvoyer un et écrire l'autre par un pointeur
- déclarer la fonction avec le type int2
- placer deux return l'un après l'autre
= return ne renvoie qu'une valeur ; l'autre passe par une adresse.

? (float)s / n avec int s = 60 et int n = 5 donne :
- 12
- 0.0
+ 12.0
- 12.5
= Le cast se fait avant la division : division réelle.

? (float)(7 / 2) vaut :
- 3.5
- 4.0
- erreur
+ 3.0
= La division entière est faite d'abord.

? Parcourir une chaîne sans strlen : on s'arrête sur
+ '\0'
- '\n'
- ' '
- EOF
= Toute chaîne C finit par le caractère nul.

? char m[] = "radar"; occupe combien d'octets ?
- 5
+ 6
- 4
- 8
= 5 lettres plus le '\0'.

? Dans palindrome, on compare s[i] et :
- s[i + 1]
- s[j] avec j parti de longueur
+ s[j] avec j parti de longueur - 1
- s[0]
= Le dernier caractère utile est à l'indice longueur - 1.

? Pour inverser une chaîne en place, la boucle s'arrête quand :
- on atteint '\0'
- le début dépasse la longueur
- on a fait longueur échanges
+ le pointeur de début rejoint celui de fin
= Sinon chaque paire est échangée deux fois.

? Après suppression d'un élément par décalage, l'indice i :
+ ne doit pas avancer
- doit avancer de 1
- doit revenir à 0
- doit avancer de 2
= La case i contient maintenant l'élément suivant, encore à tester.

? supprimer({4, 2, 4, 4, 7, 1}, 6, 4) renvoie :
- 2
+ 3
- 4
- 6
= Il reste 2, 7, 1.

? La fonction supprimer doit renvoyer la nouvelle taille parce que :
- le tableau est copié
- return est obligatoire
+ un tableau C ne connaît pas sa taille
- n est une variable globale
= C'est à l'appelant de garder n à jour.

? *p++ = 1 avec p = A :
- met 1 dans A[1]
- ajoute 1 à A[0]
- avance p puis met 1
+ met 1 dans A[0] puis avance p
= Le ++ suffixé agit après l'affectation à l'adresse courante.

? p += 2 sur un pointeur d'int :
+ avance de deux cases
- avance de deux octets
- ajoute 2 à la valeur pointée
- ne compile pas
= L'arithmétique des pointeurs compte en éléments.

? p - A, avec p sur A[3] :
- 12
+ 3
- 4
- l'adresse de A[3]
= La différence de deux pointeurs compte les cases.

? *(p - 1) avec p sur A[3] :
- A[3] - 1
- A[4]
+ A[2]
- l'adresse de A[2]
= On recule d'une case, puis on lit.

? Dans scanf("%d", &n), le & est nécessaire car :
- n est un pointeur
- %d l'exige pour l'affichage
- n est global
+ scanf doit écrire dans n
= Elle reçoit une adresse pour pouvoir modifier n.

? Dans scanf("%s", mot) avec char mot[20], on ne met pas & car :
+ mot vaut déjà une adresse
- les chaînes sont globales
- %s l'interdit
- mot est constant
= Le nom du tableau est l'adresse de sa première case.

? int *t = malloc(5 * sizeof(int)); le bon réflexe ensuite :
- faire free(t) tout de suite
+ tester t == NULL
- initialiser t à 0
- écrire t[5] = 0
= L'allocation peut échouer.

? Une variable static dans une fonction :
- est visible dans tout le fichier
- est recréée à chaque appel
+ garde sa valeur d'un appel à l'autre
- ne peut pas être modifiée
= Sa durée de vie est celle du programme, sa visibilité celle du bloc.

? for (i = 0; i < n; i++) avec suppression à l'intérieur sur {4, 4, 2} donne :
- 2
- 4 4 2
- 2 4
+ 4 2
= Le deuxième 4 glisse en case 0 puis est sauté : vérifié par le programme.
```
