---
id: examen-blanc-2
titre: Examen blanc n°2 · sujet complet, corrigé et barème
seance: Révision finale · décembre 2026
importance: 5
---

Un second examen blanc, plus long et plus exigeant que celui du chapitre précédent, au format probable de l'examen du Pr Mouncif : questions de cours, « qu'affiche ce programme », puis un problème où tu écris plusieurs classes liées par l'héritage. Fais-le **en temps réel, 1 h 30, sans document et sur papier**, puis corrige-toi avec le barème. Tout le code du corrigé a été compilé et exécuté avec Java 21.

## Avant de commencer

Ce chapitre suppose tout le module, et surtout les chapitres 6 à 8d et 11.

```exercice Vérifie ton prérequis
? Une classe abstraite peut-elle avoir un constructeur ? Réponds oui ou non, puis justifie.
= **Oui.** On ne peut pas écrire `new` sur une classe abstraite, mais son constructeur sert aux classes filles, qui l'appellent avec `super(...)` pour initialiser les attributs hérités. Si tu as répondu non, relis le chapitre 8c.
```

## Comment aborder ce chapitre

> [!astuce] **Traite le sujet dans l'ordre des points sûrs.** Partie 1 en 15 minutes, partie 2 en 25 minutes, partie 3 en 45 minutes, et 5 minutes pour relire. Dans le problème, écris d'abord **toutes les signatures** (attributs, constructeurs, en-têtes de méthodes) : elles rapportent des points même si un corps de méthode reste incomplet.

> [!piege] Le piège n°1 du problème : oublier d'appeler `super(...)` en première ligne du constructeur de la fille, ou redéclarer dans la fille les attributs déjà hérités. Le piège n°2 : comparer des titres avec `==`.

À la fin, tu sais combien de points tu aurais eus aujourd'hui, et quelles parties du module revoir avant le vrai examen.

## Idée 1 · Le sujet (1 h 30, sans document, 20 points)

> [!attention] Aucun sujet officiel du Pr Mouncif n'a été vu. Ce sujet reprend la forme déduite des TD 1 à 3 et les notions du polycopié. Le barème est le nôtre.

**Partie 1 · Questions de cours (4 points)**

1. Donne deux différences entre une classe abstraite et une interface en Java. (1 pt)
2. Explique la différence entre surcharge et redéfinition, avec un exemple court de chaque. (1,5 pt)
3. Qu'est-ce que l'encapsulation, et comment la met-on en œuvre en Java ? (1,5 pt)

**Partie 2 · Qu'affiche chaque programme ? Justifie brièvement (6 points, 2 par programme)**

Programme A :

```java
char c = 'b';
switch (c) {
    case 'a': System.out.print("A");
    case 'b': System.out.print("B");
    case 'c': System.out.print("C"); break;
    default: System.out.print("D");
}
System.out.println();
```

Programme B :

```java
public class Main {
    public static void main(String[] args) {
        Ticket t1 = new Ticket();
        Ticket t2 = new Ticket(5);
        Ticket t3 = t1;
        t3.prix += 2;
        System.out.println(t1.prix + " " + t2.prix + " " + Ticket.nb);
    }
}
class Ticket {
    static int nb = 0;
    int prix;
    Ticket() { this(10); }
    Ticket(int p) { prix = p; nb++; }
}
```

Programme C :

```java
public class Main {
    public static void main(String[] args) {
        Forme[] t = { new Carre(2), new Cercle(1), new Carre(3) };
        double s = 0;
        for (Forme f : t) {
            s += f.aire();
            if (f instanceof Carre) System.out.print(f.nom() + " ");
        }
        System.out.println((int) s);
    }
}
abstract class Forme {
    abstract double aire();
    String nom() { return "forme"; }
}
class Carre extends Forme {
    double c;
    Carre(double c) { this.c = c; }
    double aire() { return c * c; }
    String nom() { return "carre" + (int) c; }
}
class Cercle extends Forme {
    double r;
    Cercle(double r) { this.r = r; }
    double aire() { return 3.14 * r * r; }
}
```

**Partie 3 · Problème : gestion d'une médiathèque (10 points)**

1. Écris une classe **abstraite** `Document` avec les attributs privés `code` (int), `titre` (String), `annee` (int) et `emprunte` (boolean). Le code est attribué **automatiquement** à la création : 1 pour le premier document créé, 2 pour le suivant, etc. Écris le constructeur `Document(String titre, int annee)`, les accesseurs de `titre` et `emprunte`, une méthode abstraite `double tarif()` et une méthode `toString()` qui renvoie par exemple `[1] Le Petit Prince (1943)`. (3 pts)
2. Ajoute à `Document` la méthode `boolean emprunter()`, qui renvoie false si le document est déjà emprunté et sinon le marque emprunté et renvoie true, et la méthode `void rendre()`. (1 pt)
3. Écris la classe `Livre`, qui hérite de `Document` et ajoute `nbPages`. Son tarif vaut 1,5 si le livre a 300 pages ou moins, et 2,5 sinon. Son `toString()` ajoute ` · livre, N pages`. (1,5 pt)
4. Écris la classe `Dvd`, qui hérite de `Document` et ajoute `duree` (en minutes). Son tarif vaut 3, plus 1 si le DVD date de 2020 ou après. (1,5 pt)
5. Écris la classe `Mediatheque`, qui gère une `ArrayList<Document>`, avec : `boolean ajouter(Document d)`, qui refuse un document dont le titre existe déjà (sans tenir compte des majuscules) ; `Document chercher(String titre)`, qui renvoie null si le titre est absent ; `double recette()`, la somme des tarifs des documents empruntés. (2 pts)
6. Écris un `main` qui crée la médiathèque, ajoute trois documents et un doublon, emprunte deux documents (dont un deux fois) et affiche la recette. (1 pt)

## Idée 2 · Corrigé de la partie 1

**Question 1 (1 pt, 0,5 par différence).** Deux différences parmi : une classe abstraite peut avoir des **attributs d'instance** et des constructeurs, une interface n'a que des constantes (`public static final`) ; une classe n'**hérite que d'une seule** classe (abstraite ou non) mais peut **implémenter plusieurs** interfaces ; une classe abstraite peut contenir des méthodes concrètes de tout niveau de visibilité, alors que les méthodes d'une interface sont publiques (abstraites, ou `default` depuis Java 8).

**Question 2 (1,5 pt).** La **surcharge** : plusieurs méthodes de même nom dans une même classe, avec des **paramètres différents** (nombre ou types), choisies à la compilation. Exemple : `int somme(int a, int b)` et `double somme(double a, double b)`. La **redéfinition** : une classe fille réécrit une méthode héritée avec **la même signature**, et la version exécutée dépend du type réel de l'objet. Exemple : `toString()` réécrite dans `Point`. 0,5 pt par définition, 0,25 par exemple correct.

**Question 3 (1,5 pt).** L'encapsulation consiste à regrouper les données et les traitements dans l'objet et à **cacher l'état** derrière une interface de méthodes (0,5 pt). En Java : attributs `private` (0,5 pt), accès contrôlé par des méthodes `public`, accesseurs et modificateurs qui vérifient les valeurs (0,5 pt).

> [!prof] Une définition sans le « comment en Java » plafonne à la moitié des points. Le prof attend le mot-clé `private` **et** les méthodes d'accès.

## Idée 3 · Corrigé de la partie 2

Programme A :

```java
char c = 'b';
switch (c) {
    case 'a': System.out.print("A");
    case 'b': System.out.print("B");
    case 'c': System.out.print("C"); break;
    default: System.out.print("D");
}
System.out.println();
```

```sortie
BC
```

On entre au `case 'b'`, et sans `break` on **continue** dans le cas suivant jusqu'au premier `break`. Le `default` n'est pas exécuté.

Programme B :

```java
public class Main {
    public static void main(String[] args) {
        Ticket t1 = new Ticket();
        Ticket t2 = new Ticket(5);
        Ticket t3 = t1;
        t3.prix += 2;
        System.out.println(t1.prix + " " + t2.prix + " " + Ticket.nb);
    }
}
class Ticket {
    static int nb = 0;
    int prix;
    Ticket() { this(10); }
    Ticket(int p) { prix = p; nb++; }
}
```

```sortie
12 5 2
```

`this(10)` appelle l'autre constructeur, donc nb n'est augmenté qu'**une fois** par objet : deux objets, nb = 2. `t3 = t1` copie la référence : modifier t3.prix modifie t1.

Programme C :

```java
public class Main {
    public static void main(String[] args) {
        Forme[] t = { new Carre(2), new Cercle(1), new Carre(3) };
        double s = 0;
        for (Forme f : t) {
            s += f.aire();
            if (f instanceof Carre) System.out.print(f.nom() + " ");
        }
        System.out.println((int) s);
    }
}
abstract class Forme {
    abstract double aire();
    String nom() { return "forme"; }
}
class Carre extends Forme {
    double c;
    Carre(double c) { this.c = c; }
    double aire() { return c * c; }
    String nom() { return "carre" + (int) c; }
}
class Cercle extends Forme {
    double r;
    Cercle(double r) { this.r = r; }
    double aire() { return 3.14 * r * r; }
}
```

```sortie
carre2 carre3 16
```

Somme des aires : 4 + 3,14 + 9 = 16,14, et le cast `(int)` **tronque** : 16. Seuls les carrés affichent leur nom, avec leur propre version de `nom()`.

> [!retenir] Barème probable d'un « qu'affiche » : 1 point pour la sortie exacte, 1 point pour la justification (le `break` manquant, le `this(...)`, la liaison dynamique). Une sortie juste sans justification ne rapporte que la moitié.

## Idée 4 · Corrigé de la partie 3

```java
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        Mediatheque m = new Mediatheque();
        System.out.println(m.ajouter(new Livre("Le Petit Prince", 1943, 96)));
        System.out.println(m.ajouter(new Livre("Les Misérables", 1862, 1900)));
        System.out.println(m.ajouter(new Dvd("Dune", 2021, 155)));
        System.out.println(m.ajouter(new Livre("le petit prince", 2000, 120)));
        System.out.println(m.chercher("dune").emprunter());
        System.out.println(m.chercher("Dune").emprunter());
        System.out.println(m.chercher("Les Misérables").emprunter());
        System.out.println(m.chercher("Le Petit Prince"));
        System.out.println(m.chercher("Les Misérables"));
        System.out.println("Recette : " + m.recette());
    }
}

abstract class Document {
    private static int compteur = 0;
    private int code;
    private String titre;
    private int annee;
    private boolean emprunte;

    public Document(String titre, int annee) {
        compteur++;
        this.code = compteur;
        this.titre = titre;
        this.annee = annee;
        this.emprunte = false;
    }
    public String getTitre() { return titre; }
    public int getAnnee() { return annee; }
    public boolean isEmprunte() { return emprunte; }

    public abstract double tarif();

    public boolean emprunter() {
        if (emprunte) return false;
        emprunte = true;
        return true;
    }
    public void rendre() { emprunte = false; }

    public String toString() { return "[" + code + "] " + titre + " (" + annee + ")"; }
}

class Livre extends Document {
    private int nbPages;
    public Livre(String titre, int annee, int nbPages) {
        super(titre, annee);
        this.nbPages = nbPages;
    }
    public double tarif() { return nbPages <= 300 ? 1.5 : 2.5; }
    public String toString() { return super.toString() + " · livre, " + nbPages + " pages"; }
}

class Dvd extends Document {
    private int duree;
    public Dvd(String titre, int annee, int duree) {
        super(titre, annee);
        this.duree = duree;
    }
    public double tarif() {
        double t = 3;
        if (getAnnee() >= 2020) t = t + 1;
        return t;
    }
}

class Mediatheque {
    private ArrayList<Document> docs = new ArrayList<>();

    public Document chercher(String titre) {
        for (Document d : docs)
            if (d.getTitre().equalsIgnoreCase(titre)) return d;
        return null;
    }
    public boolean ajouter(Document d) {
        if (chercher(d.getTitre()) != null) return false;
        docs.add(d);
        return true;
    }
    public double recette() {
        double s = 0;
        for (Document d : docs)
            if (d.isEmprunte()) s += d.tarif();
        return s;
    }
}
```

```sortie
true
true
true
false
true
false
true
[1] Le Petit Prince (1943) · livre, 96 pages
[2] Les Misérables (1862) · livre, 1900 pages
Recette : 6.5
```

Ce qui rapporte les points, question par question :

| Question | Ce que le correcteur cherche | Points |
|---|---|---|
| 1 | `abstract class`, attributs `private`, compteur **`static`** incrémenté dans le constructeur, méthode `abstract double tarif();` sans corps, `toString` public | 3 |
| 2 | test de l'état avant de modifier, `return` dans tous les cas | 1 |
| 3 | `extends`, `super(titre, annee)` en **première ligne**, pas de redéclaration de titre, `super.toString()` | 1,5 |
| 4 | accès à l'année par `getAnnee()` (l'attribut est privé dans la mère) | 1,5 |
| 5 | `equalsIgnoreCase` (pas `==`), `return null` après la boucle, `chercher` réutilisée dans `ajouter`, somme sur les seuls documents empruntés | 2 |
| 6 | les appels montrent le doublon refusé et le double emprunt refusé | 1 |

> [!piege] Écrire `annee >= 2020` dans `Dvd` ne compile pas : l'attribut est **privé** dans `Document`, donc invisible dans la fille. Il faut l'accesseur, ou rendre l'attribut `protected`. Cette erreur coûte la question entière si tu ne la vois pas.

> [!astuce] Le compteur doit être **`static`** : sans ce mot, chaque document aurait son propre compteur à 1, et tous les codes vaudraient 1. C'est la ligne que le correcteur regarde en premier.

## Ce qui tombe à l'examen

```etapes Te noter honnêtement
Partie 1 :: Un point seulement si les deux différences ou les deux définitions sont justes et accompagnées du mot-clé Java.
Partie 2 :: La sortie exacte (espaces, retours à la ligne) et une justification par programme.
Partie 3 :: Retire la moitié des points d'une question si ton code ne compilerait pas : point-virgule manquant, return absent, attribut privé utilisé dans une fille.
Le bilan :: Moins de 10 : refais les chapitres 6 à 8d. Entre 10 et 15 : refais le chapitre 11 et les TD. Plus de 15 : tu es prêt, entraîne-toi seulement à écrire vite.
```

| Ta faiblesse | Chapitre à revoir |
|---|---|
| Partie 1 | 2 (concepts) et 8c (abstraites et interfaces) |
| Programme A | 4 (switch) |
| Programmes B et C | 8 (static), 8b (héritage), 11 (programmes pièges) |
| Partie 3, questions 1 à 4 | 7 (constructeurs, this), 8b et 8c |
| Partie 3, question 5 | 8d (ArrayList) |

## S'exercer

```exercice
? Dans le main du corrigé, on crée un quatrième livre (le doublon refusé). Quel code reçoit le document suivant créé ensuite ?
reponse: 5
indice: Le compteur avance dans le constructeur, pas dans ajouter.
= Le doublon est refusé par la médiathèque, mais **l'objet a bien été créé** avec `new`, donc le compteur est passé à 4. Le suivant reçoit **5**.
? Que vaudrait la recette si on rendait le DVD Dune ?
reponse: 2.5
= Il ne resterait que Les Misérables (1 900 pages, plus de 300) : **2.5**.
? Que vaut la recette si l'on emprunte aussi Le Petit Prince ?
reponse: 8.0
= Dune 4 (2021 ≥ 2020) + Les Misérables 2,5 + Le Petit Prince 1,5 (96 pages) = **8.0**.
```

## Flashcards

```cartes
Compteur automatique d'objets :: Un attribut private static int compteur, incrémenté dans le constructeur, et un attribut d'instance code = compteur.
Méthode abstraite :: abstract double tarif(); sans corps, dans une classe abstract ; chaque fille concrète doit l'écrire.
Attribut privé de la mère dans la fille :: Invisible : passer par un accesseur ou le déclarer protected.
Comparer deux titres sans tenir compte des majuscules :: a.equalsIgnoreCase(b), jamais ==.
Méthode chercher qui ne trouve rien :: return null après la boucle, pas dans un else à l'intérieur.
```

## QCM du chapitre

```qcm
? Dans `Livre`, que se passe-t-il si l'on oublie la ligne `super(titre, annee);` ?
- Titre et année valent null et 0, sans aucune erreur
+ Erreur de compilation : Document() n'existe pas
- Java appelle super(titre, annee) tout seul
- L'erreur n'apparaît qu'à l'exécution du main
= Sans appel explicite, Java insère super(), qui n'existe pas dans Document puisqu'on y a écrit un constructeur à deux paramètres.

? Pourquoi `Dvd` écrit `getAnnee()` au lieu de `annee` ?
- Parce que getAnnee() est plus rapide à exécuter
- Parce qu'annee est static
- Parce que tarif() est une méthode abstraite
+ annee est private dans Document
= private limite l'accès à la classe qui déclare l'attribut, filles comprises.

? On retire `static` devant `compteur`. Quel code reçoit le troisième document créé ?
+ 1
- 3
- 0
- Erreur de compilation
= Chaque objet aurait son propre compteur, parti de 0 et passé à 1 : tous les codes vaudraient 1.

? Programme B du sujet modifié : on écrit `Ticket() { prix = 10; nb++; }` et `Ticket(int p) { this(); prix = p; }`. Que vaut `Ticket.nb` après `new Ticket(); new Ticket(5);` ?
- 3
- 1
+ 2
- 0
= Chaque constructeur passe une seule fois par nb++ : 2.

? Programme A avec `char c = 'z';`. Qu'affiche-t-il ?
- `ABCD`
- Rien
- `C`
+ `D`
= Aucun case ne correspond : seul le default s'exécute.

? Programme A avec `char c = 'a';`. Qu'affiche-t-il ?
+ `ABC`
- `A`
- `ABCD`
- `AB`
= On continue de case en case jusqu'au break du case 'c'.

? Dans le programme C, on enlève `String nom()` de `Carre`. Qu'affiche alors la boucle pour les carrés ?
- `carre2 carre3`
- Erreur de compilation
+ `forme forme`
- `forme`
= Sans redéfinition, c'est la méthode héritée de Forme qui s'exécute, une fois par carré.

? Peut-on écrire `Forme f = new Forme();` dans le programme C ?
+ Non : Forme est abstraite
- Oui, car Forme a une méthode concrète
- Oui, si l'on ne l'ajoute pas au tableau
- Non : Forme n'a pas de constructeur
= Une classe abstraite ne s'instancie jamais, même si elle contient des méthodes concrètes.

? Quelle signature de `tarif()` dans `Livre` compile ?
+ `public double tarif()`
- `double tarif()` sans public
- `public int tarif()`
- `private double tarif()`
= Dans Document, tarif est public : la redéfinition ne peut pas réduire la visibilité, et le type de retour doit rester double.

? `chercher` écrite avec `if (d.getTitre() == titre) return d;`. Que renvoie `chercher("Dune")` si le titre a été lu au clavier ?
- Toujours le DVD
- Une exception
- Une erreur de compilation
+ Probablement null, même si le DVD existe
= == compare les références ; une chaîne lue au clavier est un autre objet que le littéral "Dune". Il faut equals ou equalsIgnoreCase.
```

## Pour viser 18+

```exercice Pour viser 18+
? Ajoute à `Mediatheque` une méthode `Document plusCher()` qui renvoie le document au tarif le plus élevé (null si la médiathèque est vide). Écris-la.
= `public Document plusCher() { Document max = null; for (Document d : docs) if (max == null || d.tarif() > max.tarif()) max = d; return max; }` Le test `max == null` traite le premier tour **et** la liste vide en une seule ligne. Grâce au polymorphisme, `d.tarif()` appelle la bonne version pour un livre comme pour un DVD : c'est exactement ce que le correcteur veut voir. Dans le main du corrigé, elle renvoie Dune (4).
? Le prof demande de rendre `Document` comparable par tarif pour trier la liste avec `Collections.sort`. Quelle ligne change dans l'en-tête de la classe, et quelle méthode faut-il écrire ?
= `abstract class Document implements Comparable<Document>`, puis `public int compareTo(Document autre) { return Double.compare(this.tarif(), autre.tarif()); }`. `Double.compare` évite de soustraire deux double, ce qui ne renvoie pas un int. Cette question dépasse le cours (interfaces génériques) : c'est le genre de bonus qui sépare un 16 d'un 19.
```
