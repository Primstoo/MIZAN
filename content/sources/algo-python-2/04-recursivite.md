---
id: recursivite
titre: Récursivité terminale et non terminale
seance: Chapitre II
importance: 5
---

## Avant de commencer

Il faut savoir écrire une fonction avec `if`/`else` et `return`.

```exercice Vérifie ton prérequis
? Écris la factorielle 5! = 5 × 4 × 3 × 2 × 1. Combien vaut-elle ?
reponse: 120
= 5 × 4 = 20, × 3 = 60, × 2 = 120.
```

## Comment aborder ce chapitre

> [!astuce] **Fais confiance à l'appel récursif.** Suppose que `somme(n - 1)` marche, et demande-toi seulement comment obtenir `somme(n)` à partir de lui.

> [!piege] Oublier le **cas de base** (ou ne jamais l'atteindre). La fonction s'appelle à l'infini : `RecursionError`.

À la fin, tu sais écrire une fonction récursive et dire si elle est terminale ou non.

## Idée 1 · Une fonction qui s'appelle elle-même

Deux ingrédients obligatoires : un **cas de base** qui renvoie directement, et un **appel récursif** sur un problème plus petit.

```python
def somme(n: int) -> int:
    if n == 0:
        return 0                 # cas de base
    else:
        return n + somme(n - 1)  # appel sur un problème plus petit

resultat: int = somme(5)
print("Somme des nombres de 1 à 5 :", resultat)
```

```sortie
Somme des nombres de 1 à 5 : 15
```

## Idée 2 · Non terminale : du travail APRÈS l'appel

Dans `n + somme(n - 1)`, il reste une addition à faire après le retour. Chaque appel attend sur une **pile**.

```html
<svg viewBox="0 0 560 190" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Pile d'appels de somme(3) : on empile somme(3), somme(2), somme(1), somme(0) qui renvoie 0, puis on dépile 1, 3, 6.">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="40" y="140" width="200" height="30" fill="none" stroke="currentColor"/><text x="140" y="160" text-anchor="middle">somme(3) attend 3 + …</text>
<rect x="40" y="105" width="200" height="30" fill="none" stroke="currentColor"/><text x="140" y="125" text-anchor="middle">somme(2) attend 2 + …</text>
<rect x="40" y="70" width="200" height="30" fill="none" stroke="currentColor"/><text x="140" y="90" text-anchor="middle">somme(1) attend 1 + …</text>
<rect x="40" y="35" width="200" height="30" fill="none" stroke="#D9824F" stroke-width="2"/><text x="140" y="55" text-anchor="middle" fill="#D9824F">somme(0) = 0 (cas de base)</text>
<text x="140" y="22" text-anchor="middle">empiler ↑</text>
<text x="300" y="55">dépiler : 0</text><text x="300" y="90">1 + 0 = 1</text><text x="300" y="125">2 + 1 = 3</text><text x="300" y="160" fill="#D9824F" font-weight="700">3 + 3 = 6</text>
</g></svg>
```

## Idée 3 · Terminale : l'appel récursif est la DERNIÈRE action

On transporte le résultat partiel dans un **accumulateur** `acc`. Le retour de l'appel est renvoyé tel quel, sans calcul.

```grille factorielle(4) en version terminale : (n, acc) à chaque appel
#cols: n acc
#rows: appel1 appel2 appel3 appel4 appel5
4 1
3 4
2 12
1 24
*0 *24
```

```python
def factorielle(n: int, acc: int = 1) -> int:
    if n == 0:
        return acc
    else:
        return factorielle(n - 1, acc * n)

print("Factorielle de 5 :", factorielle(5))
```

```sortie
Factorielle de 5 : 120
```

> [!attention] Dans le **pseudo-code** du polycopié, le cas de base écrit `RETOURNER 1`. Avec un accumulateur, il faut `RETOURNER acc` (comme dans la version Python du prof) : sinon la fonction renverrait toujours 1.

```etapes Rendre une récursion terminale
Repère le calcul fait après l'appel :: dans `n + somme(n - 1)`, c'est `n + …`.
Ajoute un accumulateur :: paramètre `acc` avec une valeur de départ neutre (0 pour une somme, 1 pour un produit).
Fais le calcul AVANT l'appel :: `return somme_t(n - 1, acc + n)`.
Cas de base :: renvoie `acc`.
```

> [!retenir] **Terminale** = rien après l'appel (`return f(...)`). **Non terminale** = une opération attend le retour (`return n + f(...)`).

## Niveau examen · écrire, tracer et analyser une récursion

> [!prof] La somme récursive vaut 2 points à l'examen (Q23) et un QCM demande souvent si une fonction est terminale ou combien d'appels elle fait. Il faut savoir écrire, **tracer** et **compter**.

**1. Tracer la pile d'appels.** Les appels descendent jusqu'au cas de base, puis les résultats **remontent** dans l'ordre inverse :

```python
def fact(n):
    print("  " * (3 - n) + "appel fact(" + str(n) + ")")
    if n == 0:
        return 1
    r = n * fact(n - 1)
    print("  " * (3 - n) + "fact(" + str(n) + ") renvoie " + str(r))
    return r

fact(3)
```

```sortie
appel fact(3)
  appel fact(2)
    appel fact(1)
      appel fact(0)
    fact(1) renvoie 1
  fact(2) renvoie 2
fact(3) renvoie 6
```

**2. Ce qui s'affiche avant et après l'appel récursif.** Un `print` placé avant l'appel s'affiche à la descente ; un `print` placé après s'affiche à la remontée, en ordre inverse :

```python
def mystere(n):
    if n <= 0:
        return
    print(n)
    mystere(n - 2)
    print("retour", n)

mystere(5)
```

```sortie
5
3
1
retour 1
retour 3
retour 5
```

> [!piege] Avec `mystere(n - 2)` et un nombre impair, on passe de 1 à -1 : le cas de base doit être `n <= 0`, pas `n == 0`, sinon la récursion ne s'arrête jamais.

**3. Récursive, terminale, itérative : les trois versions de la somme.**

```python
def somme(L):                  # non terminale
    if len(L) == 0:
        return 0
    return L[0] + somme(L[1:])

def somme_t(L, acc=0):         # terminale
    if len(L) == 0:
        return acc
    return somme_t(L[1:], acc + L[0])

def somme_it(L):               # iterative
    s = 0
    for x in L:
        s = s + x
    return s

T = [2, 5, 1, 7]
print(somme(T), somme_t(T), somme_it(T))
```

```sortie
15 15 15
```

| Version | Dernière action | Terminale ? | Mémoire |
|---|---|---|---|
| `return L[0] + somme(L[1:])` | l'addition, après l'appel | **non** | une case de pile par élément |
| `return somme_t(L[1:], acc + L[0])` | l'appel lui-même | **oui** | une case par élément en Python (pas d'optimisation) |
| boucle `for` | | | constante |

> [!attention] Python n'optimise **pas** la récursion terminale (contrairement à Scheme ou OCaml) : une fonction terminale consomme quand même une case de pile par appel. Sur la copie, la définition attendue reste : « l'appel récursif est la dernière opération effectuée ».

**4. La limite de récursion.** Python s'arrête par défaut vers 1000 appels imbriqués :

```python
import sys
print(sys.getrecursionlimit())

def compte(n):
    return compte(n + 1)

try:
    compte(0)
except RecursionError:
    print("RecursionError : pas de cas de base atteint")
```

```sortie
1000
RecursionError : pas de cas de base atteint
```

**5. Compter les appels : Fibonacci naïf explose.**

```python
appels = 0
def fib(n):
    global appels
    appels += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

for n in [5, 10, 20]:
    appels = 0
    v = fib(n)
    print("fib(" + str(n) + ") =", v, "en", appels, "appels")
```

```sortie
fib(5) = 5 en 15 appels
fib(10) = 55 en 177 appels
fib(20) = 6765 en 21891 appels
```

> [!astuce] Le nombre d'appels de `fib(n)` naïf vaut 2 × fib(n + 1) − 1 : pour n = 10, 2 × 89 − 1 = 177. Il grandit comme fib(n) lui-même, donc de façon exponentielle. Avec un dictionnaire de mémoïsation, chaque valeur n'est calculée qu'une fois :

```python
memo = {}
appels = 0
def fib_memo(n):
    global appels
    appels += 1
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]

print(fib_memo(20), "en", appels, "appels")
```

```sortie
6765 en 39 appels
```

**6. Diviser pour régner : la puissance rapide.** `puissance(x, n)` fait n + 1 appels ; `puissance_rapide` divise n par 2 à chaque appel, donc environ log2(n) + 2 appels (pour n = 10 : 10 → 5 → 2 → 1 → 0, soit 5 appels au lieu de 11).

```python
def puissance(x, n):
    if n == 0:
        return 1
    return x * puissance(x, n - 1)

def puissance_rapide(x, n):
    if n == 0:
        return 1
    m = puissance_rapide(x, n // 2)
    if n % 2 == 0:
        return m * m
    return x * m * m

print(puissance(2, 10), puissance_rapide(2, 10))
```

```sortie
1024 1024
```

**7. Les tours de Hanoï : 2^n − 1 déplacements.** Pour déplacer n disques : déplacer n − 1 disques sur le piquet intermédiaire, déplacer le grand, puis les n − 1 par-dessus. D'où c(n) = 2 c(n − 1) + 1.

```python
def hanoi(n, depart, arrivee, inter):
    if n == 0:
        return 0
    c = hanoi(n - 1, depart, inter, arrivee)
    c = c + 1
    c = c + hanoi(n - 1, inter, arrivee, depart)
    return c

for n in [1, 2, 3, 10]:
    print(n, "disques :", hanoi(n, "A", "C", "B"), "deplacements")
```

```sortie
1 disques : 1 deplacements
2 disques : 3 deplacements
3 disques : 7 deplacements
10 disques : 1023 deplacements
```

```etapes Rédiger une fonction récursive pour avoir tous les points
1. En-tête complet avec annotations : `def somme_recursive(L: list[int]) -> int:`.
2. Cas de base en premier, avec la valeur exacte (liste vide → 0 pour une somme, 1 pour un produit).
3. Appel sur un problème plus petit (`L[1:]`, `n - 1`, `n // 2`), qui se rapproche du cas de base.
4. Combinaison du résultat (addition, produit, max).
5. Une phrase : « terminale » ou « non terminale », et pourquoi.
```

```exercice Compter les appels
? Combien d'appels au total fait `fact(5)` avec `if n == 0: return 1` et `return n * fact(n - 1)` ?
reponse: 6
= fact(5), fact(4), fact(3), fact(2), fact(1), fact(0) : 6 appels, soit n + 1.
```

```exercice Hanoï
? Combien de déplacements faut-il pour 6 disques ?
reponse: 63
= 2^6 − 1 = 63 (récurrence c(n) = 2 c(n − 1) + 1 avec c(0) = 0).
```

```exercice Trace de mystere
? Avec la fonction `mystere` du point 2, combien de lignes affiche `mystere(6)` ?
reponse: 6
= Descente : 6, 4, 2 (3 lignes), puis mystere(0) s'arrête ; remontée : retour 2, retour 4, retour 6 (3 lignes). Total 6.
```

```exercice Vrai ou faux sur la récursivité
? Vrai ou faux : `return n * fact(n - 1)` est une récursion terminale.
reponse: faux
= **Faux.** La multiplication est faite après le retour de l'appel : l'appel n'est pas la dernière opération.

? Vrai ou faux : une fonction récursive sans cas de base atteint provoque une RecursionError en Python.
reponse: vrai
= **Vrai.** La pile dépasse la limite (1000 par défaut).

? Vrai ou faux : Python transforme automatiquement une récursion terminale en boucle.
reponse: faux
= **Faux.** CPython ne fait pas cette optimisation.

? Vrai ou faux : `fib(n)` naïf calcule plusieurs fois les mêmes valeurs.
reponse: vrai
= **Vrai.** fib(n − 2) est calculé par fib(n) et par fib(n − 1) : d'où l'explosion du nombre d'appels.
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr Biniz (TD 6) a la forme : 16 QCM (A à D) sur une feuille de réponses, puis Q17 à Q20 sur 1 point (dataclass, saisie, affichage, tri) et Q21 à Q24 sur 2 points (programme principal, somme itérative, somme récursive, coût d'un algorithme). Tout s'écrit sur papier, sans ordinateur. La récursivité vaut 2 points à elle seule (Q23, somme récursive), et un QCM demande souvent si une fonction est terminale.

```etapes
Cas de base :: la valeur pour le plus petit cas (liste vide, n = 0), écrite en premier
Appel plus petit :: `f(n - 1)` ou `f(L[1:])`, qui se rapproche du cas de base
Combiner :: ce qu'on fait avec le résultat de l'appel (somme, produit)
Terminale ? :: oui si l'appel récursif est la toute dernière action (`return f(n - 1, acc + n)`)
```

> [!astuce] Pour compter les appels, dessine l'arbre : une récursion simple sur n fait n + 1 appels (jusqu'au cas 0) ; Fibonacci naïf explose, car il recalcule les mêmes valeurs.

> [!attention] Ce qui coûte des points : oublier le cas de base (récursion infinie), et croire que `return n + f(n - 1)` est terminale (l'addition vient après l'appel).

## S'exercer

```exercice Écrire des récursions
? Écris `somme_t(n, acc=0)` terminale. Que vaut `somme_t(4)` ?
reponse: 10
= `if n == 0: return acc` sinon `return somme_t(n - 1, acc + n)`. 4 + 3 + 2 + 1 = 10.

? (Examen blanc, Q23) Écris `somme_recursive(L)` qui renvoie la somme d'une liste. Que vaut `somme_recursive([2, 5, 1])` ?
reponse: 8
= Cas de base `if len(L) == 0: return 0`, sinon `return L[0] + somme_recursive(L[1:])`. Elle est non terminale.

? `puissance(x, n)` : écris-la récursivement.
= `if n == 0: return 1` sinon `return x * puissance(x, n - 1)`. Non terminale.
```

## Flashcards

```cartes
Récursivité :: Une fonction qui s'appelle elle-même sur un problème plus petit.
Cas de base :: Le cas qui renvoie sans appel récursif ; il arrête la récursion.
Récursivité terminale :: L'appel récursif est la dernière instruction ; son résultat est renvoyé tel quel.
Récursivité non terminale :: Une opération reste à faire après l'appel ; utilise une pile.
Accumulateur :: Paramètre qui transporte le résultat partiel dans une récursion terminale.
Sans cas de base :: RecursionError (pile dépassée).
`return n + somme(n-1)` :: Non terminale.
`return fact(n-1, acc*n)` :: Terminale.
```

## QCM du chapitre

```qcm
? Quelle version est terminale ?
- `return n * f(n - 1)`
+ `return f(n - 1, acc * n)`
- `return 1 + f(n - 1)`
= Rien n'est calculé après l'appel.

? Que vaut `somme(4)` avec `return n + somme(n - 1)` et `somme(0) = 0` ?
- 4
+ 10
- 24
= 4 + 3 + 2 + 1 + 0.

? Sans cas de base, une fonction récursive…
- renvoie None
+ provoque une RecursionError
- s'arrête au bout de 10 appels
= Elle s'appelle sans fin jusqu'à saturer la pile.

? Quelle structure la récursion non terminale utilise-t-elle ?
+ une pile
- une file
- un dictionnaire
= Les appels en attente sont empilés.

? Dans `factorielle(n, acc=1)`, que renvoie le cas de base ?
- 1
+ `acc`
- `n`
= L'accumulateur contient le résultat complet.

? `factorielle(3)` version terminale : valeurs de acc successives ?
+ 1, 3, 6, 6
- 1, 2, 6, 24
- 3, 2, 1
= acc = 1, puis 1×3, puis 3×2, puis 6×1.

? Valeur initiale d'un accumulateur pour une somme ?
+ 0
- 1
- None
= 0 est neutre pour l'addition.

? `somme_recursive([4, 6])` avec `L[0] + somme_recursive(L[1:])` ?
- 4
+ 10
- 6
= 4 + (6 + 0).

? Que fait `L[1:]` ?
- supprime L[1]
+ renvoie la liste sans son premier élément
- renvoie le deuxième élément
= C'est une tranche à partir de l'indice 1.

? `return f(n - 1) + 1` est…
- terminale
+ non terminale
- impossible
= L'addition se fait après le retour de l'appel.

? Combien d'appels fait `fact(4)`, avec cas de base `n == 0` ?
+ 5
- 4, un par valeur de 1 à 4
- 24, la valeur de 4!
- 1, car un seul appel est lancé
= fact(4), fact(3), fact(2), fact(1), fact(0) : n + 1 appels.

? Laquelle de ces instructions est une récursion terminale ?
- `return L[0] + somme(L[1:])`
+ `return somme_t(L[1:], acc + L[0])`
- `return n * fact(n - 1)`
- `return 1 + longueur(L[1:])`
= Dans la première, l'appel récursif est la dernière opération ; dans les autres, il reste une opération après le retour.

? Combien d'appels fait `fib(10)` dans sa version naïve ?
- 11, un par valeur de n
- 55, la valeur de fib(10)
+ 177
- 20, deux appels par valeur
= Le nombre d'appels vaut 2 × fib(11) − 1 = 2 × 89 − 1 = 177.

? Que se passe-t-il avec `def f(n): return f(n + 1)` appelée par `f(0)` ?
- une boucle infinie qui ne s'arrête jamais
- la fonction renvoie None tout de suite
- une SyntaxError à la définition
+ une RecursionError après environ 1000 appels
= Sans cas de base, la pile d'appels dépasse la limite de Python (1000 par défaut).

? Combien de déplacements faut-il pour résoudre les tours de Hanoï à 4 disques ?
+ 15
- 16, soit 2 puissance 4
- 8, soit 2 fois 4
- 7, comme pour 3 disques
= c(n) = 2^n − 1, donc 2^4 − 1 = 15.

? Pourquoi `puissance_rapide(x, n)` qui appelle `puissance_rapide(x, n // 2)` est-elle plus efficace que `puissance(x, n - 1)` ?
- elle évite le cas de base n == 0
+ elle fait environ log2(n) appels au lieu de n
- elle utilise une boucle cachée
- elle calcule x * x une seule fois en tout
= Diviser n par 2 à chaque appel donne un nombre d'appels logarithmique.

? Avec `def m(n): if n <= 0: return` puis `print(n); m(n - 1); print(n)`, qu'affiche `m(2)` ?
- 2, 1, 2, 1
- 1, 2, 2, 1
+ 2, 1, 1, 2
- 2, 2, 1, 1
= Les premiers `print` s'exécutent à la descente (2 puis 1), les seconds à la remontée, en ordre inverse (1 puis 2).

? À quoi sert un dictionnaire `memo` dans `fib_memo` ?
- à limiter la profondeur de récursion à 1000
- à rendre la fonction terminale
- à trier les résultats par ordre croissant
+ à ne calculer chaque fib(k) qu'une seule fois
= On stocke chaque valeur calculée ; un second appel la lit dans le dictionnaire au lieu de la recalculer.

? Quel est le bon cas de base pour une fonction récursive qui renvoie le produit des éléments d'une liste ?
+ liste vide : renvoyer 1
- liste vide : renvoyer 0
- liste vide : renvoyer None
- liste à 1 élément : renvoyer 0
= 1 est l'élément neutre du produit ; renvoyer 0 annulerait tout le résultat.
```

## Pour viser 18+

```exercice Compter les appels
? `def s(k): return 0 if k == 0 else k + s(k - 1)`. Combien d'appels de `s` en tout pour `s(4)` ?
reponse: 5
= s(4), s(3), s(2), s(1), s(0) : 5 appels, et le résultat vaut 10.
```

```exercice Fibonacci naïf
? `def fib(k): return k if k < 2 else fib(k - 1) + fib(k - 2)`. Combien d'appels de `fib` en tout pour `fib(5)` ?
reponse: 15
= Les appels se répètent : fib(3) est calculé 2 fois, fib(2) 3 fois. Résultat vérifié en comptant les appels dans Python.
```
