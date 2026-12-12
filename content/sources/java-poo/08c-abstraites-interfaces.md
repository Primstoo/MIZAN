---
id: abstraites-interfaces
titre: Classes abstraites et interfaces
seance: Cours du Pr Mouncif · parties 7.13 à 7.15
importance: 5
---

## Avant de commencer

Il te faut le chapitre précédent : `extends`, la redéfinition avec `@Override`, et l'idée qu'une référence mère peut désigner un objet fille.

```exercice Vérifie ton prérequis
? `Animal a = new Chien();` puis `a.emettreSon();`. Si Chien redéfinit `emettreSon()`, quelle version s'exécute ?
= Celle de **Chien** : c'est l'objet réel qui décide. Ce chapitre pousse l'idée au bout : dans Animal, `emettreSon()` n'aura même plus de code du tout.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « contrat ».** Une classe abstraite dit : « toute sorte d'animal **doit** savoir émettre un son, mais je ne sais pas lequel ». Une interface va plus loin : elle n'est **que** le contrat, une liste de méthodes à fournir. La classe qui signe le contrat (`implements`) écrit le code.

> [!piege] Écrire `new Animal()` quand Animal est abstraite ou est une interface. Le compilateur refuse : on ne crée jamais l'objet d'un modèle incomplet. On crée un Chien, qu'on peut ranger dans une variable de type Animal.

À la fin, tu sais déclarer une classe abstraite et une méthode abstraite, écrire une interface et la faire implémenter par plusieurs classes, et choisir entre les deux.

## Idée 1 · La classe abstraite : un modèle à finir

```html
<svg viewBox="0 0 440 190" style="width:100%;max-width:520px;display:block;margin:10px auto" role="img" aria-label="Animal est une classe abstraite : emettreSon() est abstraite (sans corps), manger() est concrète. Chien et Chat héritent d'Animal et écrivent chacun le corps de emettreSon().">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="140" y="8" width="160" height="66" rx="4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 3"/>
<text x="220" y="26" text-anchor="middle" font-weight="700" font-style="italic">Animal (abstract)</text>
<line x1="140" y1="33" x2="300" y2="33" stroke="currentColor"/>
<text x="150" y="50" font-style="italic" fill="#D9824F">emettreSon() : sans corps</text>
<text x="150" y="66">manger() : avec corps</text>
<rect x="30" y="122" width="150" height="54" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="105" y="142" text-anchor="middle" font-weight="700">Chien</text><text x="40" y="164" fill="#D9824F">emettreSon() { Woof }</text>
<rect x="260" y="122" width="150" height="54" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="335" y="142" text-anchor="middle" font-weight="700">Chat</text><text x="270" y="164" fill="#D9824F">emettreSon() { Meow }</text>
<line x1="105" y1="122" x2="200" y2="82" stroke="currentColor" stroke-width="1.6"/><line x1="335" y1="122" x2="240" y2="82" stroke="currentColor" stroke-width="1.6"/>
<polygon points="220,74 206,85 198,78" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="220,74 242,78 234,85" fill="none" stroke="currentColor" stroke-width="1.6"/>
</g>
</svg>
```

Une classe **abstraite** ne peut pas être instanciée. Elle sert de base commune. Elle peut mélanger :

- des méthodes **abstraites** : juste la signature, terminée par `;`, sans accolades ;
- des méthodes **concrètes** : avec leur code, héritées telles quelles.

Les trois règles du cours :

| Règle | En clair |
|---|---|
| Méthode abstraite ⇒ classe abstraite | une seule méthode sans corps suffit à rendre la classe `abstract` |
| Héritage obligatoire | la fille doit écrire **toutes** les méthodes abstraites, sinon elle doit être abstraite elle aussi |
| Pas d'instanciation directe | `new Animal()` est interdit ; on passe par une classe dérivée |

```java
abstract class Animal {
    abstract void emettreSon();                 // pas de corps
    void manger() { System.out.println("Cet animal mange."); }
}
class Chien extends Animal {
    @Override
    void emettreSon() { System.out.println("Le chien aboie : Woof Woof!"); }
}
class Chat extends Animal {
    @Override
    void emettreSon() { System.out.println("Le chat miaule : Meow!"); }
}
```

```java
Animal chien = new Chien();
Animal chat = new Chat();
chien.emettreSon();
chien.manger();
chat.emettreSon();
chat.manger();
```

```sortie
Le chien aboie : Woof Woof!
Cet animal mange.
Le chat miaule : Meow!
Cet animal mange.
```

`manger()` est écrite une fois dans Animal et sert aux deux. `emettreSon()` est écrite dans chaque fille.

```java nontest
Animal a = new Animal();          // erreur : Animal is abstract; cannot be instantiated

class Poisson extends Animal { }  // erreur : Poisson is not abstract and does not override
                                  // abstract method emettreSon() in Animal
```

> [!retenir] Une classe abstraite **peut** avoir des attributs et un constructeur (appelé par `super(...)` depuis les filles). Ce qu'elle ne peut pas, c'est être créée avec `new`.

## Idée 2 · L'interface : un contrat pur

Une interface liste ce qu'une classe **doit savoir faire**. Ses méthodes sont **publiques et abstraites par défaut**, même sans les mots `public abstract`.

```java
interface Mangeur {
    void emettreSon();
    void manger();
}
class Lion implements Mangeur {
    public void emettreSon() { System.out.println("Le lion rugit !"); }
    public void manger() { System.out.println("Le lion mange de la viande"); }
}
class Vache implements Mangeur {
    public void emettreSon() { System.out.println("La vache meugle !"); }
    public void manger() { System.out.println("La vache mange de l'herbe"); }
}
```

```java
Mangeur[] ferme = { new Lion(), new Vache() };
for (Mangeur m : ferme) {
    m.emettreSon();
    m.manger();
}
```

```sortie
Le lion rugit !
Le lion mange de la viande
La vache meugle !
La vache mange de l'herbe
```

> [!piege] Dans la classe, il faut écrire `public void manger()`. Les méthodes de l'interface sont publiques : si tu oublies `public`, tu **réduis** la visibilité et le compilateur refuse (« attempting to assign weaker access privileges »). C'est pour ça que le cours écrit `public void manger()` dans Chien et Chat.

Ce que dit le cours sur les interfaces :

| Point | Détail |
|---|---|
| Pas de constructeur | une interface ne s'instancie pas |
| Champs | tous implicitement `public static final` : ce sont des **constantes** |
| Héritage multiple | une classe peut implémenter **plusieurs** interfaces |
| Java 9 et plus | une interface peut contenir des méthodes `private`, utilisées seulement à l'intérieur (et depuis Java 8, des méthodes `default` avec un corps) |

> [!attention] Les diapos écrivent `Interface NameInterface {` avec une majuscule : le mot-clé est `interface`, en minuscules. Avec la majuscule, ça ne compile pas.

## Idée 3 · Plusieurs interfaces : l'héritage multiple « à la Java »

Une classe n'a qu'**une** mère (`extends`), mais peut signer **plusieurs** contrats (`implements A, B`).

```java
interface Volant { void voler(); }
interface Nageur { void nager(); }
class Canard extends Animal implements Volant, Nageur {
    void emettreSon() { System.out.println("Coin coin"); }
    public void voler() { System.out.println("Le canard vole"); }
    public void nager() { System.out.println("Le canard nage"); }
}
```

```java
Canard c = new Canard();
c.emettreSon(); c.voler(); c.nager(); c.manger();
Volant v = c;          // le même objet, vu comme un Volant
v.voler();
System.out.println(c instanceof Animal && c instanceof Nageur);
```

```sortie
Coin coin
Le canard vole
Le canard nage
Cet animal mange.
Le canard vole
true
```

```flux Ordre obligatoire dans l'en-tête
class Canard -> extends Animal (une seule mère) -> implements Volant, Nageur (autant qu'on veut)
```

Une constante d'interface s'utilise sans objet :

```java
interface Banque { double TAUX = 0.03; }    // public static final implicite
System.out.println(Banque.TAUX * 1000);
```

```sortie
30.0
```

> [!attention] Ce dernier bloc n'est pas dans le cours : il illustre la règle « champs public, static et final » de la diapo 7.15. Essayer `Banque.TAUX = 0.05;` donne une erreur : « cannot assign a value to final variable TAUX ».

## Idée 4 · Classe abstraite ou interface ?

| Question | Classe abstraite | Interface |
|---|---|---|
| Mot-clé côté fille | `extends` | `implements` |
| Combien par classe ? | une seule | plusieurs |
| Attributs | oui, normaux | seulement des constantes |
| Constructeur | oui | non |
| Méthodes avec code | oui | non (sauf `default` / `private` récents) |
| Relation exprimée | « est un » (Chien **est un** Animal) | « sait faire » (Canard **sait** voler) |

> [!retenir] Les classes partagent **du code et un état** ? Classe abstraite. Elles partagent seulement **une capacité**, même si elles n'ont rien d'autre en commun (un avion et un canard volent) ? Interface.

## Niveau examen · ce qui compile, ce qui ne compile pas

### Classe abstraite : constructeur oui, new non

```java
public class Main {
    static abstract class Forme {
        protected String nom;
        Forme(String nom) { this.nom = nom; System.out.print("Forme "); }
        abstract double aire();
        public String toString() { return nom + " : " + aire(); }
    }
    static class Carre extends Forme {
        private double c;
        Carre(double c) { super("carré"); this.c = c; }
        double aire() { return c * c; }
    }
    public static void main(String[] args) {
        Forme f = new Carre(3);
        System.out.println(f);
        // Forme g = new Forme("x");  // erreur : Forme est abstraite
    }
}
```

```sortie
Forme carré : 9.0
```

Une classe abstraite **a** des constructeurs (appelés par `super(...)` des filles), mais on ne peut pas l'instancier. `toString()` appelle `aire()`, qui est résolue sur l'objet réel : c'est le patron « méthode modèle ».

| Question piège | Réponse |
|---|---|
| une classe abstraite peut-elle n'avoir aucune méthode abstraite ? | **oui** (elle ne sera simplement pas instanciable) |
| une classe avec une méthode abstraite doit-elle être abstraite ? | **oui** |
| une fille concrète doit-elle redéfinir toutes les méthodes abstraites ? | **oui**, sinon elle doit être abstraite elle aussi |
| une méthode abstraite peut-elle être `private`, `static` ou `final` ? | **non** : elle doit pouvoir être redéfinie |

### Interface : constantes, méthodes abstraites, et depuis Java 8 default

```java
public class Main {
    interface Volant {
        int ALTITUDE_MAX = 10000;
        String voler();
        default String decrire() { return "je vole jusqu'à " + ALTITUDE_MAX + " m"; }
    }
    interface Nageur { String nager(); }
    static class Canard implements Volant, Nageur {
        public String voler() { return "vol"; }
        public String nager() { return "nage"; }
    }
    public static void main(String[] args) {
        Canard c = new Canard();
        Volant v = c;
        System.out.println(v.voler() + " " + c.nager() + " " + v.decrire() + " " + Volant.ALTITUDE_MAX);
        System.out.println((v instanceof Nageur) + " " + (c instanceof Volant));
    }
}
```

```sortie
vol nage je vole jusqu'à 10000 m 10000
true true
```

- Un attribut d'interface est **implicitement `public static final`** : c'est une constante.
- Une méthode d'interface sans corps est **implicitement `public abstract`** : la classe qui l'implémente doit la déclarer **`public`** (sinon : réduction de visibilité, erreur de compilation).
- Depuis Java 8, une méthode `default` a un corps ; la classe peut la garder ou la redéfinir.
- Une classe implémente **plusieurs** interfaces ; une interface **étend** (`extends`) une ou plusieurs interfaces.

> [!attention] Si le cours du prof dit « une interface ne contient que des méthodes abstraites », c'est la règle d'avant Java 8. Sur la copie, donne la règle du cours, puis ajoute en une phrase que Java 8 autorise les méthodes `default` et `static`.

### Abstraite ou interface : la grille

| | Classe abstraite | Interface |
|---|---|---|
| mot-clé chez la fille | `extends` (une seule) | `implements` (plusieurs) |
| attributs d'instance | oui | non (constantes seulement) |
| constructeur | oui | non |
| méthodes concrètes | oui | `default` et `static` depuis Java 8 |
| usage | une base commune « est un » | une capacité « sait faire » |

## Ce qui tombe à l'examen

**Quasi sûr :** « Différence entre classe abstraite et interface ? » (question de cours), et un petit exercice : une classe abstraite `Forme` avec `abstract double aire();` et deux classes filles.

| Question du correcteur | Classe abstraite | Interface |
|---|---|---|
| Mot-clé | `abstract class` | `interface` |
| Attributs | oui, de tout type | seulement des constantes (`public static final`) |
| Constructeur | oui (appelé par `super`) | non |
| Méthodes avec du code | oui | non dans le cours (Java 8 permet `default`) |
| Combien par classe | une seule (`extends`) | plusieurs (`implements A, B`) |
| Instanciable avec new | non | non |

> [!astuce] **La phrase qui départage :** « Une classe abstraite dit ce qu'un objet **est** (un Carré **est** une Forme) ; une interface dit ce qu'il **sait faire** (un Carré **est** Comparable). » Écris-la telle quelle en conclusion : elle montre que tu as compris, pas seulement appris.

> [!prof] Le cours présente les interfaces sans méthodes `default` ni `static` (ajoutées en Java 8). À l'examen, réponds avec la règle du cours (« une interface ne contient que des méthodes abstraites et des constantes »), et ajoute en une ligne « depuis Java 8, on peut aussi y mettre des méthodes `default` » si tu as le temps : c'est un bonus, pas une contradiction.

> [!piege] Oublier d'implémenter **toutes** les méthodes abstraites dans la classe fille : elle doit alors être déclarée `abstract` elle aussi, sinon le code ne compile pas.

## S'exercer

```exercice Abstraites et interfaces
? Une classe contient une méthode `abstract double aire();`. Que doit-on écrire devant `class` ?
= `abstract`. Une seule méthode abstraite rend la classe abstraite.

? `abstract class Forme` a deux méthodes abstraites. `class Carre extends Forme` n'en écrit qu'une. Que se passe-t-il ?
= Erreur de compilation : Carre doit écrire **toutes** les méthodes abstraites, ou être déclarée `abstract` elle-même.

? Écris l'en-tête d'une classe `Avion` qui hérite de `Vehicule` et implémente `Volant` et `Comparable<Avion>`.
= `class Avion extends Vehicule implements Volant, Comparable<Avion>`

? Dans une interface on écrit `int MAX = 10;`. Quels modificateurs Java ajoute-t-il tout seul ?
= `public static final` : c'est une constante, accessible par `NomInterface.MAX`.

? `interface Forme { double aire(); }` et `class Cercle implements Forme { double aire() { return 3.14; } }`. Pourquoi ça ne compile pas ?
indice: Quelle est la visibilité de aire() dans l'interface ?
= `aire()` est publique dans l'interface ; dans Cercle elle n'a pas de modificateur (visibilité paquetage, plus faible). Il faut `public double aire()`.

? Combien d'objets Animal crée `Animal[] t = new Animal[5];` si Animal est abstraite ?
reponse: 0
= Aucun : on crée un tableau de 5 **références**, toutes à `null`. C'est permis même pour une classe abstraite. On les remplira avec `new Chien()`, `new Chat()`…
```

## Flashcards

```cartes
Classe abstraite :: Classe déclarée abstract, impossible à instancier avec new ; sert de base aux sous-classes.
Méthode abstraite :: Signature sans corps, terminée par ; (abstract void emettreSon();).
Règle de la méthode abstraite :: Une classe qui contient au moins une méthode abstraite doit être déclarée abstract.
Obligation de la fille :: Écrire toutes les méthodes abstraites héritées, sinon être abstract elle-même.
Interface :: Contrat : liste de méthodes publiques et abstraites par défaut. Mot-clé interface.
Mot-clé pour signer une interface :: implements (plusieurs interfaces séparées par des virgules).
Champs d'une interface :: Implicitement public static final : des constantes.
Héritage multiple en Java :: Interdit avec extends (une seule mère), possible avec plusieurs interfaces.
Pourquoi public dans la classe qui implémente ? :: Les méthodes d'interface sont publiques ; on ne peut pas réduire la visibilité.
Abstraite ou interface ? :: Code et état communs (« est un ») : abstraite. Simple capacité commune (« sait faire ») : interface.
```

## QCM du chapitre

```qcm
? Que se passe-t-il avec `new Animal()` si Animal est abstraite ?
- Un objet Animal vide est créé
+ Erreur de compilation
- Erreur à l'exécution
= Une classe abstraite ne s'instancie pas.

? Une méthode abstraite :
+ n'a pas de corps : elle finit par `;`
- a un corps vide écrit `{ }`
- doit obligatoirement être statique
= `abstract void emettreSon();`

? Une classe avec une seule méthode abstraite :
- peut rester une classe normale
+ doit être déclarée abstract
- doit devenir une interface
= Règle du cours.

? Une classe abstraite peut-elle contenir des méthodes avec du code ?
+ Oui, comme `manger()` dans Animal
- Non, ses méthodes sont abstraites
- Seulement si elles sont statiques
= Elle mélange méthodes abstraites et concrètes.

? Par défaut, les méthodes déclarées dans une interface sont :
- privées
- protégées
+ publiques et abstraites
= D'où le `public` obligatoire dans la classe qui les écrit.

? Les champs d'une interface sont implicitement :
- private
+ public static final
- protected
= Ce sont des constantes.

? Une classe Java peut implémenter :
- une seule interface
+ plusieurs interfaces
- une interface, et seulement sans `extends`
= `class Canard extends Animal implements Volant, Nageur`.

? Quel en-tête est correct ?
+ `class A extends B implements C, D`
- `class A implements C extends B`
- `class A extends B, C`
= `extends` d'abord (une seule classe), puis `implements`.

? Une interface a-t-elle un constructeur ?
- Oui, comme une classe
+ Non
- Oui, si elle a des constantes
= Elle ne s'instancie pas.

? On oublie `public` devant une méthode qui implémente une méthode d'interface :
- Ça compile, la méthode devient privée
+ Erreur : visibilité réduite
- Java ajoute public tout seul
= On ne peut pas affaiblir la visibilité d'une méthode publique.

? Canard et Avion volent mais n'ont aucun code commun. Le meilleur choix :
- une classe abstraite Volant
+ une interface Volant
- deux méthodes voler sans lien
= Simple capacité partagée : interface.

? `Animal[] t = new Animal[3];` avec Animal abstraite :
+ compile et crée 3 références à null
- ne compile pas
- crée 3 objets Animal
= Le tableau contient des références, pas des objets.

? `abstract class Forme { ... }` ; `new Forme()` :
- Crée une forme vide
- Lève une exception à l'exécution
+ Ne compile pas
- Compile si Forme a un constructeur
= Une classe abstraite ne s'instancie jamais, même si elle a un constructeur.

? Une classe abstraite peut-elle avoir un constructeur ?
- Non, jamais
- Oui, mais seulement s'il est private
- Oui, et on l'appelle avec new
+ Oui, appelé par super(...) dans les filles
= Le constructeur initialise la partie commune de l'objet fille.

? Une classe concrète hérite d'une classe abstraite à 2 méthodes abstraites et n'en redéfinit qu'une :
- Elle compile, la méthode manquante renvoie null
+ Erreur de compilation : elle doit être abstraite ou tout redéfinir
- Elle compile, la méthode manquante est ignorée
- Erreur seulement à l'appel de la méthode
= Toute méthode abstraite héritée doit recevoir un corps dans une classe concrète.

? Quelle déclaration est interdite ?
- `abstract void f();`
+ `abstract static void f();`
- `protected abstract void f();`
- `public abstract int g(int x);`
= Une méthode static ne se redéfinit pas : elle ne peut pas être abstraite. Idem pour private et final.

? Un attribut déclaré `int MAX = 10;` dans une interface est :
- Un attribut d'instance modifiable
- `private`
+ `public static final`
- Interdit : une interface n'a pas d'attribut
= Les attributs d'interface sont des constantes implicites.

? L'interface déclare `String voler();`. La classe écrit `String voler() { return "vol"; }` (sans public). Résultat :
- Compile normalement
- La méthode devient privée
+ Erreur de compilation : visibilité réduite
- Erreur seulement à l'exécution
= La méthode d'interface est implicitement public ; la redéfinir sans public réduit la visibilité.

? Combien d'interfaces une classe peut-elle implémenter ?
- Une seule
- Deux au maximum
+ Autant qu'on veut
- Une seule si elle hérite déjà d'une classe
= `class Canard extends Oiseau implements Volant, Nageur` est valide.

? Quel mot-clé relie une interface à une autre interface ?
+ `extends`
- `implements`
- `inherits`
- `super`
= Une interface étend une ou plusieurs interfaces : `interface Amphibie extends Volant, Nageur`.

? Depuis Java 8, une méthode d'interface peut avoir un corps si elle est :
- `abstract`
- `final`
+ `default` ou `static`
- `protected`
= Les méthodes default donnent une implémentation par défaut que la classe peut redéfinir.

? `Volant v = new Canard();` Canard implémente Volant et Nageur. `v.nager()` :
- Appelle la méthode de Canard
+ Ne compile pas sans cast
- Renvoie null
- Lève une ClassCastException
= Le type de la référence (Volant) ne déclare pas nager().

? Laquelle traduit le mieux une relation « sait faire » partagée par des classes sans lien ?
- Une classe abstraite
- Une classe final
- Un attribut static
+ Une interface
= Un avion et un canard « savent voler » sans avoir de mère commune : interface Volant.
```

## Pour viser 18+

```exercice Pour viser 18+
? `abstract class Forme { abstract double aire(); }` et `class Carre extends Forme { double c; Carre(double c) { this.c = c; } double aire() { return c * c; } }`. Qu'affiche `Forme f = new Carre(3); System.out.println(f.aire());` ?
reponse: 9.0
= **9.0** : la méthode de Carre s'exécute (polymorphisme), et un `double` s'affiche avec `.0`. Écrire 9 seul serait faux sur une question « qu'affiche ».
? `interface Oiseau { int AILES = 2; }` Que vaut `Oiseau.AILES` ?
reponse: 2
= **2**. Un attribut d'interface est automatiquement `public static final` : une constante, accessible par le nom de l'interface.
```
