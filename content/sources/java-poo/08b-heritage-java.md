---
id: heritage-java
titre: L'héritage en Java · extends, super, redéfinition, polymorphisme
seance: Cours du Pr Mouncif · parties 5 et 7.11–7.12
importance: 5
---

## Avant de commencer

Tu dois savoir écrire une classe avec des attributs privés et un constructeur qui utilise `this` (chapitres 6 et 7). Tu dois aussi connaître l'idée de l'héritage vue au chapitre 3 : une sous-classe **est une** sorte de sa super-classe.

```exercice Vérifie ton prérequis
? Dans un constructeur `Point(double x, double y)`, pourquoi écrit-on `this.x = x;` et pas `x = x;` ?
= Parce que le paramètre `x` **cache** l'attribut `x`. `x = x` recopie le paramètre dans lui-même et l'attribut reste à 0. `this.x` désigne l'attribut de l'objet courant. Dans ce chapitre, tu verras son cousin : `super`, qui désigne la partie héritée de l'objet.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « est un ».** Un Etudiant **est une** Personne, un PointCouleur **est un** Point. Si la phrase sonne juste, l'héritage est le bon outil. Si tu dis « a un » (une voiture **a un** moteur), c'est un objet membre, pas un héritage.

> [!piege] Croire que la sous-classe peut toucher directement aux attributs `private` de sa mère. Elle les **possède** (ils sont dans l'objet), mais elle **ne les voit pas**. Elle passe par `super(...)`, par les méthodes publiques, ou par des attributs `protected`.

À la fin, tu sais écrire une sous-classe avec `extends`, appeler le constructeur de la mère avec `super(...)`, redéfinir une méthode et réutiliser l'ancienne avec `super.methode()`, et expliquer pourquoi `Personne p = new Etudiant()` fonctionne.

## Idée 1 · Hériter, c'est réutiliser puis spécialiser

```html
<svg viewBox="0 0 440 210" style="width:100%;max-width:520px;display:block;margin:10px auto" role="img" aria-label="Diagramme de classes : Personne (Nom, Prenom, Age, afficher) est la super-classe. Etudiant (CNE, Filiere) et Employe (Fonction, Salaire) en héritent par une flèche à triangle vide.">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="150" y="8" width="140" height="72" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="220" y="26" text-anchor="middle" font-weight="700">Personne</text>
<line x1="150" y1="33" x2="290" y2="33" stroke="currentColor"/>
<text x="160" y="49">- Nom, Prenom : String</text><text x="160" y="64">- Age : int</text><text x="160" y="76" fill="#D9824F">+ afficher()</text>
<rect x="20" y="132" width="150" height="62" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="95" y="150" text-anchor="middle" font-weight="700">Etudiant</text><line x1="20" y1="156" x2="170" y2="156" stroke="currentColor"/>
<text x="30" y="172">- CNE : String</text><text x="30" y="187">- Filiere : String</text>
<rect x="270" y="132" width="150" height="62" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="345" y="150" text-anchor="middle" font-weight="700">Employe</text><line x1="270" y1="156" x2="420" y2="156" stroke="currentColor"/>
<text x="280" y="172">- Fonction : String</text><text x="280" y="187">- Salaire : double</text>
<line x1="95" y1="132" x2="200" y2="88" stroke="#D9824F" stroke-width="2"/><line x1="345" y1="132" x2="240" y2="88" stroke="#D9824F" stroke-width="2"/>
<polygon points="220,80 207,92 199,84" fill="none" stroke="#D9824F" stroke-width="2"/>
<polygon points="220,80 241,84 233,92" fill="none" stroke="#D9824F" stroke-width="2"/>
<text x="220" y="118" text-anchor="middle" fill="#D9824F" font-weight="700">extends</text>
</g>
</svg>
```

Le prof donne **trois intérêts** de l'héritage :

| Intérêt | Ce que ça veut dire | Exemple |
|---|---|---|
| Réutilisation | on ne réécrit pas ce qui existe | Etudiant récupère Nom, Prenom, Age |
| Spécialisation (enrichissement) | on **ajoute** des attributs ou des méthodes | Etudiant ajoute CNE et Filiere |
| Redéfinition | on **change** le comportement d'une méthode héritée | Etudiant réécrit `identifier()` |

Lire le diagramme dans les deux sens : de bas en haut, c'est la **généralisation** (abstraction) ; de haut en bas, la **spécialisation** (raffinement).

> [!retenir] En Java, l'héritage est **simple** : une classe a **une seule** super-classe (`extends` suivi d'un seul nom). Le C++ permet l'héritage multiple ; Java le remplace par les interfaces (chapitre suivant).

## Idée 2 · extends et super(...) : construire d'abord la partie mère

Exemple du cours (partie 7.11) : un `PointCouleur` est un `Point` avec une couleur.

```java
class Point {
    private double x, y;
    public Point(double x, double y) { this.x = x; this.y = y; }
    public void afficher() { System.out.println("Point (" + x + ", " + y + ")"); }
}

class PointCouleur extends Point {
    private String couleur;
    public PointCouleur(double x, double y, String c) {
        super(x, y);          // 1. on construit la partie Point
        couleur = c;          // 2. puis on remplit ce qui est propre au PointCouleur
    }
    public void afficher() {
        super.afficher();     // on réutilise l'affichage de Point
        System.out.println("Couleur : " + couleur);
    }
}
```

```java
PointCouleur pc = new PointCouleur(2, 5, "rouge");
pc.afficher();
```

```sortie
Point (2.0, 5.0)
Couleur : rouge
```

```etapes Ce qui se passe à new PointCouleur(2, 5, "rouge")
Réservation :: Java crée un seul objet qui contient x, y (hérités) et couleur.
super(2, 5) :: Le constructeur de Point s'exécute en premier et range 2 et 5 dans x et y. PointCouleur ne pourrait pas le faire lui-même : x et y sont private dans Point.
couleur = "rouge" :: Puis la fin du constructeur de PointCouleur s'exécute.
pc.afficher() :: Java appelle la version de PointCouleur, qui commence par super.afficher() (version de Point), puis affiche la couleur.
```

> [!piege] `super(...)` doit être la **première instruction** du constructeur. Si tu ne l'écris pas, Java ajoute tout seul `super()` sans argument. Et si la mère n'a **pas** de constructeur sans argument (c'est le cas de Point), le code **ne compile pas** : « constructor Point in class Point cannot be applied to given types ».

> [!attention] Sur la diapo 7.11, il manque un point-virgule après `private String Couleur`, et les noms d'attributs commencent par une majuscule (`Couleur`, `Nom`). Ça compile une fois le `;` ajouté, mais la convention Java veut une minuscule : `couleur`, `nom`.

## Idée 3 · Surcharge ou redéfinition : même classe ou classe fille ?

Le cours range les deux dans le « polymorphisme de méthodes ». La différence tient en une question : **où** se trouve la deuxième version ?

| | Surcharge (overloading) | Redéfinition (overriding) |
|---|---|---|
| Où ? | dans la **même** classe | dans la **sous-classe** |
| Signature | **différente** (autres paramètres) | **identique** |
| Choix de la version | à la compilation, selon les arguments | à l'exécution, selon l'objet réel |
| Exemple du cours | `initialiser(n, p)` et `initialiser(n, p, a)` | `identifier()` dans Personne puis dans Etudiant |

```java
class Personne {
    protected String nom, prenom;
    protected int age;
    public void initialiser(String n, String p) { nom = n; prenom = p; }
    public void initialiser(String n, String p, int a) { nom = n; prenom = p; age = a; }
    public void identifier() { System.out.println("Je suis un objet de type personne"); }
}

class Etudiant extends Personne {
    private String cne;
    @Override
    public void identifier() { System.out.println("Je suis un objet de type etudiant"); }
}
```

```java
Personne p = new Personne();
p.initialiser("Nasser", "Ahmed", 23);     // surcharge : version à 3 paramètres
p.identifier();
Etudiant e = new Etudiant();
e.initialiser("Jalal", "Ali");            // méthode héritée de Personne
e.identifier();                           // version redéfinie
System.out.println(e.nom);
```

```sortie
Je suis un objet de type personne
Je suis un objet de type etudiant
Jalal
```

> [!retenir] Mets `@Override` au-dessus de chaque redéfinition. Si tu te trompes de signature (`identifer()`, ou un paramètre en trop), le compilateur te prévient au lieu de créer en silence une nouvelle méthode.

> [!attention] Dans l'exemple de surcharge du cours, la classe déclare `Age` mais la méthode écrit `age = a` : Java distingue majuscules et minuscules, ce code ne compile pas. Ici on a tout écrit en minuscules.

`protected` : l'attribut reste caché du reste du programme, mais les **sous-classes** (et les classes du même paquetage) y accèdent. C'est ce que fait l'exercice de la bibliothèque du cours (`protected String titre`).

| Modificateur | La classe | Le paquetage | Les sous-classes | Partout |
|---|---|---|---|---|
| `private` | oui | non | non | non |
| (rien) | oui | oui | non (hors paquetage) | non |
| `protected` | oui | oui | oui | non |
| `public` | oui | oui | oui | oui |

## Idée 4 · Polymorphisme d'objets : une référence mère, un objet fille

Le cours : un objet d'une classe C qui hérite de B, qui hérite de A, est **à la fois** de type C, B et A. On peut donc ranger un Etudiant dans une variable Personne.

```flux Ce que voit Java pour Personne p = new Etudiant()
Type déclaré : Personne (ce qu'on a le droit d'appeler) -> Objet réel : Etudiant (la version qui s'exécute)
```

```java
Personne[] groupe = { new Personne(), new Etudiant(), new Personne() };
for (Personne x : groupe) {
    x.identifier();
}
System.out.println(groupe[1] instanceof Personne);
System.out.println(groupe[0] instanceof Etudiant);
```

```sortie
Je suis un objet de type personne
Je suis un objet de type etudiant
Je suis un objet de type personne
true
false
```

La même ligne `x.identifier()` donne deux résultats : Java regarde **l'objet réel** au moment de l'exécution (liaison dynamique). C'est tout l'intérêt : une seule boucle traite toutes les sortes de personnes.

> [!piege] Le sens inverse est interdit : `Etudiant e = new Personne();` ne compile pas. Une Personne n'est pas forcément un Etudiant. Et avec `Personne p = new Etudiant();`, tu ne peux appeler que les méthodes **connues de Personne** : une méthode propre à Etudiant demande un transtypage `((Etudiant) p).methode()`.

## Idée 5 · L'exercice du cours : la bibliothèque

Énoncé (exercice d'application 2) : une classe `Livre` (titre, auteur, année, compteur statique du nombre de livres) et une sous-classe `LivreNumerique` qui ajoute la taille du fichier. Le corrigé, compilé et exécuté :

```java
import java.util.ArrayList;

class Livre {
    protected String titre, auteur;
    protected int anneePublication;
    private static int nombreTotalLivres = 0;

    public Livre(String titre, String auteur, int anneePublication) {
        this.titre = titre;
        this.auteur = auteur;
        this.anneePublication = anneePublication;
        nombreTotalLivres++;
    }
    public static int getNombreTotalLivres() { return nombreTotalLivres; }
    public void afficherDetails() {
        System.out.println("Livre: " + titre + " | Auteur: " + auteur + " | Année: " + anneePublication);
    }
}

class LivreNumerique extends Livre {
    private double tailleFichier;
    public LivreNumerique(String titre, String auteur, int annee, double tailleFichier) {
        super(titre, auteur, annee);
        this.tailleFichier = tailleFichier;
    }
    @Override
    public void afficherDetails() {
        super.afficherDetails();
        System.out.println("Type: Livre Numérique | Taille du fichier: " + tailleFichier + " Mo");
    }
}

public class Bibliotheque {
    public static void main(String[] args) {
        ArrayList<Livre> livres = new ArrayList<Livre>();
        livres.add(new Livre("Les Misérables", "Victor Hugo", 1862));
        livres.add(new LivreNumerique("Apprendre Java", "John Doe", 2022, 5.6));
        livres.add(new Livre("L'Étranger", "Albert Camus", 1942));
        for (Livre lv : livres) lv.afficherDetails();
        System.out.println("Nombre total de livres : " + Livre.getNombreTotalLivres());
    }
}
```

```sortie
Livre: Les Misérables | Auteur: Victor Hugo | Année: 1862
Livre: Apprendre Java | Auteur: John Doe | Année: 2022
Type: Livre Numérique | Taille du fichier: 5.6 Mo
Livre: L'Étranger | Auteur: Albert Camus | Année: 1942
Nombre total de livres : 3
```

> [!retenir] Le compteur vaut 3 et non 4 : `super(...)` dans LivreNumerique passe par le constructeur de Livre, qui incrémente **une seule fois** par objet créé.

> [!attention] Deux erreurs dans le corrigé de la diapo. Le commentaire dit « **Surcharge** de la méthode afficherDetails() » : c'est une **redéfinition** (même signature, dans la sous-classe). Et `Import java.util.ArrayList;` avec un I majuscule ne compile pas : le mot-clé est `import`.

## Niveau examen · ordre des constructeurs et méthode réellement appelée

### L'ordre d'exécution des constructeurs

```java
public class Main {
    static class A { A() { System.out.print("A "); } A(int x) { System.out.print("A" + x + " "); } }
    static class B extends A { B() { System.out.print("B "); } B(int x) { super(x); System.out.print("B" + x + " "); } }
    static class C extends B { C() { super(2); System.out.print("C "); } }
    public static void main(String[] args) {
        new C(); System.out.println();
        new B(); System.out.println();
    }
}
```

```sortie
A2 B2 C 
A B 
```

```etapes Dérouler new C()
C() :: sa première instruction est super(2) : on monte dans B(int).
B(int) :: sa première instruction est super(x) : on monte dans A(int), qui affiche A2.
Redescente :: B(int) affiche B2, puis C() affiche C.
new B() :: B() n'appelle personne explicitement : Java insère super(), donc A() s'affiche avant B.
```

> [!piege] Si la mère n'a **pas** de constructeur sans paramètre, une fille dont le constructeur n'appelle pas `super(...)` explicitement **ne compile pas** : le `super()` inséré automatiquement ne trouve rien.

### Le type de la référence décide ce qui compile, le type de l'objet décide ce qui s'exécute

```java
public class Main {
    static class Animal {
        String nom = "animal";
        String cri() { return "..."; }
        static String type() { return "Animal"; }
    }
    static class Chien extends Animal {
        String nom = "chien";
        @Override String cri() { return "Ouaf"; }
        static String type() { return "Chien"; }
        String rapporter() { return "balle"; }
    }
    public static void main(String[] args) {
        Animal a = new Chien();
        System.out.println(a.cri() + " " + a.nom + " " + a.type());
        System.out.println(((Chien) a).rapporter() + " " + ((Chien) a).nom);
        System.out.println((a instanceof Chien) + " " + (a instanceof Animal));
    }
}
```

```sortie
Ouaf animal Animal
balle chien
true true
```

| Élément | Ce qui décide |
|---|---|
| méthode d'instance **redéfinie** | le type de l'**objet** (liaison dynamique) : Ouaf |
| attribut | le type de la **référence** : animal |
| méthode **static** | le type de la référence : Animal |
| ce qui compile (`a.rapporter()` ?) | le type de la référence : non, il faut un cast |

```java
Object o = "texte";
try {
    Integer i = (Integer) o;
} catch (ClassCastException e) {
    System.out.println("ClassCastException");
}
```

```sortie
ClassCastException
```

Un cast vers un type qui n'est pas celui de l'objet compile mais lève `ClassCastException` à l'exécution. Teste avec `instanceof` avant.

### Redéfinir : les règles exactes

| Règle | Exemple |
|---|---|
| même nom, mêmes paramètres | `String cri()` |
| type de retour identique (ou sous-type) | |
| visibilité égale ou plus large | protected → public : oui ; public → private : non |
| pas sur une méthode `final` ou `private` | |
| `super.cri()` appelle la version de la mère | |

## Ce qui tombe à l'examen

**Quasi sûr :** une hiérarchie à écrire (l'exercice de la bibliothèque : `Document`, `Livre`, `Revue`), avec `extends`, `super(...)` et une méthode redéfinie, puis une question « qu'affiche ce code ? » sur le polymorphisme.

```etapes Écrire une classe fille sans perdre de points
extends :: `class Livre extends Document`.
Attributs propres seulement :: ne recopie pas les attributs de la mère.
Constructeur :: première ligne `super(titre, annee);`, puis les attributs propres.
Redéfinition :: `@Override public String toString() { return super.toString() + " auteur : " + auteur; }` On réutilise la mère avec `super.`.
```

> [!astuce] **Prédire un affichage polymorphe en 2 questions :** 1) Le compilateur accepte-t-il l'appel ? Regarde le type de la **variable**. 2) Quelle version s'exécute ? Regarde le type de l'**objet** (ce qui suit `new`). Variable pour compiler, objet pour exécuter.

> [!retenir] **L'ordre des constructeurs :** de la mère vers la fille, toujours. Avec `C extends B extends A`, `new C()` exécute A, puis B, puis C. Si la mère n'a pas de constructeur sans paramètre, la fille **doit** appeler `super(...)` explicitement, sinon le code ne compile pas.

**Erreurs qui coûtent des points :** mettre `super(...)` ailleurs qu'en première ligne, réécrire les attributs de la mère, accéder à un attribut `private` de la mère depuis la fille (utiliser `protected` ou un getter).

## S'exercer

```exercice Héritage en Java
? Écris l'en-tête de la classe `Employe`, qui hérite de `Personne`.
= `public class Employe extends Personne { ... }`

? La classe Point n'a qu'un constructeur `Point(double x, double y)`. On écrit dans PointCouleur : `public PointCouleur(String c) { couleur = c; }`. Que se passe-t-il ?
indice: Que rajoute Java quand on n'écrit pas super(...) ?
= Erreur de compilation. Java ajoute `super();` en première ligne, mais Point n'a pas de constructeur sans argument. Il faut écrire par exemple `super(0, 0);` en premier.

? Dans une classe, `void calculer(int a)` et `void calculer(double a)`. Surcharge ou redéfinition ?
= **Surcharge** : même classe, paramètres différents.

? On crée 2 `Livre` et 3 `LivreNumerique`. Que renvoie `Livre.getNombreTotalLivres()` ?
reponse: 5
= Chaque création passe une fois par le constructeur de Livre (directement ou via `super`). 2 + 3 = 5.

? `Personne p = new Etudiant(); p.identifier();` affiche quel message ?
= « Je suis un objet de type etudiant ». C'est l'objet réel (Etudiant) qui décide de la version exécutée.

? Pourquoi `Etudiant e = new Personne();` est-il refusé ?
= Une Personne n'est pas forcément un Etudiant : elle n'a ni CNE ni filière. On peut ranger une fille dans une référence mère, jamais l'inverse sans transtypage (et le transtypage échouerait ici à l'exécution).
```

## Flashcards

```cartes
Mot-clé Java pour hériter :: extends (une seule super-classe : héritage simple).
Trois intérêts de l'héritage (cours) :: Réutilisation, spécialisation (enrichissement), redéfinition.
super(...) :: Appelle le constructeur de la super-classe. Toujours en première ligne du constructeur.
super.methode() :: Appelle la version de la super-classe d'une méthode redéfinie.
Surcharge :: Même classe, même nom, paramètres différents. Choisie à la compilation.
Redéfinition :: Sous-classe, même signature, nouveau code. Choisie à l'exécution selon l'objet réel.
@Override :: Demande au compilateur de vérifier qu'on redéfinit bien une méthode existante.
protected :: Visible dans la classe, le paquetage et les sous-classes.
Polymorphisme d'objets :: Un objet de C (fille de B, fille de A) est aussi de type B et A : Personne p = new Etudiant() est permis.
Généralisation / spécialisation :: Vers le haut : abstraction (généraliser). Vers le bas : raffinement (spécialiser). Relation « est un ».
```

## QCM du chapitre

```qcm
? Quel mot-clé indique qu'une classe hérite d'une autre en Java ?
- implements
+ extends
- inherits
- super
= `class Etudiant extends Personne`. `implements` sert aux interfaces.

? Combien de super-classes une classe Java peut-elle avoir ?
+ Une seule
- Deux au maximum
- Autant qu'on veut
= L'héritage est simple en Java. L'héritage multiple existe en C++.

? Où doit se trouver l'appel `super(x, y)` dans le constructeur de la sous-classe ?
- N'importe où
- À la fin
+ En première instruction
= Sinon le code ne compile pas.

? Point n'a qu'un constructeur `Point(double, double)`. Le constructeur de PointCouleur n'appelle pas `super(...)`. Résultat ?
- x et y valent 0
+ Erreur de compilation
- Erreur seulement à l'exécution
= Java insère `super()`, qui n'existe pas dans Point.

? Deux méthodes `initialiser` dans la même classe, avec 2 puis 3 paramètres :
+ C'est une surcharge
- C'est une redéfinition
- C'est interdit
= Même classe, signatures différentes.

? Etudiant réécrit `identifier()` avec exactement la même signature que Personne :
- C'est une surcharge
+ C'est une redéfinition
- C'est une erreur
= Sous-classe + même signature = redéfinition (overriding).

? Que fait `super.afficher()` dans `PointCouleur.afficher()` ?
- Appelle afficher() de PointCouleur en boucle
+ Exécute la version de Point
- Affiche la super-classe
= Elle réutilise le code de la mère avant d'ajouter la couleur.

? Un attribut `private` de Personne, dans Etudiant :
- est absent de l'objet Etudiant
+ existe dans l'objet mais n'est pas accessible directement
- est accessible comme s'il était public
= L'objet le contient, mais seul le code de Personne peut le lire ou l'écrire.

? Quel modificateur rend un attribut visible dans les sous-classes mais pas partout ?
- private
+ protected
- public
- static
= `protected`, utilisé dans l'exercice de la bibliothèque.

? `Personne p = new Etudiant(); p.identifier();` exécute :
- toujours la version de Personne
+ la version d'Etudiant
- une erreur de compilation
= Liaison dynamique : l'objet réel décide.

? Laquelle de ces lignes ne compile pas ?
- `Personne p = new Etudiant();`
+ `Etudiant e = new Personne();`
- `Personne p = new Personne();`
= Une Personne n'est pas forcément un Etudiant.

? Dans le corrigé du cours, `afficherDetails()` de LivreNumerique est commentée « surcharge ». C'est en réalité :
- une surcharge, le commentaire est juste
+ une redéfinition
- une méthode statique
= Même signature dans la sous-classe : redéfinition.

? Avec les classes A, B, C ci-dessus, qu'affiche `new C();` ?
- C B2 A2
+ A2 B2 C
- A B C
- A A2 B2 C
= Le constructeur de la mère s'exécute toujours en premier : A2, puis B2, puis C.

? Mêmes classes : qu'affiche `new B();` ?
- B
- B A
- A B2
+ A B
= B() n'appelle pas super explicitement : Java insère super(), donc A() s'affiche d'abord.

? La mère n'a qu'un constructeur `A(int x)`. La fille écrit `B() { }`. Résultat :
- B est créé normalement, avec x = 0
+ Erreur de compilation : A() n'existe pas
- Le constructeur de A est ignoré
- Erreur seulement à l'exécution
= Il faut écrire `B() { super(0); }` ou ajouter A() dans la mère.

? `Animal a = new Chien();` Chien redéfinit cri(). `a.cri()` exécute :
- La version d'Animal
+ La version de Chien
- Celle de la classe Object
- Rien, car le code ne compile pas
= Liaison dynamique : c'est le type réel de l'objet qui décide.

? Animal et Chien déclarent chacun un attribut `nom` ("animal" et "chien"). `Animal a = new Chien(); a.nom` vaut :
+ `"animal"`
- `"chien"`
- `null`
- Une erreur de compilation
= Les attributs ne sont pas redéfinis mais masqués : c'est le type de la référence qui décide.

? `Animal a = new Chien();` Seul Chien a la méthode `rapporter()`. `a.rapporter()` :
- Appelle la méthode de Chien
- Lève une ClassCastException
- Renvoie null
+ Ne compile pas sans cast
= Le compilateur ne regarde que le type de la référence (Animal). Il faut `((Chien) a).rapporter()`.

? `Object o = "texte"; Integer i = (Integer) o;` :
+ Compile, puis lève une exception
- Ne compile pas du tout
- i vaut 0 après conversion
- i vaut null après le cast
= Le cast est accepté par le compilateur (Integer est un Object) mais l'objet réel est une String.

? Une méthode `public` de la mère est redéfinie en `protected` dans la fille :
- C'est autorisé sans restriction
+ Erreur de compilation
- La méthode devient privée
- Erreur seulement à l'exécution
= Une redéfinition garde une visibilité égale ou plus large.

? Comment appeler, depuis la fille, la version de la mère d'une méthode redéfinie `afficher()` ?
- `this.afficher()`
- `Mere.afficher()`
- `super().afficher()`
+ `super.afficher()`
= `super()` (avec parenthèses seules) appelle le constructeur ; `super.methode()` appelle la méthode de la mère.

? Quelle méthode ne peut pas être redéfinie ?
- Une méthode `public`
+ Une méthode `final`
- Une méthode `protected`
- Une méthode qui renvoie void
= final interdit la redéfinition ; une méthode private n'est pas visible et ne se redéfinit pas non plus.

? Combien de classes mères directes peut avoir une classe Java ?
- Deux
+ Une seule
- Autant qu'on veut
- Trois au maximum
= Pas d'héritage multiple de classes. Une classe peut en revanche implémenter plusieurs interfaces. Sans extends, la mère est Object.
```

## Pour viser 18+

```exercice Pour viser 18+
? `class A { A() { System.out.print("A"); } }`, `class B extends A { B() { System.out.print("B"); } }`, `class C extends B { C() { System.out.print("C"); } }`. Qu'affiche `new C();` ?
reponse: ABC
= **ABC**. Chaque constructeur appelle d'abord (implicitement) `super()` : on construit la partie A, puis B, puis C. Vérifié par exécution.
? `A x = new B();` où B redéfinit `salut()` pour afficher « b » (A affiche « a »). Qu'affiche `x.salut();` ?
reponse: b
= **b**. La variable est de type A, mais l'objet est un B : c'est la version de B qui s'exécute. C'est la liaison dynamique.
```
