---
id: stockage-erreurs
titre: JSON, Web Storage et gestion des erreurs
seance: Séance 6 · Persistance côté client et exceptions
importance: 4
---

## Avant de commencer

Il faut savoir écrire un objet littéral et lire une propriété (chapitre 4).

```exercice Vérifie ton prérequis
? Toutes tes variables JS sont en RAM. Que deviennent-elles quand l'utilisateur rafraîchit la page ?
= Elles sont **détruites** : la page repart de zéro. HTTP est en plus « sans état » : le serveur ne se souvient pas de toi. D'où le besoin de stocker des données dans le navigateur.
```

## Comment aborder ce chapitre

> [!astuce] Le Web Storage ne connaît que les **chaînes**. Retiens le pont : **`JSON.stringify` à l'écriture, `JSON.parse` à la lecture.**

> [!piege] `localStorage.setItem("config", objet)` sans `stringify` enregistre la chaîne `"[object Object]"` : la donnée est perdue.

À la fin, tu sais sérialiser un objet, choisir entre `localStorage` et `sessionStorage`, et protéger un code avec `try / catch / finally` et `throw`.

## Idée 1 · JSON : sérialiser et désérialiser

**JSON** est un format **texte** : clés et chaînes entre **guillemets doubles**. C'est le standard d'échange du web (il a remplacé XML).

```flux Le pont JSON
objet JS -> JSON.stringify -> chaîne JSON (réseau, stockage) -> JSON.parse -> objet JS
```

```javascript
const userPrefs = { theme: "dark", fontSize: 14 };
const payload = JSON.stringify(userPrefs);
console.log(typeof payload, payload);

const data = JSON.parse('{"status":"success","id":42}');
console.log(typeof data, data.id);
```

```sortie
string {"theme":"dark","fontSize":14}
object 42
```

> [!piege] `stringify` ne garde que les **données** : les fonctions, les `undefined` et les `Symbol` disparaissent en silence.

```javascript
const vehicule = {
  marque: "Renault",
  prix: undefined,
  demarrer() { console.log("Vroom"); }
};
console.log(JSON.stringify(vehicule));
```

```sortie
{"marque":"Renault"}
```

## Idée 2 · localStorage et sessionStorage

```grille Les deux stockages (environ 5 Mo par domaine, chaînes uniquement)
#cols: durée de vie | partagé entre onglets ? | usage
#rows: sessionStorage | localStorage
fermé avec l'onglet | non, un par onglet | étapes d'un long formulaire, panier éphémère
*sans expiration | *oui, même domaine | *thème sombre, langue, cache d'API
```

Les cookies, eux, sont limités à environ 4 Ko.

```javascript nontest
const parametres = { theme: "dark", volume: 80 };
localStorage.setItem("appConfig", JSON.stringify(parametres));   // 1. écrire

const brut = localStorage.getItem("appConfig");                    // 2. lire (null si absent)
if (brut) {
  const config = JSON.parse(brut);
  console.log("Volume restauré :", config.volume);
} else {
  console.log("Aucune configuration : valeurs par défaut.");
}
localStorage.removeItem("appConfig");   // supprimer une clé (hors diapos : clear() vide tout)
```

> [!prof] **Jamais de données sensibles** dans le Web Storage : mots de passe, numéros de carte, jetons d'authentification. Tout script qui tourne sur ton domaine (y compris un script injecté par XSS) peut les lire.

## Idée 3 · try, catch, finally

Une **erreur** fatale arrête le script ; une **exception** est un événement anormal mais prévisible (serveur absent, JSON mal formé). Objectif : **gérer la panne** au lieu d'afficher une page blanche.

```javascript
function analyserDonnees(texte) {
  console.log("1. Ouverture");
  try {
    const objet = JSON.parse(texte);
    console.log("2. Succès :", objet.nom);
  } catch (erreur) {
    console.log("2. Échec :", erreur.name);
  } finally {
    console.log("3. Fermeture");
  }
}
analyserDonnees('{"nom": "Alice"}');
analyserDonnees("Ceci n'est pas un JSON valide");
```

```sortie
1. Ouverture
2. Succès : Alice
3. Fermeture
1. Ouverture
2. Échec : SyntaxError
3. Fermeture
```

- `catch (err)` ne s'exécute que si le `try` a levé une erreur. `err.name` donne le type, `err.message` l'explication.
- `finally` s'exécute **toujours**, même après un `return` : on y arrête un spinner, on réactive un bouton.

> [!attention] Sur la diapo, le second appel est écrit `analyserDonnees('Ceci n'est pas un JSON valide');`. L'apostrophe de « n'est » ferme la chaîne : ce code ne se lance même pas (`SyntaxError` à la lecture du fichier, que `try` ne peut pas attraper). Il faut des guillemets doubles autour, comme ci-dessus, ou échapper l'apostrophe (`'n\'est'`).

## Idée 4 · throw et les types d'erreurs

`throw` lève **ta propre** erreur quand une règle métier est violée.

```javascript
function verifierAge(age) {
  if (age < 0) throw new Error("L'âge ne peut pas être négatif !");
  return age >= 18;
}
try {
  console.log(verifierAge(20));
  verifierAge(-5);
  console.log("jamais affiché");
} catch (err) {
  console.log("Validation échouée : " + err.message);
}
```

```sortie
true
Validation échouée : L'âge ne peut pas être négatif !
```

```javascript
const essais = [
  () => variableInconnue,
  () => (42)(),
  () => new Array(-1),
  () => JSON.parse("{mauvais}")
];
for (const f of essais) {
  try { f(); } catch (e) { console.log(e.name); }
}
```

```sortie
ReferenceError
TypeError
RangeError
SyntaxError
```

| Type | Cause |
|---|---|
| `ReferenceError` | variable non déclarée |
| `TypeError` | mauvais type (appeler un nombre comme une fonction, réassigner une `const`) |
| `SyntaxError` | code ou JSON mal écrit |
| `RangeError` | valeur hors limites (taille de tableau négative) |

## Niveau examen · localStorage, JSON, try/catch/finally

La question de cours « gestion des erreurs » de l'examen 2025 attend **try / catch / finally**, **throw** et le principe **fail-fast** (échouer tôt, avec un message clair). Le stockage local sert dans la todo-list pour retrouver les tâches après rechargement.

**1. localStorage ne stocke que des chaînes.** Sorties obtenues dans un navigateur simulé (jsdom).

```html nontest
<p></p>
```

```javascript nontest
localStorage.clear();
localStorage.setItem("n", 5);
localStorage.setItem("taches", ["Lire", "TP"]);              // converti en chaîne !
console.log(typeof localStorage.getItem("n"), localStorage.getItem("n") + 1);
console.log(localStorage.getItem("taches"), localStorage.getItem("absent"));
const taches = [{ id: 1, texte: "Lire", fait: false }];
localStorage.setItem("todo", JSON.stringify(taches));          // la bonne façon
const relu = JSON.parse(localStorage.getItem("todo") ?? "[]");
console.log(relu[0].texte, relu.length, localStorage.length);
```

```sortie
string 51
Lire,TP null
Lire 1 3
```

> [!piege] `localStorage.setItem("n", 5)` puis `getItem("n") + 1` donne **"51"**, et un tableau devient `"Lire,TP"`. Règle : **JSON.stringify à l'écriture, JSON.parse à la lecture**, avec une valeur de secours `?? "[]"` si la clé n'existe pas encore (getItem renvoie null).

**2. Ce que JSON perd.**

```javascript
const o = { nom: "Sara", age: undefined, f() {}, note: NaN, quand: new Date(Date.UTC(2026, 0, 15)), tags: ["a"] };
console.log(JSON.stringify(o));
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));
try { JSON.parse("{nom: 'Sara'}"); } catch (e) { console.log(e.name); }
```

```sortie
{"nom":"Sara","note":null,"quand":"2026-01-15T00:00:00.000Z","tags":["a"]}
{
  "a": 1,
  "b": [
    1,
    2
  ]
}
SyntaxError
```

| Valeur | Devient avec JSON.stringify |
|---|---|
| `undefined`, fonction | propriété supprimée |
| `NaN`, `Infinity` | `null` |
| `Date` | chaîne ISO (relue comme chaîne) |
| clés sans guillemets, apostrophes | **SyntaxError** à JSON.parse |

**3. finally s'exécute toujours, même après un return.**

```javascript
function lire(x) {
  try {
    console.log("try", x);
    if (x < 0) throw new RangeError("négatif");
    return "ok";
  } catch (e) {
    console.log("catch", e.name);
    return "erreur";
  } finally {
    console.log("finally");          // s'exécute même après return
  }
}
console.log(lire(1));
console.log(lire(-1));
function piege() { try { return 1; } finally { return 2; } }
console.log(piege());
```

```sortie
try 1
finally
ok
try -1
catch RangeError
finally
erreur
2
```

> [!attention] Un `return` dans finally **remplace** celui du try (piege() renvoie 2). À ne jamais écrire, mais à savoir reconnaître dans une trace.

**4. Lever des erreurs précises et les trier.**

```javascript
class ValidationError extends Error {
  constructor(champ, message) { super(message); this.name = "ValidationError"; this.champ = champ; }
}
function valider(age) {
  if (typeof age !== "number" || Number.isNaN(age)) throw new TypeError("âge non numérique");
  if (age < 0 || age > 130) throw new ValidationError("age", "âge hors limites");
  return age;
}
for (const v of [20, -3, "abc"]) {
  try { console.log(valider(v)); }
  catch (e) {
    if (e instanceof ValidationError) console.log(e.name, e.champ, e.message);
    else console.log("autre :", e.name, e.message);
  }
}
try { setTimeout(() => { throw new Error("trop tard"); }, 0); console.log("try fini"); }
catch (e) { console.log("jamais atteint"); }
process.on("uncaughtException", (e) => console.log("non attrapée :", e.message));
```

```sortie
20
ValidationError age âge hors limites
autre : TypeError âge non numérique
try fini
non attrapée : trop tard
```

> [!retenir] try/catch n'attrape que les erreurs **synchrones** de son bloc. Une erreur lancée plus tard dans un setTimeout échappe au try (« try fini » s'affiche, puis l'erreur arrive hors du try). Pour l'asynchrone, on met le try/catch **dans** le rappel, ou on utilise async/await (chapitre 9).

```exercice Lire le stockage
? On exécute `localStorage.setItem("score", 12); const s = localStorage.getItem("score") * 2;`. Que vaut s ?
reponse: 24
= getItem renvoie la chaîne "12", mais `*` convertit en nombre : **24**. Avec `+ 2` on aurait obtenu "122".
```

## Ce qui tombe à l'examen

> [!prof] Pour que la todo-list survive au rechargement, on l'enregistre dans localStorage. À l'examen, on attend le couple **JSON.stringify** à l'écriture et **JSON.parse** à la lecture, avec un try/catch autour de la lecture.

> [!retenir] localStorage ne stocke que des **chaînes**. Écriture : `localStorage.setItem("taches", JSON.stringify(taches))`. Lecture : `JSON.parse(localStorage.getItem("taches")) ?? []`.

> [!astuce] Le `?? []` en fin de lecture règle le premier lancement : quand rien n'est encore enregistré, getItem renvoie null, JSON.parse(null) vaut null, et tu repars d'un tableau vide sans erreur.

> [!piege] JSON perd ce qui n'est pas une donnée : les fonctions et les valeurs undefined disparaissent, et une Date redevient une chaîne.

## S'exercer

```exercice Exercices type TD 4 et cours
? Sauvegarde le nom d'un administrateur (`"Zouina"`) puis relis-le au chargement suivant (TD 4, ex. 3).
= Écriture : `localStorage.setItem("admin", "Zouina");` (c'est déjà une chaîne, pas besoin de stringify). Lecture : `const nom = localStorage.getItem("admin");` puis tester `if (nom)`. Pour un objet : `setItem("admin", JSON.stringify({ nom: "Zouina" }))` et `JSON.parse(getItem("admin"))`.

? Que vaut `JSON.stringify({ a: 1, b: undefined, c: "x" })` ?
= `'{"a":1,"c":"x"}'` : la clé b, qui vaut undefined, disparaît.

? Pourquoi ne pas stocker un jeton d'authentification dans le localStorage ?
= Tout JavaScript exécuté sur le domaine peut le lire. Un script injecté par une faille XSS peut donc le voler.
```

## Flashcards

```cartes
JSON.stringify :: Objet ou tableau → chaîne JSON (sérialisation).
JSON.parse :: Chaîne JSON → objet JS (désérialisation). Lève SyntaxError si le texte est invalide.
Ce que stringify supprime :: Fonctions, valeurs undefined, Symbol.
localStorage vs sessionStorage :: Persistant et partagé entre onglets ; détruit à la fermeture de l'onglet, un par onglet.
Type des valeurs du Web Storage :: Uniquement des chaînes.
Interdit dans le Web Storage :: Mots de passe, cartes bancaires, jetons d'authentification (risque XSS).
Quand s'exécute finally ? :: Toujours : succès, échec, même après un return.
Lever sa propre erreur :: throw new Error("message").
Les 4 erreurs natives du cours :: ReferenceError, TypeError, SyntaxError, RangeError.
```

## QCM du chapitre

```qcm
? `typeof JSON.stringify({ a: 1 })` vaut :
- "object"
+ "string"
- "json"
= stringify produit une chaîne.

? Que renvoie `JSON.stringify({ f() {}, x: 1 })` ?
+ '{"x":1}'
- '{"f":"function","x":1}'
- une erreur
= Les fonctions sont supprimées.

? `localStorage.setItem("c", { a: 1 })` enregistre :
- l'objet { a: 1 } tel quel
+ la chaîne "[object Object]"
- rien, l'appel est ignoré
= Le Storage convertit en chaîne. Il fallait JSON.stringify.

? Quel stockage disparaît à la fermeture de l'onglet ?
+ sessionStorage
- localStorage
- les cookies de session
= localStorage n'a pas d'expiration.

? Capacité approximative du Web Storage selon le cours :
- 4 Ko
+ environ 5 Mo par domaine
- illimitée
= 4 Ko, c'est la limite des cookies.

? `localStorage.getItem("absent")` renvoie :
- undefined
+ null
- ""
= D'où le test `if (brut)` avant JSON.parse.

? `JSON.parse("Texte Invalide")` lève :
- TypeError
+ SyntaxError
- RangeError
= Le texte n'est pas du JSON valide.

? Le bloc `finally` :
- ne s'exécute qu'en cas d'erreur
- ne s'exécute qu'en cas de succès
+ s'exécute dans tous les cas
= Idéal pour réactiver un bouton ou cacher un spinner.

? Appeler `(42)()` lève :
+ TypeError
- ReferenceError
- SyntaxError
= On appelle un nombre comme une fonction.

? Pour signaler qu'un âge négatif est interdit :
- return -1
+ throw new Error("…")
- console.log("erreur")
= throw interrompt et laisse l'appelant gérer avec catch.

? `localStorage.setItem("n", 5); localStorage.getItem("n") + 1` vaut :
+ `"51"`
- `6`
- `"6"`
- `NaN`
= localStorage stocke une chaîne ; + avec une chaîne concatène.

? Que renvoie `localStorage.getItem("absent")` pour une clé jamais écrite ?
- `undefined`
+ `null`
- `""`
- Une erreur
= D'où la lecture `JSON.parse(localStorage.getItem(k) ?? "[]")`.

? Quelle paire faut-il pour stocker un tableau d'objets ?
- `toString` à l'écriture, `split` à la lecture
- Rien : setItem stocke les objets
+ `JSON.stringify` à l'écriture, `JSON.parse` à la lecture
- `JSON.parse` à l'écriture, `JSON.stringify` à la lecture
= localStorage n'accepte que des chaînes.

? `JSON.stringify({ a: undefined, b: NaN, c: 1 })` donne :
- `{"a":undefined,"b":NaN,"c":1}`
- `{"a":null,"b":null,"c":1}`
- `{"c":1}`
+ `{"b":null,"c":1}`
= undefined disparaît ; NaN devient null.

? `JSON.parse("{nom: 'Sara'}")` :
+ Lève une SyntaxError
- Renvoie {nom: "Sara"}
- Renvoie null
- Renvoie la chaîne telle quelle
= JSON exige des guillemets doubles autour des clés et des chaînes.

? Pour `lire(1)` (pas d'erreur, `return "ok"` dans le try), dans quel ordre apparaissent « finally » et « ok » ?
- ok, puis finally
+ finally, puis ok
- ok seulement
- finally seulement
= finally s'exécute avant que la valeur ne soit rendue à l'appelant.

? `function p() { try { return 1; } finally { return 2; } }` renvoie :
- `1`
- `undefined`
+ `2`
- Une erreur
= Le return de finally remplace celui du try.

? Un `throw` dans un `setTimeout` écrit à l'intérieur d'un try :
- Est attrapé par ce try
- Est ignoré
- Empêche le setTimeout de s'exécuter
+ N'est pas attrapé par ce try
= Le rappel s'exécute plus tard, quand le try est terminé depuis longtemps.

? Dans une classe `ValidationError extends Error`, pourquoi écrire `this.name = "ValidationError"` ?
+ Pour que e.name indique le vrai type
- Pour pouvoir lancer l'erreur
- Parce que super() l'exige
- Pour que instanceof fonctionne
= Sinon e.name vaut "Error" ; instanceof fonctionne de toute façon.

? Que signifie le principe « fail-fast » ?
- Ignorer les erreurs pour aller plus vite
+ Lever une erreur dès qu'une donnée est invalide
- Relancer le programme après une erreur
- Attraper toutes les erreurs avec catch vide
= Une erreur détectée tôt, avec un message clair, est facile à corriger.
```

## Pour viser 18+

```exercice JSON et stockage
? Combien de clés a l'objet JSON.parse(JSON.stringify({ d: undefined, n: 1, f() {} })) ?
reponse: 1
= **1** : seule n survit. JSON ignore les propriétés undefined et les fonctions.
? localStorage.setItem("n", 5); Que renvoie typeof localStorage.getItem("n") ?
reponse: string
= **"string"** : tout est converti en chaîne. Il faut Number(…) ou JSON.parse pour récupérer le nombre 5.
? Que renvoie typeof JSON.parse(JSON.stringify({ d: new Date(0) })).d ?
reponse: string
= **"string"** : la date devient "1970-01-01T00:00:00.000Z". Pour retrouver une Date : new Date(obj.d).
```
