---
id: controle-fonctions
titre: Conditions, boucles et fonctions
seance: Séance 2 · Syntaxe et fondamentaux (2/2)
importance: 5
---

## Avant de commencer

Tu connais `if`, `for` et `while` en C : la syntaxe est presque la même. Ce chapitre insiste sur ce qui est **propre à JS** : valeurs truthy/falsy, `for...of` / `for...in`, arguments manquants.

```exercice Vérifie ton prérequis
? Combien de fois s'affiche « Connexion... » ? `let t = 0; while (t < 3) { console.log("Connexion..."); t++; }`
reponse: 3
= 3 fois (t vaut 0, 1, 2). Sans `t++`, la boucle serait infinie et figerait le thread principal.
```

## Comment aborder ce chapitre

> [!astuce] Avant de lire un `if`, demande-toi : **cette valeur est-elle falsy ?** La liste des valeurs fausses est courte et fermée. Tout le reste est vrai.

> [!piege] Oublier `break` dans un `switch`. Sans lui, l'exécution « tombe » dans les `case` suivants (fall-through). C'est l'exercice 2 B du TD 1.

À la fin, tu sais choisir la bonne boucle, écrire un `switch` correct, et sécuriser une fonction avec des paramètres par défaut.

## Idée 1 · Conditions, truthy/falsy, switch, ternaire

`if / else if / else` : le moteur teste de haut en bas et **sort dès qu'une condition est vraie**.

```grille Les 6 valeurs falsy (tout le reste est truthy)
#cols: valeur
#rows: 1 | 2 | 3 | 4 | 5 | 6
*false
*0
*"" (chaîne vide)
*null
*undefined
*NaN
```

> [!piege] `[]`, `{}`, `"0"` et `"false"` sont **truthy**. Pour tester un tableau vide, écris `if (tab.length === 0)`.

Le `switch` compare avec `===` (pas de conversion) :

```javascript
const niveauAcces = "Moderateur";
switch (niveauAcces) {
  case "Admin":
    console.log("Accès total");
    break;
  case "Moderateur":
    console.log("Accès édition");
    break;
  case "Invite":
    console.log("Accès lecture seule");
    break;
  default:
    console.log("Accès refusé");
}
```

```sortie
Accès édition
```

Le **ternaire** `condition ? siVrai : siFaux` sert à une affectation simple : `const statut = age >= 18 ? "Majeur" : "Mineur";`. Ne pas les imbriquer.

## Idée 2 · Les boucles et break / continue

```grille Quelle boucle choisir ?
#cols: Quand l'utiliser | break / continue ?
#rows: while | do...while | for | forEach | for...of | for...in
nombre de tours inconnu | oui
au moins un tour garanti (menu) | oui
*nombre de tours connu | *oui
effet sur chaque élément d'un tableau | ~non : impossible de l'arrêter
*valeurs d'un tableau, d'une chaîne | *oui
clés d'un objet | oui (jamais sur un tableau)
```

`continue` saute le tour en cours ; `break` arrête toute la boucle.

```javascript
for (let i = 0; i < 10; i++) {
  if (i === 3) continue;
  if (i === 7) break;
  console.log("Traitement du lot :", i);
}
```

```sortie
Traitement du lot : 0
Traitement du lot : 1
Traitement du lot : 2
Traitement du lot : 4
Traitement du lot : 5
Traitement du lot : 6
```

`for...of` donne les **valeurs**, `for...in` les **clés** :

```javascript
const serveurs = ["Web", "BDD"];
for (const nom of serveurs) console.log("valeur :", nom);

const config = { host: "localhost", port: 5432 };
for (const cle in config) console.log(cle, "=>", config[cle]);

for (const i in serveurs) console.log(typeof i);
```

```sortie
valeur : Web
valeur : BDD
host => localhost
port => 5432
string
string
```

La dernière boucle montre pourquoi `for...in` sur un tableau est déconseillé : les indices arrivent sous forme de **chaînes** `"0"`, `"1"`.

> [!attention] Sur la diapo, le commentaire dit que `const` convient dans `for (const x of ...)` « car la variable est réaffectée à chaque cycle ». C'est l'inverse : à chaque tour, une **nouvelle** variable est créée ; elle n'est jamais réaffectée, c'est pour ça que `const` est permis. Dans un `for (let i = 0; ...; i++)` classique, `const` est interdit car `i++` réaffecte.

## Idée 3 · Fonctions : déclaration, appel, arguments

```flux Ce qui se passe à l'appel
appel f(…) -> push du contexte dans la Call Stack -> exécution -> return : valeur renvoyée -> pop du contexte
```

- **Déclaration** : `function nom(params) { ... }` enregistre la fonction ; rien ne s'exécute. Elle est **hissée** : on peut l'appeler avant sa ligne.
- **Appel** : `nom(args)`. Sans les parenthèses, `nom` désigne la fonction elle-même, sans l'exécuter.
- **Paramètres** (dans la signature) vs **arguments** (valeurs passées à l'appel).
- Sans `return`, une fonction renvoie `undefined`. Après `return`, le code est mort.

JS **ne vérifie pas** le nombre d'arguments : il manque → `undefined` ; il y en a trop → ignorés.

```javascript
function calculerCout(prix, quantite, fraisPort) {
  return prix * quantite + fraisPort;
}
console.log(calculerCout(100, 2, 10));
console.log(calculerCout(100));
console.log(calculerCout(100, 2, 10, "CodePromo"));

function calculerCoutSecurise(prix, quantite = 1, fraisPort = 0) {
  return prix * quantite + fraisPort;
}
console.log(calculerCoutSecurise(100));
```

```sortie
210
NaN
210
100
```

> [!retenir] **Paramètres par défaut (ES6)** = programmation défensive : `function f(a = 0, b = 0)`. Ils évitent la cascade `undefined` → `NaN`.

> [!attention] Une diapo qualifie le hoisting de « comportement asynchrone ». Le mot est mal choisi : le hoisting vient de la phase de **création** (le moteur lit les déclarations avant d'exécuter). Cela n'a rien à voir avec l'asynchronisme (Event Loop, chapitre 5).

## Niveau examen · truthy, switch, paramètres, fermetures

**1. Les huit valeurs falsy, et pas une de plus.** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Tout le reste est truthy, y compris `"0"`, `" "`, `"false"`, `[]` et `{}`.

```javascript
const valeurs = [0, "", "0", " ", null, undefined, NaN, [], {}, -1, false, "false"];
console.log(valeurs.filter((v) => !v).length, "valeurs falsy sur", valeurs.length);
console.log(valeurs.filter(Boolean));
```

```sortie
6 valeurs falsy sur 12
[ '0', ' ', [], {}, -1, 'false' ]
```

**2. switch : sans break, on « tombe » dans le cas suivant.**

```javascript
function note(n) {
  let r = "";
  switch (true) {
    case n >= 16: r += "TB ";
    case n >= 14: r += "B ";  break;
    case n >= 10: r += "P ";  break;
    default:      r += "R ";
  }
  return r.trim();
}
console.log(note(17), "|", note(15), "|", note(11), "|", note(8));
```

```sortie
TB B | B | P | R
```

Pour 17 : le premier cas est vrai, il n'y a pas de break, on exécute aussi le cas suivant (« B ») jusqu'au break. `switch (true)` avec des conditions dans les case est une astuce utile pour des intervalles.

**3. Paramètres par défaut et paramètres du reste.** La valeur par défaut est recalculée **à chaque appel**, et seulement si l'argument vaut `undefined` (pas `null`).

```javascript
let compteur = 0;
function id(x = ++compteur) { return x; }      // évalué à CHAQUE appel sans argument
console.log(id(), id(), id(10), id(undefined), id(null));
function somme(...nb) { return nb.reduce((s, v) => s + v, 0); }
console.log(somme(), somme(1, 2, 3), somme(...[4, 5]));
```

```sortie
1 2 10 3 null
0 6 9
```

**4. Fermeture : une variable privée sans classe.**

```javascript
function creerCompteur(depart = 0) {
  let n = depart;                       // variable privée, gardée par la fermeture
  return { incr: () => ++n, lire: () => n };
}
const c1 = creerCompteur(), c2 = creerCompteur(100);
c1.incr(); c1.incr(); c2.incr();
console.log(c1.lire(), c2.lire(), typeof n);
```

```sortie
2 101 undefined
```

> [!retenir] Une fonction garde l'accès aux variables de la fonction qui l'a créée, même après la fin de celle-ci. Chaque appel de `creerCompteur` crée un n différent.

**5. L'erreur qui coûte le plus à l'examen : afficher au lieu de renvoyer.**

```javascript
function afficheSomme(t) { let s = 0; for (const v of t) s += v; console.log(s); }
function sommeOK(t)     { let s = 0; for (const v of t) s += v; return s; }
const a = afficheSomme([1, 2, 3]);
const b = sommeOK([1, 2, 3]);
console.log(a, b);
```

```sortie
6
undefined 6
```

> [!piege] L'énoncé dit « écrire une fonction qui **renvoie** » : il faut `return`. Une fonction sans return renvoie `undefined`, et le correcteur retire les points de la question même si l'affichage est juste.

```exercice Paramètre par défaut
? `function f(a, b = a * 2) {{ return a + b; }}` Que renvoie `f(3)` ? Et `f(3, null)` ?
reponse: 9
= f(3) : b vaut 6, résultat **9**. f(3, null) : null n'est pas undefined, donc b = null, converti en 0 dans l'addition : 3.
```

## Ce qui tombe à l'examen

> [!prof] L'exercice 2 de l'examen 2025 demandait d'**écrire des fonctions sur un tableau**. Les boucles et les fonctions de ce chapitre en sont la base : savoir écrire une fonction qui parcourt, compte, cherche un maximum.

> [!retenir] Une fonction d'examen bien notée : un **nom explicite**, des **paramètres** (pas de variables globales), un **return** (pas de console.log à la place), et un cas limite traité (tableau vide).

> [!astuce] Avant d'écrire la boucle, écris sur ta copie un appel et son résultat attendu : `moyenne([12, 15, 9])` → 12. Tu sais alors exactement ce que doit renvoyer ta fonction, et le correcteur voit que tu as testé.

> [!piege] Confondre `return` et `console.log`. Une fonction qui affiche au lieu de renvoyer ne peut pas être réutilisée dans une autre : le correcteur retire des points.

## S'exercer

```exercice Exercices type TD 1 et TP 1
? (TD 1, ex. 1.2) `console.log(initialisationApp()); function initialisationApp() { let statut = "Actif"; return statut; } console.log(statut);` : que se passe-t-il ?
= Ligne 1 : affiche `Actif`. La déclaration de fonction est hissée entièrement, on peut l'appeler avant. Dernière ligne : `ReferenceError: statut is not defined`. `statut` est locale à la fonction, invisible depuis la portée globale.

? (TD 1, ex. 3) `const transactions = [102, 105, "erreur", 108, 110, 404, 115];` Avec un `for` classique : ignorer ce qui n'est pas un nombre, s'arrêter à 404, afficher les autres.
= On utilise `continue` pour filtrer et `break` pour couper :
`for (let i = 0; i < transactions.length; i++) { if (typeof transactions[i] !== "number") continue; if (transactions[i] === 404) break; console.log(transactions[i]); }`
Affiche 102, 105, 108, 110. 115 n'est jamais atteint.

? (TD 1, ex. 4) Écris `calculerSalaireNet(tauxHoraire, heuresTravaillees, bonus)`. Par défaut : taux 15, heures 0, bonus 0. Brut = taux × heures. Net = brut − 20 % + bonus. Elle **retourne** le net. Que vaut `calculerSalaireNet(20, 100)` ?
reponse: 1600
= `function calculerSalaireNet(tauxHoraire = 15, heuresTravaillees = 0, bonus = 0) { const brut = tauxHoraire * heuresTravaillees; return brut * 0.8 + bonus; }`. Brut = 2000, net = 1600 + 0 = 1600. L'appel vide `calculerSalaireNet()` donne 0, pas `NaN`.
```

## Flashcards

```cartes
Les 6 valeurs falsy :: false, 0, "" (chaîne vide), null, undefined, NaN.
[] et {} dans un if :: Truthy ! Tester tab.length ou Object.keys(obj).length.
switch : quel type d'égalité ? :: Stricte (===).
Rôle de break dans un switch :: Empêche le fall-through (exécution des case suivants).
forEach et break :: Impossible : forEach ne peut pas être interrompu.
for...of vs for...in :: of → valeurs (tableaux, chaînes, Map, Set). in → clés d'un objet.
Fonction appelée avec trop peu d'arguments :: Les paramètres manquants valent undefined (souvent NaN au calcul).
Valeur renvoyée sans return :: undefined.
maFonction vs maFonction() :: Sans () : la fonction elle-même. Avec () : on l'exécute.
```

## QCM du chapitre

```qcm
? Laquelle de ces valeurs est **truthy** ?
- 0
- ""
+ "0"
- NaN
= Une chaîne non vide est vraie, même si elle contient "0".

? Dans un `switch` sans `break`, que se passe-t-il quand un `case` correspond ?
- Seul ce case s'exécute, puis on sort
+ Ce case puis tous les suivants s'exécutent
- Une erreur de syntaxe est levée
= C'est le fall-through.

? Quelle boucle exécute son bloc **au moins une fois** ?
- while
+ do...while
- for
= La condition est testée à la fin du tour.

? Peut-on arrêter un `forEach` avec `break` ?
- Oui, comme dans un for classique
+ Non, break y est une erreur de syntaxe
- Oui, avec un return dans le callback
= `forEach` parcourt toujours tout. `return` ne fait que passer à l'élément suivant.

? `for (const i in ["a", "b"])` donne `i` de type :
- number
+ string
- undefined
= for...in énumère des clés, toujours sous forme de chaînes.

? `function f(a, b) { return a + b; }` puis `f(2)` renvoie :
- 2
+ NaN
- TypeError
= b vaut undefined, et 2 + undefined donne NaN.

? Comment rendre `b` optionnel à 0 ?
+ `function f(a, b = 0)`
- `function f(a, b ?= 0)`
- `function f(a, optional b)`
= Paramètre par défaut ES6.

? Une fonction déclarée avec `function nom() {}` peut être appelée :
+ avant sa ligne de définition (hoisting)
- après sa définition, pas avant
- dans le bloc où elle est écrite, pas ailleurs
= Les déclarations de fonction sont hissées entièrement.

? `const r = age >= 18 ? "Majeur" : "Mineur";` avec age = 16 donne :
- "Majeur"
+ "Mineur"
- undefined
= La condition est fausse, on prend la troisième partie.

? Que vaut `typeof f` pour une fonction `f`, et que fait `f` sans parenthèses ?
+ "function" ; rien n'est exécuté
- "object" ; la fonction s'exécute
- "undefined" ; erreur
= Sans (), on manipule la fonction comme une valeur.

? Combien de ces valeurs sont falsy : `0, "", "0", " ", null, undefined, NaN, [], {}, -1, false, "false"` ?
+ 6
- 4
- 9
- 8
= 0, "", null, undefined, NaN et false. "0", " ", "false", [] et {} sont truthy.

? Lequel est **truthy** ?
- `0`
+ `[]`
- `""`
- `NaN`
= Un tableau, même vide, est un objet : il est truthy.

? Dans le switch(true) du cours, que renvoie `note(17)` ?
- `"TB"`
- `"TB B P R"`
+ `"TB B"`
- `"B"`
= Sans break après TB, l'exécution continue dans le cas suivant jusqu'au break.

? `let c = 0; function id(x = ++c) { return x; }` : que donnent `id(), id(), id(10), id(undefined), id(null)` ?
- `1 1 10 1 null`
- `1 2 10 undefined null`
- `1 2 10 3 4`
+ `1 2 10 3 null`
= Le défaut est réévalué à chaque appel, uniquement quand l'argument vaut undefined.

? `function somme(...nb)` appelée par `somme()` : que vaut nb ?
+ Un tableau vide `[]`
- `undefined`
- `null`
- Une erreur
= Le paramètre du reste est toujours un vrai tableau.

? Après `c1.incr(); c1.incr(); c2.incr();` avec c1 partant de 0 et c2 de 100, que donne `c1.lire(), c2.lire(), typeof n` ?
- `3 3 number`
+ `2 101 undefined`
- `2 101 number`
- `101 101 undefined`
= Chaque compteur a sa propre variable n, invisible de l'extérieur.

? Une fonction qui fait `console.log(s)` sans `return` : que vaut `const a = f([1, 2, 3]);` ?
- `6`
- `"6"`
+ `undefined`
- `null`
= Sans return, une fonction renvoie undefined.

? Quelle boucle parcourt les **valeurs** d'un tableau ?
- `for (const v in t)`
- `for (v : t)`
- `foreach (v in t)`
+ `for (const v of t)`
= for…of parcourt les valeurs ; for…in parcourt les clés (indices sous forme de chaînes).

? `function f(a, b = a * 2) { return a + b; }` : que renvoie `f(3, null)` ?
+ `3`
- `9`
- `NaN`
- `null`
= null n'est pas undefined : b vaut null, converti en 0.
```
