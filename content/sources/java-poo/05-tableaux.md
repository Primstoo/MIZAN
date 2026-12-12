---
id: tableaux
titre: Les tableaux en Java
seance: Séance 3
importance: 4
---

## Avant de commencer

Tu dois savoir écrire une boucle `for` en Java et connaître les tableaux du C (chapitre 4).

```exercice Vérifie ton prérequis
? Un tableau a 5 cases. Quel est l'indice de la première case, et celui de la dernière ?
= La première est à l'indice **0**, la dernière à l'indice **4** (taille − 1). Comme en C, les indices commencent à 0.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « télécommande et télévision ».** La variable tableau n'est pas le tableau : c'est une télécommande (une **référence**) qui pointe vers lui. Déclarer, c'est fabriquer la télécommande. `new`, c'est acheter la télévision.

> [!piege] En C, on écrit `int tab[10];`. En Java, **c'est une erreur** : on ne précise jamais la taille à la déclaration. La taille se donne plus tard, avec `new`.

À la fin, tu sais créer un tableau en trois temps, le parcourir avec `length`, et prévoir ce qui se passe quand on écrit `B = A`.

## Idée 1 · Un tableau est un objet

En Java, les tableaux sont **considérés comme des objets**. Un tableau est une **collection ordonnée de variables du même type**. Ses éléments peuvent être :

- de type **primitif** (`int`, `double`, `boolean`…) ;
- des **objets**.

Créer un tableau se fait en **trois temps** :

```flux Les trois temps d'un tableau
Déclaration (préciser son type) -> Dimensionnement (préciser sa taille) -> Initialisation (remplir chaque case)
```

## Idée 2 · Déclarer : le type seulement, jamais la taille

```java nontest
int[] tab;       // correct : tab vaut null
int tab2[];      // correct aussi : tab2 vaut null
int tab3[10];    // ERREUR : on ne précise pas la dimension à la déclaration
```

```html
<svg viewBox="0 0 360 80" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Après la déclaration, la variable tab ne pointe vers rien : elle vaut null">
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<rect x="30" y="24" width="80" height="32" rx="6" fill="none" stroke="#D9824F" stroke-width="3"/><text x="70" y="45" fill="#D9824F" font-weight="700">tab</text>
<text x="250" y="45">null (aucun tableau)</text>
</g>
<path d="M112 40h60" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><path d="M166 34l10 12M176 34l-10 12" stroke="currentColor" stroke-width="2"/>
</svg>
```

Après la déclaration, la variable vaut **`null`** : la télécommande existe, mais elle ne pointe vers aucune télévision.

## Idée 3 · Dimensionner avec new, parcourir avec length

Le tableau est créé et dimensionné à l'aide de **`new`** :

```java nontest
tab = new int[5];     // 5 est la taille du tableau
```

`new` fait deux choses :

1. il **alloue la mémoire**, en respectant le type du tableau et sa dimension ;
2. il **initialise les cases à 0** dans le cas d'un type simple.

La longueur d'un tableau s'obtient avec **`tab.length`**.

```java
public class Tab1 {
    public static void main(String[] args) {
        int T[] = new int[5];
        for (int i = 0; i < T.length; i++)
            System.out.println(T[i]);
    }
}
```

```sortie
0
0
0
0
0
```

```grille Le tableau T juste après new int[5]
#cols: T[0] | T[1] | T[2] | T[3] | T[4]
*0 | *0 | *0 | *0 | *0
```

> [!piege] `length` s'écrit **sans parenthèses** pour un tableau : `T.length`, pas `T.length()`.

## Idée 4 · Initialiser et accéder

- Comme en C, les indices commencent par **0**.
- On accède à un élément par `T[i]`, où l'indice varie entre **0 et taille − 1**.
- On peut tout faire en une ligne : `int[] T = {10, 14, 7};`

Les deux écritures suivantes sont **équivalentes** :

| En une ligne | En trois temps |
|---|---|
| `int[] T = {10, 14, 7};` | `int[] T;` puis `T = new int[3];` puis `T[0] = 10; T[1] = 14; T[2] = 7;` |

```java
int[] notes = {10, 14, 7};
System.out.println(notes.length);
System.out.println(notes[0] + notes[2]);

int somme = 0;
for (int i = 0; i < notes.length; i++) somme += notes[i];
System.out.println("Somme = " + somme);
```

```sortie
3
17
Somme = 31
```

```grille Le tableau notes
#cols: notes[0] | notes[1] | notes[2]
*10 | 14 | *7
```

Deux erreurs à l'exécution, toutes deux testées :

| Code | Ce qui se passe |
|---|---|
| `notes[3]` sur un tableau de taille 3 | `ArrayIndexOutOfBoundsException : Index 3 out of bounds for length 3` |
| `int[] vide = null; vide.length` | `NullPointerException` : on utilise une référence qui ne pointe vers rien |

> [!attention] Les noms de ces deux exceptions sont un ajout de ToumaiLearn (les notes ne les citent pas). Tu les verras forcément en TP : autant les reconnaître.

## Idée 5 · B = A ne copie pas le tableau

```java
int[] A = {1, 2, 3};
int[] B = A;          // B et A désignent LE MÊME tableau
B[0] = 99;
System.out.println(A[0]);

int[] C = {1, 2, 3};
int[] D = {1, 2, 3};
System.out.println(C == D);
System.out.println(A == B);
```

```sortie
99
false
true
```

```html
<svg viewBox="0 0 360 120" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="A et B pointent vers le même tableau ; C et D pointent vers deux tableaux distincts de même contenu">
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<rect x="14" y="10" width="36" height="24" rx="5" fill="none" stroke="#D9824F" stroke-width="3"/><text x="32" y="27" fill="#D9824F" font-weight="700">A</text>
<rect x="14" y="44" width="36" height="24" rx="5" fill="none" stroke="#D9824F" stroke-width="3"/><text x="32" y="61" fill="#D9824F" font-weight="700">B</text>
<rect x="110" y="26" width="34" height="26" fill="none" stroke="currentColor" stroke-width="2"/><text x="127" y="44">99</text><rect x="144" y="26" width="34" height="26" fill="none" stroke="currentColor" stroke-width="2"/><text x="161" y="44">2</text><rect x="178" y="26" width="34" height="26" fill="none" stroke="currentColor" stroke-width="2"/><text x="195" y="44">3</text>
<text x="290" y="44" font-size="10">un seul tableau</text>
<rect x="14" y="84" width="36" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="32" y="101">C</text>
<rect x="76" y="84" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="88" y="101">1</text><rect x="100" y="84" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="112" y="101">2</text><rect x="124" y="84" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="136" y="101">3</text>
<rect x="190" y="84" width="36" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="208" y="101">D</text>
<rect x="252" y="84" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="264" y="101">1</text><rect x="276" y="84" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="288" y="101">2</text><rect x="300" y="84" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="312" y="101">3</text>
</g>
<path d="M52 22L106 36M52 56L106 44M52 96h20M228 96h20" stroke="currentColor" stroke-width="2"/>
</svg>
```

```etapes Lire le programme ligne par ligne
int[] B = A; :: On copie la **référence**, pas les cases. A et B sont deux télécommandes pour la même télévision.
B[0] = 99; :: On modifie le tableau via B. Comme c'est le même tableau, A le voit aussi : `A[0]` vaut 99.
C == D :: C et D ont le même contenu, mais ce sont **deux tableaux distincts**. `==` compare les références : `false`.
A == B :: Même référence : `true`.
```

> [!retenir] En Java, pour les tableaux et les objets, `=` copie la **référence** et `==` compare les **références**, pas le contenu.

## Niveau examen · tableaux : valeurs par défaut, alias et bornes

### Ce que contient un tableau juste après new

```java
int[] a = new int[3];
double[] d = new double[2];
boolean[] b = new boolean[2];
String[] s = new String[2];
char[] c = new char[2];
System.out.println(a[0] + " " + d[1] + " " + b[0] + " " + s[1] + " " + (int) c[0]);
int[][] m = new int[3][4];
System.out.println(m.length + " " + m[0].length);
int[][] t = {{1, 2, 3}, {4}, {5, 6}};
System.out.println(t.length + " " + t[1].length + " " + t[2][1]);
```

```sortie
0 0.0 false null 0
3 4
3 1 6
```

| Type des cases | Valeur par défaut |
|---|---|
| `int`, `long`, `short`, `byte` | 0 |
| `double`, `float` | 0.0 |
| `boolean` | false |
| `char` | le caractère de code 0 |
| tout objet (`String`, `Point`…) | `null` |

Un tableau à deux dimensions est un **tableau de tableaux** : `m.length` est le nombre de lignes, `m[0].length` celui des colonnes de la ligne 0, et les lignes peuvent avoir des longueurs différentes.

### Alias, copie et comparaison

```java
import java.util.Arrays;
int[] A = {1, 2, 3};
int[] B = A;
int[] C = A.clone();
B[0] = 9;
System.out.println(A[0] + " " + C[0]);
System.out.println((A == B) + " " + (A == C) + " " + A.equals(C) + " " + Arrays.equals(A, new int[]{9, 2, 3}));
System.out.println(Arrays.toString(A));
```

```sortie
9 1
true false false true
[9, 2, 3]
```

- `B = A` copie la **référence** : modifier B modifie A.
- `clone()` (ou `Arrays.copyOf`, ou une boucle) crée un nouveau tableau.
- `==` et `equals` comparent les références pour un tableau. Pour comparer le contenu : `Arrays.equals`.
- `System.out.println(A)` affiche une adresse du type `[I@1b6d3586` ; pour voir le contenu : `Arrays.toString(A)`.

### Le tableau passé à une méthode

```java
public class Main {
    static void doubler(int[] t) { for (int i = 0; i < t.length; i++) t[i] *= 2; }
    static void remplacer(int[] t) { t = new int[]{0, 0}; }
    public static void main(String[] args) {
        int[] v = {1, 2};
        doubler(v);
        remplacer(v);
        System.out.println(v[0] + " " + v[1]);
    }
}
```

```sortie
2 4
```

Java passe toujours **une copie de la valeur** : ici, une copie de la référence. La méthode peut modifier les cases du tableau d'origine, mais réaffecter son paramètre `t` ne change pas la variable `v` de l'appelant.

### Les bornes

```java
int[] t = new int[4];
try {
    t[4] = 1;
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("indice hors limites");
}
int somme = 0;
for (int i = 0; i <= t.length - 1; i++) somme += i;
System.out.println(somme);
```

```sortie
indice hors limites
6
```

> [!piege] La dernière case est `t[t.length - 1]`. La condition `i <= t.length` provoque une `ArrayIndexOutOfBoundsException` au dernier tour : elle se détecte à **l'exécution**, pas à la compilation.

## Ce qui tombe à l'examen

**Probable :** déclarer et remplir un tableau, calculer une somme, un maximum ou une moyenne, et une question piège sur `B = A`. Au TD 3, la classe `UtilTab` regroupe exactement ces méthodes.

```etapes Écrire une méthode sur un tableau qui prend tous les points
Signature :: `static int somme(int[] t)` : le tableau en paramètre, le résultat en retour.
Initialise le résultat :: 0 pour une somme ; `t[0]` (et pas 0) pour un maximum, sinon le max d'un tableau de négatifs serait faux.
Boucle avec length :: `for (int i = 0; i < t.length; i++)`, jamais un nombre écrit en dur.
Retourne :: `return` après la boucle, pas dedans.
```

> [!astuce] **Le réflexe des bornes :** un tableau de taille n va de l'indice **0** à **n - 1**. Si ta boucle s'écrit avec `<=`, c'est presque sûrement une `ArrayIndexOutOfBoundsException`. Écris toujours `i < t.length`.

> [!retenir] `t.length` sans parenthèses (c'est un attribut du tableau), `s.length()` avec parenthèses (c'est une méthode de `String`), `liste.size()` pour une `ArrayList`. Trois façons, trois syntaxes : le correcteur les vérifie.

**Pour aller plus loin :** pour une vraie copie, `int[] b = a.clone();` ou `Arrays.copyOf(a, a.length)`. Et `Arrays.toString(t)` affiche un tableau lisiblement au lieu de `[I@1b6d3586`.

## S'exercer

```exercice Tableaux
? Laquelle de ces déclarations est refusée par le compilateur : `int[] t;`, `int t[];`, `int t[10];` ?
= `int t[10];`. On ne précise pas la dimension du tableau à la déclaration.

? Après `double[] t = new double[4];`, que contient chaque case, et que vaut `t.length` ?
= Chaque case contient 0 (ici `0.0`), car `new` initialise les cases à 0 pour un type simple. `t.length` vaut 4.

? Quel est l'indice de la dernière case d'un tableau de 8 éléments ?
reponse: 7
= Les indices vont de 0 à taille − 1, donc de 0 à 7.

? Soit `int[] a = {5, 6}; int[] b = a; b[1] = 0;`. Que vaut `a[1]` ?
reponse: 0
= `b = a` copie la référence : a et b désignent le même tableau. Modifier `b[1]` modifie donc `a[1]`.

? Écris une boucle qui affiche tous les éléments d'un tableau `T`.
= `for (int i = 0; i < T.length; i++) System.out.println(T[i]);`
```

## Flashcards

```cartes
Qu'est-ce qu'un tableau en Java ? :: Un objet : une collection ordonnée de variables du même type (primitifs ou objets).
Les 3 temps de création d'un tableau :: Déclaration (type), dimensionnement (taille, avec new), initialisation (chaque case).
Déclarer un tableau d'entiers :: int[] tab; ou int tab[]; (la variable vaut null).
Pourquoi int tab[10]; est faux en Java ? :: On ne précise pas la dimension à la déclaration.
Que fait new int[5] ? :: Il alloue la mémoire selon le type et la dimension, et initialise les cases à 0.
Obtenir la longueur d'un tableau :: tab.length (sans parenthèses).
Premier et dernier indice d'un tableau :: 0 et taille − 1.
Initialiser un tableau en une ligne :: int[] T = {10, 14, 7};
Que fait B = A pour deux tableaux ? :: B et A désignent le même tableau : on a copié la référence.
Que compare == entre deux tableaux ? :: Les références, pas le contenu.
```

## QCM du chapitre

```qcm
? En Java, un tableau est considéré comme :
- un type primitif
+ un objet
- une fonction
= C'est une collection ordonnée de variables du même type.

? Laquelle de ces déclarations est incorrecte en Java ?
- int[] tab;
- int tab[];
+ int tab[10];
= On ne précise pas la dimension à la déclaration.

? Que vaut une variable tableau juste après `int[] tab;` (sans `new`) ?
- Un tableau vide de taille 0
+ null
- Un tableau de 10 zéros
= La référence existe, mais elle ne désigne aucun tableau.

? Quel mot-clé crée et dimensionne le tableau ?
+ new
- malloc
- create
= `tab = new int[5];`

? Que contient `new int[3]` juste après sa création ?
- Des valeurs aléatoires
+ Trois zéros
- Trois null
= `new` initialise les cases à 0 pour un type simple.

? Comment obtient-on la taille d'un tableau `T` ?
- T.size()
- T.length()
+ T.length
= Sans parenthèses pour un tableau.

? Dans un tableau de taille 5, quel est le dernier indice valide ?
+ 4
- 5
- 6
= Les indices vont de 0 à taille − 1.

? Soit `int[] A = {1, 2, 3}; int[] B = A; B[0] = 99;`. Que vaut `A[0]` ?
- 1
+ 99
- 0
= A et B désignent le même tableau.

? Soit `int[] C = {1, 2, 3}; int[] D = {1, 2, 3};`. Que vaut `C == D` ?
- true
+ false
- Erreur de compilation
= Deux tableaux distincts : `==` compare les références.

? Les éléments d'un tableau peuvent être :
- des entiers, et rien d'autre
- des types primitifs, mais pas des objets
+ des types primitifs ou des objets
= Tous du même type, mais ce type peut être une classe.

? `int[] T = {10, 14, 7};` : que vaut `T[1]` ?
- 10
+ 14
- 7
= L'indice 1 désigne la deuxième case.

? Qu'affiche `String[] s = new String[3]; System.out.println(s[0]);` ?
- `""` (chaîne vide)
+ `null`
- Une NullPointerException
- Une erreur de compilation
= Les cases d'un tableau d'objets valent null. Afficher null ne lève pas d'exception ; c'est l'appel d'une méthode sur null qui en lève une.

? Que vaut `b[1]` après `boolean[] b = new boolean[2];` ?
- `true`
- `null`
+ `false`
- `0`
= Les cases boolean valent false par défaut.

? `int[][] t = {{1, 2, 3}, {4}, {5, 6}};` Que vaut `t[1].length` ?
- 3
+ 1
- 2
- Une erreur : les lignes doivent avoir la même taille
= La ligne 1 est {4}, de longueur 1. Les lignes d'un tableau 2D peuvent avoir des longueurs différentes.

? `int[][] m = new int[3][5];` Que vaut `m.length` ?
+ 3
- 5
- 15
- 8
= m.length est le nombre de lignes, 3. Le nombre de colonnes est m[0].length = 5.

? `int[] A = {1, 2}; int[] B = A; B[1] = 7;` Que vaut A[1] ?
+ 7
- 2
- 0
- Une erreur de compilation
= A et B désignent le même tableau.

? `int[] A = {1, 2}; int[] C = A.clone(); C[0] = 5;` Que vaut A[0] ?
+ 1
- 5
- 0
- null
= clone() crée un nouveau tableau : A n'est pas modifié.

? Qu'affiche `int[] a = {1, 2}; int[] b = {1, 2}; System.out.println(a.equals(b));` ?
+ `false`
- `true`
- Une erreur de compilation
- `1`
= Pour un tableau, equals compare les références comme ==. Il faut Arrays.equals(a, b), qui donne true.

? Une méthode reçoit `int[] t` et fait `t = new int[5];`. Le tableau de l'appelant :
- Est remplacé par un tableau de 5 zéros
+ N'est pas modifié
- Est vidé
- Provoque une erreur de compilation
= La méthode reçoit une copie de la référence ; réaffecter cette copie ne touche pas la variable de l'appelant.

? Une méthode reçoit `int[] t` et fait `t[0] = 99;`. Le tableau de l'appelant :
- N'est pas modifié, Java passe par valeur
- Est copié avant la modification
- Lève une exception
+ Voit sa case 0 passer à 99
= La copie de la référence désigne le même tableau : modifier une case est visible chez l'appelant.

? Quand l'erreur de `int[] t = new int[3]; t[3] = 1;` est-elle détectée ?
+ À l'exécution, par une exception
- À la compilation
- Jamais : le tableau s'agrandit d'une case
- Jamais : l'instruction est ignorée en silence
= Le compilateur ne vérifie pas les indices ; la JVM le fait à l'exécution.

? Qu'affiche `System.out.println(new int[]{3, 1, 2}.length);` ?
- 2
- `length()`
+ 3
- Une erreur : length est une méthode
= length est un attribut des tableaux, sans parenthèses. Pour une String, c'est la méthode length().
```

## Pour viser 18+

```exercice Pour viser 18+
? `int[] t = {1, 2, 3}; int[] u = t; u[0] = 9;` Que vaut `t[0]` ?
reponse: 9
= **9**. `u = t` ne copie pas le tableau : `u` et `t` désignent le **même** tableau en mémoire. Modifier `u[0]`, c'est modifier `t[0]`.
? `int[][] m = new int[3][4];` Que vaut `m.length` ?
reponse: 3
= **3**. `m` est un tableau de 3 lignes ; chaque ligne `m[i]` est un tableau de 4 cases, donc `m[0].length` vaut 4.
? Une méthode `static void incT(int[] t) { t[0]++; }` est appelée sur `int[] a = {1};`. Que vaut `a[0]` après `incT(a)` ?
reponse: 2
= **2**. La méthode reçoit une copie de la **référence**, qui pointe vers le même tableau : la modification se voit dehors. Avec un simple `int`, elle ne se verrait pas.
```
