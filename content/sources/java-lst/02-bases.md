---
id: bases-java
titre: Techniques de base · types, opérateurs, tableaux, chaînes, saisie, surcharge
seance: Chapitre 2
importance: 4
---

## Avant de commencer

Ce chapitre suppose le chapitre 1 : une classe, une méthode `main`, `System.out.println`. La syntaxe des boucles et des `if` est celle du C, que tu connais déjà.

```exercice Vérifie ton prérequis
? En C, que vaut `17 % 5` ?
reponse: 2
= 17 = 3 × 5 + 2 : le reste est **2**. L'opérateur `%` fonctionne exactement pareil en Java.
```

## Comment aborder ce chapitre

> [!astuce] **Cherche les différences avec le C, pas les ressemblances.** `if`, `for`, `while`, `switch` sont identiques. Ce qui change : les chaînes sont des **objets** (`String`), les tableaux connaissent leur longueur (`length`), et la saisie passe par un objet `Scanner`.

> [!piege] Comparer deux chaînes avec `==` compare leurs **adresses**, pas leur contenu. Pour le contenu, on écrit `ch1.equals(ch2)`. L'erreur coûte des points dans chaque contrôle (recherche par nom, filtre sur une spécialité…).

À la fin, tu sais choisir un type, manipuler un tableau, une chaîne, lire une valeur au clavier et écrire deux méthodes surchargées.

## Idée 1 · Les 8 types primitifs

| Type | Taille | Valeurs |
|---|---|---|
| `boolean` | — | `true`, `false` |
| `byte` | 8 bits | −128 à 127 |
| `short` | 16 bits | −32 768 à 32 767 |
| `char` | 16 bits | un caractère Unicode : `'a'` |
| `int` | 32 bits | environ ± 2,1 milliards |
| `long` | 64 bits | entier long : `5000000000L` |
| `float` | 32 bits | réel simple précision : `2.5f` |
| `double` | 64 bits | réel double précision : `2.5` |

> [!attention] Dans la diapo, la mise en page inverse les lignes : on y lit « double : entier long 64 bits » et « long : double précision ». C'est l'inverse : **`long` est l'entier 64 bits, `double` le réel 64 bits**. De même, le tableau des classes associées est décalé : la bonne correspondance est `Integer ↔ int`, `Float ↔ float`, `Double ↔ double`, `Long ↔ long`.

Chaque type primitif a une **classe enveloppe** (wrapper) dans `java.lang`, utile surtout pour convertir une chaîne :

```java
public class Conversions {
    public static void main(String[] args) {
        int a = Integer.parseInt("12");
        double b = Double.parseDouble("2.5");
        System.out.println(a + b);
        System.out.println(7 / 2);
        System.out.println(7 / 2.0);
        System.out.println((int) 3.99);
    }
}
```

```sortie
14.5
3
3.5
3
```

> [!retenir] Entier ÷ entier = **division entière** (`7 / 2` vaut 3). Dès qu'un des deux est réel, le résultat est réel. Le cast `(int)` **tronque** (3.99 devient 3), il n'arrondit pas.

## Idée 2 · Identificateurs, commentaires, opérateurs

Un identificateur : distingue majuscules et minuscules, **ne commence pas par un chiffre**, n'est **pas un mot clé** (`class`, `int`, `long`, `new`, `this`…). Commentaires : `// sur une ligne` et `/* sur plusieurs lignes */`.

| Opérateur | Sens |
|---|---|
| `* / % + -` | arithmétique |
| `=` | affectation |
| `==` `!=` | égal, différent |
| `&&` `\|\|` `!` | et, ou, non logiques |
| `condition ? siVrai : siFaux` | opérateur ternaire |

```java
public class Ternaire {
    public static void main(String[] args) {
        double moyenne = 11.5;
        String res = (moyenne >= 10) ? "Validé" : "Non validé";
        System.out.println(res);
    }
}
```

```sortie
Validé
```

> [!attention] La liste des mots clés de la diapo écrit `finaly` : le mot clé est **`finally`** (chapitre 4).

## Idée 3 · Les structures de contrôle

```java
public class Controle {
    public static void main(String[] args) {
        int jour = 3;
        switch (jour) {
            case 1: System.out.println("lundi"); break;
            case 3: System.out.println("mercredi"); break;
            default: System.out.println("autre jour");
        }
        int i = 0, somme = 0;
        while (i < 5) { somme += i; i++; }
        System.out.println("while : " + somme);
        do { i--; } while (i > 10);
        System.out.println("do while : i = " + i);
        for (int k = 1; k <= 3; k++) System.out.print(k + " ");
        System.out.println();
    }
}
```

```sortie
mercredi
while : 10
do while : i = 4
1 2 3 
```

> [!piege] Le `do … while` exécute son corps **au moins une fois**, même si la condition est fausse dès le départ (ici `i > 10` est faux, mais `i--` a quand même été fait). Et dans un `switch`, oublier `break` fait « tomber » dans le cas suivant.

## Idée 4 · Les tableaux : déclarer, créer, length

```java nontest
int[] notes;               // déclaration (aussi : int notes[];)
notes = new int[4];        // création : 4 cases, initialisées à 0
int[] t = {12, 8, 15};     // déclaration + création + valeurs
int[][] m = new int[3][2]; // tableau à deux dimensions
```

```grille Le tableau t = {12, 8, 15}
#cols: t[0] | t[1] | t[2]
*12 | *8 | *15
```

```java
public class Tableaux {
    public static void main(String[] args) {
        int[] t = {12, 8, 15, 9};
        int max = t[0];
        for (int i = 1; i < t.length; i++)
            if (t[i] > max) max = t[i];
        System.out.println("taille = " + t.length + ", max = " + max);
        String[] noms = new String[3];
        System.out.println(noms[0]);
    }
}
```

```sortie
taille = 4, max = 15
null
```

> [!retenir] Les indices vont de **0 à length − 1**. `length` est un **attribut** (sans parenthèses) pour un tableau, mais une **méthode** `length()` pour une `String`.

Un **tableau d'objets** contient des **références**, initialisées à `null` : `new Etudiant[50]` crée 50 cases vides, **pas** 50 étudiants. Il faut ensuite un `new Etudiant(...)` par case. C'est exactement ce que font les classes `Etablissement`, `Concours`, `GestionVac` des contrôles.

## Idée 5 · Les chaînes String

Une chaîne est un **objet** de la classe `String`. L'opérateur `+` concatène.

```java
public class Chaines {
    public static void main(String[] args) {
        String s = "informatique";
        System.out.println(s.length());
        System.out.println(s.charAt(0));
        System.out.println(s.toUpperCase());
        System.out.println(s.indexOf("for"));
        System.out.println(s.substring(2, 6));
        String a = new String("FST");
        String b = new String("FST");
        System.out.println(a == b);
        System.out.println(a.equals(b));
        System.out.println("Ali".compareTo("Sara") < 0);
        String[] mots = "Alami Sara 2001".split(" ");
        System.out.println(mots[1]);
    }
}
```

```sortie
12
i
INFORMATIQUE
2
form
false
true
true
Sara
```

| Méthode | Rôle |
|---|---|
| `length()` | nombre de caractères |
| `charAt(i)` | caractère à la position i |
| `equals(ch)` | même contenu ? |
| `compareTo(ch)` | négatif, 0 ou positif selon l'ordre alphabétique (pour trier par nom) |
| `indexOf(ch)` | position de ch, **−1** si absente (pour tester « contient le mot informatique ») |
| `substring(d, f)` | morceau de d inclus à f exclu |
| `split(" ")` | découpe en tableau de chaînes (lecture d'un fichier ligne par ligne) |
| `toCharArray()` | convertit en tableau de `char` |

Le cours cite aussi **`StringBuffer`**, une chaîne **modifiable** (méthodes `append`, `setLength`…), utile quand on construit une chaîne morceau par morceau.

## Idée 6 · La saisie au clavier

Le cours présente deux façons de lire au clavier :

| Méthode | Code | Remarque |
|---|---|---|
| `BufferedReader` | `new BufferedReader(new InputStreamReader(System.in))` puis `readLine()` | oblige à traiter `IOException` |
| `Scanner` | `new Scanner(System.in)` puis `nextLine()`, `nextInt()`, `nextDouble()` | plus simple, `import java.util.Scanner;` |

Dans **toutes** les corrections de TP et de contrôle, le prof utilise la même méthode :

```java nontest
import java.util.Scanner;

static String clavier() {
    Scanner cl = new Scanner(System.in);
    return cl.nextLine();
}

// utilisation
int age = Integer.parseInt(clavier());
double note = Double.parseDouble(clavier());
```

> [!retenir] Apprends cette méthode par cœur : on lit **toujours une chaîne**, puis on la convertit avec `Integer.parseInt` ou `Double.parseDouble`. Cela évite le piège de `nextInt()` suivi de `nextLine()` (qui lit la fin de ligne restée dans le tampon et renvoie une chaîne vide).

## Idée 7 · La surcharge

Plusieurs méthodes peuvent porter **le même nom** si leurs **paramètres** diffèrent (par le nombre, le type ou l'ordre des types). Java choisit celle qui correspond à l'appel.

```java
public class Surcharge {
    static int somme(int a, int b) { return a + b; }
    static double somme(double a, double b) { return a + b; }
    static int somme(int a, int b, int c) { return a + b + c; }

    public static void main(String[] args) {
        System.out.println(somme(2, 3));
        System.out.println(somme(2.5, 1.0));
        System.out.println(somme(1, 2, 3));
    }
}
```

```sortie
5
3.5
6
```

> [!piege] Le **type de retour seul** ne suffit pas à surcharger : `int f(int x)` et `double f(int x)` dans la même classe, c'est une erreur de compilation. Ne confonds pas non plus **surcharge** (même classe, paramètres différents) et **redéfinition** (sous-classe, même signature : chapitre 3).

## Ce qui tombe à l'examen

> [!prof] Les contrôles utilisent toujours les mêmes briques de ce chapitre : la méthode `clavier()` avec `Scanner` et `nextLine()`, la conversion par `Integer.parseInt` ou `Double.parseDouble`, les tableaux d'objets et les comparaisons de chaînes (recherche par login en 2022-2023).

> [!retenir] Les trois réflexes sur les chaînes : `equals` pour comparer le contenu (jamais `==`), `compareTo` pour l'ordre alphabétique, `charAt(i)` et `length()` pour parcourir caractère par caractère (chiffrement par décalage en 2022-2023).

> [!astuce] Pour un chiffrement par décalage, pense au caractère comme à un nombre : `(char) ('a' + (c - 'a' + k) % 26)` décale la lettre `c` de `k` rangs en restant dans l'alphabet.

> [!piege] `17 / 5` vaut 3 entre deux `int`. Pour une moyenne, écris `somme / (double) n` ou déclare `somme` en `double`.

## S'exercer

```exercice Prédire la sortie
? Que vaut `17 / 5 * 5` en Java (entiers) ?
reponse: 15
= `17 / 5` vaut 3 (division entière), puis 3 × 5 = **15**.

? `String s = "Beni Mellal";` Que vaut `s.length()` ?
reponse: 11
= 4 lettres + 1 espace + 6 lettres = **11**. L'espace compte.

? `int[] t = new int[6];` Quel est le plus grand indice utilisable ?
reponse: 5
= Les indices vont de 0 à length − 1 = **5**. `t[6]` lève une `ArrayIndexOutOfBoundsException`.

? `"Tech informatique".indexOf("informatique")` vaut-il −1 ?
= Non : il vaut **5** (position du début du mot). C'est le test utilisé dans la correction du contrôle 2019-2020 : `tc.getSpecialite().indexOf("informatique") != -1` signifie « contient le mot informatique ».
```

## Flashcards

```cartes
long ou double : lequel est un entier ? :: long (entier 64 bits). double est un réel 64 bits.
Que vaut 7 / 2 en Java ? :: 3 (division entière entre deux int). 7 / 2.0 vaut 3.5.
Convertir "12" en int ? :: Integer.parseInt("12")
length ou length() ? :: tab.length (attribut) pour un tableau ; ch.length() (méthode) pour une String.
Comparer le contenu de deux String ? :: ch1.equals(ch2), jamais ==.
Que renvoie indexOf si la chaîne est absente ? :: -1
Surcharge : quelle condition ? :: Même nom, paramètres différents (nombre, types ou ordre). Le type de retour seul ne suffit pas.
Que contient new Etudiant[10] juste après sa création ? :: 10 références null, aucun objet Etudiant.
```

## QCM du chapitre

```qcm
? Quel type est un entier sur 64 bits ?
- `double`
+ `long`
- `int`
= `long` : entier 64 bits. `double` est un **réel** 64 bits (la diapo les inverse).

? Que vaut `(int) 7.9` ?
+ 7
- 8
- 7.9
= Le cast vers `int` **tronque** la partie décimale.

? `String a = new String("FST"), b = new String("FST");` Que vaut `a == b` ?
- `true`
+ `false`
- Erreur de compilation
= Deux `new`, deux objets, deux adresses : `==` vaut `false`. Pour le contenu : `a.equals(b)`.

? Comment obtient-on la taille d'un tableau `tab` ?
- `tab.length()`
- `tab.size()`
+ `tab.length`
= Pour un tableau, `length` est un attribut, sans parenthèses.

? Après `Etudiant[] t = new Etudiant[3];`, que vaut `t[0]` ?
- Un étudiant vide
+ `null`
- 0
= Un tableau d'objets contient des références, initialisées à `null`.

? Quelle méthode convertit la chaîne `"14.5"` en réel ?
- `Integer.parseInt("14.5")`
+ `Double.parseDouble("14.5")`
- `(double) "14.5"`
= `Double.parseDouble`. `Integer.parseInt("14.5")` lèverait une `NumberFormatException`.

? Combien de fois s'exécute le corps de `do { x++; } while (false);` ?
- 0
+ 1
- À l'infini
= Le `do … while` teste la condition **après** le corps : au moins un passage.

? `"Ali".compareTo("Sara")` est…
+ négatif
- nul
- positif
= « Ali » vient avant « Sara » dans l'ordre alphabétique : le résultat est négatif. C'est le test utilisé pour trier par nom.

? Laquelle de ces paires est une surcharge valide ?
- `int f(int x)` et `double f(int x)`
+ `int f(int x)` et `int f(int x, int y)`
- `int f(int x)` et `int f(int y)`
= Il faut des paramètres différents. Changer le type de retour ou le nom du paramètre ne suffit pas.

? Quelle classe le prof utilise-t-il dans sa méthode `clavier()` ?
- `BufferedReader`
+ `Scanner`
- `Console`
= `Scanner cl = new Scanner(System.in); return cl.nextLine();`

? Que vaut `"informatique".substring(0, 4)` ?
+ `"info"`
- `"inform"`
- `"infor"`
= De l'indice 0 inclus à 4 **exclu** : 4 caractères.
```

## Pour viser 18+

```exercice
? On chiffre le mot "zebre" par décalage de 3 avec `(char) ('a' + (c - 'a' + 3) % 26)`. Quel mot obtient-on ?
indice: z est la 26e lettre : avec le modulo, z + 3 revient à c.
reponse: cheuh
= z donne c, e donne h, b donne e, r donne u, e donne h : "cheuh". Sans le `% 26`, z deviendrait un caractère après z dans la table, pas une lettre.
? Que vaut l'expression `17 / 5 + 17 % 5` en Java ?
indice: Division entière entre deux int, puis reste.
reponse: 5
= 17 / 5 vaut 3 (division entière) et 17 % 5 vaut 2 : le total fait 5.
```
