---
id: introduction-java
titre: Introduction à Java · classes, objets, constructeurs, this, static
seance: Chapitre 1
importance: 5
---

## Avant de commencer

Tu dois savoir écrire une fonction en C ou en algorithmique : des paramètres, un type de retour, un `return`. En Java, une fonction s'appelle une **méthode** et vit toujours **dans une classe**.

```exercice Vérifie ton prérequis
? En C, `int carre(int n) { return n * n; }`. Que vaut `carre(3) + 1` ?
reponse: 10
= `carre(3)` renvoie 9, plus 1 donne **10**. En Java, la même méthode s'écrit presque pareil, mais elle sera rangée dans une classe.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « moule et gâteaux ».** La classe est le moule : elle décrit des attributs et des méthodes. Les objets sont les gâteaux : chacun a ses propres valeurs. On écrit le moule une fois, on fabrique autant d'objets qu'on veut avec `new`.

> [!piege] Déclarer `Ecriture ecrivain;` **ne crée pas d'objet**. Il n'existe qu'après `ecrivain = new Ecriture();`. Le cours le dit : la déclaration « déclare un objet mais ne le crée pas ».

À la fin, tu sais écrire une classe avec ses attributs, un constructeur (avec `this`), des méthodes, créer des objets et utiliser `static`.

## Idée 1 · Objet = données + traitements

Le cours résume la POO en une ligne : **Objet = Données + Traitements**.

```html
<svg viewBox="0 0 400 150" style="width:100%;max-width:480px;display:block;margin:10px auto" role="img" aria-label="La classe Point (moule) avec attributs abs_x, ord_y et la méthode dist_orig ; l'objet A est une instance avec x = 3 et y = 2">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="20" y="15" width="150" height="120" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="20" y1="42" x2="170" y2="42" stroke="currentColor" stroke-width="2"/><line x1="20" y1="90" x2="170" y2="90" stroke="currentColor" stroke-width="2"/>
<text x="95" y="33" text-anchor="middle" font-weight="700">classe Point</text>
<text x="30" y="62">abs_x</text><text x="30" y="80">ord_y</text><text x="30" y="112">dist_orig()</text>
<rect x="240" y="15" width="140" height="120" rx="6" fill="none" stroke="#D9824F" stroke-width="3"/>
<line x1="240" y1="42" x2="380" y2="42" stroke="#D9824F" stroke-width="2"/>
<text x="310" y="33" text-anchor="middle" font-weight="700" fill="#D9824F">objet A</text>
<text x="252" y="62">abs_x = 3</text><text x="252" y="80">ord_y = 2</text><text x="252" y="112">dist_orig()</text>
<text x="205" y="70" text-anchor="middle" font-size="11">new</text>
</g>
<path d="M175 78H232" stroke="currentColor" stroke-width="2"/><path d="M226 73l8 5-8 5" fill="none" stroke="currentColor" stroke-width="2"/>
</svg>
```

| Mot | Définition du cours |
|---|---|
| **Classe** | Abstraction d'un ensemble d'objets qui ont les **mêmes attributs** et les **mêmes méthodes**. |
| **Objet** | **Instance** d'une classe. |
| **Encapsulation** | Les données sont protégées dans chaque objet. |
| **Héritage** | Une classe dérivée hérite des propriétés d'une classe de base (un rectangle hérite d'un polygone). |
| **Polymorphisme** | Permet la **redéfinition** d'une méthode. |
| **Multithreading** | Plusieurs traitements s'exécutent en même temps dans un même programme (chapitre 8). |

Java est proche du C++, mais **sans pointeurs** et **sans héritage multiple** de classes.

## Idée 2 · De MyProg.java au programme qui tourne

```flux Du code source à l'exécution
MyProg.java (code source) -> javac MyProg.java -> MyProg.class (bytecode) -> java MyProg (machine virtuelle JVM) -> système d'exploitation
```

Le compilateur `javac` ne produit pas du code machine : il produit du **bytecode**, que la **machine virtuelle** (JVM) exécute. C'est pour ça que le même `.class` tourne sous Windows comme sous Linux.

> [!retenir] `javac` compile (`.java` → `.class`), `java` exécute (le `.class`, **sans** écrire l'extension).

Le cours distingue deux types de programmes : les **applications** (lancées avec `java`) et les **applets** (lancées depuis une page HTML).

> [!attention] Les applets sont **abandonnées** : les navigateurs ne les exécutent plus depuis 2017 environ, et le paquetage `java.applet` est marqué obsolète. Retiens la définition pour l'examen, mais en TP on n'écrit que des applications.

## Idée 3 · Paquetages et API

Un **paquetage** (package) regroupe des classes qui travaillent ensemble.

```java nontest
package gestion;              // première ligne du fichier : la classe est rangée dans « gestion »

import java.util.Scanner;     // importer une classe précise
import java.io.*;             // importer toutes les classes d'un paquetage
```

| Paquetage | Contenu |
|---|---|
| `java.lang` | Classes fondamentales (`Math`, `String`, `Integer`…). **Importé automatiquement.** |
| `java.util` | Utilitaires (`Scanner`, `Random`, `Vector`, `ArrayList`…) |
| `java.io` | Entrées / sorties, fichiers (chapitre 5) |
| `java.awt` | Interfaces graphiques (chapitre 6) |
| `java.net` | Réseau |
| `java.sql` | Bases de données (chapitre 7) |

> [!attention] La diapo écrit `import nom_package;`. Cette forme **n'existe pas** : on importe une classe (`import java.util.Scanner;`) ou tout un paquetage avec l'étoile (`import java.util.*;`).

## Idée 4 · Premier programme et conventions de nommage

```java
public class Premier {
    public static void main(String[] arg) {
        System.out.println("bravo");
    }
}
```

```sortie
bravo
```

- `public` : visible partout, y compris depuis les autres paquetages.
- `static` : méthode **de classe**, appelée sans créer d'objet (la JVM appelle `main` avant que le moindre objet existe).
- `System.out.println` : écrit la chaîne à l'écran puis passe à la ligne.

> [!piege] Les diapos écrivent les chaînes avec des guillemets typographiques (`‘’bravo’’`, `″…″`). En Java, une chaîne s'écrit **uniquement** entre guillemets droits `"bravo"`. Si tu recopies le code des diapos, il ne compile pas.

| Élément | Convention | Exemple |
|---|---|---|
| Classe | Commence par une **majuscule** | `class Polygone` |
| Objet, variable | Commence par une minuscule | `premierObjet` |
| Méthode | Commence par une minuscule (sauf le constructeur) | `void ecrire()` |
| Constante | Tout en majuscules | `A_CONSTANT` |

## Idée 5 · Déclarer, créer, utiliser un objet

```java
public class PourFeliciter {
    public static void main(String[] arg) {
        Ecriture ecrivain;              // déclaration : aucun objet
        ecrivain = new Ecriture();      // création : un objet
        ecrivain.ecrire("bravo");
        ecrivain.chaine = "et pour finir";
        ecrivain.ecrire("au revoir");
    }
}

class Ecriture {
    String chaine = "encore une fois";

    void ecrire(String autrechaine) {
        System.out.println(chaine);
        System.out.println(autrechaine);
    }
}
```

```sortie
encore une fois
bravo
et pour finir
au revoir
```

```etapes Ce qui se passe, ligne par ligne
Ecriture ecrivain; :: Une variable est réservée. Elle ne désigne **aucun objet**.
ecrivain = new Ecriture(); :: `new` fabrique l'objet. Son attribut `chaine` vaut "encore une fois".
ecrivain.ecrire("bravo") :: La méthode affiche l'attribut (**encore une fois**) puis le paramètre (**bravo**).
ecrivain.chaine = "et pour finir"; :: On modifie l'attribut **de cet objet**, directement avec le point.
ecrivain.ecrire("au revoir") :: L'attribut a changé : on lit **et pour finir** puis **au revoir**.
```

> [!retenir] On accède à un membre avec le point : `objet.methode(arguments)` et `objet.attribut`.

## Idée 6 · Le constructeur et this

Le **constructeur** est la méthode exécutée au moment de `new`. Il initialise les attributs. Il porte **le nom de la classe**, ne renvoie rien et **n'a pas de `void`**.

```java
public class Constructeur {
    public static void main(String[] arg) {
        Incremente monAjout = new Incremente(10, 1);
        System.out.println(monAjout.additionne(5));
    }
}

class Incremente {
    int petitPlus;
    int increment;

    Incremente(int increment, int petit) {
        this.increment = increment;   // this.increment = l'attribut, increment = le paramètre
        petitPlus = petit;
    }

    int additionne(int n) {
        return n + increment + petitPlus;
    }
}
```

```sortie
16
```

5 + 10 + 1 = **16**.

```html
<svg viewBox="0 0 400 110" style="width:100%;max-width:480px;display:block;margin:10px auto" role="img" aria-label="this.increment désigne l'attribut de l'objet, increment seul désigne le paramètre du constructeur">
<g font-family="sans-serif" font-size="12" fill="currentColor" text-anchor="middle">
<rect x="20" y="20" width="150" height="70" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="95" y="40" font-weight="700">objet Incremente</text><text x="95" y="62" fill="#D9824F" font-weight="700">increment = 10</text><text x="95" y="80">petitPlus = 1</text>
<rect x="250" y="20" width="130" height="70" rx="6" fill="none" stroke="currentColor" stroke-dasharray="5 4" stroke-width="2"/>
<text x="315" y="40" font-weight="700">paramètres</text><text x="315" y="62">increment = 10</text><text x="315" y="80">petit = 1</text>
<text x="210" y="15" font-size="11">this.increment = increment</text>
</g>
<path d="M250 58H178" stroke="#D9824F" stroke-width="2"/><path d="M184 53l-8 5 8 5" fill="none" stroke="#D9824F" stroke-width="2"/>
</svg>
```

**`this`** désigne l'objet en cours. Il sert surtout quand un paramètre porte **le même nom** qu'un attribut : sans `this`, `increment = increment;` affecterait le paramètre à lui-même et l'attribut resterait à 0.

> [!attention] Dans le premier exemple de la diapo (sans `this`), le constructeur écrit `incremente=i;` alors que l'attribut s'appelle `increment`. C'est une faute de frappe : le code ne compile pas. Il faut `increment = i;`.

```java
public class SansThis {
    public static void main(String[] arg) {
        Boite b = new Boite(7);
        System.out.println(b.valeur);
    }
}

class Boite {
    int valeur;
    Boite(int valeur) {
        valeur = valeur;      // oubli de this : le paramètre s'affecte à lui-même
    }
}
```

```sortie
0
```

> [!piege] Le compilateur ne signale rien et l'attribut garde sa valeur par défaut (**0** pour un `int`, `null` pour un objet). C'est l'erreur la plus fréquente dans les copies.

## Idée 7 · Modificateurs : qui a le droit de voir quoi

| Modificateur | Sur une classe | Sur un attribut / une méthode |
|---|---|---|
| `public` | visible partout | visible partout |
| `private` | — | visible **seulement dans la classe** |
| `protected` | — | visible dans la classe, ses **sous-classes** et son paquetage |
| (rien) | visible dans le paquetage | visible dans le paquetage |
| `final` | ne peut **pas être héritée** | variable : **constante** ; méthode : ne peut **pas être redéfinie** |
| `abstract` | ne peut pas être instanciée | méthode sans corps (chapitre 3) |
| `static` | — | membre **de classe**, partagé par tous les objets |

> [!attention] Dans le tableau « Quelques modificateurs » de la diapo, les définitions sont **décalées d'une ligne** par la mise en page : on y lit que `protected` est « une méthode qui ne peut pas être redéfinie » (c'est `final`) et que `private` « ne peut être invoquée que par des sous-classes » (c'est `protected`). Le tableau ci-dessus remet chaque définition en face du bon mot. La diapo sur les classes dit aussi qu'une classe `private` n'est accessible que dans son fichier : une classe de premier niveau ne peut pas être `private` en Java, c'est la classe **sans modificateur** qui reste dans son paquetage.

## Idée 8 · static : un attribut pour toute la classe

Un attribut normal existe **dans chaque objet**. Un attribut `static` existe **une seule fois**, dans la classe.

```java
public class TestCompteur {
    public static void main(String[] arg) {
        Etudiant a = new Etudiant("Amal");
        Etudiant b = new Etudiant("Youssef");
        Etudiant c = new Etudiant("Sara");
        System.out.println(Etudiant.nbEtudiants + " étudiants");
        System.out.println(c.nom + " a le numéro " + c.numero);
    }
}

class Etudiant {
    static int nbEtudiants = 0;   // partagé
    String nom;                   // propre à chaque objet
    int numero;

    Etudiant(String nom) {
        this.nom = nom;
        nbEtudiants++;
        numero = nbEtudiants;
    }
}
```

```sortie
3 étudiants
Sara a le numéro 3
```

```grille Un attribut static existe une seule fois
#cols: | nom | numero | nbEtudiants
objet a | Amal | 1 | *3 (partagé)
objet b | Youssef | 2 | *3 (partagé)
objet c | Sara | 3 | *3 (partagé)
```

> [!retenir] On appelle un membre `static` **par le nom de la classe** : `Etudiant.nbEtudiants`, `Math.sqrt(2)`, `Integer.parseInt("12")`. C'est pour ça que les corrections du prof écrivent `static String clavier()` et l'appellent par `Personne.clavier()`.

## Idée 9 · L'exemple Repetiteur et ses trois pièges

Voici l'exemple du cours, **corrigé** pour compiler :

```java
public class Repetiteur {
    private String nom;
    private int nbRepetitions;
    String message = "travaillons";

    Repetiteur(String nom, int nbRepetitions) {
        this.nom = nom;
        this.nbRepetitions = nbRepetitions;
    }

    void repete() {
        for (int i = 0; i <= nbRepetitions; i++)
            System.out.println(message);
    }

    public String toString() {
        return nom + " répète : " + message;
    }

    public static void main(String[] arg) {
        Repetiteur ecrivain = new Repetiteur("ali", 2);
        ecrivain.repete();
        ecrivain.message = "reposons nous";
        System.out.println(ecrivain);
    }
}
```

```sortie
travaillons
travaillons
travaillons
ali répète : reposons nous
```

> [!attention] Trois erreurs dans la diapo : (1) `Void repete()` avec une majuscule ne compile pas, c'est `void` ; (2) la méthode s'appelle `ToString()` avec une majuscule : ce n'est alors **pas** la méthode `toString()` de Java, et `System.out.println(ecrivain)` afficherait quelque chose comme `Repetiteur@1b6d3586` ; (3) la boucle `i <= nbRepetitions` répète **une fois de trop** : avec 2, on lit 3 fois « travaillons » (voir la sortie). Pour répéter exactement n fois : `i < nbRepetitions`.

> [!retenir] `System.out.println(objet)` appelle automatiquement `objet.toString()`. Les contrôles demandent presque toujours une méthode `public String toString()`.

## Ce qui tombe à l'examen

> [!prof] Les trois contrôles (2019-2020, 2020-2021, 2022-2023) ne posent pas de question de cours sur ce chapitre, mais chaque exercice commence par une classe à écrire : attributs privés, constructeur avec `this`, `toString()`. C'est la base de chaque point.

```etapes Écrire une classe comme le correcteur l'attend
Attributs :: privés, avec le type exact de l'énoncé (`String nom`, `double note`).
Constructeur :: mêmes noms de paramètres que les attributs, et `this.nom = nom;` pour chacun.
toString :: `public String toString()` (t minuscule) qui renvoie une chaîne, sans `println` dedans.
Test :: un `main` qui crée deux objets et les affiche : il rapporte souvent 2 points à lui seul.
```

> [!retenir] Un attribut `static` est partagé par tous les objets : c'est l'outil pour un compteur d'objets créés (`nbEtudiants++` dans le constructeur).

> [!piege] `valeur = valeur;` dans un constructeur ne fait rien : le paramètre masque l'attribut. Écris `this.valeur = valeur;`.

## S'exercer

```exercice Prédire la sortie
? Avec `Incremente monAjout = new Incremente(20, 3);`, que vaut `monAjout.additionne(7)` ?
reponse: 30
= 7 + 20 + 3 = **30**. Le constructeur a rangé 20 dans `increment` et 3 dans `petitPlus`.

? On crée 5 objets `Etudiant` avec la classe de l'idée 8. Que vaut `Etudiant.nbEtudiants` ?
reponse: 5
= Chaque constructeur incrémente l'attribut **partagé** : il vaut **5**.

? Dans `Repetiteur`, avec `new Repetiteur("ali", 4)`, combien de fois « travaillons » est-il affiché par `repete()` ?
reponse: 5
= La boucle va de 0 à 4 **inclus** (`<=`) : **5** affichages.

? Écris une classe `Rectangle` avec deux attributs privés `longueur` et `largeur` (double), un constructeur qui utilise `this`, une méthode `surface()` et une méthode `toString()`.
indice: Le constructeur a des paramètres qui portent le même nom que les attributs.
= Attributs : `private double longueur, largeur;`
Constructeur : `Rectangle(double longueur, double largeur) { this.longueur = longueur; this.largeur = largeur; }`
Surface : `double surface() { return longueur * largeur; }`
Affichage : `public String toString() { return "Rectangle " + longueur + " x " + largeur; }`
Le tout entre `class Rectangle {` et `}`.
```

## Flashcards

```cartes
Objet = ? :: Données + Traitements (attributs + méthodes). Un objet est une instance d'une classe.
Rôle de javac et de java ? :: javac compile le .java en bytecode .class ; java lance la JVM qui exécute le .class.
Trois règles du constructeur ? :: Même nom que la classe, pas de type de retour (ni void), appelé par new.
À quoi sert this ? :: À désigner l'objet en cours, surtout quand un paramètre a le même nom qu'un attribut : this.x = x;
Que fait final sur une classe ? Sur une variable ? :: Classe : ne peut pas être héritée. Variable : constante.
Que signifie static ? :: Membre de classe : une seule copie partagée par tous les objets, appelée par NomClasse.membre.
Quel paquetage est importé automatiquement ? :: java.lang (String, Math, Integer…).
println(objet) appelle quelle méthode ? :: objet.toString()
```

## QCM du chapitre

```qcm
? Que produit la commande `javac MyProg.java` ?
- Le programme s'exécute directement
+ Un fichier `MyProg.class` contenant du bytecode
- Un fichier exécutable `.exe` pour Windows
= `javac` compile en **bytecode**. C'est `java MyProg` qui lance la machine virtuelle.

? Après `Ecriture ecrivain;`, combien d'objets `Ecriture` existent ?
+ Aucun
- Un seul
- Cela dépend du constructeur
= La déclaration ne crée pas l'objet. Seul `new` en fabrique un.

? Quelle signature est celle d'un constructeur de la classe `Point` ?
- `void Point(int x, int y)`
- `Point point(int x, int y)`
+ `Point(int x, int y)`
= Le constructeur porte le nom de la classe et n'a **aucun** type de retour, pas même `void`.

? Dans `Boite(int valeur) { valeur = valeur; }`, que vaut l'attribut `valeur` après `new Boite(7)` ?
- 7
+ 0
- Le code ne compile pas
= Sans `this`, le paramètre s'affecte à lui-même. L'attribut garde sa valeur par défaut, **0**.

? Quel modificateur rend une variable constante ?
- `static`
- `protected`
+ `final`
= `final` sur une variable : on ne peut plus la modifier après l'initialisation.

? Un attribut `static int n` d'une classe dont on a créé 4 objets existe en mémoire…
+ une seule fois, partagé par les 4 objets
- 4 fois, une par objet
- uniquement si on l'a initialisé dans le constructeur
= Un membre `static` appartient à la **classe**, pas aux objets.

? Quel paquetage n'a jamais besoin d'être importé ?
- `java.util`
+ `java.lang`
- `java.io`
= `java.lang` (String, Math, Integer…) est importé automatiquement.

? La classe `Repetiteur` de la diapo définit `ToString()` avec un T majuscule. Que fait `System.out.println(ecrivain)` ?
- Il appelle `ToString()` et affiche « ali repete : … »
+ Il affiche le nom de la classe suivi d'un code, comme `Repetiteur@1b6d3586`
- Il provoque une erreur de compilation sur cette ligne
= Java distingue les majuscules : `ToString` n'est pas `toString`. C'est le `toString()` hérité d'`Object` qui s'exécute.

? `for (int i = 0; i <= 3; i++)` exécute le corps de la boucle…
- 3 fois
+ 4 fois
- 2 fois
= i prend 0, 1, 2 et 3 : **4** tours. Pour n tours, on écrit `i < n`.

? Comment appelle-t-on la méthode `static String clavier()` de la classe `Personne` depuis une autre classe ?
- `new clavier()`
- `this.clavier()`
+ `Personne.clavier()`
= Un membre statique s'appelle par le **nom de la classe**, sans créer d'objet.

? Quelle écriture de chaîne compile en Java ?
- `System.out.println(‘’bravo’’);`
+ `System.out.println("bravo");`
- `System.out.println('bravo');`
= Les chaînes s'écrivent entre guillemets droits. Les apostrophes simples sont réservées à **un** caractère : `'a'`.
```
