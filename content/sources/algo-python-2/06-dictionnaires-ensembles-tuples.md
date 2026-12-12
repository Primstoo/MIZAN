---
id: dictionnaires-ensembles-tuples
titre: Listes, dictionnaires, ensembles et tuples
seance: Chapitre IV + fonctions prédéfinies
importance: 5
---

## Avant de commencer

Il faut savoir créer une liste, lire `L[i]` et la parcourir avec `for`.

```exercice Vérifie ton prérequis
? `L = [4, 7, 9]`. Que vaut `L[1]` ?
reponse: 7
= Les indices commencent à 0 : `L[0] = 4`, `L[1] = 7`.
```

## Comment aborder ce chapitre

> [!astuce] **Choisis la structure selon la question que tu poses.** « Le i-ème ? » → liste. « La valeur de cette clé ? » → dictionnaire. « Est-il dedans, sans doublon ? » → ensemble. « Valeurs fixes ? » → tuple.

> [!piege] Croire qu'un ensemble garde l'ordre ou qu'on peut écrire `S[0]`. Un `set` n'est pas ordonné : pas d'indice, et `pop()` retire un élément imprévisible.

À la fin, tu connais les méthodes du polycopié (append, extend, insert, remove, pop, index, count, sort, reverse, add, update, discard, clear, keys, values, items, get, popitem) et ce qu'elles renvoient.

## Idée 1 · Quatre structures, quatre usages

| Structure | Écriture | Ordonnée | Modifiable | Doublons | Type (typing) |
|---|---|---|---|---|---|
| liste | `[1, 2]` | oui | oui | oui | `List[int]` |
| tuple | `(10, 20)` | oui | **non** | oui | `Tuple[int, int]` |
| ensemble | `{1, 2}` | **non** | oui | **non** | `Set[int]` |
| dictionnaire | `{"Alice": 123456}` | oui (3.7+) | oui | clés uniques | `Dict[str, int]` |

```html
<svg viewBox="0 0 560 100" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Un dictionnaire associe chaque clé à une valeur : Alice vers 123456, Bob vers 789012.">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="40" y="15" width="110" height="30" rx="6" fill="none" stroke="#D9824F" stroke-width="2"/><text x="95" y="35" text-anchor="middle">"Alice"</text>
<rect x="40" y="55" width="110" height="30" rx="6" fill="none" stroke="#D9824F" stroke-width="2"/><text x="95" y="75" text-anchor="middle">"Bob"</text>
<text x="200" y="35">→</text><text x="200" y="75">→</text>
<rect x="240" y="15" width="110" height="30" rx="6" fill="none" stroke="currentColor"/><text x="295" y="35" text-anchor="middle">123456</text>
<rect x="240" y="55" width="110" height="30" rx="6" fill="none" stroke="currentColor"/><text x="295" y="75" text-anchor="middle">789012</text>
<text x="380" y="55">clé → valeur</text></g></svg>
```

```python
from typing import Dict, Set, Tuple
annuaire: Dict[str, int] = {"Alice": 123456, "Bob": 789012}
print("Numéro d'Alice :", annuaire["Alice"])
nombres: Set[int] = {1, 2, 3, 2}
print(nombres, 2 in nombres)
coordonnees: Tuple[int, int] = (10, 20)
x, y = coordonnees          # déballage
print(x, y)
```

```sortie
Numéro d'Alice : 123456
{1, 2, 3} True
10 20
```

## Idée 2 · Les méthodes des listes

```python
nombres = [1, 2, 4]
nombres.append(5)        # ajoute à la fin
nombres.insert(2, 3)     # insère 3 à l'indice 2
nombres.extend([6, 2])   # ajoute plusieurs éléments
print(nombres)
nombres.remove(2)        # supprime la PREMIÈRE occurrence de 2
print(nombres)
print(nombres.pop(), nombres.pop(0), nombres)
print(nombres.index(4), nombres.count(4))
nombres.sort(reverse=True)
print(nombres)
nombres.reverse()
print(nombres)
```

```sortie
[1, 2, 3, 4, 5, 6, 2]
[1, 3, 4, 5, 6, 2]
2 1 [3, 4, 5, 6]
1 1
[6, 5, 4, 3]
[3, 4, 5, 6]
```

> [!piege] `append([6, 2])` ajoute **une** case contenant une liste ; `extend([6, 2])` ajoute **deux** cases. Et `remove(x)` enlève une **valeur**, `pop(i)` enlève un **indice** et renvoie l'élément.

Un tuple n'a que deux méthodes : `count()` et `index()` (il est immuable).

> [!attention] Le polycopié type un tuple de longueur variable `Tuple[int]`. Ce type veut dire « tuple d'**un seul** entier ». Pour une longueur quelconque, écris `Tuple[int, ...]` (ou `tuple[int, ...]`).

## Idée 3 · Les méthodes des ensembles

```python
e = {1, 2}
e.add(1)                 # déjà présent : aucun effet
e.update([2, 3, 4])      # ajoute plusieurs éléments
print(e)
e.remove(2)              # KeyError si absent
e.discard(9)             # aucun effet si absent, pas d'erreur
print(e)
e.clear()
print(e)
```

```sortie
{1, 2, 3, 4}
{1, 3, 4}
set()
```

> [!retenir] `remove` lève `KeyError` si l'élément est absent ; `discard` ne dit rien. `pop()` sur un ensemble retire un élément **arbitraire**.

## Idée 4 · Les méthodes des dictionnaires

```python
d = {'a': 1, 'b': 2, 'c': 3}
print(d.keys())
print(list(d.values()), list(d.items())[0])
print(d.get('a'), d.get('z'), d.get('z', 'Non trouvé'))
print(d.pop('b'), d)
print(d.popitem(), d)
for cle, valeur in d.items():
    print(cle, "->", valeur)
```

```sortie
dict_keys(['a', 'b', 'c'])
[1, 2, 3] ('a', 1)
1 None Non trouvé
2 {'a': 1, 'c': 3}
('c', 3) {'a': 1}
a -> 1
```

```etapes Compter les occurrences avec un dictionnaire
Crée un dictionnaire vide :: `compte = {}`
Parcours les éléments :: `for x in L:`
Ajoute 1 à la bonne clé :: `compte[x] = compte.get(x, 0) + 1` (get évite la KeyError la première fois)
Résultat :: pour `L = ["a", "b", "a"]`, `compte = {'a': 2, 'b': 1}`
```

## Niveau examen · choisir la bonne collection et éviter les erreurs d'exécution

**1. Le motif « compter » (le plus demandé).**

```python
texte = "le chat et le chien et le rat"
compte = {}
for mot in texte.split():
    compte[mot] = compte.get(mot, 0) + 1
print(compte)

plus_frequent = max(compte, key=compte.get)
print(plus_frequent, compte[plus_frequent])
print(sorted(compte.items(), key=lambda kv: kv[1], reverse=True)[:2])
```

```sortie
{'le': 3, 'chat': 1, 'et': 2, 'chien': 1, 'rat': 1}
le 3
[('le', 3), ('et', 2)]
```

> [!retenir] `d.get(cle, 0) + 1` évite la KeyError au premier passage. `max(d, key=d.get)` donne la clé de plus grande valeur. Depuis Python 3.7, un dictionnaire garde **l'ordre d'insertion**.

**2. Lire, ajouter, retirer : qui lève une erreur ?**

```python
d = {"a": 1}
try:
    print(d["z"])
except KeyError as e:
    print("KeyError :", e)
print(d.get("z"), d.get("z", 0))
print(d.setdefault("b", 5), d)
print(d.pop("a"), d)
d["x"] = 1; d["y"] = 2
print(d.popitem(), d)
```

```sortie
KeyError : 'z'
None 0
5 {'a': 1, 'b': 5}
1 {'b': 5}
('y', 2) {'b': 5, 'x': 1}
```

| Opération | Clé absente |
|---|---|
| `d[k]` | KeyError |
| `d.get(k)` / `d.get(k, v)` | None / v |
| `d.setdefault(k, v)` | ajoute k: v et renvoie v |
| `d.pop(k)` | KeyError |
| `d.popitem()` | retire la **dernière** paire insérée (KeyError si vide) |

**3. Ensembles : pas de doublons, pas d'ordre, opérations ensemblistes.**

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A | B, A & B, A - B, A ^ B)
vide = {}
print(type(vide).__name__, type(set()).__name__)
print(set([3, 1, 3, 2, 1]))
print(len({"a", "A", "a"}))
```

```sortie
{1, 2, 3, 4, 5} {3, 4} {1, 2} {1, 2, 5}
dict set
{1, 2, 3}
2
```

> [!piege] `{}` est un **dictionnaire** vide. L'ensemble vide s'écrit `set()`. Et `remove` lève une KeyError sur un élément absent, `discard` non.

**4. Tuples, dépaquetage et clés hachables.**

```python
t = (5)
u = (5,)
print(type(t).__name__, type(u).__name__)
a, b = 1, 2
a, b = b, a
print(a, b)
premier, *reste = [10, 20, 30, 40]
print(premier, reste)
try:
    d = {[1, 2]: "liste"}
except TypeError:
    print("une liste ne peut pas etre une cle")
d = {(1, 2): "tuple"}
print(d[(1, 2)])
```

```sortie
int tuple
2 1
10 [20, 30, 40]
une liste ne peut pas etre une cle
tuple
```

> [!piege] `(5)` est l'entier 5 entre parenthèses ; le tuple à un élément s'écrit `(5,)`. Une clé de dictionnaire (ou un élément d'ensemble) doit être **non modifiable** : int, str, tuple oui ; list, dict, set non.

**5. Compréhensions et modification pendant le parcours.**

```python
notes = {"Ali": 12, "Sara": 15, "Omar": 8}
admis = {nom: n for nom, n in notes.items() if n >= 10}
print(admis)
carres = {x * x for x in range(-3, 4)}
print(sorted(carres))
try:
    for nom in notes:
        if notes[nom] < 10:
            del notes[nom]
except RuntimeError as e:
    print("RuntimeError :", e)
```

```sortie
{'Ali': 12, 'Sara': 15}
[0, 1, 4, 9]
RuntimeError : dictionary changed size during iteration
```

> [!astuce] Pour supprimer des entrées, parcours une **copie** des clés (`for nom in list(notes):`) ou reconstruis le dictionnaire par compréhension.

**6. Le coût : `in` sur une liste contre un ensemble.** Chercher dans une liste parcourt les éléments un par un (coût proportionnel à n) ; un ensemble ou un dictionnaire utilise une table de hachage (coût constant en moyenne).

```python
import time
L = list(range(1000000))
S = set(L)
t0 = time.perf_counter(); r1 = 999999 in L; t1 = time.perf_counter()
r2 = 999999 in S; t2 = time.perf_counter()
print(r1, r2)
print("liste plus lente que l'ensemble :", (t1 - t0) > (t2 - t1))
```

```sortie
True True
liste plus lente que l'ensemble : True
```

| Besoin | Collection |
|---|---|
| ordre et doublons, accès par position | liste |
| associer une clé à une valeur, compter | dictionnaire |
| tester l'appartenance vite, supprimer les doublons | ensemble |
| valeur fixe, clé composée, retour multiple | tuple |

```exercice Compter
? Combien de clés contient le dictionnaire `compte` construit sur la phrase « le chat et le chien et le rat » ?
reponse: 5
= Les mots distincts sont le, chat, et, chien, rat : 5 clés (le apparaît 3 fois, et 2 fois).
```

```exercice Ensembles
? Avec A = {1, 2, 3, 4} et B = {3, 4, 5}, combien d'éléments contient la différence symétrique `A ^ B` ?
reponse: 3
= A ^ B contient les éléments d'un seul des deux ensembles : {1, 2, 5}, soit 3 éléments.
```

```exercice Vrai ou faux sur les collections
? Vrai ou faux : `{}` crée un ensemble vide.
reponse: faux
= **Faux.** C'est un dictionnaire vide ; l'ensemble vide est `set()`.

? Vrai ou faux : `d.get('z')` lève une KeyError si 'z' n'est pas une clé.
reponse: faux
= **Faux.** `get` renvoie None (ou la valeur par défaut donnée).

? Vrai ou faux : un tuple peut servir de clé de dictionnaire.
reponse: vrai
= **Vrai.** Il est non modifiable, donc hachable (s'il ne contient que des éléments hachables).

? Vrai ou faux : supprimer des clés d'un dictionnaire pendant qu'on le parcourt lève une RuntimeError.
reponse: vrai
= **Vrai.** La taille change pendant l'itération ; on parcourt `list(d)` à la place.
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr Biniz (TD 6) a la forme : 16 QCM (A à D) sur une feuille de réponses, puis Q17 à Q20 sur 1 point (dataclass, saisie, affichage, tri) et Q21 à Q24 sur 2 points (programme principal, somme itérative, somme récursive, coût d'un algorithme). Tout s'écrit sur papier, sans ordinateur. Les QCM sur les méthodes (`remove` et `discard`, `pop` et `popitem`, `get`) sont des points faciles si tu connais le comportement exact de chacune.

```etapes
Liste :: ordonnée, modifiable, doublons permis
Tuple :: ordonné, non modifiable, sert de clé de dictionnaire
Ensemble :: sans ordre ni doublons, test d'appartenance rapide
Dictionnaire :: paires clé-valeur, clés uniques, `get(k, défaut)` sans erreur
```

> [!astuce] Pour supprimer les doublons d'une liste en une ligne : `len(set(L))` compte les valeurs distinctes.

> [!attention] Ce qui coûte des points : confondre `remove` (erreur si absent) et `discard` (rien si absent), et croire que `d[k]` renvoie None pour une clé absente (c'est `KeyError`).

## S'exercer

```exercice Manipuler les collections
? `L = [3, 1, 3, 2]`. Que vaut `L.count(3)` ?
reponse: 2
= 3 apparaît deux fois.

? `d = {'x': 5}`. Que renvoie `d.get('y', 0)` ?
reponse: 0
= La clé est absente : on obtient la valeur par défaut.

? Élimine les doublons de `[4, 4, 1, 1, 2]` et renvoie une liste triée.
= `sorted(set([4, 4, 1, 1, 2]))` donne `[1, 2, 4]`.

? Écris `compter(L)` qui renvoie le dictionnaire des occurrences.
= `compte = {}` ; `for x in L: compte[x] = compte.get(x, 0) + 1` ; `return compte`.
```

## Flashcards

```cartes
`append` vs `extend` :: append ajoute un élément ; extend ajoute tous les éléments d'un itérable.
`remove` vs `pop` sur une liste :: remove(valeur) supprime la 1re occurrence ; pop(indice) supprime et renvoie (dernier par défaut).
`sort(reverse=True)` :: Trie la liste sur place par ordre décroissant.
Méthodes d'un tuple :: count() et index() seulement.
`discard` vs `remove` sur un set :: discard ne lève pas d'erreur si l'élément est absent.
`d.get(k, defaut)` :: Valeur de k, ou defaut (None sinon) si k est absente.
`d.popitem()` :: Supprime et renvoie la dernière paire insérée (Python 3.7+).
Ensemble vide :: `set()` (car `{}` est un dictionnaire vide).
`Tuple[int, ...]` :: Tuple d'entiers de longueur quelconque.
```

## QCM du chapitre

```qcm
? `L = [1, 2, 3, 2, 4]`, `L.remove(2)`. Que vaut L ?
+ `[1, 3, 2, 4]`
- `[1, 3, 4]`
- `[1, 2, 2, 4]`
= Seule la première occurrence de 2 est supprimée.

? `L = [1, 2, 3, 4]`, `L.pop(2)` renvoie…
- 2
+ 3
- 4
= pop(2) supprime et renvoie l'élément d'indice 2.

? `L = [1, 2, 4]`, `L.insert(2, 3)`. L vaut…
+ `[1, 2, 3, 4]`
- `[1, 3, 2, 4]`
- `[1, 2, 4, 3]`
= 3 est placé à l'indice 2.

? Quelle structure n'accepte pas les doublons ?
- liste
- tuple
+ ensemble
= Un set ne contient que des éléments uniques.

? `{}` crée…
+ un dictionnaire vide
- un ensemble vide
- un tuple vide
= L'ensemble vide s'écrit `set()`.

? `d = {'a': 1}`, `d['z']` provoque…
- None
+ KeyError
- 0
= Pour éviter l'erreur, on utilise `d.get('z')`.

? `{1, 2, 3}.remove(4)` provoque…
+ KeyError
- rien
- ValueError
= Contrairement à discard.

? Quelles méthodes possède un tuple ?
- append et remove
+ count et index
- sort et reverse
= Il est immuable : seulement des méthodes de consultation.

? `e = {1, 2}`, `e.update([2, 3])`. e vaut…
- `{1, 2, 2, 3}`
+ `{1, 2, 3}`
- `{2, 3}`
= Les doublons sont ignorés.

? `d = {'a': 1, 'b': 2}`, `d.popitem()` renvoie…
- `('a', 1)`
+ `('b', 2)`
- `2`
= Depuis Python 3.7, la dernière paire insérée.

? Que vaut `x` après `x, y = (10, 20)` ?
+ 10
- (10, 20)
- 20
= C'est le déballage d'un tuple.

? Que vaut `compte` après avoir compté les mots de « a b a » avec `compte[m] = compte.get(m, 0) + 1` ?
+ {'a': 2, 'b': 1}
- {'a': 1, 'b': 1}, sans doublons
- {'b': 1, 'a': 2}, trié par valeur
- une KeyError au premier mot
= `get(m, 0)` donne 0 au premier passage ; l'ordre d'insertion est conservé.

? Quel est le type de `{}` ?
- set, l'ensemble vide
+ dict
- tuple, entre accolades
- list, la collection vide
= Les accolades vides créent un dictionnaire ; l'ensemble vide s'écrit `set()`.

? Que vaut `len({'a', 'A', 'a'})` ?
- 3, un par élément écrit
- 1, sans tenir compte de la casse
+ 2
- une erreur, les doublons sont interdits
= 'a' et 'A' sont différents ; le doublon 'a' est éliminé.

? Quel est le type de `(5)` ?
- tuple à un élément
- list à un élément
- une erreur de syntaxe
+ int
= Les parenthèses seules ne créent pas de tuple : il faut la virgule, `(5,)`.

? Pourquoi `d = {[1, 2]: 'x'}` lève-t-il une TypeError ?
+ une liste est modifiable, donc non hachable
- une clé doit être une chaîne de caractères
- un dictionnaire n'accepte que des entiers
- la valeur 'x' est trop courte
= Les clés doivent être hachables : un tuple `(1, 2)` conviendrait.

? Que vaut `{1, 2, 3, 4} & {3, 4, 5}` ?
- {1, 2, 3, 4, 5}
+ {3, 4}
- {1, 2}
- {1, 2, 5}
= `&` est l'intersection ; `|` l'union, `-` la différence, `^` la différence symétrique.

? Après `premier, *reste = [10, 20, 30]`, que vaut reste ?
- (20, 30), un tuple
- 20, le deuxième élément
+ [20, 30]
- 30, le dernier élément
= L'étoile ramasse le reste des éléments dans une liste.

? Pourquoi `x in S` est-il plus rapide sur un ensemble que sur une liste de même taille ?
- l'ensemble est toujours trié
- la liste est copiée à chaque test
- l'ensemble contient moins d'éléments
+ l'ensemble utilise une table de hachage
= Le hachage donne un accès en temps constant en moyenne ; la liste est parcourue élément par élément.

? Que renvoie `d.popitem()` sur `d = {'x': 1, 'y': 2}` ?
+ ('y', 2)
- ('x', 1)
- 2, la dernière valeur
- {'y': 2}
= `popitem` retire et renvoie la dernière paire insérée, sous forme de tuple.
```

## Pour viser 18+

```exercice Valeurs distinctes
? Que vaut `len(set([1, 2, 2, 3, 3, 3]))` ?
reponse: 3
= L'ensemble garde 1, 2 et 3, une seule fois chacun.
```

```exercice Mise à jour d'un dictionnaire
? `d = {"a": 1, "b": 2}` puis `d["a"] += 5`. Que vaut `sum(d.values())` ?
reponse: 8
= `d["a"]` passe à 6, et 6 + 2 = 8.
```
