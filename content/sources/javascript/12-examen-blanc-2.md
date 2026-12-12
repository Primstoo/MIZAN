---
id: examen-blanc-2
titre: Examen blanc n°2 (format 2025, 1 h 30)
seance: Révision · Examen blanc
importance: 4
---

## Avant de commencer

Ce second examen blanc reprend la structure exacte de l'examen de session 1 de 2025 (questions de cours, fonctions sur un tableau, DOM, fetch sur trois serveurs), avec des pièges différents du premier examen blanc du chapitre 11. Fais-le seulement après le chapitre 11.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Quelle différence entre Promise.all et Promise.allSettled ?</summary><p>all renvoie toutes les valeurs, mais échoue dès qu'une promesse échoue. allSettled attend toutes les promesses et renvoie pour chacune son statut (fulfilled avec value, ou rejected avec reason) : elle n'échoue jamais. Tu en auras besoin à l'exercice 4.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pour l'exercice 1, écris la sortie **ligne par ligne** comme le ferait la console, sans chercher à aller vite. Chaque question est un piège classique : si une réponse te paraît évidente, relis le code une deuxième fois.

> [!piege] Dans les exercices 2 à 4, écrire `console.log` au lieu de `return`, oublier `e.preventDefault()`, ou oublier `res.ok`. Ce sont les trois erreurs qui coûtent le plus de points sur des copies par ailleurs justes.

À la fin, tu sais traiter un sujet complet en 1 h 30 et tu sais exactement quels réflexes le correcteur cherche.

## Le sujet

Durée : 1 h 30. Sans documents, sans ordinateur. Le barème ci-dessous est **notre estimation** : le barème officiel n'a pas été publié.

> [!prof] Gestion du temps conseillée : exercice 1 en 20 minutes, exercice 2 en 20 minutes, exercice 3 en 25 minutes, exercice 4 en 20 minutes, 5 minutes de relecture.

```exercice Exercice 1 · Questions de cours : qu'affiche ce code ? (6 points)
? 1. Les types piégés. `console.log(typeof null, typeof [], Array.isArray([]));`
= Sortie : `object object true`. `typeof null` vaut "object" (une erreur historique du langage) et un tableau est un objet : on teste un tableau avec `Array.isArray`.

? 2. Portée de let et de var. `let x = 1; · { let x = 2; } · var y = 1; · { var y = 2; } · console.log(x, y);`
= Sortie : `1 2`. Le `let x` du bloc est une autre variable : x reste 1. `var` ignore les blocs : y est la même variable, réécrite à 2.

? 3. sort sans et avec comparateur (attention : sort modifie t). `const t = [10, 9, 1, 100]; · console.log(t.sort()); · console.log(t.sort((a, b) => b - a));`
= Sortie : `[ 1, 10, 100, 9 ] · [ 100, 10, 9, 1 ]`. Sans comparateur, sort compare des **chaînes** : "100" vient avant "9". Avec `(a, b) => b - a`, tri numérique décroissant. Les deux appels modifient t.

? 4. Coercition. `console.log(0.1 + 0.2 === 0.3, "5" * "2", "5" + 2, "5" - 2, 1 == "1", 1 === "1");`
= Sortie : `false 10 52 3 true false`. 0.1 + 0.2 vaut 0.30000000000000004. `*` et `-` convertissent en nombre ; `+` avec une chaîne concatène. `==` convertit, `===` compare aussi le type.

? 5. Boucle et minuterie (l'ordre complet des six lignes). `for (var i = 0; i < 3; i++) setTimeout(() => console.log("var", i)); · for (let j = 0; j < 3; j++) setTimeout(() => console.log("let", j));`
= Sortie : `var 3 · var 3 · var 3 · let 0 · let 1 · let 2`. Les rappels s'exécutent après la fin des boucles. Avec var, il n'y a qu'un seul i, qui vaut 3. Avec let, chaque tour a sa propre variable j.

? 6. Ordre d'exécution (six lettres). `console.log("A"); · setTimeout(() => console.log("B"), 0); · Promise.resolve().then(() => console.log("C")); · (async () => { console.log("D"); await null; console.log("E"); })(); · console.log("F");`
= Sortie : `A · D · F · C · E · B`. Code synchrone d'abord (A, D, F : la fonction async s'exécute jusqu'à son await). Puis les microtâches dans l'ordre où elles ont été créées (C, puis E). Puis la tâche du minuteur (B).

? 7. Décomposition et décomposition inverse (spread). `const { a, ...reste } = { a: 1, b: 2, c: 3 }; · const t = [1, 2]; · const u = [...t, 3]; · console.log(a, reste, u, t === u, t.length);`
= Sortie : `1 { b: 2, c: 3 } [ 1, 2, 3 ] false 2`. `...reste` ramasse les propriétés restantes ; `[...t, 3]` construit un **nouveau** tableau, donc t === u est faux et t garde 2 éléments.

? 8. Paramètres par défaut qui dépendent d'un autre paramètre. `function f(n = 2, m = n * 10) { return n + m; } · console.log(f(), f(1), f(1, 1), f(undefined, 5), f(null));`
= Sortie : `22 11 2 7 0`. f() : n = 2, m = 20, donc 22. f(1) : m = 10, donc 11. f(1, 1) : 2. f(undefined, 5) : undefined déclenche la valeur par défaut de n (2), donc 7. f(null) : null **ne** déclenche **pas** la valeur par défaut, n = null et m = null * 10 = 0, donc null + 0 = 0.

? 9. Le code `class C { #x = 1; }` puis `console.log(new C().#x);` écrit hors de la classe : que se passe-t-il ?
= Une **SyntaxError** avant même l'exécution : un membre privé `#x` n'est lisible qu'à l'intérieur de la classe. Pour l'exposer, on écrit un getter `get x() { return this.#x; }`.
```

```exercice Exercice 2 · Fonctions sur un tableau d'objets (5 points)
? On donne `const etudiants = [ ·   { nom: "Amine", note: 14, filiere: "MI" }, ·   { nom: "Salma", note: 17.5, filiere: "MI" }, ·   { nom: "Youssef", note: 9, filiere: "SMA" }, ·   { nom: "Hiba", note: 12, filiere: "SMA" }, ·   { nom: "Karim", note: 7.5, filiere: "MI" }, · ];`. Écris : (1) une fonction **nominale** `admis(t)` qui renvoie les **noms** des étudiants qui ont au moins 10 ; (2) une fonction **fléchée** `moyenne(t)` (0 pour un tableau vide) ; (3) `major(t)` avec reduce, qui renvoie le nom du meilleur ; (4) `classement(t)` : les noms par note décroissante, **sans modifier** etudiants ; (5) `parFiliere(t)` qui renvoie un objet { filière: effectif }. Que vaut `moyenne(etudiants)` ?
indice: filter puis map pour (1) ; reduce avec 0 pour (2) ; une copie [...t] avant sort pour (4) ; reduce avec {} pour (5).
reponse: 12
= (14 + 17.5 + 9 + 12 + 7.5) / 5 = 60 / 5 = **12**. Le corrigé complet est exécuté juste après l'énoncé, dans la section « Corrigé détaillé ».
```

```exercice Exercice 3 · DOM : un panier (5 points)
? Page : une liste `#panier` dont chaque `li` porte son prix dans `data-prix` (Stylo 12 DH, Cahier 35 DH) et un bouton `.suppr`, un paragraphe `#total`, un formulaire `#ajout` (champs `#nom` et `#prix`). (1) Écris `afficherTotal()` qui affiche « Total : … DH ». (2) À l'envoi du formulaire, ajoute un article (nom sans espaces autour, prix strictement positif, sinon « Article invalide ») puis mets le total à jour. (3) Un clic sur un bouton `.suppr`, y compris d'un article ajouté, supprime l'article et met le total à jour. Que vaut le total au chargement ?
indice: Number(dataset.prix) dans un reduce ; e.preventDefault() en première ligne du submit ; un seul écouteur sur #panier.
reponse: 47
= 12 + 35 = **47** DH. Corrigé complet, exécuté sur la page, dans la section « Corrigé détaillé ».
```

```exercice Exercice 4 · fetch sur trois serveurs (4 points)
? Trois serveurs de la scolarité (`s1`, `s2`, `s3`) renvoient chacun un tableau d'objets `{ module, note }`. Écris `moyenneGenerale()` qui interroge les trois **en parallèle**, calcule la moyenne de toutes les notes reçues **même si un serveur est en panne**, signale chaque panne, et lève une erreur si aucun serveur ne répond. Avec s1 → 15 et 11, s2 en panne (503), s3 → 13 et 14, quelle moyenne obtient-on ?
indice: Ni Promise.all (une panne fait tout échouer) ni Promise.any (une seule source) : Promise.allSettled. Et tester res.ok, car un 503 ne rejette pas fetch.
reponse: 13.25
= (15 + 11 + 13 + 14) / 4 = 53 / 4 = **13.25**. Corrigé complet, exécuté, dans la section « Corrigé détaillé ».
```

## Corrigé détaillé

**Exercice 2.** Le corrigé, exécuté sous Node.js 22 :

```javascript
const etudiants = [
  { nom: "Amine", note: 14, filiere: "MI" },
  { nom: "Salma", note: 17.5, filiere: "MI" },
  { nom: "Youssef", note: 9, filiere: "SMA" },
  { nom: "Hiba", note: 12, filiere: "SMA" },
  { nom: "Karim", note: 7.5, filiere: "MI" },
];
// 1. Fonction nominale : noms des admis (note >= 10)
function admis(t) {
  return t.filter((e) => e.note >= 10).map((e) => e.nom);
}
// 2. Fonction fléchée : moyenne des notes
const moyenne = (t) => t.length === 0 ? 0 : t.reduce((s, e) => s + e.note, 0) / t.length;
// 3. Le major, avec reduce
const major = (t) => t.reduce((m, e) => (e.note > m.note ? e : m)).nom;
// 4. Classement décroissant SANS modifier le tableau d'origine
const classement = (t) => [...t].sort((a, b) => b.note - a.note).map((e) => e.nom);
// 5. Nombre d'étudiants par filière
const parFiliere = (t) => t.reduce((acc, e) => {
  acc[e.filiere] = (acc[e.filiere] ?? 0) + 1;
  return acc;
}, {});

console.log(admis(etudiants));
console.log(moyenne(etudiants), moyenne([]));
console.log(major(etudiants));
console.log(classement(etudiants));
console.log(etudiants[0].nom);                    // l'original n'a pas bougé
console.log(parFiliere(etudiants));
```

```sortie
[ 'Amine', 'Salma', 'Hiba' ]
12 0
Salma
[ 'Salma', 'Amine', 'Hiba', 'Youssef', 'Karim' ]
Amine
{ MI: 3, SMA: 2 }
```

> [!retenir] Quatre réflexes notés : `filter` puis `map` (pas une boucle avec push), `reduce(…, 0)` avec sa valeur initiale, une **copie** avant `sort`, et `?? 0` pour compter (sans lui, `undefined + 1` donne NaN).

**Exercice 3.** Le corrigé, exécuté sur la page du sujet (jsdom) avec une vérification à la fin :

```html nontest
<ul id="panier">
  <li data-prix="12">Stylo <button class="suppr">x</button></li>
  <li data-prix="35">Cahier <button class="suppr">x</button></li>
</ul>
<p id="total"></p>
<form id="ajout">
  <input id="nom" placeholder="Article">
  <input id="prix" type="number">
  <button>Ajouter</button>
</form>
```

```javascript nontest
const $panier = document.querySelector("#panier");
const $total = document.querySelector("#total");
const $form = document.querySelector("#ajout");
const $nom = document.querySelector("#nom");
const $prix = document.querySelector("#prix");

// 1. Calculer et afficher le total
function afficherTotal() {
  const total = [...$panier.querySelectorAll("li")]
    .reduce((s, $li) => s + Number($li.dataset.prix), 0);
  $total.textContent = `Total : ${total} DH`;
}

// 2. Ajouter un article (validation + textContent)
$form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = $nom.value.trim();
  const prix = Number($prix.value);
  if (!nom || !(prix > 0)) {
    $total.textContent = "Article invalide";
    return;
  }
  const $li = document.createElement("li");
  $li.dataset.prix = prix;
  $li.textContent = nom + " ";
  const $b = document.createElement("button");
  $b.className = "suppr";
  $b.textContent = "x";
  $li.append($b);
  $panier.append($li);
  $form.reset();
  afficherTotal();
});

// 3. Supprimer par délégation (marche aussi pour les articles ajoutés)
$panier.addEventListener("click", (e) => {
  if (!e.target.matches(".suppr")) return;
  e.target.closest("li").remove();
  afficherTotal();
});

// --- Vérification ---
afficherTotal();                         console.log($total.textContent);
$nom.value = "  Règle "; $prix.value = "8"; $form.requestSubmit();
console.log($total.textContent, "|", $panier.lastElementChild.firstChild.textContent.trim());
$nom.value = ""; $prix.value = "5"; $form.requestSubmit();
console.log($total.textContent);
document.querySelectorAll(".suppr")[0].click();
afficherTotal();                         console.log($total.textContent, "|", $panier.children.length, "articles");
```

```sortie
Total : 47 DH
Total : 55 DH | Règle
Article invalide
Total : 43 DH | 2 articles
```

| Point de barème (estimé) | Ce que le correcteur cherche |
|---|---|
| total (1,5 pt) | `Number(...)` sur dataset, reduce avec 0, affichage par textContent |
| ajout (2 pts) | `preventDefault`, `trim`, validation, `createElement` + `textContent`, mise à jour du total |
| suppression (1,5 pt) | un seul écouteur sur `#panier`, `matches(".suppr")`, `closest("li").remove()` |

> [!piege] `$li.innerHTML = nom + " <button>x</button>"` marche, mais un nom saisi comme `<img onerror=…>` serait exécuté. Crée le bouton avec `createElement` et mets le nom avec `textContent`.

**Exercice 4.** Le corrigé, exécuté avec de faux serveurs qui ont la même interface que fetch (s2 renvoie 503) :

```javascript
// Faux serveurs pour tester (même interface que fetch : ok, status, json())
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
const serveurs = {
  "https://s1.fsbm.ma/notes": [200, [{ module: "JS", note: 15 }, { module: "C++", note: 11 }], 120],
  "https://s2.fsbm.ma/notes": [503, null, 50],
  "https://s3.fsbm.ma/notes": [200, [{ module: "Probas", note: 13 }, { module: "UML", note: 14 }], 80],
};
async function fetch(url) {
  const [status, corps, ms] = serveurs[url];
  await attendre(ms);
  return { ok: status >= 200 && status < 300, status, json: async () => corps };
}

// --- La réponse attendue ---
const urls = Object.keys(serveurs);

async function chargerNotes(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} : HTTP ${res.status}`);
  return res.json();
}

async function moyenneGenerale() {
  const resultats = await Promise.allSettled(urls.map(chargerNotes));
  const notes = resultats
    .filter((r) => r.status === "fulfilled")
    .flatMap((r) => r.value.map((n) => n.note));
  const pannes = resultats.filter((r) => r.status === "rejected");
  pannes.forEach((r) => console.log("panne :", r.reason.message));
  if (notes.length === 0) throw new Error("aucun serveur disponible");
  const moy = notes.reduce((s, n) => s + n, 0) / notes.length;
  return `Moyenne : ${moy.toFixed(2)} sur ${notes.length} notes (${pannes.length} serveur(s) en panne)`;
}

moyenneGenerale()
  .then(console.log)
  .catch((e) => console.log("Erreur :", e.message));
```

```sortie
panne : https://s2.fsbm.ma/notes : HTTP 503
Moyenne : 13.25 sur 4 notes (1 serveur(s) en panne)
```

```etapes Les quatre points de l'exercice 4
Parallèle :: urls.map(chargerNotes) lance les trois requêtes en même temps.
res.ok :: un 503 tient la promesse de fetch ; c'est à toi de lever l'erreur.
allSettled :: garde les réussites et liste les échecs, sans tout faire échouer.
Cas limite :: aucune note reçue → throw, attrapé par le catch de l'appelant.
```

> [!astuce] `flatMap` aplatit d'un niveau en une seule étape : `[[15, 11], [13, 14]]` devient `[15, 11, 13, 14]`. Si tu ne t'en souviens pas, `.map(...).flat()` donne le même résultat.

## Barème et auto-évaluation

| Exercice | Points | Tu as tous les points si… |
|---|---|---|
| 1 · Questions de cours | 6 | les 9 sorties sont exactes, ligne par ligne, avec une justification d'une phrase |
| 2 · Tableau d'objets | 5 | return partout, copie avant sort, reduce avec valeur initiale |
| 3 · DOM | 5 | preventDefault, textContent, délégation, total recalculé après chaque changement |
| 4 · fetch | 4 | parallèle, res.ok, allSettled, try/catch ou .catch chez l'appelant |

> [!retenir] Moins de 12/20 : refais les chapitres 3 (fonctions) et 9 (promesses) avant tout. Entre 12 et 16 : relis les encadrés « Piège » des chapitres 5 à 9. Au-dessus de 16 : refais l'exercice 4 en remplaçant allSettled par une boucle et compare les temps.

## Ce qui tombe à l'examen

> [!prof] L'examen 2025 suivait exactement ce plan : cours, tableau, DOM, fetch sur trois serveurs. Les questions de cours sont rapides à corriger : le correcteur attend la sortie **exacte** et une phrase de justification, pas un paragraphe.

- **Questions de cours** : sorties de code courtes (portée, coercition, sort, minuteurs, valeurs par défaut, membres privés).
- **Tableau** : filter, map, reduce, sort sur une copie, fonctions nominales et fléchées.
- **DOM** : création d'éléments, délégation, formulaire avec validation.
- **fetch** : plusieurs serveurs, res.ok, Promise.all / allSettled / any selon ce qu'on demande.

## Flashcards

```cartes
typeof null :: "object" (erreur historique) ; on teste x === null.
[10, 9, 1, 100].sort() :: [1, 10, 100, 9] : tri de chaînes sans comparateur.
f(null) avec f(n = 2) :: n vaut null : seul undefined déclenche la valeur par défaut.
var ou let dans une boucle avec setTimeout :: var : une seule variable (3 3 3) ; let : une variable par tour (0 1 2).
Ordre : synchrone, then, setTimeout :: Synchrone d'abord, puis microtâches (then, suite d'un await), puis minuteurs.
Moyenne malgré un serveur en panne :: Promise.allSettled, puis filtrer les fulfilled.
fetch et un statut 503 :: La promesse est tenue avec res.ok à false : tester res.ok et lever soi-même l'erreur.
Lire un prix dans data-prix :: Number($li.dataset.prix) : dataset renvoie toujours une chaîne.
```

## QCM du chapitre

```qcm
? `typeof null` vaut :
+ `"object"`
- `"null"`
- `"undefined"`
- `"number"`
= Une erreur historique du langage ; on teste `x === null`.

? `[10, 9, 1, 100].sort()` donne :
- `[1, 9, 10, 100]`
+ `[1, 10, 100, 9]`
- `[100, 10, 9, 1]`
- `[10, 9, 1, 100]`
= Sans comparateur, sort compare des chaînes.

? `function f(n = 2) { return n; }` : que renvoie `f(null)` ?
- `2`
- `undefined`
+ `null`
- `0`
= Seul undefined (ou l'absence d'argument) déclenche la valeur par défaut.

? Ordre de `log("A"); setTimeout(() => log("B")); Promise.resolve().then(() => log("C")); log("F");` :
- A B C F
- A C F B
- A F B C
+ A F C B
= Synchrone, puis microtâches (then), puis minuteur.

? Pour une moyenne qui doit survivre à la panne d'un serveur sur trois, on utilise :
+ `Promise.allSettled`
- `Promise.all`
- `Promise.race`
- `Promise.any`
= all échoue dès une panne ; race et any ne gardent qu'une réponse.

? Dans le panier, pourquoi `Number($li.dataset.prix)` ?
- dataset renvoie un tableau
+ dataset renvoie toujours une chaîne
- Number arrondit le prix
- Pour éviter une erreur de syntaxe
= Sans conversion, `0 + "12"` concatène : "012".

? Pourquoi copier avec `[...t]` avant `sort` dans `classement(t)` ?
- sort ne marche pas sur un tableau d'objets
- [...t] trie déjà le tableau
+ sort modifie le tableau sur lequel on l'appelle
- Pour que sort renvoie un nouveau tableau même sans copie
= L'énoncé interdit de modifier etudiants.

? `t.reduce((m, e) => (e.note > m.note ? e : m))` sans valeur initiale, sur un tableau vide :
- Renvoie undefined
- Renvoie 0
- Renvoie un objet vide
+ Lève une TypeError
= reduce sans valeur initiale exige au moins un élément.
```
