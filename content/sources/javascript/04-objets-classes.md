---
id: objets-classes
titre: Objets, classes et objets intégrés
seance: Séance 3 · Tableaux, objets et fonctions avancées (1/2)
importance: 5
---

## Avant de commencer

Il faut avoir compris le chapitre 2 : une variable qui contient un objet ne contient que son **adresse**.

```exercice Vérifie ton prérequis
? `const p = { x: 1 }; const q = p; q.x = 9;` Que vaut `p.x` ?
reponse: 9
= 9. `q` et `p` pointent vers le même objet dans le tas : c'est l'état partagé.
```

## Comment aborder ce chapitre

> [!astuce] Un objet = **état** (propriétés) + **comportement** (méthodes). Une classe = le **plan de fabrication** de ces objets. Pense « moule » et « pièces ».

> [!piege] Écrire une méthode d'objet avec une **fonction fléchée** : `this` ne pointerait plus vers l'objet. Pour les méthodes, utilise la syntaxe courte `nom() { ... }`.

À la fin, tu sais écrire un objet littéral avec getter/setter, une classe avec `constructor`, `extends`, `super` et `#prive`, faire une copie profonde, et utiliser `String`, `Math`, `Date`.

## Idée 1 · Mode strict et TypeScript

JS est historiquement permissif (il se tait face aux erreurs). Deux garde-fous :

- **`"use strict";`** en tête de fichier ou de fonction : interdit les variables non déclarées, interdit `delete` sur une variable, et `this` ne vaut plus l'objet global par défaut. Principe **fail-fast**.
- **TypeScript** (Microsoft) : sur-ensemble de JS avec **typage statique** (`let montant: number = 50;`). Le compilateur `tsc` le transpile en `.js`, car les navigateurs ne lisent pas le TS.

```javascript
"use strict";
try {
  compteur = 1;
} catch (e) {
  console.log(e.name + " : " + e.message);
}
```

```sortie
ReferenceError : compteur is not defined
```

Sans `"use strict"`, cette ligne aurait créé en silence une variable globale.

## Idée 2 · Objets littéraux, this, getters et setters

Un objet regroupe des paires **clé/valeur**. Accès par **point** (`obj.port`, nom connu) ou par **crochets** (`obj[cle]`, nom dans une variable).

Dans une méthode classique, **`this` désigne l'objet qui appelle la méthode**.

```javascript
const compteBancaire = {
  titulaire: "Mouad",
  solde: 5000,
  afficherSolde() {
    console.log(`Titulaire: ${this.titulaire} | Solde: ${this.solde} DH`);
  },
  deposer(montant) {
    this.solde += montant;
  }
};
compteBancaire.deposer(1500);
compteBancaire.afficherSolde();
const champ = "solde";
console.log(compteBancaire[champ]);
```

```sortie
Titulaire: Mouad | Solde: 6500 DH
6500
```

Un **getter** se lit comme une propriété mais exécute une fonction ; un **setter** filtre l'affectation. Le préfixe `_` signale par convention une propriété interne.

```javascript
const utilisateur = {
  _age: 25,
  get age() { return `${this._age} ans`; },
  set age(v) {
    if (v > 0 && v < 120) this._age = v;
    else console.log("Valeur d'âge non conforme.");
  }
};
console.log(utilisateur.age);
utilisateur.age = -5;
console.log(utilisateur.age);
```

```sortie
25 ans
Valeur d'âge non conforme.
25 ans
```

## Idée 3 · Classes, héritage et membres privés

```flux De la classe aux instances
class Serveur (plan) -> new Serveur("192.168.1.1", 80) -> constructor() initialise this -> instance propre dans le tas
```

```javascript
class Vehicule {
  #prix;
  constructor(marque, prix) {
    this.marque = marque;
    this.prix = prix;
  }
  get prix() { return this.#prix; }
  set prix(v) {
    if (v <= 0) throw new Error("prix invalide");
    this.#prix = v;
  }
  afficherFiche() { return `${this.marque} - ${this.prix} DH`; }
}

class Voiture extends Vehicule {
  constructor(marque, prix, nombreDePortes) {
    super(marque, prix);
    this.nombreDePortes = nombreDePortes;
  }
  afficherFiche() { return super.afficherFiche() + ` - ${this.nombreDePortes} portes`; }
}

const v = new Voiture("Dacia", 150000, 5);
console.log(v.afficherFiche());
console.log(v instanceof Vehicule);
try { v.prix = -1; } catch (e) { console.log(e.message); }
```

```sortie
Dacia - 150000 DH - 5 portes
true
prix invalide
```

- `#prix` est **privé** (ES2022) : `v.#prix` hors de la classe est une erreur de syntaxe.
- `_nom` : convention « protected », rien n'est bloqué.
- `super(...)` appelle le constructeur parent ; il doit venir **avant** tout `this` dans le constructeur de la classe fille.
- Une propriété **statique** (`static nom = "Garage"`) appartient à la classe, pas aux instances.

> [!prof] C'est exactement le TP 2 (garage : `Moteur`, `Vehicule`, `Voiture extends Vehicule`, `Garage`). Le corrigé complet est au chapitre 10.

## Idée 4 · Copie superficielle et copie profonde

Copier une référence (`const b = a`) partage l'objet. Le prof montre un **constructeur de copie** qui recrée l'objet imbriqué à une nouvelle adresse :

```javascript
class ConfigurationServeur {
  constructor(nom, specsReseau) {
    if (nom instanceof ConfigurationServeur) {
      const source = nom;
      this.nom = source.nom + " (Clone)";
      this.specsReseau = { port: source.specsReseau.port, protocole: source.specsReseau.protocole };
    } else {
      this.nom = nom;
      this.specsReseau = specsReseau;
    }
  }
}
const configProd = new ConfigurationServeur("Prod", { port: 443, protocole: "HTTPS" });
const configTest = new ConfigurationServeur(configProd);
configTest.specsReseau.port = 8080;
console.log(configProd.specsReseau.port, configTest.specsReseau.port);
```

```sortie
443 8080
```

> [!attention] Hors supports : la fonction native `structuredClone(obj)` (navigateurs récents, Node 17+) fait une copie profonde en une ligne.

## Idée 5 · Objets intégrés : String, Math, Date

**Autoboxing** : `"Sofia".length` marche car le moteur enveloppe un instant la primitive dans un objet `String`.

```javascript
const nom = "Sofia";
console.log(nom.length, nom.toUpperCase(), nom);
console.log(nom.includes("fi"), nom.slice(0, 2));
console.log("  aLi ".trim().toUpperCase());
console.log("a,b,c".split(","));
console.log(Array.from("CODE"));

console.log(Math.round(Math.PI * Math.pow(5.5, 2)));

const d = new Date(2026, 3, 1);
console.log(d.getFullYear(), d.getMonth() + 1, d.getDate());
```

```sortie
5 SOFIA Sofia
true So
ALI
[ 'a', 'b', 'c' ]
[ 'C', 'O', 'D', 'E' ]
95
2026 4 1
```

> [!piege] Dans `new Date(2026, 3, 1)`, **les mois commencent à 0** : 3 = avril. D'où le `+ 1` à la lecture. Les jours, eux, commencent à 1.

- Les méthodes de `String` ne modifient **jamais** la chaîne : elles en créent une nouvelle (immutabilité).
- `Math` est **statique** : `new Math()` lève une TypeError. `Date` s'instancie avec `new`.
- `Date` stocke un **timestamp** : millisecondes depuis le 1er janvier 1970 UTC (`getTime()`). Pour une API, envoie `toISOString()` (format ISO 8601, en UTC).

## Niveau examen · this, classes, membres privés, copies

L'examen 2025 posait une question sur le **membre privé**. Autour, les correcteurs testent : la valeur de `this`, l'ordre `super()` / `this`, les getters, et la différence entre copie superficielle et profonde.

**1. this dépend de l'appel, sauf pour une fléchée.**

```javascript
"use strict";                                    // comme dans un module ou une classe
const compte = {
  titulaire: "Sara",
  solde: 500,
  affiche() { return this.titulaire + " : " + this.solde + " DH"; },
  afficheFleche: () => this === compte,          // une fléchée n'a pas son propre this
  plusTard() { return [1].map(() => this.titulaire); }   // fléchée dans une méthode : this de la méthode
};
console.log(compte.affiche());
console.log(compte.afficheFleche(), compte.plusTard());
const f = compte.affiche;                         // méthode détachée de son objet
try { console.log(f()); } catch (e) { console.log(e.name); }
```

```sortie
Sara : 500 DH
false [ 'Sara' ]
TypeError
```

| Écriture | Valeur de this |
|---|---|
| `obj.methode()` | obj |
| fonction détachée `f()` (module ou mode strict) | undefined, donc TypeError en lisant this.x |
| fonction fléchée | le this de l'endroit où elle a été écrite |
| `new C()` | le nouvel objet |

> [!piege] Écrire une **méthode** en fonction fléchée (`afficheFleche: () => this.solde`) : this n'est pas l'objet. Les fléchées sont faites pour les **rappels** (map, addEventListener), pas pour les méthodes.

**2. Une classe complète : privé, statique, getter, héritage.**

```javascript
class Compte {
  #solde = 0;                                     // champ privé
  static nb = 0;
  constructor(titulaire, depot = 0) { this.titulaire = titulaire; this.deposer(depot); Compte.nb++; }
  deposer(m) { if (m < 0) throw new RangeError("montant négatif"); this.#solde += m; return this; }
  get solde() { return this.#solde; }
  toString() { return `${this.titulaire} (${this.#solde} DH)`; }
}
class Epargne extends Compte {
  constructor(titulaire, depot, taux) { super(titulaire, depot); this.taux = taux; }
  interets() { return this.solde * this.taux; }
  toString() { return super.toString() + " épargne"; }
}
const e = new Epargne("Ali", 1000, 0.03);
e.deposer(200).deposer(300);
console.log(String(e), e.interets(), e.solde, Compte.nb);
console.log(e instanceof Compte, Object.keys(e));
e.solde = 9999;                                   // getter sans setter : ignoré
console.log(e.solde);
```

```sortie
Ali (1500 DH) épargne 45 1500 1
true [ 'titulaire', 'taux' ]
1500
```

```etapes Écrire une classe dérivée sans erreur
extends :: class Epargne extends Compte.
super() d'abord :: dans le constructeur, appeler super(…) avant tout this.
Champs privés :: #solde n'est accessible que dans Compte ; la dérivée passe par le getter.
Redéfinir :: toString() dans Epargne ; super.toString() rappelle la version de base.
```

`Object.keys(e)` ne montre pas `#solde` : un champ privé n'est **pas** une propriété ordinaire. Écrire `e.#solde` hors de la classe est une **erreur de syntaxe**, détectée avant même l'exécution.

**3. Copier un objet : trois façons, trois résultats.**

```javascript
const etu = { nom: "Sara", notes: [12, 15], naissance: new Date(2004, 4, 1) };
const sup = { ...etu };                   // copie superficielle
const prof = structuredClone(etu);        // copie profonde
const json = JSON.parse(JSON.stringify(etu));
sup.nom = "Nora"; sup.notes.push(18);
console.log(etu.nom, etu.notes, prof.notes);
console.log(prof.naissance instanceof Date, typeof json.naissance);
```

```sortie
Sara [ 12, 15, 18 ] [ 12, 15 ]
true string
```

> [!retenir] `{ ...obj }` et `Object.assign` copient **le premier niveau** seulement : les tableaux et objets internes restent partagés. `structuredClone` copie tout en profondeur (Date comprise). `JSON.parse(JSON.stringify())` perd les dates (devenues chaînes), les fonctions et `undefined`.

```exercice Classe à écrire
? Écris une classe `Produit` avec un champ privé `#prix`, un constructeur (nom, prix), un getter `prix`, et une méthode `appliquerRemise(p)` qui baisse le prix de p % et lève une RangeError si p n'est pas entre 0 et 100. Que vaut le prix d'un produit à 200 DH après une remise de 15 % ?
reponse: 170
= `class Produit {{ #prix; constructor(nom, prix) {{ this.nom = nom; this.#prix = prix; }} get prix() {{ return this.#prix; }} appliquerRemise(p) {{ if (p < 0 || p > 100) throw new RangeError("remise invalide"); this.#prix *= 1 - p / 100; }} }}`. 200 × 0,85 = **170**.
```

## Ce qui tombe à l'examen

> [!prof] Les objets reviennent partout à l'examen : les éléments de la todo-list et les réponses de fetch sont des objets. Une question de cours sur la syntaxe d'un membre privé (`#secret`) figure dans l'examen blanc inspiré de 2025.

> [!retenir] Copier un objet ne crée pas un nouvel objet : `const q = p` copie la **référence**. Le spread `{ ...p }` copie le premier niveau seulement ; `structuredClone(p)` copie tout en profondeur.

> [!astuce] Pour une classe, vérifie trois choses sur ta copie : `constructor` initialise **this.**attribut, les méthodes n'ont pas le mot function, et un compteur commun à toutes les instances est **static**.

> [!piege] Appeler `new Math()` ou `new JSON()` : ce sont des objets outils, pas des classes.

## S'exercer

```exercice Exercices type TD 2 et examen
? (TD 2, ex. 2) `const prenomBrut = "  aLi ";` Nettoie les espaces, mets en majuscules sans modifier la variable d'origine. Puis génère un entier entre 1 et 1000, et la date du jour au format ISO.
= `const prenomPropre = prenomBrut.trim().toUpperCase();` → `"ALI"` ; `prenomBrut` reste intact (chaînes immuables). `const id = Math.floor(Math.random() * 1000) + 1;` (random donne [0, 1[, donc ×1000 → [0, 1000[, floor → 0..999, +1 → 1..1000). `const iso = new Date().toISOString();`.

? (Examen 2025, Q7) Quelle est la syntaxe d'un membre privé de classe ?
= Le préfixe `#` : `class Compte { #solde = 0; getSolde() { return this.#solde; } }`. Il est inaccessible hors de la classe.

? Pourquoi `const objet = { nom: "A", saluer: () => this.nom }` ne marche-t-il pas ?
= Une fléchée n'a pas son propre `this` : elle prend celui du contexte où l'objet est écrit (global), pas l'objet. Il faut `saluer() { return this.nom; }`.
```

## Flashcards

```cartes
Effets de "use strict" :: Interdit les variables non déclarées, delete sur variable ; this n'est plus l'objet global par défaut.
TypeScript en une phrase :: Sur-ensemble typé de JS, transpilé en .js par tsc.
obj.cle vs obj[cle] :: Point : nom connu à l'écriture. Crochets : nom contenu dans une variable.
this dans une méthode classique :: L'objet qui appelle la méthode.
Rôle d'un setter :: Intercepter l'affectation pour valider la valeur avant de la stocker.
#x vs _x dans une classe :: #x : vraiment privé (ES2022). _x : simple convention « protected ».
super(...) :: Appelle le constructeur parent ; obligatoire avant d'utiliser this dans une classe fille.
Mois de Date :: De 0 (janvier) à 11 (décembre).
Math vs Date :: Math est statique (pas de new). Date s'instancie avec new.
Copie profonde :: Recréer chaque objet imbriqué à une nouvelle adresse (constructeur de copie, ou structuredClone).
```

## QCM du chapitre

```qcm
? Que fait `"use strict"` face à `x = 5` (x non déclaré) ?
- Crée une variable globale x
+ Lève une ReferenceError
- Ignore la ligne
= Le mode strict transforme les erreurs silencieuses en exceptions.

? Dans `compte.deposer(100)`, `this` à l'intérieur de `deposer` désigne :
+ compte
- window
- la fonction deposer
= Dans une méthode classique, this = l'objet avant le point.

? Comment lire la propriété dont le nom est dans la variable `champ` ?
- obj.champ
+ obj[champ]
- obj->champ
= obj.champ chercherait une propriété nommée littéralement "champ".

? Quel mot-clé appelle le constructeur de la classe parente ?
- parent()
+ super()
- this.parent()
= super(...) dans le constructeur de la classe fille.

? Quelle syntaxe déclare un champ **privé** ?
- private solde
- _solde
+ #solde
= `#` est la syntaxe officielle (ES2022). `_` n'est qu'une convention.

? `new Date(2026, 0, 15)` correspond au :
+ 15 janvier 2026
- 15 février 2026
- 0 janvier 2026
= Les mois commencent à 0.

? `new Math()` :
- crée un nouvel objet Math vide
+ lève une TypeError (pas un constructeur)
- renvoie undefined sans erreur
= Math est une boîte à outils statique.

? Après `const s = "abc"; s.toUpperCase();`, `s` vaut :
+ "abc", la chaîne d'origine
- "ABC", modifiée en place
- undefined, la méthode vide s
= Les chaînes sont immuables : la méthode renvoie une nouvelle chaîne.

? `structuredClone` / constructeur de copie servent à :
- copier la référence vers l'objet
+ faire une copie profonde et indépendante
- supprimer l'objet d'origine
= Modifier la copie ne touche plus l'original.

? Pour une méthode d'objet littéral, il faut éviter :
- la syntaxe courte nom() {}, trop récente
- function(), qui ne voit pas l'objet
+ la fléchée, qui n'a pas son propre this
= Le prof l'appelle un anti-pattern.

? `compte.affiche()` où affiche utilise `this.titulaire` : this vaut…
+ L'objet compte
- undefined
- La fonction affiche
- L'objet global
= Appelée avec obj.methode(), une méthode reçoit obj comme this.

? Une méthode écrite en fonction fléchée `afficheFleche: () => this.solde` :
- Voit l'objet comme this
+ Ne voit pas l'objet comme this
- Provoque une SyntaxError
- Voit l'objet seulement en mode strict
= Une fléchée n'a pas son propre this : elle prend celui de l'endroit où l'objet est écrit.

? `const f = compte.affiche; f();` (code en mode strict) :
- Affiche "Sara : 500 DH"
- Affiche "undefined : undefined DH"
+ TypeError : this est undefined
- ReferenceError
= Détachée de l'objet, la fonction est appelée sans this.

? `new Epargne("Ali", 1000, 0.03)` puis `e.deposer(200).deposer(300)`. Que vaut `e.interets()` ?
- `30`
- `1500`
- `36`
+ `45`
= Le solde vaut 1500 (deposer renvoie this, donc on peut enchaîner) ; 1500 × 0,03 = 45.

? Dans le constructeur d'une classe dérivée, que se passe-t-il si on écrit `this.taux = taux;` **avant** `super(…)` ?
+ ReferenceError à l'exécution
- Rien, l'ordre est libre
- SyntaxError à la lecture du fichier
- this.taux est ignoré
= this n'existe pas tant que super() n'a pas été appelé.

? `Object.keys(e)` sur un objet de classe avec un champ `#solde` :
- Contient "#solde"
+ Ne contient pas #solde
- Contient "solde"
- Lève une erreur
= Un champ privé n'est pas une propriété ordinaire de l'objet.

? Dans un module ou en mode strict, `e.solde = 9999;` sur un objet qui n'a qu'un getter `solde` :
- Change le solde
- Crée une nouvelle propriété solde
+ Lève une TypeError
- Change #solde
= Sans setter, l'affectation échoue ; hors mode strict elle est ignorée en silence.

? `const sup = { ...etu }; sup.notes.push(18);` Que devient `etu.notes` (au départ [12, 15]) ?
- `[12, 15]`
- `[18]`
- TypeError : etu est const
+ `[12, 15, 18]`
= La copie superficielle partage le tableau notes.

? Après `JSON.parse(JSON.stringify(etu))`, la date de naissance est devenue :
+ Une chaîne
- Un objet Date
- undefined
- Un nombre de millisecondes
= JSON n'a pas de type date : stringify écrit une chaîne ISO, parse la laisse en chaîne.

? Que donne `e.#solde` écrit **hors** de la classe ?
- undefined
+ SyntaxError, avant toute exécution
- La valeur du solde
- TypeError à l'exécution
= L'accès à un nom privé hors de sa classe est refusé par l'analyseur.
```

## Pour viser 18+

```exercice Références, copies et classes
? const p = { nom: "Ali" }; const q = p; q.nom = "Sara"; Que vaut p.nom ?
reponse: Sara
= **"Sara"** : p et q désignent le même objet. Pour une copie indépendante : `const q = { ...p }`.
? const a = { x: { y: 1 } }; const b = { ...a }; b.x.y = 5; Que vaut a.x.y ?
reponse: 5
= **5** : le spread ne copie que le premier niveau, a.x et b.x restent le même objet. Seul structuredClone(a) aurait laissé 1.
? class Compte { static n = 0; constructor() { Compte.n++; } } On crée trois comptes avec new. Que vaut Compte.n ?
reponse: 3
= **3** : un attribut static appartient à la classe, il est partagé par toutes les instances.
? Que vaut Math.max(...[3, 9, 4]) ?
reponse: 9
= **9** : le spread transforme le tableau en arguments séparés. Sans lui, Math.max([3, 9, 4]) renvoie NaN.
```
