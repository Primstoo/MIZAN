---
id: procedures-fonctions
titre: Typage, procédures et fonctions
seance: Introduction + Chapitre I (§1–2)
importance: 4
---

## Avant de commencer

Tu dois savoir écrire un `print`, une affectation et une boucle `for` en Python (Python 1).

```exercice Vérifie ton prérequis
? Que fait `x = 3` puis `x = x * x` puis `print(x)` ?
= Il affiche `9`. On calcule à droite (3 × 3), puis on range le résultat dans `x`.
```

## Comment aborder ce chapitre

> [!astuce] **Une seule question à te poser : est-ce que ça RENVOIE quelque chose ?** Si non, c'est une procédure (`-> None`). Si oui, c'est une fonction (`-> int`, `-> str`…).

> [!piege] Confondre `print` et `return`. Une « fonction » qui affiche son résultat sans le renvoyer est en réalité une procédure : `x = f(5) + 1` plante car `f(5)` vaut `None`.

À la fin, tu sais traduire une procédure ou une fonction du pseudo-code du prof en Python typé.

## Idée 1 · Le typage rend le code lisible

Python devine les types à l'exécution (typage dynamique). Depuis Python 3.5 (PEP 484), on peut **annoter** les types : `nombre: int`, `-> int`. Le prof les met partout.

**Ce que t'apportent les annotations**

| Avantage | Ce que ça t'apporte |
|---|---|
| Clarté | on voit ce qu'on donne et ce qu'on reçoit |
| IDE | autocomplétion, alertes en direct |
| Refactoring | les outils repèrent les incohérences |
| Documentation | le type est écrit dans le code |
| Mypy | détecte les erreurs AVANT l'exécution |


```python
def double(n: int) -> int:
    return 2 * n

print(double(4))
print(double("ab"))   # Python n'empêche rien : les annotations sont indicatives
```

```sortie
8
abab
```

> [!retenir] Les annotations ne sont **pas vérifiées** par Python à l'exécution. Seul un outil comme **Mypy** signale l'erreur.

## Idée 2 · La procédure : des actions, pas de résultat

```html
<svg viewBox="0 0 560 120" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Procédure : paramètres en entrée, actions, rien en sortie. Fonction : paramètres en entrée, calcul, une valeur en sortie.">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="150" y="10" width="200" height="40" rx="8" fill="none" stroke="currentColor"/><text x="250" y="35" text-anchor="middle">PROCEDURE : affiche, modifie</text>
<text x="20" y="35">paramètres →</text><text x="370" y="35">→ rien (None)</text>
<rect x="150" y="70" width="200" height="40" rx="8" fill="none" stroke="#D9824F" stroke-width="2"/><text x="250" y="95" text-anchor="middle">FONCTION : calcule</text>
<text x="20" y="95">paramètres →</text><text x="370" y="95" fill="#D9824F" font-weight="700">→ RETOURNER valeur</text>
</g></svg>
```

Une procédure exécute des instructions. Le prof la type `-> None`.

```etapes Traduire une procédure du pseudo-code
En-tête :: `PROCEDURE calculerCarré(nombre : ENTIER) -> None` devient `def calculer_carre(nombre: int) -> None:`
Variables locales :: `Var carre : int` devient une annotation à la première affectation : `carre: int = ...`
Affectation :: `carre <- nombre * nombre` devient `carre = nombre * nombre`
Affichage :: `AFFICHER(...)` devient `print(...)`
Fin :: `FIN PROCÉDURE` disparaît : c'est l'indentation qui ferme le bloc.
```

```python
def calculer_carre(nombre: int) -> None:
    carre: int = nombre * nombre
    print("Le carré de", nombre, "est", carre)

calculer_carre(5)
```

```sortie
Le carré de 5 est 25
```

## Idée 3 · La fonction : elle RETOURNE une valeur

Même structure, mais on termine par `RETOURNER` (`return`). Le résultat se range dans une variable.

```python
def calculer_carre(nombre: int) -> int:
    carre: int = nombre * nombre
    return carre

resultat: int = calculer_carre(5)
print("Le carré de 5 est :", resultat)
print(calculer_carre(3) + 1)
```

```sortie
Le carré de 5 est : 25
10
```

Une fonction sans paramètre existe aussi. L'exemple du prof tire un nombre au hasard avec `random.randint(1, 100)` :

```python nontest
import random
def generer_nombre_aleatoire() -> int:
    nombre: int = random.randint(1, 100)
    return nombre
```

> [!attention] Dans le pseudo-code du polycopié (fonction `calculerCarre`), la variable déclarée est `carre` mais la ligne de retour écrit `RETOURNER carré`. C'est la même variable : écris le même nom partout.

## Niveau examen · prédire ce qu'affiche un programme avec des fonctions

> [!prof] Une bonne part des 16 QCM de l'examen du Pr Biniz demande « qu'affiche ce programme ? ». Il faut savoir suivre l'exécution ligne par ligne, sans ordinateur, en sachant exactement ce que renvoie chaque fonction.

**1. `print` n'est pas `return`.** C'est le piège n°1 du module. Une fonction qui **affiche** ne **renvoie** rien : elle renvoie `None`.

```python
def carre_affiche(x):
    print(x * x)

def carre(x):
    return x * x

a = carre_affiche(3)
b = carre(3)
print("a =", a)
print("b =", b)
print(carre(3) + 1)
```

```sortie
9
a = None
b = 9
10
```

```etapes Suivre un appel de fonction sur papier
1. Écris dans la marge la valeur de chaque paramètre au moment de l'appel.
2. Exécute le corps ligne par ligne ; chaque `print` produit une ligne de sortie **au moment où il est exécuté**.
3. Au premier `return`, la fonction s'arrête : remplace l'appel par la valeur renvoyée.
4. Pas de `return` atteint : l'appel vaut `None`.
```

> [!piege] `print(carre_affiche(3))` affiche **deux** lignes : `9` (le `print` dans la fonction) puis `None` (la valeur renvoyée). Les étudiants n'en écrivent qu'une.

**2. Une branche sans `return` renvoie `None`.** Le cas `n == 0` a été oublié :

```python
def signe(n):
    if n > 0:
        return "positif"
    elif n < 0:
        return "negatif"

print(signe(5))
print(signe(-2))
print(signe(0))
```

```sortie
positif
negatif
None
```

> [!retenir] Avant de rendre une fonction à l'examen, relis chaque chemin (`if`, `elif`, `else`, sortie de boucle) : **chaque chemin doit finir par un `return`** si la fonction doit renvoyer une valeur.

**3. `return` arrête tout, même une boucle.** Le code après un `return` exécuté ne tourne jamais :

```python
def f(n):
    for i in range(n):
        if i == 2:
            return i * 10
        print("tour", i)
    print("fin de boucle")
    return -1

print(f(5))
print(f(2))
```

```sortie
tour 0
tour 1
20
tour 0
tour 1
fin de boucle
-1
```

Avec `f(2)`, la boucle fait les tours 0 et 1 sans atteindre `i == 2` : on sort de la boucle, on affiche « fin de boucle » et on renvoie -1.

**4. Renvoyer plusieurs valeurs = renvoyer un tuple.**

```python
def min_max(L):
    return min(L), max(L)

r = min_max([4, 9, 1])
print(r, type(r).__name__)
petit, grand = min_max([4, 9, 1])
print(petit, grand)
```

```sortie
(1, 9) tuple
1 9
```

**5. Paramètres par défaut et arguments nommés.**

```python
def prix_ttc(ht, tva=20, remise=0):
    return ht * (1 + tva / 100) - remise

print(prix_ttc(100))
print(prix_ttc(100, 10))
print(prix_ttc(100, remise=5))
print(prix_ttc(remise=5, ht=50))
```

```sortie
120.0
110.00000000000001
115.0
55.0
```

| Règle | Exemple valide | Erreur |
|---|---|---|
| les paramètres avec défaut viennent après les autres | `def f(a, b=1)` | `def f(a=1, b)` : SyntaxError |
| à l'appel, les arguments positionnels d'abord | `f(1, b=2)` | `f(b=2, 1)` : SyntaxError |
| un paramètre reçoit une seule valeur | `f(1, b=2)` | `f(1, a=2)` : TypeError |

**6. Les annotations ne vérifient rien.** `x: int` et `-> int` sont des indications pour le lecteur (et pour la note : le prof les attend), mais Python ne contrôle pas le type :

```python
def double(x: int) -> int:
    return x * 2

print(double("ab"))
print(double(2.5))
```

```sortie
abab
5.0
```

> [!astuce] Sur la copie, écris toujours l'en-tête complet `def nom(param: type) -> type:` comme le prof le fait au tableau. C'est rapide, et une procédure s'annonce avec `-> None`.

```exercice Vrai ou faux sur les fonctions
? Vrai ou faux : une fonction qui contient `print(resultat)` renvoie resultat.
reponse: faux
= **Faux.** Elle l'affiche, et renvoie `None` s'il n'y a pas de `return`.

? Vrai ou faux : après l'exécution d'un `return`, les lignes suivantes de la fonction ne sont pas exécutées.
reponse: vrai
= **Vrai.** `return` quitte immédiatement la fonction, même au milieu d'une boucle.

? Vrai ou faux : `def f(a=0, b):` est une définition correcte.
reponse: faux
= **Faux.** Un paramètre sans valeur par défaut ne peut pas suivre un paramètre qui en a une : SyntaxError.

? Vrai ou faux : `return a, b` renvoie un tuple de deux éléments.
reponse: vrai
= **Vrai.** La virgule fabrique le tuple ; on peut le dépaqueter avec `x, y = f()`.

? Vrai ou faux : Python refuse d'exécuter `double('ab')` si l'en-tête est `def double(x: int) -> int`.
reponse: faux
= **Faux.** Les annotations ne sont pas vérifiées : l'appel renvoie 'abab'.
```

```exercice Prédire une sortie (niveau examen)
? Combien de lignes affiche `print(f(5))` avec la fonction `f` du point 3 ci-dessus ?
reponse: 3
= Trois lignes : « tour 0 », « tour 1 », puis la valeur renvoyée 20 (au tour i = 2, `return 2 * 10`). Le « fin de boucle » n'est jamais atteint.
```

```exercice Écrire une fonction complète
? Écris `mention(note: float) -> str` qui renvoie « Très bien » (16 ou plus), « Bien » (14 ou plus), « Assez bien » (12 ou plus), « Passable » (10 ou plus), sinon « Ajourné ». Combien de `return` contient la version correcte la plus simple ?
reponse: 5
= Cinq `return`, un par branche : `if note >= 16: return 'Très bien'`, `elif note >= 14: return 'Bien'`, `elif note >= 12: return 'Assez bien'`, `elif note >= 10: return 'Passable'`, `else: return 'Ajourné'`. L'ordre décroissant des seuils est indispensable : testé d'abord, `note >= 10` capterait un 17.
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr Biniz (TD 6) a la forme : 16 QCM (A à D) sur une feuille de réponses, puis Q17 à Q20 sur 1 point (dataclass, saisie, affichage, tri) et Q21 à Q24 sur 2 points (programme principal, somme itérative, somme récursive, coût d'un algorithme). Tout s'écrit sur papier, sans ordinateur. Ce chapitre rapporte des points partout : chaque programme demandé commence par une signature typée correcte.

```etapes
Choisir :: une action sans résultat, c'est une procédure (`-> None`) ; un calcul qui rend une valeur, c'est une fonction
Signer :: nom, paramètres annotés (`n: int`, `L: list[int]`), type de retour
Écrire :: le corps indenté, avec `return` seulement pour une fonction
Vérifier :: dérouler l'appel à la main sur un petit exemple
```

> [!astuce] Une fonction qui fait `print` au lieu de `return` est le premier piège des QCM : `x = f(3)` vaut alors `None`.

> [!attention] Ce qui coûte des points : oublier le `return`, mettre `-> int` sur une procédure, et oublier les deux-points ou l'indentation sur une copie.

## S'exercer

```exercice Procédure ou fonction ?
? Écris une **procédure** typée `afficher_table(n: int)` qui affiche les 3 premiers multiples de n sur une ligne.
= `def afficher_table(n: int) -> None:` puis, dans le corps, `for i in range(1, 4): print(n * i, end=" ")`.
Elle ne renvoie rien : `-> None`.

? Écris une **fonction** typée `moyenne(a: float, b: float) -> float`. Que vaut `moyenne(12, 15)` ?
reponse: 13.5
= `return (a + b) / 2` donne 13.5.
```

## Flashcards

```cartes
Procédure :: Bloc d'instructions qui ne renvoie rien. En Python typé : `-> None`.
Fonction :: Bloc qui renvoie une valeur avec `return` (RETOURNER).
PEP 484 :: Proposition qui a introduit les annotations de type (Python 3.5).
Mypy :: Outil qui vérifie les annotations de type avant l'exécution.
`def f(n: int) -> int:` :: f reçoit un entier et renvoie un entier.
Annotation d'une variable locale :: `carre: int = nombre * nombre`
`<-` en pseudo-code :: L'affectation, `=` en Python.
```

## QCM du chapitre

```qcm
? Quelle est la différence entre une procédure et une fonction ?
- La procédure a toujours des paramètres
+ La fonction retourne une valeur, la procédure non
- La fonction ne peut pas afficher
= Une procédure fait des actions ; une fonction renvoie un résultat.

? Comment le prof type-t-il une procédure en Python ?
- `-> void`
+ `-> None`
- `-> proc`
= Une procédure ne renvoie rien : `None`.

? Depuis quelle version Python accepte-t-il les annotations de type (PEP 484) ?
- 2.7
+ 3.5
- 3.10
= Le type hinting est arrivé avec Python 3.5.

? `def f(n: int) -> int: return n * 2`. Que donne `f("a")` ?
- Une erreur de type
+ `'aa'`
- `None`
= Python ne vérifie pas les annotations à l'exécution.

? Quel outil détecte les erreurs de type avant l'exécution ?
- pip
+ Mypy
- IDLE
= Mypy lit les annotations et signale les incohérences.

? Que renvoie une fonction Python sans `return` ?
- 0
+ `None`
- une chaîne vide
= Sans `return`, la valeur renvoyée est `None`.

? Traduction de `carre <- nombre * nombre` ?
- `carre == nombre * nombre`
+ `carre = nombre * nombre`
- `carre -> nombre * nombre`
= `<-` est l'affectation, `=` en Python.

? Qu'est-ce qui ferme un bloc `def` en Python ?
- le mot-clé `FIN FONCTION` comme en pseudo-code
- une accolade fermante comme en C
+ le retour à l'indentation précédente
= L'indentation délimite les blocs en Python.

? `def g() -> int: return 7`. C'est…
+ une fonction sans paramètre
- une procédure sans paramètre
- une erreur de syntaxe
= Elle renvoie un entier : c'est une fonction, même sans paramètre.

? Lequel n'est PAS un avantage du typage cité par le prof ?
- une documentation intégrée au code lui-même
- la détection précoce des erreurs par un outil
+ le code devient obligatoirement plus rapide avec CPython
= Le gain de vitesse ne concerne que des outils comme Cython ou PyPy, pas CPython.

? Que renvoie `f(4)` si `f` est `def f(x): print(x * 2)` ?
+ `None`, après avoir affiché 8
- 8, sans rien afficher à l'écran
- 8, après avoir affiché 8 à l'écran
- une erreur, car il manque un `return`
= La fonction affiche 8 mais n'a pas de `return` : elle renvoie `None`. L'absence de `return` n'est pas une erreur.

? Combien de lignes affiche `print(carre_affiche(3))`, avec `carre_affiche` qui fait `print(x * x)` ?
- une seule ligne, qui contient 9
+ deux lignes : 9 puis None
- une seule ligne, qui contient None
- trois lignes : 9, 9 puis None
= Le `print` intérieur affiche 9, puis le `print` extérieur affiche la valeur renvoyée, `None`.

? Avec `def signe(n): if n > 0: return 'positif'  elif n < 0: return 'negatif'`, que vaut `signe(0)` ?
- 'positif', la première branche
- 'negatif', la dernière branche
+ `None`
- une erreur à l'exécution
= Aucune branche n'est vraie pour 0, et la fonction se termine sans `return` : elle renvoie `None`.

? Que se passe-t-il quand un `return` est exécuté à l'intérieur d'une boucle `for` ?
- la boucle s'arrête, puis le code après la boucle s'exécute
- seul le tour courant est sauté, comme `continue`
- la valeur est mémorisée et renvoyée à la fin de la boucle
+ la fonction s'arrête immédiatement et renvoie la valeur
= `return` quitte la fonction entière, pas seulement la boucle (c'est `break` qui ne quitte que la boucle).

? Que contient `r` après `r = min_max([4, 9, 1])`, si la fonction fait `return min(L), max(L)` ?
+ le tuple (1, 9)
- la liste [1, 9], car on renvoie deux valeurs
- la valeur 1, car le second élément est perdu
- une erreur, car on ne peut renvoyer qu'une valeur
= `return a, b` renvoie un tuple ; on peut écrire `petit, grand = min_max(L)` pour le dépaqueter.

? Laquelle de ces définitions est correcte ?
- `def f(a=1, b, c=3):`
+ `def f(a, b=2, c=3):`
- `def f(a, b=2, c):`
- `def f(a=1, b):`
= Les paramètres avec valeur par défaut doivent tous venir après ceux qui n'en ont pas.

? Avec `def prix(ht, tva=20, remise=0): return ht * (1 + tva / 100) - remise`, que vaut `prix(100, remise=5)` ?
- 95.0, car la tva prend la valeur 5
- 120.0, car la remise est ignorée
+ 115.0
- une erreur, car tva n'est pas donnée
= tva garde sa valeur par défaut 20 : 100 × 1,2 − 5 = 115.0. L'argument nommé `remise=5` ne touche que `remise`.

? Que se passe-t-il pour `double('ab')` avec `def double(x: int) -> int: return x * 2` ?
- Python lève une TypeError à cause de l'annotation
- la fonction renvoie 0, la valeur par défaut d'un int
- Python convertit 'ab' en entier avant le calcul
+ la fonction renvoie 'abab'
= Les annotations de type ne sont pas vérifiées à l'exécution ; `'ab' * 2` vaut 'abab'.

? Quelle différence entre une procédure et une fonction, au sens du cours ?
+ la procédure ne renvoie rien (`-> None`), la fonction renvoie un résultat
- la procédure s'écrit avec le mot-clé `proc` au lieu de `def`
- la fonction ne peut contenir aucun `print` dans son corps
- la procédure ne peut recevoir aucun paramètre à l'appel
= En Python les deux s'écrivent avec `def` ; une procédure agit (affiche, modifie) et renvoie `None`, une fonction calcule et renvoie une valeur.
```

## Pour viser 18+

```exercice Appels imbriqués
? Avec `def f(x: int) -> int: return x * 2 + 1`, que vaut `f(f(3))` ?
reponse: 15
= `f(3)` = 7, puis `f(7)` = 15. On évalue toujours l'appel le plus intérieur d'abord.
```
