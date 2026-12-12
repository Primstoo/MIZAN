---
id: evenements
titre: Gestion des événements
seance: Séance 5 · Gestion des événements
importance: 4
---

## Avant de commencer

Ce chapitre combine deux choses déjà vues : les **callbacks** (chapitre 5) et la **sélection d'éléments** (chapitre 6).

```exercice Vérifie ton prérequis
? Dans `traiter(100, archiver)`, qui décide du moment où `archiver` est appelée ?
= La fonction `traiter`, pas toi : c'est l'inversion de contrôle. Avec les événements, c'est le **navigateur** qui appelle ton callback quand l'utilisateur agit.
```

## Comment aborder ce chapitre

> [!astuce] Un écouteur, c'est une consigne : « **si** l'utilisateur clique **ici**, **exécute** ça ». Trois ingrédients : l'élément, le type d'événement, la fonction.

> [!piege] Confondre `preventDefault()` et `stopPropagation()`. Le premier bloque l'action **du navigateur** (rechargement, lien). Le second bloque la **remontée** vers les parents. L'un n'implique pas l'autre.

À la fin, tu sais attacher et retirer un écouteur, utiliser l'objet `e`, expliquer capture et bouillonnement, et coder une délégation d'événements.

## Idée 1 · addEventListener et les types d'événements

```javascript nontest
const $monBouton = document.querySelector("#monBouton");
$monBouton.addEventListener("click", function () {
  console.log("Vous avez cliqué sur le bouton !");
});
```

| Famille | Événements |
|---|---|
| Souris | `click`, `dblclick`, `mouseenter`, `mouseleave`, `mousemove` |
| Clavier | `keydown` (enfoncée), `keyup` (relâchée) |
| Formulaire | `submit`, `input` (à chaque frappe), `change` (validé), `focus`, `blur` |
| Fenêtre / DOM | `DOMContentLoaded` (HTML prêt), `load` (images comprises), `scroll`, `resize`, `beforeunload` |
| Unifié | `pointerdown`, `pointermove` : souris, doigt ou stylet (`e.pointerType`) |

Le 3e paramètre, un objet d'options : `{ once: true }` (l'écouteur se détache après le 1er appel, ex. paiement unique), `{ passive: true }` (promet de ne pas appeler `preventDefault`, utile pour `scroll`), `{ capture: true }` (écoute pendant la descente).

**Retirer un écouteur** : `removeEventListener` exige **la même fonction en mémoire**. Avec une fléchée anonyme, c'est impossible.

```javascript
const cible = new EventTarget();
let n = 0;
function direBonjour() { n++; cible.removeEventListener("click", direBonjour); }
cible.addEventListener("click", direBonjour);
cible.addEventListener("click", () => console.log("anonyme"));
cible.removeEventListener("click", () => console.log("anonyme"));
cible.dispatchEvent(new Event("click"));
cible.dispatchEvent(new Event("click"));
console.log("direBonjour appelée", n, "fois");
```

```sortie
anonyme
anonyme
direBonjour appelée 1 fois
```

L'écouteur anonyme n'a pas été retiré : la fléchée passée à `removeEventListener` est une **autre** fonction. La fonction nommée, elle, s'est retirée après le premier clic.

> [!attention] Cet exemple utilise `EventTarget`, disponible aussi dans Node.js, pour pouvoir être exécuté ici. Dans la page, c'est la même API sur un bouton.

## Idée 2 · Les 3 phases : capture, cible, bouillonnement

```html
<svg viewBox="0 0 560 200" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Un clic descend de window jusqu'au bouton (capture), atteint la cible, puis remonte jusqu'à window (bouillonnement)">
<g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle">
<rect x="210" y="10" width="140" height="26" rx="5" fill="none" stroke="currentColor"/><text x="280" y="28">window / document</text>
<rect x="210" y="55" width="140" height="26" rx="5" fill="none" stroke="currentColor"/><text x="280" y="73">body</text>
<rect x="210" y="100" width="140" height="26" rx="5" fill="none" stroke="currentColor"/><text x="280" y="118">ul (parent)</text>
<rect x="210" y="150" width="140" height="30" rx="5" fill="none" stroke="#D9824F" stroke-width="3"/><text x="280" y="170" fill="#D9824F" font-weight="700">li cliqué (target)</text>
<text x="120" y="100">1. capture ↓</text><text x="450" y="100" fill="#D9824F" font-weight="700">3. bouillonnement ↑</text><text x="420" y="172">2. cible</text></g>
<path d="M195 20 L195 160" stroke="currentColor" stroke-width="2"/><path d="M188 150 L195 165 L202 150" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M365 165 L365 25" stroke="#D9824F" stroke-width="3"/><path d="M358 35 L365 20 L372 35" fill="none" stroke="#D9824F" stroke-width="3"/>
</svg>
```

Par défaut, les écouteurs réagissent au **bouillonnement** : un clic sur un `<li>` déclenche aussi les écouteurs du `<ul>`, du `<body>`…

| Appel | Le parent entend-il le clic ? | Le lien navigue-t-il ? |
|---|---|---|
| rien | oui | oui |
| `e.preventDefault()` | oui | **non** |
| `e.stopPropagation()` | **non** | oui |
| les deux | non | non |

`e.stopImmediatePropagation()` bloque aussi les autres écouteurs du **même** élément.

## Idée 3 · L'objet événement e

Le navigateur passe un objet événement comme **premier argument** du callback.

- `e.type` (`"click"`), `e.timeStamp`, `e.isTrusted` (`false` si l'événement est simulé par un script, ex. `bouton.click()`).
- **`e.target`** : l'élément réellement touché (ex. l'`<img>` dans le bouton). **`e.currentTarget`** : l'élément qui porte l'écouteur (le `<button>`).
- Clavier : `e.key` (le caractère, dépend de la disposition AZERTY/QWERTY) ; `e.code` (la touche physique, ex. `"KeyW"`).
- Pointeur : `e.clientX/Y` (par rapport à la fenêtre visible), `e.pageX/Y` (par rapport au document entier).

## Idée 4 · La délégation d'événements

Au lieu de 1000 écouteurs sur 1000 `<li>`, **un seul** sur le parent. Les clics remontent jusqu'à lui ; `e.target.closest(...)` retrouve l'élément visé. Bonus : les `<li>` ajoutés plus tard marchent aussi.

```etapes Coder une délégation
Un seul écouteur sur le parent :: $liste.addEventListener("click", (e) => { ... })
Retrouver l'élément visé :: const $item = e.target.closest("li"); — même si on a cliqué sur un `<span>` dedans.
Ignorer les clics à côté :: if (!$item) return;
Agir :: $item.classList.toggle("barre");
```

```javascript nontest
const $todo = document.querySelector("#todoList");
$todo.addEventListener("click", (e) => {
  const $li = e.target.closest("li");
  if (!$li) return;
  $li.classList.toggle("barre");   /* .barre { text-decoration: line-through; } */
});
```

C'est la question 2 de l'exercice 3 de l'examen 2025.

## Idée 5 · Événements avancés : debounce, throttle, CustomEvent, cycle de vie

- **Debounce** : attendre un silence (ex. 300 ms) avant d'exécuter. Pour une barre de recherche qui appelle une API.
- **Throttle** : au plus une exécution toutes les X ms. Pour `scroll` / `resize`.

```javascript
function debounce(fonctionMetier, delai) {
  let chronometre;
  return function (...args) {
    clearTimeout(chronometre);
    chronometre = setTimeout(() => fonctionMetier.apply(this, args), delai);
  };
}
const rechercher = debounce(q => console.log("Requête serveur pour : " + q), 50);
rechercher("J");
rechercher("Ja");
rechercher("JavaScript");
```

```sortie
Requête serveur pour : JavaScript
```

Trois frappes, **une** requête. La variable `chronometre` survit entre les appels grâce à une **fermeture** (closure).

**CustomEvent** : un module diffuse un événement, les autres s'y abonnent, sans se connaître.

```javascript
const bus = new EventTarget();
bus.addEventListener("achatValide", (e) => {
  console.log(`Article ${e.detail.idProduit} payé (${e.detail.prix} DH)`);
});
bus.dispatchEvent(new CustomEvent("achatValide", { detail: { idProduit: "PRD-404", prix: 99.99 } }));
```

```sortie
Article PRD-404 payé (99.99 DH)
```

Dans la page, le prof diffuse sur `window` : `window.dispatchEvent(eventAchat)`.

**Cycle de vie** : attends `DOMContentLoaded` avant de chercher des éléments (sinon `querySelector` renvoie `null`). `load` attend en plus les images. `MutationObserver` surveille les changements du DOM sans `setInterval`.

## Niveau examen · phases, délégation, formulaire

Dans la todo-list de l'examen 2025, la question 2 demandait de **barrer une tâche au clic par délégation**. Ce chapitre porte aussi des questions de cours : les trois phases, `target` contre `currentTarget`, `preventDefault` contre `stopPropagation`. Sorties obtenues en exécutant le code sur la page ci-dessous (jsdom).

**1. Les trois phases d'un clic.** Capture (de la racine vers la cible), cible, bouillonnement (de la cible vers la racine).

```html nontest
<div id="ext">
  <ul id="todo">
    <li data-id="1">Réviser <button class="suppr">x</button></li>
    <li data-id="2">TP</li>
  </ul>
</div>
<form id="f"><input id="champ" value="  Lire  "><button>OK</button></form>
```

```javascript nontest
const log = (m) => console.log(m);
const $ext = document.querySelector("#ext"), $todo = document.querySelector("#todo");
const $li = document.querySelector("li");
$ext.addEventListener("click", () => log("ext capture"), true);     // true = phase de capture
$ext.addEventListener("click", () => log("ext bouillonnement"));
$todo.addEventListener("click", (e) => log("todo, target=" + e.target.tagName + ", currentTarget=" + e.currentTarget.id));
$li.addEventListener("click", () => log("li (cible)"));
$li.click();
log("--- avec stopPropagation sur le li");
$li.addEventListener("click", (e) => e.stopPropagation());
$li.click();
```

```sortie
ext capture
li (cible)
todo, target=LI, currentTarget=todo
ext bouillonnement
--- avec stopPropagation sur le li
ext capture
li (cible)
```

| Propriété | Désigne |
|---|---|
| `e.target` | l'élément réellement cliqué (le plus profond) |
| `e.currentTarget` | l'élément qui porte l'écouteur en cours |
| `e.stopPropagation()` | arrête la propagation vers les autres éléments |
| `e.preventDefault()` | annule l'action par défaut (envoi du formulaire, suivi du lien) |

> [!piege] Confondre les deux : `preventDefault` n'arrête **pas** la propagation, et `stopPropagation` n'empêche **pas** l'envoi d'un formulaire. Dans la seconde partie de la trace, la capture sur ext s'exécute encore : elle a lieu **avant** d'atteindre le li.

**2. La délégation : un seul écouteur sur le parent.** Elle marche aussi pour les li ajoutés **après** coup, ce qu'un écouteur par li ne fait pas.

```html nontest
<div id="ext">
  <ul id="todo">
    <li data-id="1">Réviser <button class="suppr">x</button></li>
    <li data-id="2">TP</li>
  </ul>
</div>
<form id="f"><input id="champ" value="  Lire  "><button>OK</button></form>
```

```javascript nontest
const $todo = document.querySelector("#todo");
$todo.addEventListener("click", (e) => {
  if (e.target.matches(".suppr")) {                // clic sur le bouton x
    e.target.closest("li").remove();
    return;
  }
  const $li = e.target.closest("li");
  if (!$li) return;
  $li.classList.toggle("barre");
});
const $nouveau = document.createElement("li");    // ajouté APRÈS l'écouteur
$nouveau.textContent = "Projet";
$todo.append($nouveau);
$nouveau.click();                                  // fonctionne grâce à la délégation
document.querySelector(".suppr").click();
console.log([...$todo.children].map((li) => li.textContent.trim() + (li.classList.contains("barre") ? " (barré)" : "")));
```

```sortie
TP,Projet (barré)
```

```etapes Écrire une délégation correcte
Un écouteur :: sur le conteneur stable (#todo), pas sur chaque li.
Trouver la cible :: const $li = e.target.closest("li"); (le clic peut tomber sur un span ou un bouton dedans)
Filtrer :: if (!$li) return; et e.target.matches(".suppr") pour les boutons.
Agir :: classList.toggle, remove, ou édition.
```

**3. Formulaire : preventDefault, trim, once.**

```html nontest
<div id="ext">
  <ul id="todo">
    <li data-id="1">Réviser <button class="suppr">x</button></li>
    <li data-id="2">TP</li>
  </ul>
</div>
<form id="f"><input id="champ" value="  Lire  "><button>OK</button></form>
```

```javascript nontest
const $f = document.querySelector("#f"), $champ = document.querySelector("#champ");
let envois = 0;
$f.addEventListener("submit", (e) => {
  e.preventDefault();                              // sans lui, la page se recharge
  const texte = $champ.value.trim();
  if (!texte) return;
  envois++;
  console.log("tâche :", "[" + texte + "]", "defaultPrevented =", e.defaultPrevented);
});
$f.requestSubmit();
const $b = document.createElement("button");
let n = 0;
$b.addEventListener("click", () => n++, { once: true });
$b.click(); $b.click(); $b.click();
console.log(envois, n);
```

```sortie
tâche : [Lire] defaultPrevented = true
1 1
```

> [!retenir] Dans un gestionnaire submit, **première ligne** : `e.preventDefault();`. Puis `value.trim()` et un test de chaîne vide avant d'ajouter. Ce sont deux points de barème dans la todo-list.

> [!astuce] Pour le double-clic d'édition, écoute `dblclick` sur le même conteneur et remplace le texte par un `input` ; à la touche Entrée (`e.key === "Enter"`), remets un texte. Utiliser la délégation évite de réattacher des écouteurs à chaque modification.

```exercice Ordre des messages
? Sur la page du cours, sans stopPropagation, combien de messages affiche un clic sur le premier li (capture d'ext, li, todo, bouillonnement d'ext) ?
reponse: 4
= Capture sur ext, puis le li (cible), puis todo et ext au bouillonnement : **4** messages.
```

## Ce qui tombe à l'examen

> [!prof] Dans la todo-list de 2025, chaque clic sur une tâche devait la barrer ou la supprimer. Les correcteurs regardent si tu utilises la **délégation** (un écouteur sur la liste) plutôt qu'un écouteur par li.

> [!retenir] Délégation en 3 lignes : un écouteur sur le parent, puis `e.target.closest("li")` pour retrouver l'élément cliqué, puis l'action. Ça marche aussi pour les tâches ajoutées après coup.

> [!astuce] Dans un formulaire, la première ligne de l'écouteur submit est toujours `e.preventDefault();` sinon la page se recharge et ta liste disparaît.

> [!piege] Retirer un écouteur avec une fléchée écrite sur place : `removeEventListener("click", () => f())` ne retire rien, ce n'est pas la même fonction.

## S'exercer

```exercice Exercices type TD 4, TP 3 et examen
? (TD 4, ex. 2) 10 000 employés, un bouton `.btn-bannir` par carte `.carte-employe`. Un seul écouteur autorisé : supprime la carte du bouton cliqué.
= `document.querySelector("#liste-employes").addEventListener("click", (e) => { const $btn = e.target.closest(".btn-bannir"); if (!$btn) return; $btn.closest(".carte-employe").remove(); });`

? (Examen 2025, ex. 3.3) Double-clic sur un `<li>` : le remplacer par un `<input type="text">` pré-rempli ; « Entrée » valide et remet un `<li>` avec le nouveau texte.
= Délégation sur `#todoList` avec `dblclick` : `const $li = e.target.closest("li"); if (!$li) return; const $in = document.createElement("input"); $in.type = "text"; $in.value = $li.textContent; $li.replaceWith($in); $in.focus();` puis `$in.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { const $n = document.createElement("li"); $n.textContent = $in.value; $in.replaceWith($n); } });`. (`replaceWith` n'est pas dans les diapos ; équivalent : `parent.insertBefore(nouveau, ancien)` puis `ancien.remove()`.)

? Un lien `<a href="/page">` est dans une carte cliquable. On veut que le lien ne navigue pas mais que la carte réagisse. Quelle méthode ?
= `e.preventDefault()` seulement : l'action native (navigation) est annulée, mais l'événement continue de remonter vers la carte.
```

## Flashcards

```cartes
Les 3 paramètres de addEventListener :: Type d'événement, fonction, options ({ once, passive, capture }).
removeEventListener ne marche pas si… :: On lui passe une fonction anonyme : ce n'est pas la même fonction en mémoire.
Les 3 phases d'un événement :: Capture (descente), cible, bouillonnement (remontée).
preventDefault vs stopPropagation :: Bloque l'action du navigateur ; bloque la remontée vers les parents.
e.target vs e.currentTarget :: Élément réellement cliqué ; élément qui porte l'écouteur.
e.key vs e.code :: Caractère tapé (dépend du clavier) ; touche physique (ex. KeyW).
Délégation d'événements :: Un seul écouteur sur le parent + e.target.closest() pour trouver l'enfant visé.
Debounce vs throttle :: Debounce : exécute après un silence. Throttle : au plus une fois par intervalle.
DOMContentLoaded vs load :: HTML lu et DOM construit ; toutes les ressources (images…) chargées.
e.isTrusted :: true si l'action vient d'un humain, false si simulée par script.
```

## QCM du chapitre

```qcm
? Quel événement se déclenche à **chaque frappe** dans un champ ?
+ input
- change
- submit
= change attend la fin de la modification.

? Pour empêcher un formulaire de recharger la page :
+ e.preventDefault() dans l'écouteur submit
- e.stopPropagation()
- return false dans le HTML uniquement
= On annule l'action native du navigateur.

? Pourquoi `btn.removeEventListener("click", () => f())` échoue-t-il ?
- removeEventListener n'existe pas sur un bouton
+ Cette fléchée n'est pas la fonction attachée
- Il faut d'abord passer once: true
= Il faut la même référence de fonction.

? Ordre des phases d'un événement :
- bouillonnement, cible, capture
+ capture, cible, bouillonnement
- cible, capture, bouillonnement
= Descente, cible, remontée.

? Clic sur une `<img>` dans un `<button>` qui porte l'écouteur : `e.target` vaut
+ l'img
- le button
- document
= target = origine physique ; currentTarget = le button.

? Quelle option détache l'écouteur après la première exécution ?
- passive: true
+ once: true
- capture: true
= Utile contre les doubles paiements.

? Intérêt principal de la délégation :
+ Un écouteur unique, valable pour les ajouts futurs
- Elle bloque le bouillonnement de l'événement
- Elle évite de passer par le DOM
= Elle repose justement sur le bouillonnement.

? Pour un jeu, quelle propriété vise la même touche physique en AZERTY et QWERTY ?
- e.key
+ e.code
- e.type
= e.code vaut "KeyW" quelle que soit la langue.

? Une barre de recherche qui interroge une API à chaque lettre doit utiliser :
+ debounce
- throttle
- stopPropagation
= On attend que l'utilisateur ait fini de taper.

? Quelle API permet de créer son propre événement avec des données ?
- new Event("x", data) puis dispatchEvent
+ new CustomEvent("x", { detail }) puis dispatchEvent
- addEventListener("custom", data)
= Les données passent dans detail.

? Un écouteur ajouté avec `addEventListener("click", f, true)` s'exécute pendant…
+ La phase de capture
- La phase de bouillonnement
- La phase cible seulement
- Le chargement de la page
= Le troisième argument true (ou {capture: true}) choisit la capture.

? Clic sur un li dans #todo, écouteur sur #todo : que valent `e.target` et `e.currentTarget` ?
- #todo et le li
+ Le li et #todo
- Le li et le li
- #todo et #todo
= target est l'élément cliqué ; currentTarget celui qui porte l'écouteur.

? `e.stopPropagation()` dans l'écouteur du li : quels écouteurs d'ancêtres s'exécutent encore ?
- Tous
- Aucun, même pas la capture
+ Ceux de la phase de capture, déjà passés
- Seulement celui de document
= La capture a lieu avant la cible ; stopPropagation empêche seulement la suite (le bouillonnement).

? Quel appel empêche le rechargement de la page à l'envoi d'un formulaire ?
- `e.stopPropagation()`
- `return false;` dans addEventListener
- `e.target.reset()`
+ `e.preventDefault()`
= preventDefault annule l'action par défaut ; return false ne marche qu'avec onsubmit en attribut.

? Pourquoi la délégation fonctionne-t-elle pour un li ajouté après la pose de l'écouteur ?
+ L'écouteur est sur le parent, qui reçoit le clic par bouillonnement
- Le navigateur copie les écouteurs sur les nouveaux éléments
- append réattache les écouteurs
- Elle ne fonctionne pas pour les nouveaux éléments
= Tout clic dans un li remonte jusqu'à #todo.

? Pourquoi écrire `e.target.closest("li")` plutôt que `e.target` ?
- e.target vaut toujours le ul
+ Le clic peut tomber sur un enfant du li (span, bouton)
- closest est plus rapide
- e.target n'existe pas dans la délégation
= closest remonte jusqu'au li qui contient l'élément cliqué.

? Écouteur ajouté avec `{ once: true }`, puis trois clics : combien de fois s'exécute-t-il ?
- 3
- 0
+ 1
- 2
= once retire l'écouteur après son premier appel.

? Quel événement se déclenche à **chaque frappe** dans un champ texte ?
- `change`
- `submit`
- `keypress` uniquement
+ `input`
= change ne se déclenche qu'à la validation (perte du focus).

? Comment tester la touche Entrée dans un écouteur keydown ?
+ `e.key === "Enter"`
- `e.keyCode === "Enter"`
- `e.target === "Enter"`
- `e.type === "Enter"`
= e.key contient le nom de la touche ; keyCode (obsolète) contenait un nombre.
```

## Pour viser 18+

```exercice Propagation des événements
? Un div contient un bouton. Chacun a un écouteur click qui écrit un message. On clique sur le bouton : combien de messages s'affichent ?
reponse: 2
= **2** : celui du bouton, puis celui du div, car l'événement remonte (bouillonnement).
? Même situation, mais l'écouteur du bouton appelle aussi e.stopPropagation(). Combien de messages ?
reponse: 1
= **1** : l'événement ne remonte plus jusqu'au div.
? Un bouton a un écouteur ajouté avec { once: true } qui incrémente n (parti de 0). On clique trois fois. Que vaut n ?
reponse: 1
= **1** : avec once, l'écouteur se retire tout seul après le premier déclenchement.
```
