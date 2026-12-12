---
id: introduction-js
titre: Introduction à JavaScript · web, moteur et balise script
seance: Séance 1 · Introduction
importance: 2
---

## Avant de commencer

Il te faut une seule idée : une page web est un fichier HTML que le navigateur lit, puis affiche. Le reste du chapitre explique qui fait quoi dans ce navigateur.

```exercice Vérifie ton prérequis
? Dans l'URL `http://www.example.com/chemin/page.html?q=req`, quelle partie est le protocole, laquelle est l'hôte, laquelle est la chaîne de requête ?
indice: Lis de gauche à droite : le protocole est avant `://`.
= Protocole : `http`. Hôte : `www.example.com`. Chemin : `/chemin/`, page : `page.html`. Chaîne de requête : `q=req` (après le `?`), transmise à la page.
```

## Comment aborder ce chapitre

> [!astuce] Le prof compare la page web à un ordinateur : **HTML = le châssis**, **CSS = l'habillage**, **JavaScript = le processeur** qui lit l'état et modifie l'affichage. Garde cette image : elle revient dans toutes les séances.

> [!piege] Croire que `document.getElementById` « fait partie de JavaScript ». Non : le DOM est une **API du navigateur** (écrite en C++). Le moteur JS seul (par exemple dans Node.js) ne connaît ni `document` ni `window`.

À la fin, tu sais expliquer comment le code JS est exécuté (compilation JIT), ce qu'est le DOM, et où placer la balise `<script>` (avec `defer`).

## Idée 1 · Web, Internet et client/serveur

**Internet** est le réseau mondial (depuis ARPANET, années 1960). **Le Web** n'est qu'un de ses services, à côté des e-mails (SMTP, IMAP, POP3), du streaming ou du FTP. Le Web repose sur les pages, les liens hypertextes et HTTP/HTTPS.

```flux Une page dynamique interprétée côté client
Navigateur (client) -> requête HTTP -> Serveur -> renvoie HTML + CSS + JS -> le navigateur exécute le JS
```

- **Page statique** : le serveur renvoie toujours le même fichier.
- **Page dynamique côté serveur** : le serveur (PHP, Python, Node) fabrique la page à chaque requête.
- **Page dynamique côté client** : le JavaScript, exécuté dans le navigateur, modifie la page **sans la recharger**. C'est le rôle de JS.

## Idée 2 · Le moteur JavaScript et la compilation JIT

JavaScript est un **langage de script** standardisé par **ECMAScript** (ES6 en 2015 : classes, promesses, modules). Il a été créé en 10 jours par Brendan Eich en 1995.

Ses caractéristiques, telles que le prof les résume :

| Propriété | Sens |
|---|---|
| Multi-paradigme | impératif, orienté objet (prototypes, classes), fonctionnel (callbacks) |
| Typage dynamique | le type n'est pas déclaré, il est fixé à l'exécution |
| Typage faible | conversions implicites (coercition) |
| Mémoire automatique | Heap pour objets/tableaux/fonctions, Stack pour les primitives ; Garbage Collector |
| Mono-thread | une seule pile d'appels : une boucle lourde fige la page |

Le **moteur** (V8 pour Chrome, Edge et Node.js ; SpiderMonkey pour Firefox ; JavaScriptCore pour Safari) traduit le code en langage machine. Il ne choisit ni la compilation complète à l'avance (AOT, comme le C) ni l'interprétation ligne par ligne : il fait du **JIT** (Just-In-Time).

```etapes Le pipeline d'exécution de V8
Parser :: lit le texte source, découpe les mots-clés (tokens : let, function, =) et vérifie la syntaxe.
AST :: les tokens deviennent un arbre syntaxique en mémoire.
Interpréteur (Ignition) :: génère un bytecode et l'exécute tout de suite : démarrage rapide.
Profiler :: repère les « fonctions chaudes », exécutées très souvent (boucles).
Compilateur optimiseur (TurboFan) :: compile ces fonctions chaudes en code machine natif (x86, ARM).
Dé-optimisation :: si un type change (un nombre devient une chaîne), le code machine est jeté et on revient au bytecode.
```

> [!retenir] **JIT = démarrer comme un interpréteur, accélérer comme un compilateur.** La dé-optimisation explique pourquoi changer le type d'une variable coûte cher.

## Idée 3 · Moteur, runtime, Web APIs et DOM

```html
<svg viewBox="0 0 560 190" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Le navigateur (runtime) contient le moteur JavaScript et les Web APIs : DOM, fetch, setTimeout">
<rect x="10" y="10" width="540" height="170" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="24" y="34" font-family="sans-serif" font-size="14" fill="currentColor" font-weight="700">Navigateur = runtime</text>
<rect x="30" y="55" width="200" height="105" rx="8" fill="none" stroke="#D9824F" stroke-width="3"/>
<text x="130" y="95" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#D9824F" font-weight="700">Moteur JS (V8)</text>
<text x="130" y="118" text-anchor="middle" font-family="sans-serif" font-size="12" fill="currentColor">calcule seulement</text>
<text x="130" y="136" text-anchor="middle" font-family="sans-serif" font-size="12" fill="currentColor">Call Stack + Heap</text>
<line x1="230" y1="107" x2="300" y2="107" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
<text x="265" y="98" text-anchor="middle" font-family="sans-serif" font-size="11" fill="currentColor">pont</text>
<g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle">
<rect x="300" y="55" width="230" height="30" rx="6" fill="none" stroke="currentColor"/><text x="415" y="75">DOM (document)</text>
<rect x="300" y="92" width="230" height="30" rx="6" fill="none" stroke="currentColor"/><text x="415" y="112">Réseau : fetch</text>
<rect x="300" y="129" width="230" height="30" rx="6" fill="none" stroke="currentColor"/><text x="415" y="149">Timers : setTimeout</text></g>
</svg>
```

Le moteur ne connaît ni l'écran ni le réseau. Le **navigateur** (le runtime) l'entoure et lui fournit des **Web APIs** en C++ : le DOM, `fetch`, `setTimeout`.

Le **DOM** (Document Object Model) est l'arbre des balises HTML en mémoire : `window` (objet global) → `document` (point d'entrée) → `<html>` → `<head>`, `<body>`. JS le **lit** (entrée) et le **modifie** (sortie), comme des registres d'entrée/sortie.

> [!prof] L'accès au DOM traverse un « pont » entre moteur JS et moteur de rendu : c'est **le principal goulot de performance**. Règle : minimiser les accès, grouper les modifications.

## Idée 4 · Intégrer le script : async ou defer ?

Trois façons d'écrire du JS dans une page :

1. **Inline** (`onclick="..."` dans le HTML) : à bannir (illisible, risque XSS).
2. **Interne** (`<script>...</script>`) : pour un petit script d'une page ; pas mis en cache.
3. **Externe** (`<script src="app.js"></script>`) : recommandé (réutilisable, mis en cache).

Un `<script>` classique **bloque** le parseur HTML : il s'arrête, télécharge, exécute, puis reprend. Écran blanc si le script est lourd.

```grille Comportement des trois balises
#cols: Téléchargement | Exécution | Ordre garanti | Usage
#rows: script seul | async | defer
bloque le parseur | tout de suite | oui | rare aujourd'hui
en parallèle | dès qu'il est téléchargé | ~non | analytique, pubs
*en parallèle | *après tout le HTML | *oui | *choix par défaut
```

```html nontest
<script defer src="app.js"></script>
```

> [!retenir] **`defer` par défaut** : le DOM est complet quand ton code s'exécute, et l'ordre des scripts est respecté. La vieille astuce (mettre le script juste avant `</body>`) marche aussi, mais le téléchargement commence tard.

**DevTools** (F12 ou Ctrl+Maj+J) : la **console** (`console.log`, la sortie standard), l'onglet **Sources** pour poser des **points d'arrêt** et avancer pas à pas, en lisant la **Call Stack** et le **Scope**.

## Niveau examen · runtime, thread unique et chargement des scripts

La partie « questions de cours » de l'examen 2025 valait près d'un tiers des points. Sur ce chapitre, le Pr Zouina attend trois idées précises : **le moteur n'est pas le runtime**, **JavaScript n'a qu'un fil d'exécution**, et **async/defer changent le moment où le script s'exécute**.

**1. Moteur ou runtime ?** Le moteur (V8, SpiderMonkey) exécute le langage. Le runtime (navigateur ou Node.js) ajoute les objets du « monde » : `window`, `document`, `setTimeout`, `fetch`, `process`. La preuve, exécutée avec Node.js :

```javascript
// Le même moteur (V8) dans deux runtimes différents : Node.js ici
console.log(typeof console, typeof setTimeout);   // fournis par le runtime
console.log(typeof window, typeof document);      // n'existent que dans le navigateur
console.log(typeof process);                      // n'existe que dans Node.js
```

```sortie
object function
undefined undefined
object
```

> [!retenir] `setTimeout`, `fetch`, `document` ne font **pas** partie du langage : ce sont des Web APIs fournies par le runtime. C'est la réponse à « pourquoi document n'existe pas dans Node ? ».

**2. Un seul fil : un calcul long bloque tout.** Un timer de 0 ms ne s'exécute qu'une fois la pile d'appels vide.

```javascript
console.log("A");
setTimeout(() => console.log("B (timer 0 ms)"), 0);
const debut = Date.now();
while (Date.now() - debut < 100) {}               // 100 ms de calcul bloquant
console.log("C après la boucle");
```

```sortie
A
C après la boucle
B (timer 0 ms)
```

« B » sort en dernier, bien que son délai soit 0 : le délai est un **minimum**, pas une garantie. Dans un navigateur, la page serait figée pendant la boucle (pas de clic, pas d'affichage).

**3. Charger le script : le tableau à savoir par cœur.**

| Balise | Téléchargement | Exécution | Ordre entre scripts |
|---|---|---|---|
| `<script src>` dans le head | bloque l'analyse du HTML | tout de suite | ordre du document |
| `<script defer src>` | en parallèle | après l'analyse du HTML, avant DOMContentLoaded | ordre du document |
| `<script async src>` | en parallèle | dès qu'il est arrivé | **aucun ordre garanti** |
| `<script type="module">` | en parallèle | comme defer | ordre du document |

> [!piege] Mettre un script normal dans le head qui fait `document.querySelector("#btn")` : le bouton n'existe pas encore, le résultat vaut **null** et `addEventListener` plante (« Cannot read properties of null »). Solutions : `defer`, le script en bas du body, ou `DOMContentLoaded`.

> [!astuce] Pour une question « quel attribut choisir ? » : **defer** pour un script qui touche au DOM ou dépend d'un autre script ; **async** pour un script indépendant (statistiques, publicité).

```exercice Prévoir l'ordre
? Trois scripts dans le head : `<script defer src="a.js">`, `<script defer src="b.js">` et `<script async src="c.js">`. a.js est très lourd, c.js arrive en premier. Dans quel ordre a et b s'exécutent-ils, et peut-on prévoir quand c s'exécute ?
= a puis b, toujours (defer respecte l'ordre du document, même si b arrive avant a), après l'analyse du HTML. c s'exécute dès son arrivée, peut-être avant même la fin de l'analyse : son moment n'est pas prévisible.
```

## Ce qui tombe à l'examen

> [!prof] L'exercice 1 de l'examen 2025 était fait de **questions de cours courtes**. Ce chapitre en fournit deux classiques : à quoi sert JavaScript côté client, et où placer la balise script (avec defer).

> [!retenir] Trois réponses à savoir écrire en une ligne :
> - JavaScript est **interprété** par le moteur du navigateur (V8 dans Chrome, SpiderMonkey dans Firefox) et normalisé par l'**ECMA** (ECMAScript) ;
> - `<script src="app.js" defer>` dans le head : le script se télécharge en parallèle et s'exécute **après** la construction du DOM ;
> - le code inline (`onclick="…"`) mélange contenu et comportement : on lui préfère addEventListener.

> [!piege] Écrire que JavaScript « est une version simplifiée de Java ». Les deux langages n'ont que le nom en commun.

## S'exercer

```exercice Questions de cours
? Pourquoi l'attribut `defer` est-il le choix par défaut pour un script qui manipule la page ?
= Le script est téléchargé en parallèle du HTML (pas de blocage), puis exécuté **après** la fin de la lecture du HTML : le DOM est complet. En plus, l'ordre des scripts `defer` est respecté.

? Explique en deux phrases la « dé-optimisation » dans V8.
= TurboFan compile une fonction chaude en supposant des types fixes. Si un type change (un nombre devient une chaîne), cette hypothèse tombe : le code machine est jeté et le moteur revient au bytecode, plus lent.

? Un camarade lance `node app.js` et obtient `ReferenceError: document is not defined`. Pourquoi ?
= `document` est une Web API fournie par le navigateur, pas par le moteur JavaScript. Node.js embarque V8 mais pas de DOM.
```

## Flashcards

```cartes
Rôle de JavaScript dans la page (image du prof) :: Le processeur : il lit l'état, exécute la logique et modifie l'affichage. HTML = structure, CSS = présentation.
Que signifie JIT ? :: Just-In-Time : le code est compilé en code machine pendant l'exécution, seulement pour les fonctions chaudes.
Les étapes du pipeline V8 :: Parser → AST → interpréteur (bytecode) → profiler → compilateur optimiseur (code machine).
Moteurs JS à connaître :: V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox), JavaScriptCore (Safari).
Le DOM fait-il partie de JS ? :: Non : c'est une Web API du navigateur (C++), exposée via document.
async vs defer :: async : exécuté dès la fin du téléchargement, ordre non garanti. defer : exécuté après tout le HTML, dans l'ordre.
Typage de JavaScript :: Dynamique (type fixé à l'exécution) et faible (conversions implicites).
Mono-thread, conséquence :: Une seule Call Stack : une boucle lourde fige toute l'interface.
```

## QCM du chapitre

```qcm
? Qui a créé JavaScript, et en combien de temps ?
- Microsoft, en 1997
+ Brendan Eich, en 10 jours (1995)
- Google, avec le moteur V8 en 2008
= Créé en 1995 par Brendan Eich (d'abord « Mocha », puis « LiveScript »). V8 date de 2008.

? Quel organisme standardise le langage ?
- Le W3C (World Wide Web)
+ L'ECMA, norme ECMAScript
- L'IETF (normes réseau)
= JavaScript suit la spécification ECMAScript (ES6 en 2015, etc.).

? Quel moteur utilise Node.js ?
- SpiderMonkey
- JavaScriptCore
+ V8
= V8 est le moteur de Chrome, Edge et Node.js.

? Dans le pipeline de V8, quel composant repère les fonctions « chaudes » ?
- Le parser
+ Le profiler
- Le garbage collector
= Le profiler observe l'exécution du bytecode et marque les fonctions répétées pour TurboFan.

? Que produit l'interpréteur Ignition ?
+ Du bytecode, exécuté immédiatement
- Du code machine optimisé
- Un fichier .exe
= Ignition produit un bytecode indépendant du processeur. C'est TurboFan qui produit le code machine.

? `setTimeout`, `fetch` et le DOM sont :
- des mots-clés du langage
+ des Web APIs fournies par le navigateur
- des fonctions du moteur V8
= Ce sont des interfaces du runtime (navigateur), écrites en C++, externes au moteur.

? Que fait le parseur HTML quand il rencontre un `<script src>` sans attribut ?
- Il continue et exécute le script à la fin
+ Il s'arrête, télécharge et exécute le script, puis reprend
- Il ignore le script
= C'est le blocage (« pipeline stall ») : écran blanc si le script est lent.

? Quel attribut garantit que le DOM est complet et que l'ordre des scripts est respecté ?
- async
+ defer
- type="module" n'existe pas
= `defer` télécharge en parallèle et exécute après le parsing, dans l'ordre des balises.

? Pourquoi bannir le code inline (`onclick="..."`) ?
- Il rend la page plus lente à télécharger
+ Il mélange HTML et logique, et favorise le XSS
- Il ne fonctionne pas dans le navigateur Chrome
= Il casse la séparation des préoccupations et il est difficile à maintenir.

? Dans les DevTools, où regarde-t-on la pile d'appels pendant un point d'arrêt ?
- Dans l'onglet Réseau
+ Dans l'onglet Sources (Call Stack, Scope)
- Dans la console uniquement
= L'onglet Sources est le débogueur : points d'arrêt, pas à pas, Call Stack (LIFO) et Scope.

? Dans Node.js, que vaut `typeof document` ?
+ `"undefined"`
- `"object"`
- `"function"`
- Une erreur ReferenceError
= document est fourni par le navigateur, pas par le moteur ; typeof d'un nom inexistant donne "undefined" sans erreur.

? Lequel de ces éléments fait partie du langage JavaScript lui-même (et non du runtime) ?
- `setTimeout`
+ `Array.prototype.map`
- `fetch`
- `document.querySelector`
= Les trois autres sont des API fournies par le navigateur (ou Node pour setTimeout et fetch).

? `console.log("A"); setTimeout(() => console.log("B"), 0);` puis une boucle de 100 ms, puis `console.log("C")`. Ordre d'affichage ?
- A B C
- B A C
+ A C B
- A puis C ou B selon la machine
= Le rappel du timer attend que la pile d'appels soit vide, quel que soit le délai.

? Quel attribut garantit que deux scripts s'exécutent dans l'ordre du document, après l'analyse du HTML ?
- `async`
- Aucun : c'est toujours le cas
- `type="text/javascript"`
+ `defer`
= async exécute chaque script dès son arrivée ; defer attend la fin de l'analyse et garde l'ordre.

? Un script normal dans le head fait `document.querySelector("#btn").addEventListener(…)`. Que se passe-t-il ?
+ TypeError : querySelector renvoie null
- Le gestionnaire est ajouté normalement
- Le navigateur attend que #btn existe
- Le script est ignoré sans erreur
= Le body n'est pas encore analysé : #btn n'existe pas encore.

? Que signifie « JIT » pour un moteur comme V8 ?
- Le code est entièrement interprété ligne par ligne
+ Le code est compilé en code machine pendant l'exécution
- Le code est compilé avant d'être envoyé au navigateur
- Le code est traduit en Java
= Just-In-Time : le moteur compile et optimise les parties souvent exécutées au moment où il les exécute.

? Combien de fils d'exécution le code JavaScript d'une page utilise-t-il (hors Web Workers) ?
- Un par fonction
- Un par cœur du processeur
+ Un seul
- Un par événement
= L'asynchronisme repose sur la boucle d'événements, pas sur plusieurs fils.
```
