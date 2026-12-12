---
id: tableaux-callbacks
titre: Tableaux (map, filter, reduce), callbacks et Event Loop
seance: Séance 3 · Tableaux, objets et fonctions avancées (2/2)
importance: 5
---

## Avant de commencer

Il faut savoir écrire une fonction qui reçoit un paramètre et renvoie une valeur (chapitre 3).

```exercice Vérifie ton prérequis
? Que renvoie `function double(x) { return x * 2; }` pour `double(21)` ?
reponse: 42
= 42. Dans ce chapitre, on va **passer** `double` à une autre fonction au lieu de l'appeler nous-mêmes.
```

## Comment aborder ce chapitre

> [!astuce] Avant `map`, `filter`, `find`, `reduce`, pose-toi une question : **qu'est-ce que je veux à la fin ?** Un tableau de même taille → `map`. Un sous-tableau → `filter`. Un seul élément → `find`. Une seule valeur (somme, total) → `reduce`.

> [!piege] Oublier `return` dans un callback entre accolades : `t.map(x => { x * 2 })` donne `[undefined, undefined, ...]`. Sans accolades, le retour est implicite.

À la fin, tu sais transformer un tableau sans boucle, écrire des callbacks et des fléchées, et prévoir l'ordre d'affichage d'un code avec `setTimeout(..., 0)`.

## Idée 1 · Créer un tableau

- Littéral (standard) : `const ports = [80, 443, 8080];`
- `new Array(100)` : 100 cases vides (rare).
- `Array.from("CODE")` : tableau à partir d'un itérable → `["C", "O", "D", "E"]`.

Méthodes de base utiles en TD et examen : `push` (ajoute à la fin), `pop`, `length`, `includes`, `indexOf`, `sort`.

```javascript
const t = [12, 3, 90, 7, 99];
console.log([...t].sort());
console.log([...t].sort((a, b) => a - b));
console.log([...t].sort((a, b) => b - a));
```

```sortie
[ 12, 3, 7, 90, 99 ]
[ 3, 7, 12, 90, 99 ]
[ 99, 90, 12, 7, 3 ]
```

> [!piege] `sort()` sans argument trie **comme du texte** ("12" avant "3"). Pour des nombres : `(a, b) => a - b` (croissant) ou `(a, b) => b - a` (décroissant). C'est la question 5 de l'examen 2025. Attention aussi : `sort` **modifie** le tableau (d'où la copie `[...t]`).

## Idée 2 · map, filter, find, reduce

```grille Ce que renvoie chaque méthode sur [100, 250, 400]
#cols: appel | résultat | taille
#rows: map | filter | find | reduce
p => p * 1.2 | *[120, 300, 480] | 3
p => p > 200 | *[250, 400] | 2 (ou [])
p => p > 200 | *250 | 1 élément (ou undefined)
(acc, p) => acc + p, 0 | *750 | 1 valeur
```

Aucune de ces méthodes ne modifie le tableau d'origine.

```javascript
const parcServeurs = [
  { id: "SRV-01", statut: "actif", charge: 85 },
  { id: "SRV-02", statut: "inactif", charge: 0 },
  { id: "SRV-03", statut: "actif", charge: 92 },
  { id: "SRV-04", statut: "maintenance", charge: 10 }
];
const actifs = parcServeurs.filter(s => s.statut === "actif");
const ids = actifs.map(s => s.id);
const total = parcServeurs.reduce((acc, s) => acc + s.charge, 0);
const critique = parcServeurs.find(s => s.charge > 90);
console.log(ids);
console.log(total);
console.log(critique.id);
```

```sortie
[ 'SRV-01', 'SRV-03' ]
187
SRV-03
```

C'est l'exercice 1 du TD 2.

```etapes Comment reduce calcule 187
Départ :: l'accumulateur vaut la valeur initiale 0.
SRV-01 :: 0 + 85 = 85.
SRV-02 :: 85 + 0 = 85.
SRV-03 :: 85 + 92 = 177.
SRV-04 :: 177 + 10 = 187. Fin : reduce renvoie 187.
```

> [!prof] Toujours donner la **valeur initiale** de `reduce` (le `0`). Sans elle, `[].reduce(...)` lève une TypeError.

## Idée 3 · Callbacks et fonctions fléchées

Un **callback** est une fonction A passée en argument à une fonction B, qui décide **quand** l'appeler (**inversion de contrôle**). En JS, les fonctions sont des **citoyens de première classe** : on les range dans des variables, on les passe, on les renvoie.

```javascript
function traiterTransactionFlexible(montant, actionSuivante) {
  const total = montant * 1.2;
  actionSuivante(total);
}
function archiver(m) { console.log("Archivé : " + m); }
function envoyerSMS(m) { console.log("SMS envoyé pour : " + m); }

traiterTransactionFlexible(100, archiver);
traiterTransactionFlexible(500, envoyerSMS);
```

```sortie
Archivé : 120
SMS envoyé pour : 600
```

La même fonction de calcul sert deux scénarios : c'est la **séparation des préoccupations**. Appeler `archiver` directement dans la fonction l'aurait rendue rigide.

Les trois écritures d'un même callback :

```flux Du plus long au plus court
function(prix) { return prix * 1.2; } -> (prix) => { return prix * 1.2; } -> prix => prix * 1.2
```

Une fléchée **n'a pas son propre `this`** : elle prend celui du contexte où elle est écrite (portée lexicale). C'est utile dans un `setTimeout` à l'intérieur d'une méthode :

```javascript
const serveur = {
  nom: "Serveur_DB",
  demarrer() {
    setTimeout(function () { console.log("classique : " + this.nom); }, 0);
    setTimeout(() => { console.log("fléchée : " + this.nom); }, 0);
  }
};
serveur.demarrer();
```

```sortie
classique : undefined
fléchée : Serveur_DB
```

## Idée 4 · Call Stack, Web APIs, Task Queue, Event Loop

```html
<svg viewBox="0 0 600 210" style="width:100%;max-width:600px;display:block;margin:10px auto" role="img" aria-label="Le callback de setTimeout passe de la Call Stack aux Web APIs, puis à la Task Queue ; l'Event Loop le remet dans la pile quand elle est vide">
<g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle">
<rect x="20" y="30" width="150" height="150" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="95" y="22" font-weight="700">Call Stack (LIFO)</text>
<rect x="35" y="140" width="120" height="28" rx="4" fill="none" stroke="currentColor"/><text x="95" y="159">global</text>
<rect x="225" y="30" width="150" height="70" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="300" y="22" font-weight="700">Web APIs</text><text x="300" y="70">timer 0 ms</text>
<rect x="425" y="30" width="155" height="70" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="502" y="22" font-weight="700">Task Queue (FIFO)</text><text x="502" y="70" fill="#D9824F" font-weight="700">callback</text>
<text x="300" y="165" fill="#D9824F" font-weight="700">Event Loop : pile vide ? alors push</text></g>
<line x1="170" y1="60" x2="222" y2="60" stroke="currentColor" stroke-width="2"/>
<line x1="375" y1="65" x2="422" y2="65" stroke="currentColor" stroke-width="2"/>
<path d="M500 100 C500 160 300 190 172 150" fill="none" stroke="#D9824F" stroke-width="3"/>
</svg>
```

- **Call Stack** (LIFO) : chaque appel fait un *push*, chaque `return` un *pop*. Une récursion sans fin la sature (*stack overflow*).
- **Web APIs** : le navigateur (ou Node) gère en arrière-plan les tâches longues (timers, réseau).
- **Task Queue** (FIFO) : les callbacks terminés y attendent leur tour.
- **Event Loop** : si (et seulement si) la pile est **vide**, elle prend le premier callback de la file et le pousse dans la pile.

```javascript
console.log("A - Initialisation du système");
setTimeout(() => {
  console.log("B - Nettoyage de la mémoire terminé");
}, 0);
console.log("C - Démarrage des processus");
```

```sortie
A - Initialisation du système
C - Démarrage des processus
B - Nettoyage de la mémoire terminé
```

> [!retenir] **0 ms ne veut pas dire « tout de suite ».** Le callback passe forcément par la Task Queue, et attend que tout le code synchrone soit fini. Ordre : A, C, B (TD 2, ex. 4).

> [!attention] Une diapo dit que l'Event Loop est « intégrée au moteur ». Plus précisément, elle est fournie par le **runtime** (navigateur ou Node.js), pas par V8 lui-même, comme les Web APIs.

## Niveau examen · sort, map/filter/reduce, et l'ordre de la boucle d'événements

L'exercice 2 de l'examen 2025 demandait des fonctions sur un tableau : **filter, reduce, tri décroissant**. Trois pièges y coûtent des points : le tri par défaut, la modification du tableau d'origine, et le reduce sans valeur initiale.

**1. sort trie des chaînes et modifie le tableau.**

```javascript
const t = [10, 9, 1, 25, 100];
console.log([...t].sort());                    // ordre des CHAÎNES par défaut
console.log([...t].sort((a, b) => b - a));     // décroissant numérique
const u = t.toSorted((a, b) => a - b);         // ES2023 : nouvelle copie triée
console.log(t, u);
```

```sortie
[ 1, 10, 100, 25, 9 ]
[ 100, 25, 10, 9, 1 ]
[ 10, 9, 1, 25, 100 ] [ 1, 9, 10, 25, 100 ]
```

> [!piege] `[10, 9, 1, 25, 100].sort()` donne `[1, 10, 100, 25, 9]` : sans comparateur, les nombres sont comparés comme des **chaînes**. Et `sort` trie **sur place** : copie d'abord avec `[...t]` ou utilise `toSorted`.

```etapes Choisir le comparateur
Croissant :: (a, b) => a - b
Décroissant :: (a, b) => b - a
Par propriété :: (x, y) => x.note - y.note
Par chaîne :: (x, y) => x.nom.localeCompare(y.nom)
```

**2. Les méthodes de tableau sur un vrai jeu de données.**

```javascript
const etudiants = [
  { nom: "Sara", note: 15, filiere: "MI" },
  { nom: "Ali", note: 8, filiere: "BCG" },
  { nom: "Nora", note: 12, filiere: "MI" },
  { nom: "Omar", note: 17, filiere: "BCG" },
];
const admis = etudiants.filter((e) => e.note >= 10).map((e) => e.nom);
const moyenne = etudiants.reduce((s, e) => s + e.note, 0) / etudiants.length;
const meilleur = etudiants.reduce((m, e) => (e.note > m.note ? e : m));
const parFiliere = etudiants.reduce((acc, e) => {
  (acc[e.filiere] ??= []).push(e.nom);
  return acc;
}, {});
console.log(admis, moyenne, meilleur.nom);
console.log(parFiliere);
console.log(etudiants.find((e) => e.note > 20), etudiants.findIndex((e) => e.nom === "Nora"));
console.log(etudiants.some((e) => e.note < 10), etudiants.every((e) => e.note >= 8));
```

```sortie
[ 'Sara', 'Nora', 'Omar' ] 13 Omar
{ MI: [ 'Sara', 'Nora' ], BCG: [ 'Ali', 'Omar' ] }
undefined 2
true true
```

| Méthode | Renvoie | Si rien ne correspond |
|---|---|---|
| `filter` | un nouveau tableau | `[]` |
| `map` | un nouveau tableau de même longueur | — |
| `find` / `findIndex` | l'élément / son indice | `undefined` / `-1` |
| `some` / `every` | un booléen | `false` / `true` |
| `reduce` | une seule valeur (nombre, objet, tableau…) | dépend de la valeur initiale |

**3. reduce : toujours donner la valeur initiale.**

```javascript
try { [].reduce((s, v) => s + v); } catch (e) { console.log(e.name + " : " + e.message); }
console.log([].reduce((s, v) => s + v, 0));
```

```sortie
TypeError : Reduce of empty array with no initial value
0
```

**4. Boucle d'événements : synchrone, puis microtâches, puis macrotâches.**

```javascript
console.log("1 synchrone");
setTimeout(() => console.log("5 macrotâche (timer)"), 0);
Promise.resolve().then(() => console.log("3 microtâche"))
                 .then(() => console.log("4 microtâche suivante"));
queueMicrotask(() => console.log("3bis microtâche"));
console.log("2 synchrone");
```

```sortie
1 synchrone
2 synchrone
3 microtâche
3bis microtâche
4 microtâche suivante
5 macrotâche (timer)
```

```etapes Prévoir l'ordre d'affichage
Code synchrone :: tout le script, de haut en bas.
Microtâches :: callbacks des promesses (.then, await) et queueMicrotask, toutes, y compris celles ajoutées pendant le vidage.
Une macrotâche :: le premier timer prêt (setTimeout, setInterval), un événement.
Recommencer :: microtâches à nouveau, puis la macrotâche suivante.
```

> [!retenir] Une promesse résolue passe **toujours avant** un `setTimeout(…, 0)`. C'est la question de trace la plus fréquente sur l'asynchrone.

```exercice Fonction sur un tableau
? Écris une fonction fléchée `meilleures(t, k)` qui renvoie, sans modifier t, les k plus grandes notes dans l'ordre décroissant. Que renvoie `meilleures([12, 7, 19, 15, 3], 2)` ? Réponds sous la forme 19,15.
reponse: 19,15|19, 15|[19, 15]|[19,15]
= `const meilleures = (t, k) => [...t].sort((a, b) => b - a).slice(0, k);` Résultat **[19, 15]**. Le [...t] évite de trier le tableau d'origine.
```

## Ce qui tombe à l'examen

> [!prof] C'est le cœur de l'exercice 2 de 2025 : **fonctions sur un tableau**. On attend filter, reduce et sort bien choisis (éléments inférieurs à 100, nombres pairs, somme, tri décroissant). L'Event Loop est une question de cours probable.

> [!retenir] Choisir la bonne méthode en lisant le verbe de l'énoncé : « transformer chaque » → **map** ; « garder ceux qui » → **filter** ; « trouver le premier » → **find** ; « calculer un total, une moyenne » → **reduce** ; « afficher chacun » → **forEach**.

> [!astuce] Avec reduce, donne **toujours** la valeur initiale (`reduce((s, x) => s + x, 0)`). Sans elle, un tableau vide lève une TypeError et le correcteur le sait.

> [!piege] Trier l'original : sort modifie le tableau sur place. Pour garder T1 intact, trie une copie : `[...t].sort((a, b) => b - a)`.

> [!attention] Ordre d'exécution : le code synchrone d'abord, puis les promesses (microtâches), puis les setTimeout (tâches), même avec un délai de 0.

## S'exercer

```exercice Exercices type examen 2025 et TD 2
? (Examen 2025, ex. 2) `const T1 = [12, 3, 90, 7, 99, 145, 5, 13, 88, 9];` Écris une fonction nominale qui renvoie les éléments strictement inférieurs à 100, une qui renvoie les pairs, une fléchée qui renvoie la somme, une fléchée qui trie par ordre décroissant.
= `function inferieursA100(t) { return t.filter(x => x < 100); }` → [12, 3, 90, 7, 99, 5, 13, 88, 9]. `function pairs(t) { return t.filter(x => x % 2 === 0); }` → [12, 90, 88]. `const somme = t => t.reduce((a, x) => a + x, 0);` → 471. `const trierDec = t => [...t].sort((a, b) => b - a);` → [145, 99, 90, 88, 13, 12, 9, 7, 5, 3].

? Que vaut la somme des éléments de T1 ?
reponse: 471
= 12+3+90+7+99+145+5+13+88+9 = 471.

? (TD 2, ex. 3) Écris `analyserFichier(nomFichier, callbackResolution)` qui affiche « Analyse en cours... » puis appelle le callback, et deux callbacks `archiver` et `alerterSecurite`.
= `function analyserFichier(nomFichier, callbackResolution) { console.log("Analyse en cours..."); callbackResolution(nomFichier); }` ; `function archiver(f) { console.log("Archivé : " + f); }` ; `function alerterSecurite(f) { console.log("Alerte sécurité : " + f); }` ; puis `analyserFichier("rapport.pdf", archiver); analyserFichier("virus.exe", alerterSecurite);`. La fonction hôte ne sait pas ce que fait le callback : elle est réutilisable.
```

## Flashcards

```cartes
map renvoie… :: Un nouveau tableau de même taille, chaque élément transformé.
filter renvoie… :: Un nouveau tableau avec les éléments qui passent le test (peut être vide).
find renvoie… :: Le premier élément qui passe le test, ou undefined.
reduce(fn, 0) :: Une seule valeur, construite avec un accumulateur qui part de 0.
sort() sans argument sur des nombres :: Tri alphabétique ! Utiliser (a, b) => a - b.
Callback :: Fonction passée en argument à une autre, qui décide quand l'appeler (inversion de contrôle).
this dans une fléchée :: Celui du contexte englobant (lexical) : la fléchée n'a pas son propre this.
Ordre de A ; setTimeout(B, 0) ; C :: A, C, B.
Event Loop, condition :: Pousse un callback de la Task Queue seulement quand la Call Stack est vide.
Call Stack et Task Queue :: Pile LIFO ; file FIFO.
```

## QCM du chapitre

```qcm
? `[1, 2, 3].map(x => x * 10)` renvoie :
+ [10, 20, 30]
- 60
- [1, 2, 3]
= map transforme chaque élément et renvoie un nouveau tableau.

? `[5, 12, 8].filter(x => x > 6)` renvoie :
- 12
+ [12, 8]
- [true, false, true]
= filter garde les éléments pour lesquels le callback renvoie true.

? `[5, 12, 8].find(x => x > 6)` renvoie :
+ 12
- [12, 8]
- 8
= find s'arrête au premier élément qui convient.

? `[1, 2, 3].reduce((a, x) => a + x, 0)` vaut :
- [1, 3, 6]
+ 6
- 0
= Somme accumulée à partir de 0.

? `[10, 9, 100].sort()` donne :
+ [10, 100, 9]
- [9, 10, 100]
- [100, 10, 9]
= Sans comparateur, le tri est alphabétique : "10" < "100" < "9".

? Quel comparateur trie par ordre décroissant ?
- (a, b) => a - b
+ (a, b) => b - a
- (a, b) => a > b
= b − a positif quand b > a : b passe devant.

? `t.map(x => { x * 2 })` renvoie :
- les doubles
+ un tableau de undefined
- une erreur
= Avec des accolades, il faut écrire return.

? Ordre d'affichage : `console.log(1); setTimeout(() => console.log(2), 0); console.log(3);`
- 1 2 3
+ 1 3 2
- 2 1 3
= Le callback attend dans la Task Queue que la pile soit vide.

? Quelle structure est LIFO ?
+ La Call Stack
- La Task Queue
- Le Heap
= Dernier entré, premier sorti. La Task Queue est FIFO.

? Pourquoi utiliser une fléchée dans un `setTimeout` à l'intérieur d'une méthode ?
- Elle est plus rapide
+ Elle garde le this de la méthode
- Elle évite la Task Queue
= Une fonction classique aurait son propre this (global/undefined).

? `[10, 9, 1, 25, 100].sort()` donne :
+ `[1, 10, 100, 25, 9]`
- `[1, 9, 10, 25, 100]`
- `[100, 25, 10, 9, 1]`
- `[10, 9, 1, 25, 100]`
= Sans comparateur, les éléments sont comparés comme des chaînes.

? Quel comparateur trie des nombres par ordre **décroissant** ?
- `(a, b) => a - b`
+ `(a, b) => b - a`
- `(a, b) => a > b`
- `(a, b) => b > a`
= Un résultat positif place a après b ; b - a met les grands en premier.

? Après `const u = t.sort((a, b) => a - b);`, que vaut `u === t` ?
- `false`
- `undefined`
+ `true`
- Une erreur
= sort trie sur place et renvoie le même tableau.

? Notes 15, 8, 12, 17. Que vaut `etudiants.reduce((s, e) => s + e.note, 0) / etudiants.length` ?
- `52`
- `12.5`
- `NaN`
+ `13`
= 15 + 8 + 12 + 17 = 52 ; 52 / 4 = 13.

? Que renvoie `find` quand aucun élément ne correspond ?
+ `undefined`
- `-1`
- `null`
- `[]`
= C'est findIndex qui renvoie -1.

? `[].every((e) => e > 100)` vaut :
- `false`
+ `true`
- `undefined`
- Une erreur
= « Tous les éléments vérifient » est vrai quand il n'y a aucun élément.

? `[].reduce((s, v) => s + v)` sans valeur initiale :
- Renvoie 0
- Renvoie undefined
+ Lève une TypeError
- Renvoie []
= Sans valeur initiale, reduce prend le premier élément comme accumulateur ; sur un tableau vide, il n'y en a pas.

? Ordre d'affichage : `setTimeout(() => log("T"), 0); Promise.resolve().then(() => log("P")); log("S");`
- T P S
- S T P
- P S T
+ S P T
= Synchrone d'abord, puis les microtâches (promesses), puis les timers.

? Un `.then` ajouté pendant le traitement d'une microtâche s'exécute :
+ Avant le prochain setTimeout
- Après le prochain setTimeout
- Au prochain tour de la boucle seulement
- Jamais
= La file des microtâches est vidée entièrement, y compris les nouvelles, avant toute macrotâche.
```
