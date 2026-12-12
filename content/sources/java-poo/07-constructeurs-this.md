---
id: constructeurs-this
titre: Constructeurs, this, getters et setters
seance: Séance 4 · TD 3
importance: 5
---

## Avant de commencer

Tu dois savoir créer un objet avec `new` et pourquoi les attributs sont `private` (chapitre 6).

```exercice Vérifie ton prérequis
? Dans le chapitre 6, il fallait deux lignes pour obtenir un point utilisable : `p = new Point();` puis `p.initialiser(1, 2);`. Quel risque y a-t-il à séparer les deux ?
= On peut **oublier** la seconde ligne : l'objet existe alors avec un état non voulu. Le constructeur règle ce problème : il crée **et** initialise en une seule instruction.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « acte de naissance ».** Le constructeur est la méthode qui s'exécute à la naissance de l'objet, une seule fois, au moment du `new`. Son rôle : que l'objet naisse déjà dans un état correct.

> [!piege] Écrire `void` devant un constructeur. Un constructeur n'a **aucun type de retour, même pas `void`**. Avec `void`, Java y voit une méthode ordinaire qui porte le nom de la classe, et ton « constructeur » n'est jamais appelé.

À la fin, tu sais écrire un ou plusieurs constructeurs, utiliser `this`, et protéger tes attributs avec des getters et des setters.

## Idée 1 · Le constructeur : même nom que la classe, pas de type de retour

**Constructeur.** Une méthode qui porte le **même nom que sa classe**, **sans type de retour, même pas `void`**. Il **crée les objets et initialise les attributs**.

```java
class Point {
    private double x, y;

    public Point(double x, double y) {
        this.x = x;
        this.y = y;
        System.out.println("Je suis le constructeur avec parametres");
    }

    public void afficher() { System.out.println("[" + this.x + ", " + this.y + "]"); }
}

public class TestC {
    public static void main(String[] args) {
        Point a = new Point(3, 4);
        a.afficher();
    }
}
```

```sortie
Je suis le constructeur avec parametres
[3.0, 4.0]
```

```etapes Ce que fait new Point(3, 4)
1. Allocation :: `new` réserve la mémoire pour un objet Point.
2. Appel du constructeur :: Java cherche un constructeur qui accepte deux `double`, et l'exécute avec x = 3 et y = 4.
3. Initialisation :: `this.x = x; this.y = y;` range 3 et 4 dans les attributs de l'objet.
4. Référence :: `new` renvoie la référence de l'objet, qui est rangée dans `a`.
```

| Règle | Détail |
|---|---|
| Nom | Le même que la classe |
| Type de retour | Aucun, même pas `void` |
| Rôle | Créer l'objet et initialiser ses attributs |
| Surcharge | Possible : dans la même classe, on peut définir **plusieurs** constructeurs |
| Aucun constructeur écrit ? | Le compilateur crée un **constructeur par défaut**, sans paramètres |

## Idée 2 · this : la référence sur l'objet courant

**`this`** est une **référence sur l'objet courant** : celui sur lequel la méthode est en train de s'exécuter.

```html
<svg viewBox="0 0 360 100" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="this.x désigne l'attribut de l'objet, x seul désigne le paramètre">
<g font-family="monospace" font-size="13" fill="currentColor">
<text x="96" y="50">this.x  =  x ;</text>
</g>
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<text x="110" y="20" fill="#D9824F" font-weight="700">l'attribut de l'objet</text>
<text x="230" y="86">le paramètre reçu</text>
</g>
<path d="M118 26v10" stroke="#D9824F" stroke-width="2.5"/><path d="M192 56v16" stroke="currentColor" stroke-width="2"/>
</svg>
```

Quand le paramètre porte **le même nom** que l'attribut, `this` est indispensable pour les distinguer. Sans lui :

```java
class Q {
    private double x;
    public void setX(double x) { x = x; }      // le paramètre s'affecte à lui-même !
    public double getX() { return x; }
}
```

Après `q.setX(5)`, `q.getX()` renvoie :

```sortie
0.0
```

L'attribut n'a **jamais été modifié** : `x = x` recopie le paramètre dans lui-même. Aucune erreur, aucun avertissement, juste un résultat faux.

> [!retenir] `this.x` = l'attribut de **l'objet courant**. `x` seul = le **paramètre** (s'il existe un paramètre de ce nom).

## Idée 3 · Plusieurs constructeurs, et le constructeur par défaut

Un constructeur **peut être surchargé** : même nom, paramètres différents.

```java
class Point {
    private double x, y;

    public Point() {                     // sans paramètre
        this(0, 0);                      // appelle l'autre constructeur
        System.out.println("Constructeur sans parametre");
    }

    public Point(double x, double y) {   // avec paramètres
        this.x = x;
        this.y = y;
        System.out.println("Je suis le constructeur avec parametres");
    }

    public void afficher() { System.out.println("[" + this.x + ", " + this.y + "]"); }
}
```

`Point o = new Point(); o.afficher();` affiche :

```sortie
Je suis le constructeur avec parametres
Constructeur sans parametre
[0.0, 0.0]
```

Java choisit le constructeur d'après les arguments du `new`.

```grille Quel constructeur est appelé ?
#cols: Instruction | Constructeur
new Point() | *Point()
new Point(3, 4) | !Point(double, double)
```

> [!piege] Le constructeur par défaut n'existe **que si tu n'as écrit aucun constructeur**. Dès que tu écris `Point(double x, double y)`, l'instruction `new Point()` ne compile plus (« constructor Point cannot be applied to given types »), sauf si tu écris aussi un constructeur sans paramètre. Testé.

> [!attention] `this(0, 0)` (un constructeur qui en appelle un autre) est un ajout de ToumaiLearn : les notes disent seulement que le constructeur peut être surchargé.

## Idée 4 · Getters et setters : la porte d'entrée des attributs privés

Les attributs sont `private`. Pour les lire et les modifier de l'extérieur, on passe par des méthodes publiques :

| Méthode | Nom | Rôle |
|---|---|---|
| **Getter** | `getReel()` | **Renvoie** la valeur de l'attribut |
| **Setter** | `setReel(double reel)` | **Modifie** la valeur de l'attribut |

Extrait de la classe `Complexe` du TD 3 :

```java
public class Complexe {
    private double Img, Reel;

    public double getReel() { return Reel; }
    public double getImg()  { return Img; }

    public void setReel(double reel) { this.Reel = reel; }
    public void setImg(double img)   { this.Img = img; }
}
```

L'intérêt : le setter peut **contrôler** la valeur avant de l'accepter.

```java
class Compte {
    private double solde;
    public double getSolde() { return solde; }
    public void setSolde(double s) {
        if (s >= 0) this.solde = s;
        else System.out.println("Solde refuse : " + s);
    }
}
```

`c.setSolde(1500); c.setSolde(-200); System.out.println(c.getSolde());` affiche :

```sortie
Solde refuse : -200.0
1500.0
```

Le solde négatif est refusé : l'objet reste dans un état correct. Avec un attribut `public`, rien n'aurait empêché `c.solde = -200`.

> [!attention] La classe `Compte` est un exemple ajouté par ToumaiLearn pour montrer l'intérêt d'un setter. Les getters et setters de `Complexe` viennent du corrigé du TD 3.

> [!prof] Dans le TD 3, la classe `Complexe` n'a **pas de constructeur** : on crée l'objet avec `new Complexe()` (constructeur par défaut), puis on le remplit avec les setters. La classe `Rationnel`, elle, a un constructeur à deux paramètres. Les deux styles sont à connaître.

## Niveau examen · ordre d'initialisation, this(...) et constructeur perdu

### Dans quel ordre tout s'exécute

```java
public class Main {
    static class Compte {
        private double solde = 100;
        private String titulaire;
        Compte() {
            this("anonyme");
            System.out.println("Compte() : " + solde);
        }
        Compte(String t) {
            System.out.println("Compte(String) avant : " + titulaire + " " + solde);
            titulaire = t;
            solde = solde + 50;
        }
    }
    public static void main(String[] args) {
        Compte c = new Compte();
    }
}
```

```sortie
Compte(String) avant : null 100.0
Compte() : 150.0
```

```etapes Ce que fait new Compte()
Mémoire :: les attributs reçoivent leur valeur par défaut (0.0, null).
this("anonyme") :: appelle l'autre constructeur ; les initialisations d'attributs (`solde = 100`) sont faites au début de celui-ci.
Corps de Compte(String) :: affiche null 100.0, puis solde passe à 150.
Retour dans Compte() :: affiche 150.0.
```

> [!retenir] `this(...)` doit être la **première** instruction du constructeur, comme `super(...)`. On ne peut pas avoir les deux dans le même constructeur.

### Le constructeur par défaut disparaît

```java
public class Main {
    static class A { int v; }
    static class B { int v; B(int v) { this.v = v; } }
    public static void main(String[] args) {
        A a = new A();
        B b = new B(3);
        System.out.println(a.v + " " + b.v);
        // B b2 = new B();  // erreur de compilation : constructeur B() introuvable
    }
}
```

```sortie
0 3
```

Java fournit un constructeur sans paramètre **seulement** si la classe n'en déclare aucun. Dès que tu écris `B(int v)`, `new B()` ne compile plus : il faut l'écrire toi-même.

### this qui manque : l'attribut masqué

```java
public class Main {
    static class Personne {
        private String nom = "?";
        Personne(String nom) { nom = nom; }
        String getNom() { return nom; }
    }
    static class Personne2 {
        private String nom = "?";
        Personne2(String nom) { this.nom = nom; }
        String getNom() { return nom; }
    }
    public static void main(String[] args) {
        System.out.println(new Personne("Ali").getNom() + " " + new Personne2("Ali").getNom());
    }
}
```

```sortie
? Ali
```

Sans `this`, `nom = nom` affecte le paramètre à lui-même : l'attribut garde sa valeur. Le compilateur ne signale rien.

### Un constructeur n'a pas de type de retour

```java
public class Main {
    static class C {
        int x = 1;
        void C() { x = 2; }
    }
    public static void main(String[] args) {
        System.out.println(new C().x);
    }
}
```

```sortie
1
```

`void C()` est une **méthode** qui porte le nom de la classe, pas un constructeur : elle n'est pas appelée par `new`. C'est un piège classique de QCM.

### Setter qui contrôle : l'intérêt de l'encapsulation

```etapes Écrire un setter « niveau examen »
Signature :: public void setAge(int age).
Contrôle :: si age < 0, on refuse (message ou exception IllegalArgumentException).
Affectation :: this.age = age.
Constructeur :: appelle le setter, pour que le contrôle s'applique aussi à la création.
```

## Ce qui tombe à l'examen

**Quasi sûr :** écrire les constructeurs d'une classe (dont un qui en appelle un autre avec `this(...)`), et une question de cours « À quoi sert `this` ? » ou « Qu'est-ce que le constructeur par défaut ? ».

> [!retenir] **Les 3 usages de `this` à citer :** distinguer l'attribut du paramètre (`this.x = x`), appeler un autre constructeur de la même classe (`this(0, 0)`, obligatoirement en **première** ligne), et passer l'objet courant à une autre méthode (`liste.add(this)`).

> [!astuce] **Le piège du constructeur par défaut, en une phrase :** Java le fournit **seulement si tu n'écris aucun constructeur**. Dès que tu écris `Point(int x, int y)`, l'appel `new Point()` ne compile plus, sauf si tu écris aussi `Point()`.

> [!piege] Écrire `void Point(int x, int y)`. Avec un type de retour, ce n'est plus un constructeur mais une méthode ordinaire qui porte le nom de la classe : le code compile, mais l'objet n'est jamais initialisé.

**Méthode de rédaction :** commence par le constructeur le plus complet, puis écris les autres en une ligne avec `this(...)`. Le correcteur y voit que tu évites la duplication, et tu gagnes du temps.

## S'exercer

```exercice Constructeurs et this
? Donne les deux particularités d'écriture d'un constructeur.
= Il porte le même nom que sa classe, et il n'a pas de type de retour (même pas `void`).

? Une classe ne contient aucun constructeur. Peut-on écrire `new MaClasse()` ?
= Oui. Le compilateur crée un constructeur par défaut, sans paramètres.

? Une classe `Rationnel` a un seul constructeur : `Rationnel(int x, int y)`. L'instruction `new Rationnel()` compile-t-elle ?
= Non. Comme un constructeur a été écrit, le constructeur par défaut n'est plus créé. Il faut passer deux entiers, ou ajouter un constructeur sans paramètre.

? Écris un constructeur pour la classe `Complexe` (attributs `Reel` et `Img`) qui reçoit la partie réelle et la partie imaginaire.
= `public Complexe(double reel, double img) { this.Reel = reel; this.Img = img; }`

? Qu'est-ce que `this` ?
= Une référence sur l'objet courant.

? Dans `public void setX(double x) { x = x; }`, pourquoi l'attribut n'est-il pas modifié ?
= Parce que `x` désigne les deux fois le paramètre : il s'affecte à lui-même. Il faut écrire `this.x = x;`.
```

## Flashcards

```cartes
Constructeur : définition :: Méthode qui porte le même nom que sa classe, sans type de retour (même pas void). Elle crée les objets et initialise les attributs.
Un constructeur peut-il être surchargé ? :: Oui : on peut définir plusieurs constructeurs dans la même classe, avec des paramètres différents.
Pas de constructeur écrit : que se passe-t-il ? :: Le compilateur crée un constructeur par défaut, sans paramètres.
Quand le constructeur par défaut disparaît-il ? :: Dès qu'on écrit soi-même au moins un constructeur.
this :: Une référence sur l'objet courant.
this.x = x; :: L'attribut x de l'objet courant reçoit la valeur du paramètre x.
Que fait x = x; dans un setter ? :: Rien d'utile : le paramètre s'affecte à lui-même, l'attribut ne change pas.
Getter :: Méthode publique qui renvoie la valeur d'un attribut privé (getReel()).
Setter :: Méthode publique qui modifie la valeur d'un attribut privé (setReel(double reel)).
Intérêt d'un setter par rapport à un attribut public :: Il peut contrôler la valeur avant de l'accepter.
Quand le constructeur s'exécute-t-il ? :: Au moment du new, une seule fois par objet.
```

## QCM du chapitre

```qcm
? Quel nom porte un constructeur ?
- init
+ Le même nom que sa classe
- constructor
= C'est ainsi que Java le reconnaît.

? Quel est le type de retour d'un constructeur ?
- void
- Le type de la classe
+ Aucun, même pas void
= Avec `void`, ce serait une méthode ordinaire.

? Quel est le rôle du constructeur ?
+ Créer les objets et initialiser les attributs
- Détruire les objets inutilisés
- Afficher l'état de l'objet
= Il s'exécute au moment du `new`.

? Une classe peut-elle avoir plusieurs constructeurs ?
- Non, un seul par classe
+ Oui, avec des paramètres différents
- Oui, mais deux au maximum
= Le constructeur peut être surchargé.

? Si on n'écrit aucun constructeur dans une classe :
- on ne peut créer aucun objet de cette classe
+ Java fournit un constructeur sans paramètre
- la classe refuse de compiler
= C'est ce qui se passe pour la classe Complexe du TD 3.

? La classe Point a un seul constructeur : `Point(double x, double y)`. Que donne `new Point()` ?
- Un point (0, 0)
+ Une erreur de compilation
- Un point aux coordonnées aléatoires
= Le constructeur par défaut n'existe plus dès qu'on en écrit un.

? Que désigne `this` ?
- La classe courante
+ L'objet courant
- La méthode main
= C'est une référence sur l'objet sur lequel la méthode s'exécute.

? Dans `public Point(double x, double y) { this.x = x; }`, que désigne `this.x` ?
+ L'attribut x de l'objet
- Le paramètre x
- Une variable locale
= `x` seul désigne le paramètre.

? Un setter sert à :
- renvoyer la valeur d'un attribut
+ modifier la valeur d'un attribut
- créer un nouvel objet
= Le getter, lui, renvoie la valeur.

? Pourquoi préférer un setter à un attribut public ?
- Le setter est plus rapide
+ Le setter peut vérifier la valeur avant de la ranger
- Un attribut public ne peut pas être modifié
= C'est tout l'intérêt de l'encapsulation.

? Quand le constructeur est-il appelé ?
- À chaque appel de méthode
+ Au moment du `new`
- À la fin du programme
= Une fois par objet créé.

? Classe `Compte` : `solde = 100` en attribut, `Compte()` appelle `this("anonyme")`, qui ajoute 50 à solde. Que vaut solde à la fin de `new Compte()` ?
- 100.0
- 50.0
- 250.0
+ 150.0
= L'initialisation `solde = 100` est faite une fois, puis Compte(String) ajoute 50.

? Où doit se trouver `this(...)` dans un constructeur ?
- N'importe où dans le constructeur
- En dernière instruction
- Dans une méthode, jamais dans un constructeur
+ En première instruction
= Comme super(...), this(...) doit être la première instruction. Les deux ne peuvent pas cohabiter dans le même constructeur.

? La classe B déclare seulement `B(int v)`. `new B()` :
- Crée un objet avec v = 0
- Crée un objet avec v = null
- Lève une exception à l'exécution
+ Ne compile pas
= Le constructeur par défaut n'est fourni que si la classe n'en déclare aucun.

? `Personne(String nom) { nom = nom; }` avec un attribut `nom` initialisé à "?". Après `new Personne("Ali")`, l'attribut vaut :
- `"Ali"`
+ `"?"`
- `null`
- Une erreur de compilation
= Le paramètre masque l'attribut : `nom = nom` affecte le paramètre à lui-même. Il faut `this.nom = nom`.

? `void C() { x = 2; }` dans la classe C, avec `int x = 1;`. Que vaut `new C().x` ?
- 2
+ 1
- 0
- Une erreur de compilation
= Avec un type de retour, ce n'est pas un constructeur mais une méthode : new ne l'appelle pas.

? Quelle affirmation sur un constructeur est vraie ?
- Il retourne l'objet créé avec `return this`
- Il doit être déclaré `static`
+ Il porte le nom de la classe et n'a aucun type de retour
- Il est hérité par les classes filles
= Un constructeur n'est pas hérité : la fille appelle celui de la mère avec super(...).

? Pourquoi appeler le setter dans le constructeur ?
- Parce que les attributs privés sont inaccessibles dans le constructeur
- Parce que le compilateur l'exige
- Pour rendre l'attribut public
+ Pour que le contrôle de validité s'applique aussi à la création
= Dans sa propre classe, le constructeur peut écrire l'attribut directement ; passer par le setter évite de dupliquer le contrôle.

? Combien de constructeurs peut avoir une classe ?
- Un seul
- Deux au maximum
- Autant qu'on veut, même avec les mêmes paramètres
+ Autant qu'on veut, s'ils ont des listes de paramètres différentes
= C'est la surcharge des constructeurs : la signature (types et ordre des paramètres) doit différer.

? Que renvoie `this` dans une méthode d'instance ?
- La classe de l'objet
- Une copie de l'objet
+ La référence sur l'objet qui exécute la méthode
- null tant que le constructeur n'est pas fini
= this est une référence ; elle n'existe pas dans une méthode static.
```

## Pour viser 18+

```exercice Pour viser 18+
? `class P { int x; P() { this(5); System.out.print(1); } P(int v) { x = v; System.out.print(2); } }` Qu'affiche `new P();` ?
reponse: 21
= **21**. `P()` appelle d'abord `P(5)` (première ligne), qui affiche 2, puis on revient dans `P()` qui affiche 1. Et `x` vaut 5. Vérifié par exécution.
? Dans le même exemple, que vaut `x` après `new P()` ?
reponse: 5
= **5**, donné par `this(5)`. C'est tout l'intérêt de `this(...)` : une seule ligne d'initialisation pour tous les constructeurs.
```
