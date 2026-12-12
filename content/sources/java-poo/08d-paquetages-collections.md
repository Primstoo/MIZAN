---
id: paquetages-collections
titre: Paquetages, tableaux d'objets, enum et ArrayList
seance: Cours du Pr Mouncif · parties 7.9, 7.10, 7.17, 7.18
importance: 4
---

## Avant de commencer

Il te faut les tableaux (chapitre 5) et les classes avec constructeur (chapitre 7) : un tableau se déclare, se dimensionne avec `new`, puis se remplit case par case.

```exercice Vérifie ton prérequis
? `int[] t = new int[3];` Que contient `t[1]` juste après cette ligne ?
= `0` : Java remplit un tableau de nombres avec des zéros. Retiens-le, car pour un tableau d'**objets** la valeur par défaut sera différente (`null`), et c'est le piège de ce chapitre.
```

## Comment aborder ce chapitre

> [!astuce] **Un tableau d'objets est un tableau de flèches.** Chaque case ne contient pas un objet, mais une **référence** vers un objet. Tant que tu n'as pas fait `new Point(...)` pour une case, sa flèche ne pointe nulle part (`null`).

> [!piege] `Point[] T = new Point[3];` puis `T[0].afficher();` : **NullPointerException**. Le `new Point[3]` a créé le tableau, pas les trois points.

À la fin, tu sais ranger une classe dans un paquetage et l'importer, créer et parcourir un tableau d'objets, écrire une méthode à nombre variable d'arguments, utiliser une `enum` dans un `switch`, et remplacer un tableau par une `ArrayList`.

## Idée 1 · Les paquetages : ranger ses classes

Un paquetage (package) regroupe des classes sous un nom, comme une bibliothèque.

| Pour… | On écrit… | Où ? |
|---|---|---|
| mettre une classe dans un paquetage | `package nomPck;` | **première ligne** du fichier source |
| utiliser une classe d'un paquetage | `import nomPck.NomCls;` | en haut du fichier, avant la classe |
| tout importer d'un paquetage | `import nomPck.*;` | idem |

`java.lang` (String, Math, System…) est importé **automatiquement**. `java.util` (Scanner, ArrayList) ne l'est pas : il faut `import java.util.Scanner;`.

```java nontest
// fichier banque/Compte.java
package banque;
public class Compte { ... }

// fichier Main.java
import banque.Compte;
public class Main { ... }
```

> [!retenir] Le nom du paquetage correspond à un **dossier** : la classe `banque.Compte` est dans `banque/Compte.java`.

## Idée 2 · Tableau d'objets : trois étapes, puis le raccourci

```grille Point[] T après les trois étapes (orange = références, bleu = objets)
#cols: case 0 case 1 case 2
#rows: tableau objet
*→ *→ *→
!(11, 45) !(17, 5) !(27, 7)
```

```java
class Point {
    private int x, y;
    public Point(int x, int y) { this.x = x; this.y = y; }
    public void afficher() { System.out.println("(" + x + ", " + y + ")"); }
}
```

```java
Point[] T;                 // i.   déclaration : une référence de tableau
T = new Point[3];          // ii.  dimensionnement : 3 cases à null
System.out.println(T[0]);
T[0] = new Point(11, 45);  // iii. initialisation : un new par case
T[1] = new Point(17, 5);
T[2] = new Point(27, 7);
for (Point p : T) p.afficher();
```

```sortie
null
(11, 45)
(17, 5)
(27, 7)
```

Le raccourci du cours fait les trois étapes d'un coup :

```java
Point[] U = { new Point(1, 1), new Point(2, 4) };
System.out.println(U.length);
```

```sortie
2
```

> [!attention] Le cours écrit `Point T[];` (crochets après le nom, héritage du C). C'est accepté par Java, mais la forme recommandée est `Point[] T;` : le type est « tableau de Point ».

## Idée 3 · Nombre variable d'arguments : Point… T

Le cours montre une méthode qui accepte un tableau d'objets **ou** une liste d'objets séparés par des virgules :

```java
class Outils {
    public static void afficherTab(Point... T) {
        System.out.println(T.length + " point(s)");
        for (Point o : T) o.afficher();
    }
}
```

```java
Outils.afficherTab(new Point(1, 2), new Point(3, 4));
Point[] tab = { new Point(5, 6) };
Outils.afficherTab(tab);
Outils.afficherTab();
```

```sortie
2 point(s)
(1, 2)
(3, 4)
1 point(s)
(5, 6)
0 point(s)
```

> [!retenir] Dans la méthode, `T` est un **tableau** ordinaire (`T.length`, `for`). Les `...` doivent être sur le **dernier** paramètre.

## Idée 4 · enum : une liste fermée de valeurs

Quand une variable ne peut prendre que quelques valeurs fixes (jours, feux tricolores, filières), on déclare une énumération.

```java
enum Jour { LUNDI, MARDI, MERCREDI, JEUDI, VENDREDI, SAMEDI, DIMANCHE }
```

```java
for (Jour jo : new Jour[]{ Jour.MARDI, Jour.SAMEDI }) {
    switch (jo) {
        case LUNDI:
            System.out.println("Début de la semaine !");
            break;
        case SAMEDI:
        case DIMANCHE:
            System.out.println("C'est le week-end !");
            break;
        default:
            System.out.println("Jour normal.");
    }
}
System.out.println(Jour.values().length + " jours, VENDREDI est le n° " + Jour.VENDREDI.ordinal());
```

```sortie
Jour normal.
C'est le week-end !
7 jours, VENDREDI est le n° 4
```

> [!piege] Dans le `switch`, on écrit `case SAMEDI:`, **sans** `Jour.` devant. Et sans `break`, l'exécution « tombe » dans le cas suivant : c'est voulu pour SAMEDI qui partage le message de DIMANCHE, mais c'est un bug ailleurs.

## Idée 5 · ArrayList : un tableau qui grandit tout seul

`java.util.ArrayList` est une liste **dynamique** : sa taille s'ajuste quand on ajoute ou retire des éléments. Elle est indexée comme un tableau, accepte les doublons et `null`.

| Tableau | ArrayList |
|---|---|
| `Point[] t = new Point[3];` (taille fixe) | `ArrayList<Point> l = new ArrayList<>();` (vide, grandit) |
| `t[0] = p;` | `l.add(p);` |
| `t[0]` | `l.get(0)` |
| `t.length` | `l.size()` |
| impossible de supprimer une case | `l.remove(0);` |

```java
import java.util.ArrayList;
```

```java
ArrayList<String> fruits = new ArrayList<String>();
fruits.add("Pomme");
fruits.add("Banane");
fruits.add("Orange");
fruits.add("Banane");                 // doublon accepté
fruits.remove("Pomme");
System.out.println(fruits);
System.out.println(fruits.size() + " éléments, le premier : " + fruits.get(0));
```

```sortie
[Banane, Orange, Banane]
3 éléments, le premier : Banane
```

Avec des objets, redéfinir `toString()` permet d'afficher chaque élément avec un simple `println` (exemple du cours) :

```java
class Personne {
    String nom; int age;
    Personne(String nom, int age) { this.nom = nom; this.age = age; }
    @Override
    public String toString() { return nom + " (" + age + " ans)"; }
}
```

```java
ArrayList<Personne> personnes = new ArrayList<Personne>();
personnes.add(new Personne("Alice", 25));
personnes.add(new Personne("Bob", 30));
for (Personne p : personnes) System.out.println(p);
```

```sortie
Alice (25 ans)
Bob (30 ans)
```

> [!piege] `ArrayList<int>` ne compile pas : une ArrayList ne contient que des **objets**. Pour des entiers, on écrit `ArrayList<Integer>` ; Java convertit `int` ↔ `Integer` tout seul.

## Idée 6 · L'exercice du cours : un tableau de comptes

Énoncé : créer 5 objets `Compte` (numéro, titulaire, solde), les afficher, rechercher un compte par son numéro, calculer le solde total.

```java
class Compte {
    private String numero, titulaire;
    private double solde;
    public Compte(String numero, String titulaire, double solde) {
        this.numero = numero; this.titulaire = titulaire; this.solde = solde;
    }
    public String getNumero() { return numero; }
    public double getSolde() { return solde; }
    public String toString() { return "[" + numero + "] " + titulaire + " -> " + solde + " MAD"; }
}
```

```java
Compte[] comptes = {
    new Compte("C001", "Hicham", 1500), new Compte("C002", "Sara", 2200),
    new Compte("C003", "Yassine", 980), new Compte("C004", "Lina", 3000),
    new Compte("C005", "Amine", 1200) };
for (Compte c : comptes) System.out.println(c);

String num = "C004";                  // dans le TD : saisi au clavier avec Scanner
boolean trouve = false;
for (Compte c : comptes) {
    if (c.getNumero().equals(num)) { System.out.println("Trouvé : " + c); trouve = true; break; }
}
if (!trouve) System.out.println("Compte introuvable !");

double total = 0;
for (Compte c : comptes) total += c.getSolde();
System.out.println("Solde total : " + total + " MAD");
```

```sortie
[C001] Hicham -> 1500.0 MAD
[C002] Sara -> 2200.0 MAD
[C003] Yassine -> 980.0 MAD
[C004] Lina -> 3000.0 MAD
[C005] Amine -> 1200.0 MAD
Trouvé : [C004] Lina -> 3000.0 MAD
Solde total : 8880.0 MAD
```

```etapes La recherche en 4 temps
Un drapeau :: boolean trouve = false avant la boucle.
Comparer avec equals :: c.getNumero().equals(num), jamais == : == compare les adresses des deux chaînes, pas leur contenu.
Sortir tôt :: dès qu'on trouve, on affiche, on met trouve à true et on fait break.
Conclure après la boucle :: si trouve est encore false, aucun compte ne correspondait : « Compte introuvable ! ».
```

> [!prof] Dans le corrigé du cours, le numéro est lu avec `Scanner sc = new Scanner(System.in); String num = sc.nextLine();`. Ici on l'a fixé à « C004 » pour pouvoir montrer la vraie sortie. Avec « C009 », le programme affiche « Compte introuvable ! ».

## Niveau examen · tableaux d'objets, enum et ArrayList sans erreur

### Tableau d'objets : les cases valent null

```java
public class Main {
    static class Compte { double solde; Compte(double s) { solde = s; } }
    public static void main(String[] args) {
        Compte[] t = new Compte[3];
        t[0] = new Compte(50);
        int nb = 1;
        double total = 0;
        for (int i = 0; i < nb; i++) total += t[i].solde;
        System.out.println(total + " " + t[1]);
        try {
            for (int i = 0; i < t.length; i++) total += t[i].solde;
        } catch (NullPointerException e) {
            System.out.println("NullPointerException à i = 1");
        }
    }
}
```

```sortie
50.0 null
NullPointerException à i = 1
```

`new Compte[3]` crée **un tableau de trois références nulles**, aucun compte. Parcourir jusqu'à `t.length` au lieu du nombre de cases remplies provoque une `NullPointerException`.

### ArrayList : remove(int) ou remove(Object) ?

```java
import java.util.ArrayList;
ArrayList<Integer> l = new ArrayList<>();
l.add(10); l.add(20); l.add(30); l.add(1, 15);
System.out.println(l + " " + l.size());
l.remove(1);
System.out.println(l);
l.remove(Integer.valueOf(30));
System.out.println(l + " " + l.contains(20) + " " + l.indexOf(99));
ArrayList<String> s = new ArrayList<>();
s.add("b"); s.add("a"); s.set(0, "c");
System.out.println(s + " " + s.get(1));
```

```sortie
[10, 15, 20, 30] 4
[10, 20, 30]
[10, 20] true -1
[c, a] a
```

| Méthode | Effet |
|---|---|
| `add(x)` / `add(i, x)` | ajoute à la fin / insère à l'indice i (décale la suite) |
| `get(i)` / `set(i, x)` | lit / remplace la case i |
| `remove(int i)` | retire **la case d'indice i** |
| `remove(Object o)` | retire **la première occurrence** de o |
| `size()` | nombre d'éléments (pas `length`) |
| `indexOf(o)` | position, ou −1 |

> [!piege] Sur une `ArrayList<Integer>`, `l.remove(1)` retire l'élément **d'indice 1**, pas la valeur 1. Pour la valeur : `l.remove(Integer.valueOf(1))`. Et une `ArrayList` ne prend pas de type primitif : `ArrayList<int>` ne compile pas.

### Modifier une liste pendant qu'on la parcourt

```java
import java.util.ArrayList;
import java.util.Iterator;
ArrayList<Integer> l = new ArrayList<>();
for (int i = 1; i <= 5; i++) l.add(i);
try {
    for (Integer x : l) if (x % 2 == 0) l.remove(x);
} catch (java.util.ConcurrentModificationException e) {
    System.out.println("ConcurrentModificationException");
}
ArrayList<Integer> m = new ArrayList<>();
for (int i = 1; i <= 5; i++) m.add(i);
Iterator<Integer> it = m.iterator();
while (it.hasNext()) if (it.next() % 2 == 0) it.remove();
System.out.println(m);
```

```sortie
ConcurrentModificationException
[1, 3, 5]
```

Pour supprimer en parcourant : un `Iterator` et `it.remove()`, ou `m.removeIf(x -> x % 2 == 0)`.

### enum

```java
public class Main {
    enum Jour { LUNDI, MARDI, MERCREDI }
    public static void main(String[] args) {
        Jour j = Jour.MARDI;
        System.out.println(j + " " + j.ordinal() + " " + Jour.values().length + " " + Jour.valueOf("LUNDI").compareTo(j) + " " + (j == Jour.MARDI));
    }
}
```

```sortie
MARDI 1 3 -1 true
```

`ordinal()` commence à 0 ; deux constantes d'enum se comparent avec `==` sans risque, car chacune n'existe qu'en un exemplaire.

## Ce qui tombe à l'examen

**Probable :** créer un tableau d'objets (l'exercice des comptes), parcourir une `ArrayList`, et une question courte sur `enum` ou sur un paramètre `int... t`.

> [!retenir] **Le tableau d'objets en trois temps, que le correcteur vérifie un par un :** 1) `Compte[] tab;` (déclarer), 2) `tab = new Compte[3];` (réserver 3 **références**, toutes à `null`), 3) `tab[i] = new Compte(...);` pour chaque case. Oublier le 3e temps, c'est une `NullPointerException` assurée.

> [!astuce] **ArrayList : les 5 méthodes qui suffisent pour l'examen :** `add(x)`, `add(i, x)`, `get(i)`, `remove(i)`, `size()`. Et `ArrayList<Integer>`, jamais `ArrayList<int>` : une collection ne contient que des objets.

> [!astuce] **enum en une ligne :** `enum Jour { LUNDI, MARDI, ... }`. `Jour.values()` donne le tableau de toutes les valeurs, `j.ordinal()` la position en partant de **0**, `j.name()` le nom.

**Erreurs qui coûtent des points :** `tab.length()` au lieu de `tab.length`, `liste.length` au lieu de `liste.size()`, mettre le paramètre `int... t` ailleurs qu'en **dernière** position.

## S'exercer

```exercice Paquetages, tableaux d'objets, ArrayList
? Quelle instruction place la classe Etudiant dans le paquetage `fac`, et où l'écrire ?
= `package fac;` en **première ligne** du fichier Etudiant.java.

? `Compte[] t = new Compte[4];` Combien d'objets Compte existent après cette ligne ?
reponse: 0
= Aucun : 4 références à `null`. Il faut 4 `new Compte(...)`.

? `ArrayList<String> l = new ArrayList<>(); l.add("a"); l.add("b"); l.add("a"); l.remove(0);` Que vaut `l.size()` ?
reponse: 2
= Après les ajouts : [a, b, a]. `remove(0)` retire la case 0 : [b, a]. Taille 2.

? Écris la déclaration d'une ArrayList destinée à contenir des notes entières.
= `ArrayList<Integer> notes = new ArrayList<Integer>();` (pas `<int>`).

? Écris une enum `Feu` avec trois valeurs.
= `enum Feu { ROUGE, ORANGE, VERT }`

? Pourquoi comparer les numéros de compte avec `equals` et pas `==` ?
= Deux String de même contenu peuvent être deux objets différents ; `==` compare les références, `equals` compare les caractères.

? Écris une méthode statique `somme(int... v)` qui renvoie la somme de ses arguments.
= `static int somme(int... v) { int s = 0; for (int x : v) s += x; return s; }` Ainsi `somme(1, 2, 3)` vaut 6 et `somme()` vaut 0.
```

## Flashcards

```cartes
package nomPck; :: Première ligne du fichier : range la classe dans le paquetage nomPck.
import nomPck.NomCls; :: Permet d'utiliser une classe d'un autre paquetage.
Paquetage importé automatiquement :: java.lang (String, Math, System).
Tableau d'objets : 3 étapes :: Déclarer (Point[] T), dimensionner (new Point[3]), initialiser chaque case (T[0] = new Point(...)).
Valeur d'une case d'un tableau d'objets non initialisée :: null (appeler une méthode dessus : NullPointerException).
Point... T :: Nombre variable d'arguments ; T est un tableau dans la méthode ; dernier paramètre seulement.
enum :: Type à valeurs fixes : enum Jour { LUNDI, MARDI, ... }. Dans un switch : case LUNDI:
ArrayList : ajouter, lire, taille :: add(x), get(i), size().
ArrayList de nombres :: ArrayList<Integer>, jamais ArrayList<int>.
Comparer deux String :: s1.equals(s2), pas ==.
```

## QCM du chapitre

```qcm
? Où doit se trouver l'instruction `package banque;` ?
+ En première ligne du fichier source
- Juste avant la méthode main
- Dans un fichier séparé
= Elle range toute la classe du fichier dans le paquetage.

? Quel paquetage n'a pas besoin d'import ?
- java.util
+ java.lang
- java.io
= java.lang est importé automatiquement par le compilateur.

? Après `Point[] T = new Point[3];`, `T[0]` vaut :
- un Point (0, 0)
+ null
- 0
= Seules les références sont créées.

? `Point[] T = new Point[3]; T[1].afficher();` provoque :
- l'affichage de (0, 0)
- une erreur de compilation
+ une NullPointerException à l'exécution
= Aucune instance n'a été créée dans la case 1.

? Dans `void afficherTab(Point... T)`, T est :
+ un tableau de Point
- un seul Point
- une ArrayList
= On peut utiliser T.length et une boucle for.

? Dans un `switch` sur une enum Jour, on écrit :
+ `case SAMEDI:`
- `case Jour.SAMEDI:`
- `case "SAMEDI":`
= Le nom de la constante seul.

? Quelle méthode donne le nombre d'éléments d'une ArrayList ?
- length
- length()
+ size()
= `t.length` pour un tableau, `l.size()` pour une ArrayList.

? `ArrayList<int> l;` :
- crée une liste d'entiers
+ ne compile pas
- crée une liste vide de taille 0
= Il faut `ArrayList<Integer>`.

? Une ArrayList accepte-t-elle les doublons ?
+ Oui
- Non
- Seulement pour les String
= Le cours le précise : doublons et null sont permis.

? Pourquoi redéfinir `toString()` dans Personne ?
- C'est obligatoire pour utiliser ArrayList
+ Pour que `println(p)` affiche un texte lisible
- Pour pouvoir comparer deux personnes
= Sinon on obtient un affichage du type `Personne@1b6d3586`.

? Pour rechercher un compte par numéro, la bonne comparaison est :
- `c.getNumero() == num`
+ `c.getNumero().equals(num)`
- `c.getNumero() = num`
= `==` compare les références.

? Après `l.add("A"); l.add("B"); l.remove(0);`, `l.get(0)` vaut :
- "A"
+ "B"
- null
= Les éléments se décalent après une suppression.

? `Compte[] t = new Compte[3];` Combien d'objets Compte existent ?
- 3
- 1
- Cela dépend du constructeur
+ 0
= Le tableau contient trois références nulles. Chaque compte se crée avec new Compte(...).

? `t[1].solde` alors que t[1] n'a jamais été rempli :
- Vaut 0.0
- Ne compile pas
- Vaut null
+ Lève une NullPointerException
= t[1] vaut null : accéder à un attribut à travers null lève l'exception.

? Liste [10, 20, 30]. Qu'affiche-t-elle après `l.add(1, 15);` ?
- `[10, 20, 30, 1, 15]`
+ `[10, 15, 20, 30]`
- `[15, 10, 20, 30]`
- `[10, 15, 30]`
= add(i, x) insère à l'indice i et décale la suite vers la droite.

? `ArrayList<Integer>` contenant [5, 9, 7]. Après `l.remove(1);`, la liste vaut :
- `[9, 7]`
- `[5, 9, 7]`
+ `[5, 7]`
- `[5, 9]`
= remove(int) retire la case d'indice 1 (la valeur 9). Pour retirer la valeur 1, il faut remove(Integer.valueOf(1)).

? Comment obtenir le nombre d'éléments d'une ArrayList `l` ?
- `l.length`
- `l.length()`
- `l.count()`
+ `l.size()`
= length est pour les tableaux, length() pour les String, size() pour les collections.

? `ArrayList<int> l = new ArrayList<>();` :
- Compile normalement
- Compile avec un avertissement
+ Ne compile pas : il faut `ArrayList<Integer>`
- Lève une exception à l'exécution
= Les génériques n'acceptent que des types objets ; l'autoboxing convertit ensuite int et Integer.

? Que renvoie `l.indexOf(99)` si 99 n'est pas dans la liste ?
- 0
- null
+ -1
- Une exception
= indexOf renvoie −1 quand l'élément est absent.

? Supprimer des éléments dans une boucle `for (Integer x : l)` :
- Fonctionne toujours
- Ne compile pas
+ Lève en général une exception
- Supprime tous les éléments de la liste
= Il faut passer par un Iterator et it.remove(), ou par removeIf.

? `enum Jour { LUNDI, MARDI, MERCREDI }` Que vaut `Jour.MERCREDI.ordinal()` ?
- 3
+ 2
- 1
- `"MERCREDI"`
= ordinal() commence à 0.

? Pour qu'une classe d'un autre paquetage utilise `fr.fsabm.banque.Compte`, il faut :
+ Que Compte soit public et l'importer (`import fr.fsabm.banque.Compte;`)
- Seulement l'importer, même si Compte n'est pas public
- La recopier dans le paquetage
- Déclarer Compte static
= Une classe sans public n'est visible que dans son paquetage, import ou pas.
```

## Pour viser 18+

```exercice Pour viser 18+
? `ArrayList<String> l = new ArrayList<>(); l.add("a"); l.add("b"); l.add("c"); l.remove(0); l.add(0, "z");` Que vaut `l.size()` ?
reponse: 3
= **3** : trois ajouts, un retrait, un ajout. La liste vaut `[z, b, c]`.
? Dans la même liste, que renvoie `l.get(1)` ?
reponse: b
= **b**. Après `remove(0)`, la liste est `[b, c]` ; `add(0, "z")` insère au début et décale le reste : `[z, b, c]`. L'indice 1 est donc b.
? `enum Jour { LUNDI, MARDI, MERCREDI, JEUDI, VENDREDI, SAMEDI, DIMANCHE }` Que vaut `Jour.MERCREDI.ordinal()` ?
reponse: 2
= **2** : la numérotation commence à 0 (LUNDI = 0, MARDI = 1, MERCREDI = 2).
? `static int somme(int... t)` additionne ses arguments. Que vaut `somme(1, 2, 3)` ?
reponse: 6
= **6**. Les arguments arrivent dans un tableau `t`. Et `somme()` sans argument est permis : `t` est un tableau vide, et la somme vaut 0.
```
