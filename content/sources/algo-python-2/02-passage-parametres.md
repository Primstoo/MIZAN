---
id: passage-parametres
titre: Passage par valeur et par adresse
seance: Chapitre I (§3–4)
importance: 5
---

## Avant de commencer

Il faut savoir qu'une liste se modifie sur place (`L[0] = 99`, `L.append(4)`) alors qu'un entier ne se modifie jamais : `x = x + 1` crée un nouvel entier.

```exercice Vérifie ton prérequis
? `L = [1, 2]`, puis `M = L`, puis `M.append(3)`. Que vaut `L` ?
= `[1, 2, 3]`. `M` et `L` sont deux noms pour **la même** liste.
```

## Comment aborder ce chapitre

> [!astuce] **Demande-toi : la fonction modifie-t-elle l'objet, ou fabrique-t-elle un nouvel objet ?** Modifier l'objet → visible dehors. Nouvel objet → invisible dehors.

> [!piege] Croire que `incrementer(y)` change `y`. Avec un entier, la fonction travaille sur une copie (en pratique : un nouvel objet). `y` reste 5.

À la fin, tu sais prédire ce qu'affiche un programme après l'appel d'une fonction, pour un `int`, une `str` ou une `list`.

## Idée 1 · Par valeur : la fonction reçoit une copie

```html
<svg viewBox="0 0 560 110" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Passage par valeur : y vaut 5 dans l'appelant, x reçoit une copie 5 puis devient 6, y reste 5.">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="20" y="30" width="120" height="44" rx="6" fill="none" stroke="currentColor"/><text x="80" y="57" text-anchor="middle">y = 5</text>
<text x="80" y="20" text-anchor="middle">appelant</text>
<text x="210" y="57" text-anchor="middle">copie →</text>
<rect x="280" y="30" width="120" height="44" rx="6" fill="none" stroke="#D9824F" stroke-width="2"/><text x="340" y="57" text-anchor="middle">x = 5 → 6</text>
<text x="340" y="20" text-anchor="middle">fonction</text>
<text x="420" y="100" fill="#D9824F" font-weight="700">y reste 5</text></g></svg>
```

La fonction reçoit une **copie** de la valeur. Elle peut la changer : l'original ne bouge pas.

```python
def incrementer(x: int) -> int:
    x = x + 1
    return x

y: int = 5
incrementer(y)
print(y)
y = incrementer(y)   # pour changer y, on récupère le résultat
print(y)
```

```sortie
5
6
```

Avantages : sécurité, comportement prévisible. Inconvénient : copier une grosse structure coûte du temps et de la mémoire.

## Idée 2 · Par adresse : la fonction reçoit l'original

La fonction reçoit **l'adresse** de la donnée. Ce qu'elle modifie, c'est l'original. Efficace (pas de copie), mais risque d'effets de bord.

```grille L avant (ligne 1) et après (ligne 2) modifier(L)
#cols: 0 1 2
#rows: avant après
1 2 3
*99 2 3
```

```python
def modifier(liste: list[int]) -> None:
    liste[0] = 99

L: list[int] = [1, 2, 3]
modifier(L)
print(L)
```

```sortie
[99, 2, 3]
```

> [!attention] Dans le polycopié, cette fonction est typée `-> list[int]` alors qu'elle ne renvoie rien. Le bon type est `-> None` (c'est une procédure).

## Idée 3 · En Python : passage par affectation d'objet

Python passe toujours **une référence vers l'objet**. Le comportement dépend du type :

**Ce qui se passe selon le type**

| Type | Exemples | Se comporte comme |
|---|---|---|
| immuable | int, float, str, tuple | par valeur |
| mutable | list, dict, set | par adresse |


```etapes Prédire l'affichage après un appel
Repère le type de l'argument :: immuable (int, str…) ou mutable (list, dict…) ?
Regarde ce que fait la fonction :: modification sur place (`L[0] = …`, `append`) ou réaffectation (`L = […]`, `x = x + 1`) ?
Conclus :: mutable ET modification sur place → l'original change. Sinon → il ne change pas.
```

```python
def reaffecter(liste: list[int]) -> None:
    liste = [0, 0]          # nouvelle liste locale : le lien est rompu

def ajouter(liste: list[int]) -> None:
    liste.append(4)         # modification sur place

def crier(s: str) -> None:
    s = s.upper()           # str immuable : nouvel objet

L = [1, 2, 3]; nom = "fsabm"
reaffecter(L); ajouter(L); crier(nom)
print(L, nom)
```

```sortie
[1, 2, 3, 4] fsabm
```

> [!retenir] **Mutable + modifié sur place = visible dehors.** Tout le reste est invisible dehors.

## Niveau examen · ce que voit l'appelant après l'appel

> [!retenir] En Python, un paramètre reçoit **une référence vers le même objet** que l'argument (on parle de passage « par affectation »). Deux questions suffisent pour tout prédire : **l'objet est-il modifiable** (liste, dictionnaire, ensemble, objet de dataclass) ? Et la fonction **modifie-t-elle l'objet** ou **réaffecte-t-elle le nom** ?

| Dans la fonction | Exemple | Effet visible dehors ? |
|---|---|---|
| on modifie l'objet (mutable) | `L.append(x)`, `L[0] = x`, `d[k] = v`, `L.sort()` | **oui** |
| on réaffecte le paramètre | `L = [0, 0]`, `n = n + 1` | **non** |
| objet non modifiable (int, float, str, tuple) | `s = s + "!"` | **non**, jamais |

```python
def ajoute(L):
    L.append(99)

def remplace(L):
    L = [0, 0]

T = [1, 2]
ajoute(T)
print(T)
remplace(T)
print(T)
```

```sortie
[1, 2, 99]
[1, 2, 99]
```

**Le piège `+=`.** Sur une liste, `L += [3]` modifie l'objet sur place (comme `extend`), alors que `L = L + [3]` fabrique une nouvelle liste et réaffecte le nom :

```python
def f(L):
    L += [3]

def g(L):
    L = L + [3]

A = [1]; f(A); print(A)
B = [1]; g(B); print(B)
```

```sortie
[1, 3]
[1]
```

> [!piege] Un entier ne peut pas être modifié par une fonction. Pour récupérer le nouveau nombre, il faut le **renvoyer et réaffecter** :

```python
def inc(n):
    n = n + 1
    return n

x = 5
inc(x)
print(x)
x = inc(x)
print(x)
```

```sortie
5
6
```

**Le piège du paramètre par défaut modifiable.** La valeur par défaut est créée **une seule fois**, à la définition de la fonction, et réutilisée à chaque appel :

```python
def ajouter(e, panier=[]):
    panier.append(e)
    return panier

print(ajouter("pain"))
print(ajouter("lait"))

def ajouter_ok(e, panier=None):
    if panier is None:
        panier = []
    panier.append(e)
    return panier

print(ajouter_ok("pain"))
print(ajouter_ok("lait"))
```

```sortie
['pain']
['pain', 'lait']
['pain']
['lait']
```

> [!astuce] Règle sûre : ne mets **jamais** une liste ou un dictionnaire comme valeur par défaut. Écris `=None` puis `if param is None: param = []`.

**Copier une liste : alias, copie superficielle, copie profonde.**

```python
import copy
M = [[1, 2], [3, 4]]
alias = M
superficielle = M[:]
profonde = copy.deepcopy(M)
M[0][0] = 100
M.append([5])
print(alias)
print(superficielle)
print(profonde)
```

```sortie
[[100, 2], [3, 4], [5]]
[[100, 2], [3, 4]]
[[1, 2], [3, 4]]
```

| Écriture | Nouvelle liste extérieure ? | Sous-listes partagées ? |
|---|---|---|
| `B = A` | non (même objet) | oui |
| `B = A[:]`, `list(A)`, `A.copy()` | oui | **oui** |
| `B = copy.deepcopy(A)` | oui | non |

**La matrice piégée.** `[[0] * 3] * 2` répète **la même** sous-liste :

```python
T = [0] * 3
G = [[0] * 3] * 2
G[0][0] = 7
print(G)
H = [[0] * 3 for _ in range(2)]
H[0][0] = 7
print(H)
```

```sortie
[[7, 0, 0], [7, 0, 0]]
[[7, 0, 0], [0, 0, 0]]
```

```etapes Répondre à « que contient la liste après l'appel ? »
1. Dessine les noms à gauche et les objets à droite, avec une flèche du nom vers l'objet.
2. À l'appel, le paramètre reçoit une nouvelle flèche vers **le même** objet.
3. `L.append`, `L[i] =`, `L +=` : modifie l'objet au bout de la flèche (visible par tous).
4. `L = ...` : déplace seulement la flèche du paramètre (rien ne change dehors).
```

```exercice Prédire le contenu d'une liste
? Avec `def f(L): L.append(1); L = [5]; L.append(2)`, que vaut `len(T)` après `T = [0]; f(T)` ?
reponse: 2
= T vaut [0, 1] : `append(1)` modifie l'objet partagé, puis `L = [5]` fait pointer L ailleurs, et `append(2)` modifie la nouvelle liste [5], invisible dehors. Longueur 2.
```

```exercice Paramètre par défaut
? Avec `def ajouter(e, panier=[]): panier.append(e); return panier`, combien d'éléments contient la liste renvoyée par le troisième appel `ajouter('x')` ?
reponse: 3
= 3 : les trois appels partagent la même liste par défaut, créée une seule fois à la définition.
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr Biniz (TD 6) a la forme : 16 QCM (A à D) sur une feuille de réponses, puis Q17 à Q20 sur 1 point (dataclass, saisie, affichage, tri) et Q21 à Q24 sur 2 points (programme principal, somme itérative, somme récursive, coût d'un algorithme). Tout s'écrit sur papier, sans ordinateur. Les QCM de type « que vaut L après l'appel ? » viennent presque tous de ce chapitre.

```etapes
Repérer :: le paramètre est-il mutable (liste, dict, set, dataclass) ou non (int, str, tuple) ?
Modification sur place :: `L.append`, `L[0] = …`, `d[k] = …` : visible à l'extérieur
Réaffectation :: `L = [0]` dans la fonction crée un nouveau nom local : l'original ne change pas
Conclure :: écrire la valeur finale en justifiant par l'une des deux règles
```

> [!astuce] Retiens la phrase : « on modifie l'objet, ça se voit ; on réaffecte le nom, ça ne se voit pas ».

> [!attention] Ce qui coûte des points : dire que Python passe « par valeur » ou « par adresse » sans nuance. Le prof attend « par affectation d'objet » (on passe une référence).

## S'exercer

```exercice Prédire l'affichage
? `def f(t: list[int]) -> None: t[1] = t[1] * 10`, puis `T = [1, 2, 3]`, `f(T)`, `print(T[1])`. Qu'affiche le programme ?
reponse: 20
= La liste est mutable et modifiée sur place : `T[1]` passe de 2 à 20.

? `def g(n: int) -> None: n = n * 10`, puis `a = 4`, `g(a)`, `print(a)` ?
reponse: 4
= Un entier est immuable : `a` ne change pas.

? Comment protéger une liste d'une fonction qui la modifie ?
= Passer une copie : `f(L.copy())` ou `f(L[:])`. La fonction modifie la copie, `L` reste intacte.
```

## Flashcards

```cartes
Passage par valeur :: La fonction reçoit une copie ; l'original ne change pas.
Passage par adresse :: La fonction reçoit l'adresse ; ses modifications touchent l'original.
Passage en Python :: Par affectation d'objet (référence vers l'objet).
Types immuables :: int, float, str, tuple : se comportent comme par valeur.
Types mutables :: list, dict, set : se comportent comme par adresse.
Avantage du passage par adresse :: Pas de copie coûteuse de grandes structures.
Risque du passage par adresse :: Effets de bord : modifier les données par erreur.
`liste = [0]` dans une fonction :: Crée une nouvelle liste locale : l'original n'est pas touché.
```

## QCM du chapitre

```qcm
? `y = 5`, `incrementer(y)` (qui fait `x = x + 1; return x`), puis `print(y)`. Affichage ?
+ 5
- 6
- None
= Le résultat n'est pas récupéré et l'entier original ne change pas.

? `L = [1, 2, 3]`, `modifier(L)` qui fait `liste[0] = 99`. Que vaut `L` ?
- `[1, 2, 3]`
+ `[99, 2, 3]`
- `[99]`
= La liste est modifiée sur place via sa référence.

? Comment le prof qualifie-t-il le passage des paramètres en Python ?
- par valeur, avec une copie de chaque argument
- par adresse, comme un pointeur en C
+ par affectation d'objet (valeur de référence)
= Python passe une référence vers l'objet.

? Lequel de ces types est mutable ?
- tuple
- str
+ dict
= dict, list et set sont mutables.

? Un inconvénient du passage par valeur ?
+ La copie de grosses structures coûte mémoire et temps
- Il modifie les données de l'appelant par erreur
- Son résultat change d'un appel à l'autre
= Copier coûte cher pour les grandes structures.

? Un inconvénient du passage par adresse ?
- Il copie toute la structure à chaque appel
+ Risque de modifier l'original par erreur (effet de bord)
- Il ne fonctionne qu'avec des entiers
= C'est le revers de son efficacité.

? `def f(L): L = [7]`, puis `A = [1]`, `f(A)`. Que vaut `A` ?
+ `[1]`
- `[7]`
- `[1, 7]`
= La réaffectation crée une liste locale ; `A` n'est pas touché.

? `def f(L): L.append(7)`, puis `A = [1]`, `f(A)`. Que vaut `A` ?
- `[1]`
+ `[1, 7]`
- `[7]`
= `append` modifie la liste partagée.

? `def f(s): s = s + "!"`, puis `m = "ok"`, `f(m)`. Que vaut `m` ?
+ `"ok"`
- `"ok!"`
- erreur
= Une chaîne est immuable.

? Quel type de retour convient à `def modifier(liste: list[int])` qui ne renvoie rien ?
- `-> list[int]`
+ `-> None`
- `-> int`
= Sans `return`, la fonction renvoie `None` : c'est une procédure.

? Avec `def f(L): L.append(4)` et `T = [1]`, que vaut T après `f(T)` ?
+ [1, 4]
- [1], car T est copiée à l'appel
- [4], car L remplace T
- une erreur, car f ne renvoie rien
= L et T désignent la même liste ; `append` modifie cet objet partagé.

? Avec `def f(L): L = [0]` et `T = [1, 2]`, que vaut T après `f(T)` ?
- [0], car L et T sont la même liste
+ [1, 2]
- [0, 1, 2], car on ajoute 0 au début
- [], car la liste est vidée
= `L = [0]` réaffecte seulement le nom local L ; l'objet désigné par T n'est pas touché.

? Avec `def g(L): L += [3]` et `A = [1]`, que vaut A après `g(A)` ?
- [1], car `+=` crée une nouvelle liste
- [3], car L est réaffectée
+ [1, 3]
- une erreur, car on ne peut pas ajouter une liste
= Sur une liste, `+=` modifie l'objet sur place (comme `extend`), contrairement à `L = L + [3]`.

? Avec `def inc(n): n = n + 1` et `x = 5`, que vaut x après `inc(x)` ?
- 6, car n et x désignent le même entier
- None, car inc ne renvoie rien
- une erreur, car n est local
+ 5
= Un entier n'est pas modifiable : `n = n + 1` crée un nouvel entier pour le nom local n. Il faut écrire `x = inc(x)` avec un `return n`.

? Que renvoie le deuxième appel de `ajouter('lait')`, si `def ajouter(e, panier=[]): panier.append(e); return panier` et que le premier appel était `ajouter('pain')` ?
+ ['pain', 'lait']
- ['lait'], car le panier repart vide
- ['lait', 'pain'], ajout au début
- une erreur, car panier est déjà rempli
= La liste par défaut est créée une fois, à la définition de la fonction, puis partagée par tous les appels.

? Après `M = [[1, 2], [3, 4]]`, `C = M[:]` puis `M[0][0] = 100`, que vaut `C[0][0]` ?
- 1, car C est une copie indépendante
+ 100
- None, car la case a été déplacée
- une erreur, car C est un alias de M
= `M[:]` copie la liste extérieure, mais les sous-listes restent partagées (copie superficielle). Seul `copy.deepcopy` les duplique.

? Que vaut G après `G = [[0] * 3] * 2` puis `G[0][0] = 7` ?
- [[7, 0, 0], [0, 0, 0]]
- [[7, 7, 7], [0, 0, 0]]
+ [[7, 0, 0], [7, 0, 0]]
- [[7, 0, 0, 0, 0, 0]]
= `* 2` répète deux références vers la même sous-liste. Pour une vraie matrice : `[[0] * 3 for _ in range(2)]`.

? Quels types peuvent être modifiés par une fonction qui les reçoit en paramètre ?
- int, float et str, comme tout objet
- tuple et str, car ils sont des séquences
- aucun type, Python copie tout à l'appel
+ list, dict, set et les objets de dataclass
= Les types modifiables (mutables) peuvent l'être ; int, float, str et tuple ne le sont pas.

? Quelle est la bonne façon d'éviter le piège du paramètre par défaut modifiable ?
+ mettre `=None` puis créer la liste dans la fonction
- mettre `=[]` mais vider la liste à chaque appel
- mettre `=list` sans parenthèses
- déclarer la liste en `global` dans la fonction
= `if panier is None: panier = []` crée une liste neuve à chaque appel.
```

## Pour viser 18+

```exercice Modifier sur place
? `def ajoute(L): L.append(4)` puis `L = [1, 2, 3]` et `ajoute(L)`. Que vaut `len(L)` ?
reponse: 4
= `append` modifie l'objet liste lui-même, celui que l'appelant voit aussi.
```

```exercice Réaffecter
? `def change(L): L = [0]` puis `L = [1, 2, 3]` et `change(L)`. Que vaut `len(L)` ?
reponse: 3
= `L = [0]` lie le nom local à une nouvelle liste ; la liste de l'appelant n'est pas touchée.
```
