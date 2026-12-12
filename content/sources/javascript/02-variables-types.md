---
id: variables-types
titre: Variables, types et opérateurs
seance: Séance 2 · Syntaxe et fondamentaux (1/2)
importance: 5
---

## Avant de commencer

Tu as déjà déclaré des variables en C ou en Python. Ici, la nouveauté est qu'il existe **trois** mots-clés (`var`, `let`, `const`) qui ne se comportent pas pareil.

```exercice Vérifie ton prérequis
? En C, `int a = 5; int b = a; b = 7;` : que vaut `a` à la fin ?
= `a` vaut toujours 5. L'affectation `b = a` copie la **valeur**. En JavaScript, c'est pareil pour les nombres et les chaînes, mais **pas** pour les objets et les tableaux (Idée 3).
```

## Comment aborder ce chapitre

> [!astuce] Raisonne toujours avec deux questions : **où vit la variable ?** (portée) et **peut-elle changer ?** (mutabilité). `const` par défaut, `let` si la valeur doit changer, `var` jamais.

> [!piege] Écrire `==` au lieu de `===`. `1 == "1"` vaut `true` car JS convertit en silence. Le prof est clair : `===` toujours.

À la fin, tu sais choisir entre `let` et `const`, prévoir ce qu'affiche un code avec hoisting, distinguer primitive et référence, et prévoir une coercition (`5 + "5"`).

## Idée 1 · var, let, const et la portée

La **portée** (scope) dit où une variable est visible. Globale (racine du fichier, visible partout : risque de collisions) ou locale (fonction ou bloc `{}`).

```grille Les trois déclarations
#cols: Portée | Réassignation | Accès avant la déclaration
#rows: var | let | const
fonction (ignore les blocs) | oui | undefined (hoisting)
*bloc {} | *oui | *ReferenceError (TDZ)
*bloc {} | ~non : TypeError | *ReferenceError (TDZ)
```

`var` « fuit » hors d'un `for` ou d'un `if` :

```javascript
for (var i = 0; i < 3; i++) {}
console.log("var après la boucle :", i);

for (let j = 0; j < 3; j++) {}
console.log(typeof j);
```

```sortie
var après la boucle : 3
undefined
```

`typeof j` donne `"undefined"` : `j` n'existe pas hors de la boucle.

## Idée 2 · Le hoisting et la zone morte (TDZ)

Avant d'exécuter, le moteur parcourt le code et enregistre les déclarations. Avec `var`, **la déclaration est hissée, pas la valeur**.

```javascript
function calculerTotal() {
  console.log(total);
  var total = 50;
  console.log(total);
}
calculerTotal();
```

```sortie
undefined
50
```

Le moteur l'a lu comme : `var total; console.log(total); total = 50; ...`.

Avec `let` et `const`, la variable est aussi enregistrée, mais placée dans une **Temporal Dead Zone** jusqu'à sa ligne : y accéder lève une erreur. C'est le principe **fail-fast** : mieux vaut planter tout de suite que continuer avec `undefined`.

```javascript
try {
  console.log(prix);
  let prix = 100;
} catch (e) {
  console.log(e.name);
}
```

```sortie
ReferenceError
```

> [!retenir] `var` → `undefined` en silence. `let`/`const` → `ReferenceError`. Une **déclaration de fonction** (`function f() {}`) est hissée **entièrement** : on peut l'appeler avant sa ligne.

## Idée 3 · Primitives (valeur) et références

```html
<svg viewBox="0 0 560 200" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Deux variables obj1 et obj2 dans la pile pointent vers le même objet dans le tas ; deux nombres a et b ont chacun leur copie">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<text x="90" y="22" text-anchor="middle" font-weight="700">Pile (Stack)</text>
<text x="420" y="22" text-anchor="middle" font-weight="700">Tas (Heap)</text>
<rect x="20" y="35" width="140" height="30" rx="5" fill="none" stroke="currentColor"/><text x="30" y="55">a = 5</text>
<rect x="20" y="70" width="140" height="30" rx="5" fill="none" stroke="currentColor"/><text x="30" y="90">b = 5 (copie)</text>
<rect x="20" y="120" width="140" height="30" rx="5" fill="none" stroke="#D9824F" stroke-width="2"/><text x="30" y="140">obj1 → @A1</text>
<rect x="20" y="155" width="140" height="30" rx="5" fill="none" stroke="#D9824F" stroke-width="2"/><text x="30" y="175">obj2 → @A1</text>
<rect x="330" y="120" width="180" height="65" rx="8" fill="none" stroke="#D9824F" stroke-width="3"/><text x="345" y="145">@A1</text><text x="345" y="168">{ solde: 5000 }</text></g>
<line x1="160" y1="135" x2="328" y2="145" stroke="#D9824F" stroke-width="2"/>
<line x1="160" y1="170" x2="328" y2="160" stroke="#D9824F" stroke-width="2"/>
</svg>
```

- **Primitives** : `number`, `bigint`, `string`, `boolean`, `undefined` (déclarée, sans valeur), `null` (vide **volontaire**), `symbol`. Taille fixe, copiées **par valeur**.
- **Références** : objets `{}`, tableaux `[]`, fonctions. Stockées dans le tas ; la variable ne garde que **l'adresse**.

```javascript
let a = 5;
let b = a;
b = 7;
console.log(a, b);

const compte1 = { solde: 5000 };
const compte2 = compte1;
compte2.solde = 0;
console.log(compte1.solde);
```

```sortie
5 7
0
```

> [!piege] `const compte2 = compte1` ne copie **pas** l'objet (copie superficielle de la référence). Modifier `compte2` modifie `compte1`. Et `const` interdit seulement de **réassigner** la variable : `compte2.solde = 0` est permis.

## Idée 4 · Coercition et opérateurs

Le typage est **faible** : face à deux types différents, JS convertit au lieu de planter.

```javascript
console.log(5 + "5");
console.log(5 - "2");
console.log("3" * "4");
console.log(1 == "1", 1 === "1");
console.log(typeof null, typeof undefined, typeof NaN);
```

```sortie
55
3
12
true false
object undefined number
```

> [!retenir] `+` avec **au moins une chaîne** → concaténation. `-`, `*`, `/` → conversion en nombre. `===` compare **valeur et type**, sans conversion.

Les quatre familles d'opérateurs : arithmétiques (`+ - * / %`), affectation (`= += -=`), comparaison (`== === != !== > <`), logiques (`&& || !`).

Les logiques sont **court-circuités** : dans `a && b`, si `a` est faux, `b` n'est même pas évalué.

```javascript
let appels = 0;
function verifier() { appels++; return true; }
const r = false && verifier();
console.log(r, appels);
```

```sortie
false 0
```

Conventions de nommage vues en cours : `camelCase` (variables, fonctions), `PascalCase` (classes), `SNAKE_CASE` majuscule (constantes, ex. `TAUX_TVA`), `kebab-case` (classes CSS, pas d'identifiant JS car `-` est une soustraction).

## Niveau examen · prévoir ce qu'affiche chaque ligne

Les questions courtes de l'examen 2025 portaient sur let/const/var et les identifiants valides. Le correcteur attend que tu **prévoies** l'affichage, pas que tu récites des définitions. Toutes les sorties ci-dessous viennent de Node.js 22.

**1. Hoisting : ce qui remonte, et avec quelle valeur.**

```javascript
console.log(a);          // var : déclaration remontée, valeur pas encore
var a = 5;
try { console.log(b); } catch (e) { console.log(e.name + " : " + e.message); }
let b = 7;               // let : remontée aussi, mais en zone morte (TDZ) jusqu'ici
console.log(f());        // une déclaration de fonction est remontée en entier
function f() { return "f prête"; }
try { g(); } catch (e) { console.log(e.name); }
var g = () => "g";       // seul « var g » remonte : g vaut undefined
```

```sortie
undefined
ReferenceError : Cannot access 'b' before initialization
f prête
TypeError
```

| Déclaration | Remontée ? | Avant la ligne de déclaration |
|---|---|---|
| `var x` | oui | `undefined` |
| `let x`, `const x`, `class` | oui, en zone morte | ReferenceError |
| `function f() {}` | oui, avec son corps | utilisable |
| `var g = () => …` | seulement `var g` | `undefined`, donc « g is not a function » |

**2. La question piège de la boucle et du timer.** Avec `var`, il n'y a qu'une variable i pour toute la boucle ; quand les timers s'exécutent, elle vaut 3. Avec `let`, chaque tour a sa propre variable j.

```javascript
for (var i = 0; i < 3; i++) setTimeout(() => console.log("var", i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log("let", j), 0);
```

```sortie
var 3
var 3
var 3
let 0
let 1
let 2
```

> [!retenir] C'est la raison officielle de « jamais var » : `var` a une portée de **fonction**, `let` et `const` une portée de **bloc**. Une phrase et cet exemple suffisent pour la question de cours.

**3. Coercition : les huit résultats à connaître.**

```javascript
console.log("5" + 3, "5" - 3, "5" * "2", true + 1);
console.log([] + [], [1, 2] + [3], 1 + null, 1 + undefined);
console.log("10" == 10, "10" === 10, null == undefined, null === undefined);
console.log(0 == "", NaN == NaN, Number.isNaN(NaN), typeof null, typeof NaN);
console.log(0.1 + 0.2 === 0.3, Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
```

```sortie
53 2 10 2
 1,23 1 NaN
true false true false
true false true object number
false true
```

```etapes Prévoir une opération mixte
Un + avec une chaîne :: tout devient chaîne, on concatène ("5" + 3 → "53").
Les autres opérateurs (- * / %) :: tout devient nombre ("5" - 3 → 2).
== :: convertit avant de comparer (piégeux) ; === compare sans convertir.
null et undefined :: égaux entre eux avec ==, à rien d'autre.
NaN :: différent de tout, même de lui-même : tester avec Number.isNaN.
```

> [!piege] `typeof null` vaut "object" : c'est un bug historique du langage, gardé pour la compatibilité. Pour tester null, écris `x === null`.

**4. Valeur ou référence, et ce que protège const.**

```javascript
const t = [1, 2];
const u = t;             // même tableau
u.push(3);
let x = 10;
let y = x;               // copie de la valeur
y++;
const o = { n: 1 };
o.n = 2;                 // permis : const protège la variable, pas l'objet
console.log(t, x, y, o);
try { o = {}; } catch (e) { console.log(e.name); }
```

```sortie
[ 1, 2, 3 ] 10 11 { n: 2 }
TypeError
```

> [!astuce] Phrase-réponse pour const : « const empêche de **réaffecter** la variable, pas de **modifier** l'objet ou le tableau qu'elle désigne ». Pour figer l'objet, `Object.freeze(o)`.

```exercice Prévoir l'affichage
? Qu'affiche `console.log("3" * "4" + "1")` ?
reponse: 121
= "3" * "4" donne le nombre 12 ; 12 + "1" concatène : **121** (une chaîne).
```

## Ce qui tombe à l'examen

> [!prof] Les questions de cours de 2025 portaient sur des points comme let/const/var, typeof et les conversions automatiques. Une question type : « que vaut cette expression ? ».

> [!retenir] La conversion automatique suit une règle simple : avec **+**, s'il y a une chaîne, tout devient chaîne (`"5" + 3` = "53") ; avec **−, *, /**, tout devient nombre (`"5" - 3` = 2).

> [!astuce] Pour prédire `typeof`, retiens les deux exceptions et le reste suit le bon sens : `typeof null` vaut "object" (bug historique du langage) et `typeof NaN` vaut "number".

> [!piege] Utiliser `==` sur la copie : `0 == ""` et `null == undefined` sont vrais. À l'examen, écris toujours `===` et justifie-le d'un mot (« égalité stricte, sans conversion »).

## S'exercer

```exercice Exercices type TD 1
? (TD 1, ex. 1.1) Où sont stockées une primitive et une référence ? Que contient la variable dans chaque cas ?
= Une primitive (String, Number…) est stockée dans la **pile** : la variable contient la valeur elle-même, taille fixe, accès rapide. Pour une référence (Object, Array), l'objet est alloué dans le **tas** ; la variable, dans la pile, ne contient que son **adresse**.

? (TD 1, ex. 2 A) `const codeSaisi = "404"; if (codeSaisi == 404) {...}`. Quelle est la faille ? Corrige.
= `==` provoque une conversion implicite (la chaîne devient un nombre) : la condition passe alors que les types diffèrent. Correction : `if (codeSaisi === "404")`, ou conversion explicite `if (Number(codeSaisi) === 404)`.

? Que vaut `"10" - 3 + "1"` ?
indice: De gauche à droite : d'abord `-`, puis `+`.
reponse: 71
= `"10" - 3` donne le nombre 7 (le `-` convertit). Puis `7 + "1"` concatène : `"71"`.
```

## Flashcards

```cartes
var, let, const : portées :: var → fonction (ignore les blocs). let et const → bloc {}.
Accès à une var avant sa déclaration :: undefined (seule la déclaration est hissée).
Accès à un let avant sa déclaration :: ReferenceError : la variable est dans la Temporal Dead Zone.
Règle d'or du prof sur const :: const par défaut ; let seulement si la valeur doit changer (ex. compteur de boucle).
Les 7 types primitifs :: number, bigint, string, boolean, undefined, null, symbol.
undefined vs null :: undefined : déclarée sans valeur (état par défaut du moteur). null : vide volontaire, mis par le développeur.
5 + "5" et 5 - "2" :: "55" (concaténation) et 3 (conversion en nombre).
== vs === :: == compare après conversion. === compare valeur ET type, sans conversion.
let b = obj (objet) copie quoi ? :: Seulement la référence : les deux variables pointent vers le même objet.
```

## QCM du chapitre

```qcm
? Quelle déclaration a une portée de **fonction** et ignore les blocs ?
+ var
- let
- const
= `var` ne respecte pas les accolades d'un `if` ou d'un `for` : elle « fuit » dans toute la fonction.

? Que fait `const x = 1; x = 2;` ?
- x vaut 2, sans erreur
+ TypeError : constante réassignée
- ReferenceError : x n'existe pas
= `const` verrouille l'identifiant : toute réassignation lève une TypeError.

? `console.log(n); var n = 3;` affiche :
- 3
+ undefined
- ReferenceError
= La déclaration `var n` est hissée, l'affectation reste à sa place.

? `console.log(n); let n = 3;` donne :
- undefined
- 3
+ ReferenceError (TDZ)
= `let` est dans la zone morte temporelle jusqu'à sa ligne : échec rapide.

? Que vaut `5 + "5"` ?
- 10
+ "55"
- NaN
= Avec une chaîne, `+` concatène.

? Que vaut `5 - "2"` ?
+ 3
- "52"
- NaN
= `-` force la conversion en nombre.

? `1 === "1"` vaut :
- true
+ false
- TypeError
= Égalité stricte : types différents, donc false.

? `const t = [1, 2]; t.push(3);` est-il valide ?
+ Oui : const bloque la variable, pas le contenu
- Non : TypeError, t est constant
- Non : ReferenceError sur push
= La variable pointe toujours vers le même tableau ; seul son contenu change.

? `typeof null` renvoie :
- "null"
+ "object"
- "undefined"
= C'est une bizarrerie historique de JavaScript : null est pourtant une primitive.

? Dans `false && f()`, la fonction `f` :
- est appelée une fois
+ n'est pas appelée (court-circuit)
- provoque une erreur
= Le résultat est déjà connu (faux), la suite n'est pas évaluée.

? `console.log(a); var a = 5;` affiche :
+ `undefined`
- `5`
- ReferenceError
- `null`
= La déclaration var remonte, mais pas l'affectation.

? `console.log(b); let b = 7;` donne :
- `undefined`
+ ReferenceError
- `7`
- `null`
= let remonte en zone morte temporelle : on ne peut pas y accéder avant la déclaration.

? `g(); var g = () => "g";` donne :
- `"g"`
- ReferenceError
+ TypeError
- `undefined`
= Seul var g remonte, avec la valeur undefined ; appeler undefined lève une TypeError.

? `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);` affiche :
- 0 1 2
- 0 0 0
- 2 2 2
+ 3 3 3
= Une seule variable i, qui vaut 3 quand les timers s'exécutent.

? Même boucle avec `let i` :
+ 0 1 2
- 3 3 3
- 1 2 3
- 0 0 0
= let crée une nouvelle variable à chaque tour : chaque rappel garde la sienne.

? `"5" + 3` et `"5" - 3` valent :
- `8` et `2`
+ `"53"` et `2`
- `"53"` et `"2"`
- `8` et `"53"`
= + avec une chaîne concatène ; - convertit toujours en nombre.

? `[1, 2] + [3]` vaut :
- `[1, 2, 3]`
- `"1,2,3"`
+ `"1,23"`
- `6`
= Les tableaux deviennent des chaînes ("1,2" et "3") puis sont concaténés.

? Quelle comparaison vaut `true` ?
- `NaN == NaN`
- `null === undefined`
- `"10" === 10`
+ `null == undefined`
= == considère null et undefined égaux ; NaN n'est égal à rien.

? `const o = { n: 1 }; o.n = 2;` :
+ Fonctionne : o.n vaut 2
- TypeError : assignment to constant
- o.n reste 1 sans erreur
- SyntaxError
= const empêche de réaffecter o, pas de modifier ses propriétés.

? `typeof null` vaut :
- `"null"`
+ `"object"`
- `"undefined"`
- `"number"`
= Bug historique conservé ; on teste null avec === null.

? `0.1 + 0.2 === 0.3` vaut :
- `true`
- `NaN`
+ `false`
- Une erreur d'arrondi levée
= Les nombres sont des flottants binaires : 0.1 + 0.2 vaut 0.30000000000000004.
```

## Pour viser 18+

```exercice Que vaut l'expression ?
? Que vaut "5" + 3 ?
reponse: 53
= **"53"** (une chaîne) : avec +, la présence d'une chaîne transforme tout en concaténation.
? Que vaut "5" - 3 ?
reponse: 2
= **2** (un nombre) : − n'existe que pour les nombres, donc "5" est converti.
? Que vaut typeof null ?
reponse: object
= **"object"**, un bug de la première version du langage jamais corrigé pour ne pas casser le web.
? Que vaut 0.1 + 0.2 === 0.3 (true ou false) ?
reponse: false
= **false** : 0.1 + 0.2 vaut 0.30000000000000004 à cause du codage binaire des décimaux. Pour comparer des prix, compare des centimes entiers ou utilise une marge.
```
