---
id: heritage-interfaces
titre: Classes et héritage · extends, super, redéfinition, cast, interfaces, classes abstraites
seance: Chapitre 3
importance: 5
---

## Avant de commencer

Tu dois savoir écrire une classe avec un constructeur et `this` (chapitre 1) et savoir qu'un tableau d'objets contient des références (chapitre 2).

```exercice Vérifie ton prérequis
? `Point p = new Point(3, 4); Point q = p; q.x = 10;` Que vaut `p.x` ?
reponse: 10
= Un seul `new`, donc un seul objet : `p` et `q` désignent le même. `p.x` vaut **10**. Ce chapitre repose sur cette idée : une variable est une référence vers un objet.
```

## Comment aborder ce chapitre

> [!astuce] **Lis « extends » comme « est un ».** `class Chien extends Animal` : un chien **est un** animal. Tout ce qu'un animal sait faire, le chien le sait aussi, et il peut le faire **à sa manière** (redéfinition). Si la phrase « B est un A » sonne faux, l'héritage est mal choisi.

> [!piege] Le constructeur de la sous-classe doit appeler celui de la super-classe avec `super(...)`, et **en première ligne**. Si la super-classe n'a pas de constructeur sans paramètre et que tu oublies `super(...)`, le code ne compile pas. C'est la question 1 de chaque contrôle.

À la fin, tu sais écrire une sous-classe complète, prédire quelle méthode s'exécute, utiliser `instanceof` et un cast, et choisir entre interface et classe abstraite.

## Idée 1 · extends : la sous-classe reçoit tout ce qui n'est pas privé

```html
<svg viewBox="0 0 420 170" style="width:100%;max-width:500px;display:block;margin:10px auto" role="img" aria-label="Hiérarchie du cours : Animal a pour sous-classes Chien, Chat et Canari ; Chien a pour sous-classes Teckel, Labrador et Caniche">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="currentColor">
<rect x="170" y="8" width="80" height="26" rx="5" fill="none" stroke="#D9824F" stroke-width="3"/><text x="210" y="26" font-weight="700" fill="#D9824F">Animal</text>
<rect x="60" y="70" width="70" height="26" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="95" y="88">Chien</text>
<rect x="175" y="70" width="70" height="26" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="210" y="88">Chat</text>
<rect x="290" y="70" width="70" height="26" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="325" y="88">Canari</text>
<rect x="5" y="134" width="70" height="26" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="40" y="152">Teckel</text>
<rect x="85" y="134" width="74" height="26" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="122" y="152">Labrador</text>
<rect x="169" y="134" width="70" height="26" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="204" y="152">Caniche</text>
</g>
<g stroke="currentColor" stroke-width="2" fill="none"><path d="M95 70V52H325V70M210 52V34"/><path d="M95 96V116M40 134V116H204V134M122 116V134"/></g>
</svg>
```

```java nontest
class B extends A { ... }   // B hérite de A
```

Règles du cours :

- La sous-classe reçoit tous les **attributs et méthodes non privés** de sa super-classe.
- **Tout objet de la sous-classe est aussi un objet de la super-classe** (un Caniche est un Chien, donc un Animal).
- Une classe qui n'écrit pas `extends` hérite de **`Object`** (`java.lang`). C'est de là que viennent `toString()` et `equals()`.
- Une classe `final` ne peut pas être héritée.
- Java n'a **pas d'héritage multiple** de classes : un seul `extends`.

## Idée 2 · super : appeler la super-classe

`super(arguments)` appelle le **constructeur** de la super-classe. `super.methode()` appelle la **version de la super-classe** d'une méthode redéfinie.

Voici l'exemple du cours (hiérarchie des animaux), exécuté :

```java
public class Animaux {
    public static void main(String[] arg) {
        System.out.println("Utilisation d'un objet Canari");
        Canari titi = new Canari(3);
        titi.vieillit();
        titi.crie();
        System.out.println("Utilisation d'un objet Caniche");
        Caniche teddy = new Caniche(1);
        teddy.vieillit();
        teddy.crie();
    }
}

class Animal {
    boolean vivant;
    int age;
    Animal(int a) {
        age = a; vivant = true;
        System.out.println("Un animal de " + a + " an(s) vient d'être créé");
    }
    void vieillit() {
        ++age;
        System.out.println("C'est l'anniversaire de cet animal");
        System.out.println("Il a maintenant " + age + " an(s)");
    }
    void crie() { }
}

class Canari extends Animal {
    Canari(int a) { super(a); }
    void crie() { System.out.println("Le canari crie Cui Cui !"); }
}

class Chien extends Animal {
    Chien(int a) { super(a); }
    void crie() { System.out.println("Le chien crie Hab Hab !"); }
}

class Caniche extends Chien {
    Caniche(int a) { super(a); }
}
```

```sortie
Utilisation d'un objet Canari
Un animal de 3 an(s) vient d'être créé
C'est l'anniversaire de cet animal
Il a maintenant 4 an(s)
Le canari crie Cui Cui !
Utilisation d'un objet Caniche
Un animal de 1 an(s) vient d'être créé
C'est l'anniversaire de cet animal
Il a maintenant 2 an(s)
Le chien crie Hab Hab !
```

```etapes new Caniche(1), pas à pas
new Caniche(1) :: Le constructeur de Caniche commence par `super(1)` : il appelle celui de **Chien**.
Chien(1) :: Lui aussi commence par `super(1)` : on remonte jusqu'à **Animal**.
Animal(1) :: C'est lui qui range l'âge et affiche « Un animal de 1 an(s) vient d'être créé ».
teddy.vieillit() :: Caniche ne définit pas `vieillit` : on cherche dans Chien, puis dans **Animal**, qui la définit.
teddy.crie() :: Caniche ne définit pas `crie` : la version de **Chien** s'exécute, « Hab Hab ».
```

> [!retenir] Pour trouver la méthode exécutée, pars de la classe **de l'objet** (celle du `new`) et remonte la hiérarchie jusqu'à la première classe qui la définit.

> [!attention] La diapo fait dire au canari « Le **canard** crie Cui Cui ». Ce n'est qu'un lapsus, mais l'affichage attendu ne correspond pas à la classe. Les guillemets `″…″` de la diapo sont aussi à remplacer par des guillemets droits.

## Idée 3 · Masquage des attributs et redéfinition des méthodes

- Un attribut **masque** celui de la super-classe s'il a le même nom.
- Une méthode **redéfinit** celle de la super-classe si elle a même nom, mêmes types de paramètres et même type de retour.

La différence se voit quand on manipule un objet `B` à travers une variable de type `A` :

```java
public class Masque {
    public static void main(String[] arg) {
        A a;
        B b = new B();
        a = b;                 // permis : un B est aussi un A
        System.out.println("b.attr = " + b.attr);
        System.out.println("a.attr = " + a.attr);
        b.meth();
        a.meth();
    }
}

class A {
    int attr = 10;
    void meth() { System.out.println("je suis la méthode de A"); }
}

class B extends A {
    int attr = 20;
    void meth() { System.out.println("je suis la méthode de B"); }
}
```

```sortie
b.attr = 20
a.attr = 10
je suis la méthode de B
je suis la méthode de B
```

```grille Qui décide ?
#cols: Ce qu'on écrit | Décidé par | Résultat
a.attr | !le type de la variable (A) | 10
a.meth() | *la classe de l'objet (B) | méthode de B
```

> [!retenir] **Attribut : type de la variable. Méthode : classe de l'objet.** C'est le **polymorphisme** : la même ligne `a.meth()` exécute du code différent selon l'objet réellement désigné.

## Idée 4 · Cast : sur-casting et sous-casting

- **Sur-casting** (vers un type plus général) : automatique. `Animal x = new Chien(2);`
- **Sous-casting** (vers un type particulier) : il faut l'écrire, et il n'est valable que si l'objet **est vraiment** de ce type. On teste d'abord avec `instanceof`.

```java
public class Cast {
    public static void main(String[] args) {
        Vehicule[] parc = { new Voiture("Dacia", 5), new Camion("Volvo", 12.5) };
        for (Vehicule v : parc) {
            if (v instanceof Camion) {
                Camion c = (Camion) v;              // sous-casting
                System.out.println(c.marque + " : charge " + c.charge + " t");
            } else {
                System.out.println(v.marque + " : voiture");
            }
        }
        Vehicule w = parc[0];
        Camion erreur = (Camion) w;                 // w est une Voiture !
    }
}

class Vehicule { String marque; Vehicule(String m) { marque = m; } }
class Voiture extends Vehicule { int places; Voiture(String m, int p) { super(m); places = p; } }
class Camion extends Vehicule { double charge; Camion(String m, double c) { super(m); charge = c; } }
```

```sortie
Dacia : voiture
Volvo : charge 12.5 t
```

> [!piege] La dernière ligne **compile**, mais à l'exécution elle lève une `ClassCastException` (le message d'erreur part sur la sortie d'erreur, c'est pour ça qu'il n'apparaît pas ci-dessus). Règle : **jamais de sous-casting sans `instanceof` avant**. C'est exactement ce que fait la correction du TP 3 (volailles) avec `if (v instanceof Poulet) { p = (Poulet) v; ... }`.

## Idée 5 · Les interfaces

Une **interface** ne contient que des **prototypes de méthodes** (sans corps) et des **constantes** (`static final`). Une classe la réalise avec **`implements`** et doit définir **toutes** ses méthodes, en **`public`**.

```java
public class UtiliseInterface {
    public static void main(String[] arg) {
        AfficheTexte[] biens = { new Appartement(), new Maison() };
        for (AfficheTexte b : biens) b.affiche();
    }
}

interface AfficheTexte {
    void affiche();
}

class Appartement implements AfficheTexte {
    public void affiche() { System.out.println("Bel appartement"); }
}

class Maison implements AfficheTexte {
    public void affiche() { System.out.println("Maison n'est pas mal non plus"); }
}
```

```sortie
Bel appartement
Maison n'est pas mal non plus
```

> [!attention] La diapo (exemple 4) contient quatre erreurs qui empêchent la compilation : `interface AfficheTexte()` avec des parenthèses (une interface n'en a pas), `Class` avec une majuscule (c'est `class`), et deux fois `System.out.printn` au lieu de `println`. Le code ci-dessus est corrigé.

Propriétés :

- Une classe peut implémenter **plusieurs** interfaces : `class A extends B implements I, J`. C'est ce qui remplace l'héritage multiple.
- Une interface peut **hériter de plusieurs** interfaces.
- Si A implémente I, les sous-classes de A implémentent aussi I.
- Exemple que tu reverras au chapitre 6 : `ActionListener` est une interface avec une seule méthode, `actionPerformed`.

## Idée 6 · Les classes abstraites

Une méthode **abstraite** n'a que son prototype. Une classe qui en contient au moins une doit être déclarée **`abstract`**, et **ne peut pas être instanciée** : il faut l'étendre.

```java
public class EssaiFormes {
    public static void main(String[] arg) {
        Forme[] desFormes = new Forme[4];
        desFormes[0] = new Disque(2);
        desFormes[1] = new Disque(5);
        desFormes[2] = new Rectangle(2, 3);
        desFormes[3] = new Rectangle(5, 7);
        for (int i = 0; i < 4; i++) desFormes[i].affiche();
    }
}

abstract class Forme {
    abstract float perim();
    abstract float surf();
    abstract void affiche();
}

class Disque extends Forme {
    private int rayon;
    Disque(int rayon) { this.rayon = rayon; }
    float perim() { return (float) (2 * Math.PI * rayon); }
    float surf() { return (float) (Math.PI * rayon * rayon); }
    void affiche() {
        System.out.println("Disque de rayon " + rayon + " Perim : " + perim() + " Surf : " + surf());
    }
}

class Rectangle extends Forme {
    private int lon, larg;
    Rectangle(int lon, int larg) { this.lon = lon; this.larg = larg; }
    float perim() { return 2 * (lon + larg); }
    float surf() { return lon * larg; }
    void affiche() {
        System.out.println("Rectangle de long " + lon + " larg " + larg + " Perim : " + perim() + " Surf : " + surf());
    }
}
```

```sortie
Disque de rayon 2 Perim : 12.566371 Surf : 12.566371
Disque de rayon 5 Perim : 31.415926 Surf : 78.53982
Rectangle de long 2 larg 3 Perim : 10.0 Surf : 6.0
Rectangle de long 5 larg 7 Perim : 24.0 Surf : 35.0
```

> [!attention] Le code de la diapo ne compile pas : (1) `long` est un **mot clé** (le type entier 64 bits), on ne peut pas l'utiliser comme nom d'attribut, d'où `lon` ici ; (2) l'attribut est déclaré `lar` puis utilisé `larg` ; (3) `new Formes[4]` au lieu de `new Forme[4]`.

`new Forme()` est interdit, mais **`new Forme[4]`** est permis : on crée un tableau de **références** vers des formes, pas des formes. Chaque case reçoit ensuite un Disque ou un Rectangle, et `desFormes[i].affiche()` appelle la bonne version.

| | Interface | Classe abstraite |
|---|---|---|
| Mot clé côté fille | `implements` | `extends` |
| Combien par classe | plusieurs | une seule |
| Attributs | constantes seulement | attributs normaux permis |
| Méthodes avec corps | non (dans le cours) | oui, à côté des abstraites |
| Instanciable | non | non |

## Idée 7 · Le schéma des contrôles : une classe fille de Personne

Les trois contrôles (2019-2020, 2020-2021, 2022-2023) commencent par la même question : écrire une classe qui **hérite de `Personne`** et ajoute des attributs.

```java
public class TestCandidat {
    public static void main(String[] args) {
        Candidat c = new Candidat("Alami", "Sara", "IA1234");
        c.setDiplomes(new Diplome("Bac", "sciences mathématiques", 2018, 15.5),
                      new Diplome("TS", "développement informatique", 2020, 13.0));
        System.out.println(c);
    }
}

class Personne {
    private String nom, prenom, cin;
    Personne(String n, String p, String c) { nom = n; prenom = p; cin = c; }
    public String toString() { return "Nom : " + nom + " Prénom : " + prenom + " CIN : " + cin; }
}

class Diplome {
    private String type, specialite;
    private int annee;
    private double note;
    Diplome(String t, String s, int a, double n) { type = t; specialite = s; annee = a; note = n; }
    double getNote() { return note; }
    String getSpecialite() { return specialite; }
    public String toString() { return type + " (" + specialite + ", " + annee + ", " + note + ")"; }
}

class Candidat extends Personne {
    Diplome bac, tc;
    Candidat(String n, String p, String c) {
        super(n, p, c);          // en premier : les attributs privés de Personne
    }
    void setDiplomes(Diplome b, Diplome t) { bac = b; tc = t; }
    public String toString() {
        return super.toString() + "\n  Bac : " + bac + "\n  TS : " + tc;
    }
}
```

```sortie
Nom : Alami Prénom : Sara CIN : IA1234
  Bac : Bac (sciences mathématiques, 2018, 15.5)
  TS : TS (développement informatique, 2020, 13.0)
```

> [!retenir] Les attributs `nom`, `prenom`, `cin` sont **privés** dans `Personne` : `Candidat` ne peut pas les modifier directement. Elle passe par `super(n, p, c)` pour les initialiser et par `super.toString()` pour les afficher. L'énoncé liste à nouveau « nom, prénom, cin » dans la classe fille : il ne faut **pas** les redéclarer, ils sont hérités.

## Niveau examen · ce que fait vraiment Java quand il y a héritage

Les contrôles du Pr El Ayachi commencent **toujours** par une classe fille de `Personne`. Les points se gagnent sur trois mécanismes que beaucoup récitent sans les comprendre : l'ordre des constructeurs, la liaison dynamique, et la différence entre surcharge et redéfinition. Toutes les sorties ci-dessous viennent de l'exécution.

**1. L'ordre des constructeurs : de la racine vers la feuille.** Le constructeur de la fille appelle d'abord celui de la mère (explicitement avec `super(...)`, ou implicitement `super()` si on n'écrit rien).

```java
public class Main {
    public static void main(String[] args) {
        new C();
        System.out.println();
    }
}
class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { super(); System.out.print("C"); } }
```

```sortie
ABC
```

> [!piege] Si `Personne` n'a **qu'un** constructeur à trois paramètres, `Candidat(...) { }` sans `super(n, p, c)` **ne compile pas** : Java cherche `Personne()` qui n'existe pas. C'est l'erreur la plus fréquente de la question 1.

**2. Liaison dynamique : les méthodes d'instance suivent l'objet, le reste suit la variable.** Une méthode redéfinie est choisie selon la classe **réelle** de l'objet. Les méthodes `static` et les **attributs** sont choisis selon le type **déclaré** de la variable.

```java
public class Main {
    public static void main(String[] args) {
        A a = new B();
        a.m();
        a.s();
        System.out.println(a.x + " " + ((B) a).x);
    }
}
class A {
    int x = 1;
    void m() { System.out.print("A.m "); }
    static void s() { System.out.print("A.s "); }
}
class B extends A {
    int x = 2;
    void m() { System.out.print("B.m "); }
    static void s() { System.out.print("B.s "); }
}
```

```sortie
B.m A.s 1 2
```

**3. Surcharge : choisie à la compilation, d'après le type déclaré.** Deux méthodes de même nom avec des paramètres différents ne sont pas une redéfinition.

```java
public class Main {
    static void f(Object o) { System.out.print("Object "); }
    static void f(String s) { System.out.print("String "); }
    public static void main(String[] args) {
        Object o = "texte";
        f(o);
        f("texte");
        f((String) o);
        System.out.println();
    }
}
```

```sortie
Object String String 
```

**4. Attribut `static` et `equals`.** Un compteur `static` est partagé par tous les objets. Sans redéfinition, `equals` hérité d'`Object` compare les **références**, comme `==`.

```java
public class Main {
    public static void main(String[] args) {
        Personne p1 = new Personne("Alami");
        Personne p2 = new Personne("Alami");
        new Personne("Tazi");
        System.out.println(Personne.nb + " " + p1.equals(p2) + " " + (p1 == p2));
    }
}
class Personne {
    static int nb = 0;
    String nom;
    Personne(String n) { nom = n; nb++; }
}
```

```sortie
3 false false
```

Pour comparer deux personnes par leur CIN, on redéfinit `equals` :

```java
public class Main {
    public static void main(String[] args) {
        Personne p1 = new Personne("Alami", "IA1");
        Personne p2 = new Personne("Alami", "IA1");
        System.out.println(p1.equals(p2));
    }
}
class Personne {
    private String nom, cin;
    Personne(String n, String c) { nom = n; cin = c; }
    public boolean equals(Object o) {
        if (!(o instanceof Personne)) return false;
        Personne p = (Personne) o;
        return cin.equals(p.cin);
    }
}
```

```sortie
true
```

**5. Pour viser 18+ : la méthode redéfinie appelée depuis le constructeur de la mère.** Pendant le constructeur de `Mere`, l'objet est déjà une `Fille`, donc c'est `Fille.afficher()` qui s'exécute, mais les attributs de la fille ne sont pas encore initialisés (v vaut 0).

```java
public class Main {
    public static void main(String[] args) {
        Fille f = new Fille();
    }
}
class Mere {
    Mere() { afficher(); }
    void afficher() { System.out.println("Mère"); }
}
class Fille extends Mere {
    int v = 5;
    Fille() { super(); afficher(); }
    void afficher() { System.out.println("Fille v=" + v); }
}
```

```sortie
Fille v=0
Fille v=5
```

> [!retenir] Phrase type pour la copie : « La méthode appelée est déterminée à l'exécution selon la classe réelle de l'objet (liaison dynamique) ; la surcharge, elle, est résolue à la compilation selon le type déclaré des arguments. »

## Ce qui tombe à l'examen

> [!prof] C'est **la première question de chaque contrôle** (environ 3 points) : une classe qui hérite de `Personne` (`Candidat`, `CitoyenVac`, `Etudiant`), avec `super(...)`, une méthode `lire()` et `toString()`.

```etapes La classe fille de Personne en 5 minutes
En-tête :: `public class Candidat extends Personne`.
Attributs :: seulement les **nouveaux** (les attributs de Personne ne se redéclarent pas).
Constructeur :: `super(nom, prenom, cin);` en **première ligne**, puis les nouveaux attributs.
toString :: `return super.toString() + " " + note;` pour réutiliser l'affichage de Personne.
```

> [!retenir] `instanceof` puis cast : `if (p instanceof Candidat) { Candidat c = (Candidat) p; … }`. C'est le schéma du prof quand un tableau mélange plusieurs sous-classes.

> [!piege] Avec `A a = new B();`, la **méthode** appelée est celle de B (redéfinition), mais l'**attribut** lu est celui de A (masquage). Les deux tombent en QCM et en « qu'affiche ce programme ».

## S'exercer

```exercice Applique
? Avec les classes A et B de l'idée 3, on écrit `A x = new B(); System.out.println(x.attr);`. Qu'est-ce qui s'affiche ?
reponse: 10
= Pour un attribut, c'est le **type de la variable** qui décide : `x` est de type A, on lit **10**.

? Dans `EssaiFormes`, quel est le périmètre affiché pour `new Rectangle(4, 6)` ?
reponse: 20
= 2 × (4 + 6) = **20** (affiché `20.0` car la méthode renvoie un `float`).

? Combien de constructeurs s'exécutent lors de `new Caniche(1)` (sans compter `Object`) ?
reponse: 3
= Caniche, puis Chien (par `super`), puis Animal : **3**.

? Exemple 1 du cours : écris la classe `PointNom`, dérivée de `Point` (attributs publics x et y, constructeur `Point(int x, int y)`, méthode `affiche()`), avec un attribut `nom`, un constructeur et une méthode `affiche_info()`.
indice: Le constructeur commence par super(x, y). affiche_info peut réutiliser affiche().
= `class PointNom extends Point {`
`  String nom;`
`  PointNom(int x, int y, String nom) { super(x, y); this.nom = nom; }`
`  void affiche_info() { System.out.println("Point " + nom); affiche(); }`
`}`
`affiche()` est héritée de Point : on l'appelle directement.
```

## Flashcards

```cartes
Que reçoit une sous-classe ? :: Tous les attributs et méthodes non privés de sa super-classe.
Où doit se trouver super(...) ? :: En première instruction du constructeur de la sous-classe.
Attribut masqué : qui décide de la valeur lue ? :: Le type de la variable.
Méthode redéfinie : qui décide de la version exécutée ? :: La classe de l'objet (celle du new). C'est le polymorphisme.
Sous-casting sans risque ? :: Tester d'abord avec instanceof, puis caster : if (v instanceof Poulet) { Poulet p = (Poulet) v; }
Interface : contenu ? :: Des prototypes de méthodes et des constantes (static final). Réalisée avec implements, méthodes en public.
Classe abstraite : définition ? :: Classe déclarée abstract, contenant au moins une méthode abstraite ; on ne peut pas l'instancier.
De quelle classe hérite une classe sans extends ? :: Object (java.lang).
Peut-on écrire new Forme[4] si Forme est abstraite ? :: Oui : c'est un tableau de références, pas des objets Forme.
```

## QCM du chapitre

```qcm
? Quel mot clé déclare qu'une classe hérite d'une autre ?
- `implements`
+ `extends`
- `inherits`
= `class B extends A`. `implements` sert pour les interfaces.

? Que reçoit une sous-classe de sa super-classe ?
- Tout, y compris les membres privés accessibles directement
+ Les attributs et méthodes non privés
- Uniquement les méthodes publiques
= Les membres `private` existent dans l'objet mais ne sont pas accessibles directement dans la sous-classe.

? Dans un constructeur, où doit se placer `super(n, p, c)` ?
+ En première instruction
- En dernière instruction
- N'importe où dans le constructeur
= `super(...)` doit être la **première** instruction, sinon erreur de compilation.

? `A a = new B();` où B redéfinit `meth()`. Quelle version s'exécute avec `a.meth()` ?
- Celle de A, car a est de type A
+ Celle de B, car l'objet est un B
- Celle de Object, la classe mère de toutes
= Pour les méthodes, c'est la classe de l'**objet** qui compte : polymorphisme.

? Même situation, B masque l'attribut `attr` (10 dans A, 20 dans B). Que vaut `a.attr` ?
+ 10
- 20
- 30
= Pour les attributs, c'est le **type de la variable** (A) qui compte.

? Qu'arrive-t-il avec `Animal x = new Chat(); Chien c = (Chien) x;` ?
- Erreur de compilation sur la ligne du cast
+ Compilation correcte, `ClassCastException` à l'exécution
- Le chat est converti en chien sans erreur
= Le compilateur accepte (un Animal peut être un Chien), mais l'objet est un Chat : l'exécution échoue.

? Une classe qui implémente une interface doit…
- redéclarer les constantes de l'interface
+ définir toutes ses méthodes, en `public`
- appeler `super()` dans son constructeur
= Toutes les méthodes de l'interface doivent être définies et déclarées publiques.

? Combien d'interfaces une classe peut-elle implémenter ?
- Une seule
- Deux au maximum
+ Autant qu'on veut
= `class A implements I, J, K` est permis. Seul `extends` (classes) est limité à un.

? Laquelle de ces instructions est interdite si `Forme` est abstraite ?
- `Forme[] t = new Forme[4];`
+ `Forme f = new Forme();`
- `Forme f = new Disque(2);`
= On ne peut pas instancier une classe abstraite. Un tableau de références ou un objet d'une sous-classe concrète, oui.

? Pourquoi la classe `Rectangle` de la diapo ne compile-t-elle pas ?
- Parce qu'une classe abstraite ne peut pas avoir de sous-classe
+ Parce que `long` est un mot clé et ne peut pas servir de nom d'attribut
- Parce que `perim()` renvoie un `float`
= `long` est le type entier 64 bits. Il faut un autre nom (`lon`, `longueur`).

? Une classe déclarée `final`…
- ne peut pas être instanciée
+ ne peut pas être héritée
- ne peut contenir que des constantes
= `final class X` : aucune classe ne peut écrire `extends X`.

? Dans `Candidat extends Personne`, les attributs `nom`, `prenom`, `cin` (privés dans Personne) doivent-ils être redéclarés ?
- Oui, sinon un Candidat n'aurait ni nom ni prénom
+ Non, ils sont hérités et initialisés par `super(n, p, c)`
- Oui, mais en `public` pour que Candidat les voie
= Les redéclarer créerait des attributs **masquants** inutiles. On les initialise par `super`.

? `new C()` avec C extends B extends A, chaque constructeur affichant sa lettre. Sortie ?
+ `ABC`
- `CBA`
- `C`
- `AC`
= Chaque constructeur appelle d'abord celui de sa mère.

? `A a = new B(); a.m();` (m redéfinie dans B). Qu'affiche l'appel ?
- `A.m`
+ `B.m`
- `A.m B.m`
- `Erreur de compilation`
= Liaison dynamique : la classe réelle de l'objet décide.

? Même situation, mais `s()` est `static` dans A et dans B. `a.s()` affiche :
- `B.s`
- `A.s B.s`
+ `A.s`
- `Erreur à l'exécution`
= Une méthode static n'est pas redéfinie : le type déclaré A décide.

? `A a = new B();` avec `int x = 1` dans A et `int x = 2` dans B. Que vaut `a.x + " " + ((B) a).x` ?
- `2 2`
- `1 1`
- `2 1`
+ `1 2`
= Les attributs ne sont pas polymorphes : le type déclaré décide.

? `f(Object)` et `f(String)` existent. `Object o = "texte"; f(o);` affiche :
+ `Object`
- `String`
- `Erreur de compilation`
- `Object String`
= La surcharge se résout à la compilation, sur le type déclaré Object.

? Trois `new Personne(...)` avec un compteur `static int nb` incrémenté dans le constructeur. Que vaut `Personne.nb` ?
- `1`
+ `3`
- `0`
- `Erreur de compilation`
= Un attribut static est partagé par tous les objets.

? Deux `Personne` avec les mêmes nom et CIN, `equals` non redéfini. `p1.equals(p2)` vaut :
- `true`
- `Erreur de compilation`
+ `false`
- `null`
= equals hérité d'Object compare les références.

? `Personne` n'a qu'un constructeur `Personne(String n, String p, String c)`. On écrit `Candidat(String n, String p, String c) { nom = n; }` dans la fille. Que se passe-t-il ?
- Le candidat est créé sans prénom
- Erreur à l'exécution seulement
- Java appelle Personne(n, p, c) tout seul
+ Erreur de compilation : pas de constructeur Personne()
= Sans super(...) explicite, Java insère super(), qui n'existe pas. (Vérifié avec javac.)

? Le constructeur de Mere appelle `afficher()`, redéfinie dans Fille qui affiche `v` (initialisé à 5). Qu'affiche `new Fille()` (lignes séparées par /) ?
+ `Fille v=0 / Fille v=5`
- `Mère / Fille v=5`
- `Fille v=5 / Fille v=5`
- `Mère / Mère`
= La liaison dynamique joue déjà dans le constructeur de la mère, avant l'initialisation de v (qui vaut encore 0).
```

## Pour viser 18+

```exercice
? Avec `class A { int x = 1; int f() { return 10; } }` et `class B extends A { int x = 2; int f() { return 20; } }`, qu'affiche `A o = new B(); System.out.println(o.f() + o.x);` ?
indice: La méthode suit l'objet réel, l'attribut suit le type déclaré.
reponse: 21
= `o.f()` appelle la méthode de B (redéfinition) et renvoie 20 ; `o.x` lit l'attribut de A (masquage), qui vaut 1. Total : 21.
```
