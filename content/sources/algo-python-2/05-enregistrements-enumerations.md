---
id: enregistrements-enumerations
titre: Enregistrements (dataclass) et énumérations
seance: Chapitre III + namedtuple (Chapitre IV §5)
importance: 5
---

## Avant de commencer

Il faut savoir qu'une variable peut contenir des valeurs de types différents (int, str, float) et savoir écrire une fonction typée.

```exercice Vérifie ton prérequis
? Quel type donner à un prix comme 12.5 ?
reponse: float
= Un nombre à virgule est un `float`.
```

## Comment aborder ce chapitre

> [!astuce] **Un enregistrement, c'est une fiche.** Une fiche « Produit » a des cases : nom, catégorie, prix. Chaque produit est une fiche remplie.

> [!piege] Écrire une classe avec seulement `x: int` et `y: int` (sans `@dataclass`), puis appeler `Point(3, 5)`. Python plante : `TypeError: Point() takes no arguments`.

À la fin, tu sais écrire une `@dataclass`, créer des instances, lire leurs champs et définir une `Enum`. C'est le cœur de l'examen blanc.

## Idée 1 · L'enregistrement regroupe des champs de types différents

```html
<svg viewBox="0 0 560 120" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Fiche Produit avec trois champs : nom de type str, categorie de type str, prix de type float ; on y accède par p.nom, p.categorie, p.prix.">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="20" y="10" width="300" height="100" rx="8" fill="none" stroke="#D9824F" stroke-width="2"/><text x="35" y="30" fill="#D9824F" font-weight="700">p : Produit</text>
<text x="35" y="55">nom : str = "Stylo"</text><text x="35" y="75">categorie : str = "Papeterie"</text><text x="35" y="95">prix : float = 4.5</text>
<text x="350" y="55">← p.nom</text><text x="350" y="75">← p.categorie</text><text x="350" y="95">← p.prix</text>
</g></svg>
```

En pseudo-code : `ENREGISTREMENT Point: x : ENTIER  y : ENTIER  FIN ENREGISTREMENT`. En Python, première méthode du prof : une classe avec `__init__`.

```python
class Point:
    def __init__(self, x: int, y: int):
        self.x: int = x
        self.y: int = y

point: Point = Point(3, 5)
print("Coordonnées du point :", point.x, ",", point.y)
```

```sortie
Coordonnées du point : 3 , 5
```

## Idée 2 · `@dataclass` : la méthode à retenir

Depuis Python 3.7, `@dataclass` écrit le `__init__` (et un affichage lisible) à ta place.

```python
from dataclasses import dataclass

@dataclass
class Produit:
    nom: str
    categorie: str
    prix: float

p = Produit("Stylo", "Papeterie", 4.5)
print(p.nom, p.prix)
print(p)
p.prix = 5.0          # les champs sont modifiables
print(p.prix)
```

```sortie
Stylo 4.5
Produit(nom='Stylo', categorie='Papeterie', prix=4.5)
5.0
```

> [!attention] Le polycopié propose une « deuxième méthode » : une classe avec seulement `x: int` et `y: int`, sans `@dataclass`. Ce code **plante** à `Point(3, 5)` (`TypeError`), car aucune méthode `__init__` n'est créée. Il faut ajouter `@dataclass` au-dessus de la classe.

> [!prof] L'examen blanc commence par une `@dataclass Produit` (nom, catégorie, prix). Sache l'écrire sans hésiter.

## Idée 3 · L'énumération : un choix parmi une liste finie

```python
from enum import Enum

class JourSemaine(Enum):
    LUNDI = 1
    MARDI = 2
    MERCREDI = 3
    JEUDI = 4
    VENDREDI = 5
    SAMEDI = 6
    DIMANCHE = 7

jour: JourSemaine = JourSemaine.MERCREDI
print("Aujourd'hui, c'est", jour)
print(jour.name, jour.value)
print(JourSemaine(5))
```

```sortie
Aujourd'hui, c'est JourSemaine.MERCREDI
MERCREDI 3
JourSemaine.VENDREDI
```

## Idée 4 · `namedtuple` : un tuple avec des noms

```python
from collections import namedtuple

Point = namedtuple('Point', ['x', 'y', 'z'])
p = Point(1.5, 2.5, 0.0)
print(p.x, p[1])
print(p)
```

```sortie
1.5 2.5
Point(x=1.5, y=2.5, z=0.0)
```

**Choisir sa structure**

| Outil | Champs nommés | Modifiable |
|---|---|---|
| @dataclass | oui | oui |
| namedtuple | oui | non (tuple) |
| Enum | membres fixes | non |


## Niveau examen · dataclass, tri et énumérations sans perdre un point

> [!prof] Q17 à Q20 de l'examen tournent autour d'une dataclass : la déclarer, saisir ses champs, l'afficher, trier un tableau d'objets. Ce sont 4 points « faciles » qui se perdent sur des oublis de syntaxe.

**1. Ce que `@dataclass` fabrique pour toi.** Le décorateur écrit le constructeur, l'affichage et la comparaison `==` :

```python
from dataclasses import dataclass

@dataclass
class Produit:
    nom: str
    prix: float
    stock: int = 0

p = Produit("stylo", 2.5)
q = Produit("stylo", 2.5, 0)
print(p)
print(p == q)
p.stock = p.stock + 10
print(p.stock)
```

```sortie
Produit(nom='stylo', prix=2.5, stock=0)
True
10
```

Sans le décorateur, les annotations ne créent pas de constructeur :

```python
class Produit:
    nom: str
    prix: float

try:
    p = Produit("stylo", 2.5)
except TypeError as e:
    print("TypeError :", e)
```

```sortie
TypeError : Produit() takes no arguments
```

| `@dataclass` écrit | Conséquence |
|---|---|
| `__init__` avec les champs dans l'ordre | `Produit("stylo", 2.5)` fonctionne |
| `__repr__` | `print(p)` affiche `Produit(nom='stylo', prix=2.5, stock=0)` |
| `__eq__` champ par champ | deux objets aux mêmes champs sont égaux |

> [!piege] Un champ **sans** valeur par défaut ne peut pas suivre un champ **avec** valeur par défaut (même règle que pour les paramètres de fonction) : `stock: int = 0` doit venir en dernier.

**2. Trier des objets : `sorted` avec `key`.** `sorted` renvoie une **nouvelle** liste ; `T.sort(...)` trie sur place et renvoie `None`.

```python
from dataclasses import dataclass

@dataclass
class Etudiant:
    nom: str
    moyenne: float

T = [Etudiant("Sara", 14.5), Etudiant("Ali", 12.0),
     Etudiant("Nora", 14.5), Etudiant("Omar", 9.75)]

par_moyenne = sorted(T, key=lambda e: e.moyenne, reverse=True)
print([e.nom for e in par_moyenne])

classement = sorted(T, key=lambda e: (-e.moyenne, e.nom))
print([e.nom for e in classement])
print([e.nom for e in T])
```

```sortie
['Sara', 'Nora', 'Ali', 'Omar']
['Nora', 'Sara', 'Ali', 'Omar']
['Sara', 'Ali', 'Nora', 'Omar']
```

> [!astuce] Pour trier par moyenne décroissante **puis** par nom croissant, utilise une clé tuple avec un signe moins : `key=lambda e: (-e.moyenne, e.nom)`. Le tri de Python est **stable** : à moyennes égales, l'ordre d'origine est gardé (Sara avant Nora dans le premier tri).

**3. À l'examen, le prof peut exiger un tri écrit à la main** (sélection). Compare le **champ**, échange les **objets** :

```python
from dataclasses import dataclass

@dataclass
class Produit:
    nom: str
    prix: float

def tri_selection(T):
    for i in range(len(T) - 1):
        pmin = i
        for j in range(i + 1, len(T)):
            if T[j].prix < T[pmin].prix:
                pmin = j
        T[i], T[pmin] = T[pmin], T[i]

S = [Produit("cahier", 12.0), Produit("stylo", 2.5), Produit("sac", 150.0)]
tri_selection(S)
print([p.nom for p in S])
```

```sortie
['stylo', 'cahier', 'sac']
```

> [!piege] Écrire `if T[j] < T[pmin]` compare deux objets : TypeError (une dataclass n'a pas `<` sauf avec `order=True`). Il faut `T[j].prix < T[pmin].prix`.

**4. Enum : des constantes nommées.**

```python
from enum import Enum

class Jour(Enum):
    LUNDI = 1
    MARDI = 2
    MERCREDI = 3

j = Jour.MARDI
print(j, j.name, j.value)
print(Jour(3))
print(j == 2, j.value == 2)
print([x.name for x in Jour])
```

```sortie
Jour.MARDI MARDI 2
Jour.MERCREDI
False True
['LUNDI', 'MARDI', 'MERCREDI']
```

> [!attention] `Jour.MARDI == 2` vaut **False** : un membre d'Enum n'est pas égal à sa valeur. Compare `j == Jour.MARDI` ou `j.value == 2`.

**5. namedtuple : un tuple aux champs nommés, non modifiable.**

```python
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p.x, p[1])
try:
    p.x = 10
except AttributeError:
    print("namedtuple non modifiable")
p2 = p._replace(x=10)
print(p, p2)
```

```sortie
3 4
namedtuple non modifiable
Point(x=3, y=4) Point(x=10, y=4)
```

**6. Liste dans une dataclass : `field(default_factory=list)`.**

```python
from dataclasses import dataclass, field

try:
    @dataclass
    class Panier:
        articles: list = []
except ValueError:
    print("ValueError : valeur par defaut modifiable interdite")

@dataclass
class Panier:
    articles: list = field(default_factory=list)

a = Panier(); b = Panier()
a.articles.append("pain")
print(a, b)
```

```sortie
ValueError : valeur par defaut modifiable interdite
Panier(articles=['pain']) Panier(articles=[])
```

| Outil | Modifiable ? | Quand l'utiliser |
|---|---|---|
| `@dataclass` | oui | un enregistrement qu'on met à jour (stock, moyenne) |
| `@dataclass(frozen=True)` | non | une valeur fixe, utilisable comme clé de dictionnaire |
| `namedtuple` | non | un petit enregistrement léger (point, date) |
| `Enum` | non | un ensemble fini de valeurs (jours, couleurs, statuts) |

```exercice Clé de tri
? Avec les 4 étudiants du point 2 (Sara 14,5, Ali 12, Nora 14,5, Omar 9,75), triés par `key=lambda e: (-e.moyenne, e.nom)`, à quelle position (1 à 4) se trouve Sara ?
reponse: 2
= Ordre : Nora (14,5), Sara (14,5), Ali (12), Omar (9,75). À moyenne égale, le nom départage : Nora avant Sara. Sara est 2e.
```

```exercice Vrai ou faux sur les enregistrements
? Vrai ou faux : `Jour.MARDI == 2` vaut True si `MARDI = 2`.
reponse: faux
= **Faux.** Un membre d'Enum n'est égal qu'à lui-même ; il faut comparer `.value`.

? Vrai ou faux : `T.sort(key=...)` renvoie la liste triée.
reponse: faux
= **Faux.** `sort` trie sur place et renvoie None ; c'est `sorted(T, key=...)` qui renvoie une nouvelle liste.

? Vrai ou faux : deux objets d'une même dataclass ayant les mêmes champs sont égaux avec `==`.
reponse: vrai
= **Vrai.** `@dataclass` génère `__eq__` qui compare les champs dans l'ordre.

? Vrai ou faux : on peut modifier un champ d'un namedtuple avec `p.x = 10`.
reponse: faux
= **Faux.** Un namedtuple est immuable (AttributeError) ; on crée une copie avec `_replace`.
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr Biniz (TD 6) a la forme : 16 QCM (A à D) sur une feuille de réponses, puis Q17 à Q20 sur 1 point (dataclass, saisie, affichage, tri) et Q21 à Q24 sur 2 points (programme principal, somme itérative, somme récursive, coût d'un algorithme). Tout s'écrit sur papier, sans ordinateur. Q17 (définir une dataclass) revient à chaque examen blanc. Les QCM portent aussi sur `Enum` et `namedtuple`.

```etapes
Importer :: `from dataclasses import dataclass`
Décorer :: `@dataclass` juste au-dessus de `class Produit:`
Champs :: un par ligne, avec son type : `nom: str`, `prix: float`, `quantite: int`
Utiliser :: `p = Produit("stylo", 2.5, 10)` puis `p.prix`
```

> [!astuce] Une dataclass se lit comme une fiche : un champ par ligne, typé. Si tu sais remplir une fiche, tu sais écrire Q17.

> [!attention] Ce qui coûte des points : oublier `@dataclass` (la classe n'a plus de constructeur avec arguments) ou les annotations de type (les champs ne sont pas créés).

## S'exercer

```exercice Fiches et énumérations
? (Examen blanc, Q17) Écris la dataclass `Produit` (nom, catégorie, prix).
= `from dataclasses import dataclass`, puis `@dataclass`, puis `class Produit:` avec les trois lignes `nom: str`, `categorie: str`, `prix: float`.

? Écris `Couleur(Enum)` avec ROUGE = 1, VERT = 2. Que vaut `Couleur.VERT.value` ?
reponse: 2
= `.value` renvoie la valeur associée au membre.

? Avec `P = namedtuple('P', ['a', 'b'])` et `q = P(1, 2)`, que fait `q.a = 5` ?
= Erreur `AttributeError` : un namedtuple est un tuple, donc immuable.
```

## Flashcards

```cartes
Enregistrement :: Regroupe plusieurs valeurs de types différents sous un seul nom ; accès par nom de champ.
@dataclass :: Décorateur (Python 3.7+) qui crée automatiquement `__init__` et l'affichage d'une classe de données.
Accès à un champ :: `p.nom`
Énumération :: Ensemble fini de valeurs possibles : `class Jour(Enum): LUNDI = 1 ...`
`.name` et `.value` d'un membre Enum :: Le nom (`'MERCREDI'`) et la valeur (`3`).
namedtuple :: Tuple aux champs nommés, du module collections ; immuable.
Classe avec seulement des annotations, sans @dataclass :: Pas de `__init__` : `Point(3, 5)` lève TypeError.
```

## QCM du chapitre

```qcm
? Quel module fournit `@dataclass` ?
- typing
+ dataclasses
- collections
= `from dataclasses import dataclass`.

? Depuis quelle version de Python existe `dataclasses` ?
- 3.5
+ 3.7
- 2.7
= Introduit en Python 3.7.

? Avec `@dataclass class Produit: nom: str; prix: float`, comment créer un produit ?
+ `Produit("Stylo", 4.5)`
- `Produit.nom = "Stylo"`
- `new Produit("Stylo", 4.5)`
= Le constructeur prend les champs dans l'ordre.

? `print(p)` pour une dataclass affiche…
- l'adresse mémoire
+ `Produit(nom='Stylo', prix=4.5)`
- rien
= La dataclass génère un affichage lisible.

? Quel module fournit `Enum` ?
+ enum
- dataclasses
- typing
= `from enum import Enum`.

? `JourSemaine.MERCREDI.value` vaut…
- "MERCREDI"
+ 3
- JourSemaine.MERCREDI
= `.value` renvoie la valeur associée.

? Un namedtuple est-il modifiable ?
- oui
+ non, c'est un tuple
- seulement ses champs numériques
= Les tuples sont immuables.

? D'où vient `namedtuple` ?
- enum
+ collections
- dataclasses
= `from collections import namedtuple`.

? `class Point: x: int; y: int` (sans décorateur), puis `Point(3, 5)` ?
- crée le point
+ TypeError
- renvoie None
= Sans `@dataclass`, aucun constructeur à deux arguments n'existe.

? À quoi sert une énumération ?
- à numéroter les lignes d'un fichier
+ à limiter une variable à un ensemble fini de valeurs
- à trier une liste
= Elle rend explicites les choix possibles.

? Que se passe-t-il avec `class Produit: nom: str` (sans `@dataclass`) puis `Produit('stylo')` ?
+ une TypeError, car il n'y a pas de constructeur à un argument
- un objet Produit avec nom = 'stylo'
- un objet Produit avec nom vide
- une SyntaxError à la définition de la classe
= Les annotations seules ne génèrent pas de constructeur ; c'est `@dataclass` qui l'écrit.

? Que vaut `Produit('stylo', 2.5) == Produit('stylo', 2.5)` avec une dataclass ?
- False, car ce sont deux objets distincts
+ True
- une TypeError, car `==` n'est pas défini
- None, car la comparaison est ambiguë
= `@dataclass` génère `__eq__`, qui compare les champs.

? Quelle clé trie des étudiants par moyenne décroissante, puis par nom croissant ?
- `key=lambda e: (e.moyenne, e.nom), reverse=True`
- `key=lambda e: (e.nom, -e.moyenne)`
+ `key=lambda e: (-e.moyenne, e.nom)`
- `key=lambda e: e.moyenne + e.nom`
= Le moins inverse l'ordre des moyennes ; le nom reste croissant. Avec reverse=True, les noms seraient aussi inversés.

? Que renvoie `T.sort(key=lambda e: e.prix)` ?
- la liste T triée par prix
- une nouvelle liste triée, T inchangée
- le prix minimal de la liste T
+ None, car la liste est triée sur place
= `sort` modifie T et renvoie None ; écrire `T = T.sort()` perd la liste.

? Avec `class Jour(Enum): LUNDI = 1`, que vaut `Jour.LUNDI.name` ?
+ 'LUNDI'
- 1, la valeur du membre
- 'Jour.LUNDI', le nom complet
- une erreur, name n'existe pas
= `.name` donne le nom du membre, `.value` sa valeur.

? Comment déclarer un champ liste dans une dataclass ?
- `articles: list = []`
+ `articles: list = field(default_factory=list)`
- `articles: list = list`
- `articles = list()` sans annotation
= Une valeur par défaut modifiable est refusée (ValueError) ; `default_factory` crée une liste neuve par objet.

? Dans un tri par sélection d'objets Produit, quelle comparaison faut-il écrire ?
- `T[j] < T[pmin]`
- `T[j].prix < pmin`
+ `T[j].prix < T[pmin].prix`
- `T[j] < T[pmin].prix`
= On compare le champ des deux objets ; comparer les objets eux-mêmes lève une TypeError.

? Après `p = Point(3, 4)` (namedtuple), comment obtenir un point d'abscisse 10 ?
- `p.x = 10`
- `p[0] = 10`
- `p.set(x=10)`
+ `p2 = p._replace(x=10)`
= Le namedtuple est immuable ; `_replace` renvoie une copie modifiée.

? Le tri de Python est stable. Que cela signifie-t-il ?
+ à clés égales, l'ordre d'origine des éléments est conservé
- le tri donne le même résultat sur toute machine
- le tri ne modifie jamais la liste d'origine
- le tri fonctionne sans fonction clé
= Deux étudiants de même moyenne restent dans l'ordre où ils étaient avant le tri.
```

## Pour viser 18+

```exercice Valeur d'un stock
? Deux produits : prix 12,5 et quantité 2, puis prix 3 et quantité 4. Que vaut `sum(p.prix * p.quantite for p in P)` ?
reponse: 37
= 12,5 × 2 + 3 × 4 = 25 + 12 = 37 (Python affiche 37.0, car un prix est un float).
```
