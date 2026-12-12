---
id: bases-java
titre: Les bases de Java · variables, conditions, boucles, opérateurs
seance: Séance 3 · TD 2
importance: 5
---

## Avant de commencer

Tu dois connaître la syntaxe du C : `int`, `if`, `for`, `while`, `switch`. Java la reprend presque à l'identique.

```exercice Vérifie ton prérequis
? En C, que vaut `7 / 2` quand les deux nombres sont des entiers ?
reponse: 3
= **3**, et pas 3,5 : la division de deux entiers est une division entière. C'est pareil en Java, et c'est la source d'un bug dans le corrigé du TD 2 (chapitre 9).
```

## Comment aborder ce chapitre

> [!astuce] **Pense « du C dans une classe ».** Les conditions et les boucles s'écrivent comme en C. La seule vraie nouveauté : en Java, **tout est fait en classe**. Même le plus petit programme vit dans une classe.

> [!piege] Le signe `+` fait deux métiers. Entre deux nombres, il **additionne**. Dès qu'une chaîne de caractères est en jeu, il **concatène**. `"Somme : " + 2 + 3` affiche `Somme : 23`, pas `Somme : 5`.

À la fin, tu sais écrire un programme Java complet avec saisie au clavier, conditions, boucles et calculs, sans tomber dans les trois pièges du chapitre.

## Idée 1 · Tout programme Java vit dans une classe

Java est un **langage orienté objet** : tout est fait en classe. Un fichier source porte l'extension **`.java`**.

```java
public class PremierProgramme {
    public static void main(String[] args) {
        System.out.print("Bonjour");
    }
}
```

```sortie
Bonjour
```

```html
<svg viewBox="0 0 360 120" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="La classe contient la méthode main, qui contient les instructions">
<g font-family="sans-serif" font-size="11" fill="currentColor">
<rect x="10" y="8" width="340" height="104" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="20" y="26" font-weight="700">public class PremierProgramme — le nom du programme</text>
<rect x="28" y="36" width="304" height="66" rx="8" fill="none" stroke="#D9824F" stroke-width="3"/><text x="38" y="54" fill="#D9824F" font-weight="700">public static void main(String[] args) — le point d'entrée</text>
<rect x="46" y="64" width="268" height="28" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="56" y="82">System.out.print("Bonjour"); — l'instruction</text>
</g>
</svg>
```

| Ligne | Rôle (TD 2) |
|---|---|
| `public class PremierProgramme` | Le nom du programme |
| `public static void main(String args[])` | Le prototype de la méthode principale |
| `System.out.print("Bonjour");` | L'instruction d'affichage |

L'affichage dans trois langages :

| Java | C | Python |
|---|---|---|
| `System.out.println()` | `printf()` | `print()` |

`println` va à la ligne après l'affichage ; `print` reste sur la même ligne.

> [!retenir] Le nom du fichier doit être celui de la classe publique : la classe `PremierProgramme` va dans `PremierProgramme.java`.

## Idée 2 · Variables et constantes

Une variable peut recevoir une valeur **à la déclaration**, ou plus tard :

```java
int n = 1;             // déclaration + initialisation
boolean b = true;

int m;                 // déclaration seule
m = 1;                 // affectation ensuite
```

Une **constante** est une variable dont la valeur ne peut être affectée **qu'une seule fois**. On la déclare avec le mot **`final`**.

```java nontest
final int n = 5;
final int t;
t = 8;        // autorisé : première et unique affectation
n = 10;       // ERREUR de compilation : n est déclaré final
```

> [!attention] Dans les notes, on lit `boolean b = True;`. En Java, les booléens s'écrivent **en minuscules** : `true` et `false`. `True` (comme en Python) ne compile pas.

## Idée 3 · Conditions, boucles et switch

**La condition** : `if (condition) {...} else {...}`

```java
int h = 14;
if (h <= 18) System.out.println("Bonjour !");
else System.out.println("Bonsoir !");
```

```sortie
Bonjour !
```

**Les trois boucles** :

| Boucle | Syntaxe | Le test se fait… |
|---|---|---|
| `for` | `for (initialisation; condition; modification) {...}` | avant chaque tour |
| `while` | `while (condition) {...}` | avant chaque tour |
| `do while` | `do {...} while (condition);` | **après** chaque tour |

```java
for (int i = 0; i < 3; i++) System.out.print(i + " ");
System.out.println();

int k = 3;
while (k > 0) { System.out.print(k + " "); k--; }
System.out.println();

int j = 10;
do { System.out.println("j vaut " + j); j++; } while (j < 5);
```

```sortie
0 1 2
3 2 1
j vaut 10
```

Regarde la dernière ligne : `j` vaut 10, la condition `j < 5` est fausse dès le départ, et pourtant le corps s'exécute **une fois**.

> [!retenir] `do while` exécute son corps **au moins une fois**. `while` peut ne jamais l'exécuter.

**Le switch** : le mot **`break`** permet de **sortir du bloc switch**.

```java
int jour = 2;
switch (jour) {
    case 1: System.out.println("Lundi"); break;
    case 2: System.out.println("Mardi"); break;
    default: System.out.println("Autre jour");
}
```

```sortie
Mardi
```

Et sans les `break` :

```java
switch (jour) {
    case 1: System.out.println("Lundi");
    case 2: System.out.println("Mardi");
    case 3: System.out.println("Mercredi");
    default: System.out.println("Autre jour");
}
```

```sortie
Mardi
Mercredi
Autre jour
```

> [!piege] Sans `break`, l'exécution **continue dans les cas suivants**. Ici, on entre au `case 2` et on traverse tout jusqu'à la fin.

## Idée 4 · Les opérateurs, et le double jeu du +

| Famille | Opérateurs |
|---|---|
| Arithmétiques | `+` `-` `/` `*` `%` |
| Incrémentation, décrémentation | `++` `--` |
| Affectation élargie | `+=` `-=` `/=` `*=` |
| Comparaison | `==` `!=` `>` `<` `<=` `>=` |
| Logiques | **ET** : `&&` · **OU** : `\|\|` |

```java
System.out.println(7 / 2);      // division entière
System.out.println(7 % 2);      // reste
System.out.println(7 / 2.0);    // division réelle

int x = 5;
x += 3;      // x = 8
x *= 2;      // x = 16
x++;         // x = 17
System.out.println(x);

int h = 14;
System.out.println((h > 10) && (h < 12));
System.out.println((h > 10) || (h < 12));
```

```sortie
3
1
3.5
17
false
true
```

**Le rôle de `+` en Java est aussi la concaténation**, dès qu'on le combine avec une chaîne de caractères :

```java
int m = 2, p = 3;
System.out.println("La somme est: " + m + p);
System.out.println("La somme est: " + (m + p));
System.out.println(m + p + " est la somme");
```

```sortie
La somme est: 23
La somme est: 5
5 est la somme
```

```etapes Pourquoi « 23 » ? Java lit de gauche à droite
Première opération :: `"La somme est: " + m` : une chaîne et un entier. C'est une concaténation. Résultat : `"La somme est: 2"`.
Deuxième opération :: `"La somme est: 2" + p` : encore une chaîne et un entier. Concaténation. Résultat : `"La somme est: 23"`.
Avec les parenthèses :: `(m + p)` est calculé d'abord : deux entiers, donc une addition, 5. Puis on concatène.
Troisième ligne :: `m + p` vient en premier : deux entiers, addition, 5. Puis `5 + " est la somme"` : concaténation.
```

> [!retenir] Pour afficher un calcul dans une phrase, **mets le calcul entre parenthèses**.

**Affectation et comparaison.**

- `A = B;` : A prend la valeur de B. Ce sont deux variables différentes et **indépendantes** : toute modification de A **n'affecte pas** B.
- `A == B` : retourne `true` si A et B sont identiques.

> [!attention] Les notes écrivent « toute modification sur A affecte pas B » : c'est vrai pour les **types primitifs** (`int`, `double`, `boolean`). Pour les **tableaux** et les **objets**, c'est différent : `A = B` copie seulement la référence (chapitres 5 et 6).

**Comparer des chaînes.** Précision de ToumaiLearn, testée :

```java
String s1 = new String("FSABM"), s2 = new String("FSABM");
System.out.println(s1 == s2);            // compare les références
System.out.println(s1.equals(s2));       // compare le contenu
System.out.println("abc".compareTo("abd"));   // ordre lexical
```

```sortie
false
true
-1
```

Pour les chaînes, on compare le **contenu** avec `equals`, et l'**ordre lexical** (l'ordre du dictionnaire) avec `compareTo`. Le `==` compare les **références**, pas le texte.

## Idée 5 · Lire au clavier avec Scanner

Tous les corrigés du TD 2 lisent des valeurs au clavier de la même façon :

```java nontest
import java.util.Scanner;

public class Factorielle {
    public static void main(String[] args) {
        Scanner clavier = new Scanner(System.in);
        System.out.println("Entrer un entier : ");
        int n = clavier.nextInt();

        int factoriel = 1;
        for (int i = 1; i <= n; i++)
            factoriel *= i;

        System.out.println("Factorielle de n =" + factoriel);
    }
}
```

Avec la saisie `5`, le programme affiche :

```sortie
Factorielle de n =120
```

| Étape | Code |
|---|---|
| 1. Importer la classe | `import java.util.Scanner;` (tout en haut du fichier) |
| 2. Créer le lecteur | `Scanner clavier = new Scanner(System.in);` |
| 3. Lire un entier | `clavier.nextInt()` |
| 3 bis. Lire un réel | `clavier.nextDouble()` |

> [!piege] Avec un `int`, la factorielle **déborde** à partir de 13 : le programme affiche `1932053504` pour 13!, alors que la vraie valeur est `6227020800`. Aucun message d'erreur. Avec un `long`, le résultat est juste (vérifié par exécution).

## Niveau examen · « Qu'affiche ce programme ? » sans se tromper

Au Pr Mouncif, la question « qu'affiche ce programme » rapporte des points faciles… à condition de connaître les règles exactes de Java. Chaque sortie ci-dessous a été obtenue en exécutant le code (Java 21, identique sur ce point à Java 8 et 17).

### Les divisions, les restes et les conversions

```java
System.out.println(7 / 2 + " " + 7 % 2 + " " + 7.0 / 2 + " " + (double) (7 / 2));
System.out.println(-7 / 2 + " " + -7 % 3 + " " + 7 % -3);
System.out.println((int) 3.99 + " " + (int) -3.99 + " " + Math.round(2.5) + " " + Math.round(-2.5));
System.out.println(1 / 2 * 4.0 + " " + 4.0 * 1 / 2);
```

```sortie
3 1 3.5 3.0
-3 -1 1
3 -3 3 -2
0.0 2.0
```

| Règle | Exemple |
|---|---|
| int / int = division **entière**, tronquée vers 0 | −7 / 2 = −3 (pas −4) |
| le reste a le signe du **dividende** | −7 % 3 = −1 ; 7 % −3 = 1 |
| `(double) (7 / 2)` convertit **après** la division | 3.0 |
| `(int)` tronque vers 0 | (int) −3.99 = −3 |
| `Math.round(x)` = arrondi de x + 0,5 vers le bas | round(−2.5) = −2 |
| l'évaluation va de gauche à droite | 1 / 2 * 4.0 = 0 * 4.0 = 0.0 |

> [!piege] `1 / 2 * 4.0` vaut **0.0** : la division entière `1 / 2 = 0` est faite **avant** que le double n'apparaisse. `4.0 * 1 / 2` vaut 2.0, car `4.0 * 1` est déjà un double.

### Le double jeu du + avec les chaînes

```java
System.out.println(1 + 2 + "3" + 4 + 5);
System.out.println("" + 'a' + 'b' + " " + ('a' + 'b') + " " + (char) ('a' + 1));
int x = 5;
System.out.println("x = " + x + 1 + " / " + (x + 1));
```

```sortie
3345
ab 195 b
x = 51 / 6
```

Tant qu'aucune chaîne n'est apparue, `+` additionne ; dès qu'une chaîne apparaît (de gauche à droite), il concatène. `'a' + 'b'` additionne les codes (97 + 98 = 195).

### Incrémentations : ++i, i++ et le piège i = i++

```java
int i = 5;
int a = i++ + ++i;
System.out.println(a + " " + i);
int j = 3;
j = j++;
System.out.println(j);
int k = 2;
k += k++ * 2;
System.out.println(k);
```

```sortie
12 7
3
6
```

```etapes Dérouler i++ + ++i avec i = 5
i++ :: vaut 5 (ancienne valeur), puis i passe à 6.
++i :: i passe à 7, et vaut 7.
Somme :: a = 5 + 7 = 12, et i vaut 7.
```

> [!attention] `j = j++;` laisse j **inchangé** : on calcule l'ancienne valeur (3), on incrémente j à 4, puis l'affectation remet 3. C'est un classique des QCM.

De même, `k += k++ * 2` avec k = 2 donne **6** : la valeur de k est lue (2) avant l'incrément, puis 2 + 2 × 2 = 6 écrase l'incrément.

### Affectation composée, overflow et types

```java
byte b = 10;
b += 300;
System.out.println(b);
int max = Integer.MAX_VALUE;
System.out.println(max + 1);
long l = 1000000 * 1000000;
long l2 = 1000000L * 1000000;
System.out.println(l + " " + l2);
System.out.println(0.1 + 0.2 == 0.3);
System.out.println(5.0 / 0 + " " + 0.0 / 0);
```

```sortie
54
-2147483648
-727379968 1000000000000
false
Infinity NaN
```

- `b += 300` compile (cast implicite) et déborde : 310 modulo 256 donne 54. En revanche `b = b + 300;` **ne compile pas** (int vers byte sans cast).
- `Integer.MAX_VALUE + 1` donne `Integer.MIN_VALUE`, sans erreur.
- `1000000 * 1000000` est calculé en int **puis** converti en long : le dépassement a déjà eu lieu.
- La division d'un double par 0 donne `Infinity` ; celle d'un int par 0 lève `ArithmeticException`.

### Court-circuit et switch

```java
int n = 0;
if (n != 0 && 10 / n > 1) System.out.println("A"); else System.out.println("B");
int c = 0;
boolean r = (c++ > 0) & (c++ > 0);
System.out.println(r + " " + c);
int jour = 2;
switch (jour) {
    case 1: System.out.print("lun ");
    case 2: System.out.print("mar ");
    case 3: System.out.print("mer ");
        break;
    default: System.out.print("autre ");
}
System.out.println();
```

```sortie
B
false 2
mar mer 
```

`&&` n'évalue pas la droite si la gauche est fausse (pas de division par 0). `&` évalue **les deux** côtés : c vaut 2. Sans `break`, le `switch` continue dans les cas suivants jusqu'au premier `break`.

> [!retenir] Pour une question de sortie : écris sur ton brouillon la valeur de **chaque variable après chaque ligne**, et le type (int ou double) de chaque sous-expression. C'est le seul moyen fiable.

## Ce qui tombe à l'examen

**Quasi sûr :** une question « Qu'affiche ce programme ? » sur quelques lignes (division entière, `%`, `++`, concaténation avec `+`, `switch` sans `break`), et un petit programme à écrire avec une boucle et un `Scanner`.

```etapes Répondre à « qu'affiche ce programme ? » sans erreur
Fais un tableau de variables :: une colonne par variable, une ligne par instruction exécutée. Ne calcule jamais de tête sur plus de deux lignes.
Repère les types :: `int / int` donne un `int` (on coupe vers zéro) ; dès qu'un `double` entre, le résultat est `double`.
Lis les `+` de gauche à droite :: tant qu'aucune chaîne n'est apparue, c'est une addition ; dès qu'il y a une chaîne, tout devient concaténation.
Suis le `switch` jusqu'au `break` :: on entre au bon `case`, puis on exécute tout ce qui suit jusqu'au premier `break`.
Écris la sortie exacte :: espaces et retours à la ligne compris (`print` ou `println`).
```

> [!astuce] **Le réflexe du signe :** en Java, `%` garde le signe du **premier** nombre. `-7 % 3` vaut `-1` et `7 % -3` vaut `1`. Et `/` tronque vers zéro : `-7 / 2` vaut `-3`, pas `-4`. Deux pièges que les correcteurs adorent.

> [!astuce] **Le moyen mnémotechnique de `++` :** `i++` = « **utilise**, puis ajoute » ; `++i` = « **ajoute**, puis utilise ». Avec `i = 5`, `j = i++ + ++i` donne 5 + 7 = **12**, et `i` finit à 7.

**Erreurs qui coûtent des points :** oublier `import java.util.Scanner;`, comparer des chaînes avec `==`, oublier le `break` dans un `switch` quand l'énoncé veut un seul cas, écrire `3.5` pour `7 / 2`.

## S'exercer

```exercice Prédire la sortie
? Qu'affiche `System.out.println("Total : " + 4 + 6);` ?
= Lecture de gauche à droite : chaîne + 4 donne `"Total : 4"`, puis + 6 donne `"Total : 46"`. Pour obtenir 10, il faut écrire `"Total : " + (4 + 6)`.

? Que vaut `17 % 5` ?
reponse: 2
= 17 = 3 × 5 + 2. Le reste est 2.

? Que vaut `9 / 2` en Java (deux entiers) ?
reponse: 4
= Division entière : 4. Pour obtenir 4.5, il faut au moins un réel : `9 / 2.0`.

? Combien de fois le corps de cette boucle s'exécute-t-il ? `int i = 20; do { i++; } while (i < 10);`
reponse: 1
= Une fois. Le `do while` exécute le corps avant de tester la condition.

? Écris la déclaration d'une constante `TAXE` de type double valant 0.1, comme dans le TD 2.
= `final double TAXE = 0.1;`

? Dans un `switch`, à quoi sert `break` ?
= À sortir du bloc switch. Sans lui, l'exécution continue dans les cas suivants.
```

## Flashcards

```cartes
Extension d'un fichier source Java :: .java
Prototype de la méthode principale :: public static void main(String[] args)
Afficher en Java, en C, en Python :: System.out.println() ; printf() ; print()
Différence entre print et println :: println va à la ligne après l'affichage, print non.
Déclarer une constante en Java :: Avec le mot final : final int n = 5;
Les 3 boucles de Java :: for, while, do while.
Particularité de do while :: Le corps s'exécute au moins une fois : la condition est testée après.
À quoi sert break dans un switch ? :: À sortir du bloc switch. Sans lui, on continue dans les cas suivants.
ET logique, OU logique :: && et ||
Opérateurs d'affectation élargie :: += -= /= *=
Que fait + avec une chaîne de caractères ? :: Une concaténation.
"Somme : " + 2 + 3 affiche… :: Somme : 23 (concaténation de gauche à droite). Il faut des parenthèses : (2 + 3).
7 / 2 en Java :: 3 : division entière entre deux entiers.
Lire un entier au clavier :: Scanner clavier = new Scanner(System.in); int n = clavier.nextInt();
Import nécessaire pour Scanner :: import java.util.Scanner;
Comparer le contenu de deux chaînes :: s1.equals(s2). Le == compare les références.
Booléens en Java :: true et false, en minuscules.
```

## QCM du chapitre

```qcm
? Quelle est l'extension d'un fichier source Java ?
- .class
+ .java
- .jar
= Le compilateur produit ensuite un fichier .class.

? Quel est le prototype correct de la méthode principale ?
- void main()
- public void main(String args)
+ public static void main(String[] args)
= C'est le point d'entrée de tout programme Java.

? Quel mot-clé déclare une constante ?
- const
+ final
- static
= Une variable `final` ne peut recevoir une valeur qu'une seule fois.

? Qu'affiche `System.out.println("Resultat: " + 1 + 2);` ?
- Resultat: 3
+ Resultat: 12
- Une erreur de compilation
= Concaténation de gauche à droite : "Resultat: 1" puis "Resultat: 12".

? Qu'affiche `System.out.println(1 + 2 + " est le resultat");` ?
+ 3 est le resultat
- 12 est le resultat
- 1 + 2 est le resultat
= `1 + 2` est calculé d'abord (deux entiers), puis concaténé.

? Que vaut `7 / 2` en Java ?
- 3.5
+ 3
- 4
= Division entière. Pour 3.5, il faut écrire `7 / 2.0`.

? Quelle boucle exécute son corps au moins une fois ?
- for
- while
+ do while
= La condition est testée après le corps.

? Dans un `switch` sans aucun `break`, si on entre au `case 2` :
- seul le `case 2` s'exécute, puis on sort
+ le `case 2` puis tous les cas suivants
- rien ne s'exécute, faute de `break`
= Le `break` sert justement à sortir du bloc.

? Quel est l'opérateur du ET logique ?
- &
- and
+ &&
= Et `||` pour le OU logique.

? Quelle instruction lit un entier au clavier avec un Scanner nommé `sc` ?
- sc.readInt()
+ sc.nextInt()
- sc.getInt()
= Et `sc.nextDouble()` pour un réel.

? Après `int x = 5; x += 3; x++;`, que vaut x ?
- 8
+ 9
- 10
= 5 + 3 = 8, puis 8 + 1 = 9.

? Laquelle de ces déclarations est correcte en Java ?
- boolean b = 1;
+ boolean b = true;
- bool b = true;
= Les booléens s'écrivent en minuscules, et le type s'appelle `boolean`.

? Qu'affiche `System.out.println(7 / 2 * 2.0);` ?
- `7.0`
+ `6.0`
- `6`
- `7`
= 7 / 2 = 3 (division entière), puis 3 × 2.0 = 6.0.

? Qu'affiche `System.out.println(-7 / 2);` ?
- `-4`
- `-3.5`
+ `-3`
- `4`
= La division entière tronque vers 0 : −3,5 devient −3.

? Qu'affiche `System.out.println(-7 % 3);` ?
- `2`
- `1`
- `-2`
+ `-1`
= Le reste prend le signe du dividende : −7 = 3 × (−2) − 1, donc −1.

? Qu'affiche `System.out.println(1 + 2 + "3" + 4 + 5);` ?
- `12345`
+ `3345`
- `15`
- `339`
= 1 + 2 = 3 (addition), puis "3" + "3" = "33", puis concaténations : "3345".

? Qu'affiche `System.out.println('a' + 1);` ?
+ `98`
- `b`
- `a1`
- `'a'1`
= Un char dans une addition est converti en int : 97 + 1 = 98. Pour obtenir b, il faut `(char) ('a' + 1)`.

? Après `int i = 5; int a = i++ + ++i;`, que vaut a ?
+ 12
- 10
- 11
- 13
= i++ vaut 5 (i devient 6), ++i fait passer i à 7 et vaut 7 : 5 + 7 = 12.

? Qu'affiche `int j = 3; j = j++; System.out.println(j);` ?
- `4`
- `5`
+ `3`
- Une erreur de compilation
= L'ancienne valeur 3 est mise de côté, j passe à 4, puis l'affectation remet 3.

? `byte b = 10; b = b + 1;` :
+ Ne compile pas : b + 1 est un int
- Compile et b vaut 11
- Compile et b vaut 1
- Lève une exception à l'exécution
= byte + int donne un int, qu'on ne peut pas affecter à un byte sans cast. `b += 1;` compile, car l'affectation composée contient un cast implicite.

? Qu'affiche `System.out.println(Integer.MAX_VALUE + 1 == Integer.MIN_VALUE);` ?
- `false`
- Une `ArithmeticException`
+ `true`
- Une erreur de compilation
= Le dépassement d'un int ne lève pas d'erreur : il « boucle » sur la valeur minimale.

? Qu'affiche `System.out.println(5 / 0.0);` ?
- Une `ArithmeticException`
- `0.0`
- `NaN`
+ `Infinity`
= En double, la division par 0 donne Infinity. Seule la division entière par 0 lève ArithmeticException.

? Qu'affiche `System.out.println(Math.round(-2.5));` ?
- `-3`
+ `-2`
- `-2.5`
- `-2.0`
= Math.round(x) arrondit x + 0,5 vers le bas : −2,5 + 0,5 = −2. Le résultat est un long, affiché sans décimale.

? `int c = 0; boolean r = (c++ > 0) & (c++ > 0);` : que vaut c ensuite ?
- 1
- 0
+ 2
- 3
= `&` évalue les deux côtés, même si le premier est faux. Avec `&&`, c vaudrait 1.

? Combien de fois s'affiche « X » ? `for (int i = 10; i > 0; i -= 3) System.out.print("X");`
- `XXX`
+ XXXX
- `XXXXX`
- `XXXXXXXXXX`
= i prend les valeurs 10, 7, 4, 1, puis −2 arrête la boucle : 4 fois.

? `int k = 0; do { k++; } while (k < 0);` : que vaut k ?
- 0
- Boucle infinie
- −1
+ 1
= Le corps d'un do… while s'exécute au moins une fois, avant le test.
```

## Pour viser 18+

```exercice Pour viser 18+
? Que vaut `7 / 2` en Java ?
reponse: 3
= **3**. Deux `int` donnent une division entière. Pour obtenir 3.5, il faut qu'un des deux soit un `double` : `7 / 2.0`.
? Que vaut `-7 % 3` en Java ?
reponse: -1
= **-1**. Le reste prend le signe du premier nombre. Vérifié par exécution.
? Qu'affiche `System.out.println("x" + 1 + 2);` ?
reponse: x12
= **x12**. On lit de gauche à droite : `"x" + 1` donne la chaîne `"x1"`, puis `"x1" + 2` donne `"x12"`. À l'inverse, `1 + 2 + "x"` affiche `3x`.
? Avec `int i = 5; int j = i++ + ++i;`, que vaut `j` ?
reponse: 12
= **12**. `i++` utilise 5 puis `i` passe à 6 ; `++i` fait passer `i` à 7 et utilise 7. Donc 5 + 7 = 12, et `i` vaut 7.
? `int k = 2; switch (k) { case 1: System.out.print("un"); case 2: System.out.print("deux"); case 3: System.out.print("trois"); break; default: System.out.print("autre"); }` Qu'affiche ce code ?
reponse: deuxtrois
= **deuxtrois**. On entre au `case 2`, et sans `break` on continue dans le `case 3` jusqu'au `break`. C'est le piège du `switch` le plus fréquent à l'examen.
```
