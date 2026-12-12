---
id: examen-blanc-2
titre: Examen blanc n°2 corrigé
seance: Révision · deuxième sujet au format du Pr Biniz (1 h 30)
importance: 4
---

## Avant de commencer

Ce sujet reprend **le format exact** de l'examen blanc du TD 6 (16 QCM, puis Q17 à Q24) avec un nouveau thème : une bibliothèque. Fais d'abord l'examen blanc du chapitre précédent.

```exercice Vérifie ton prérequis
? Quelle est la différence entre `sorted(T)` et `T.sort()` ?
= `sorted(T)` renvoie une nouvelle liste triée et laisse T intacte ; `T.sort()` trie T sur place et renvoie None.
```

## Comment aborder ce chapitre

> [!astuce] Chronomètre 1 h 30, sur papier : 25 minutes pour les 16 QCM (en bas de la page, partie QCM), puis 65 minutes pour Q17 à Q24. Ne regarde le corrigé qu'après.

> [!piege] Le piège de ce sujet est dans Q20 : dans un tri d'objets, on compare **un champ** (`T[j].annee`), jamais les objets eux-mêmes.

À la fin, tu sais traiter un sujet complet et tu sais où partent les points.

> [!attention] Le barème des QCM et le détail des points par question sont **supposés** : seule la répartition Q17 à Q20 sur 1 point et Q21 à Q24 sur 2 points vient de l'examen blanc du prof. La méthode de calcul du coût (Q24) suit celle du corrigé du TD 6 ; demande au prof si une autre convention est attendue.

## Le sujet

**Partie 1 · 16 QCM (une seule bonne réponse, A à D).** Ce sont les 16 premières questions du QCM en bas de page.

**Partie 2 · Gestion d'une bibliothèque.**

On gère les livres de la bibliothèque de la faculté.

- **Q17 (1 pt).** Écris une dataclass `Livre` avec les champs titre (str), auteur (str), annee (int) et emprunte (bool, faux par défaut).
- **Q18 (1 pt).** Écris `saisir_livre() -> Livre` qui lit les champs au clavier.
- **Q19 (1 pt).** Écris `afficher_livre(l)` qui affiche « titre (auteur, année) - emprunte » ou « - disponible ».
- **Q20 (1 pt).** Écris `trier_par_annee(T)` qui trie la liste par année croissante avec un **tri par insertion**.
- **Q21 (2 pts).** Écris le programme principal : saisir n livres, les trier, les afficher, puis afficher le nombre de livres empruntés.
- **Q22 (2 pts).** Écris `nb_empruntes(T)` **itérative** qui renvoie le nombre de livres empruntés.
- **Q23 (2 pts).** Écris `nb_empruntes_rec(T)` **récursive**. Est-elle terminale ?
- **Q24 (2 pts).** Calcule le coût au pire de l'algorithme suivant, puis donne sa complexité.

```etapes Algorithme de Q24 (pseudo-code du prof)
1. FONCTION recherche(T : tableau d'entiers, n : entier, x : entier) : entier
2. i <- 0
3. TANT QUE i < n FAIRE
4. SI T[i] = x ALORS RETOURNER i FIN SI
5. i <- i + 1
6. FIN TANT QUE
7. RETOURNER -1
```

## Corrigé · Q17, Q19, Q20, Q22 et Q23

```python
from dataclasses import dataclass

@dataclass
class Livre:                                         # Q17
    titre: str
    auteur: str
    annee: int
    emprunte: bool = False

def afficher_livre(l: Livre) -> None:                # Q19
    etat = "emprunte" if l.emprunte else "disponible"
    print(f"{l.titre} ({l.auteur}, {l.annee}) - {etat}")

def trier_par_annee(T: list[Livre]) -> None:         # Q20 (tri par insertion)
    for i in range(1, len(T)):
        cle = T[i]
        j = i - 1
        while j >= 0 and T[j].annee > cle.annee:
            T[j + 1] = T[j]
            j = j - 1
        T[j + 1] = cle

def nb_empruntes(T: list[Livre]) -> int:             # Q22 (iteratif)
    c = 0
    for l in T:
        if l.emprunte:
            c = c + 1
    return c

def nb_empruntes_rec(T: list[Livre]) -> int:         # Q23 (recursif)
    if len(T) == 0:
        return 0
    if T[0].emprunte:
        return 1 + nb_empruntes_rec(T[1:])
    return nb_empruntes_rec(T[1:])

def livres_par_auteur(T: list[Livre]) -> dict[str, int]:
    d = {}
    for l in T:
        d[l.auteur] = d.get(l.auteur, 0) + 1
    return d

# Programme principal (Q21), avec des donnees fixes a la place de la saisie
B = [Livre("Nedjma", "Kateb", 1956, True),
     Livre("La Boite a merveilles", "Sefrioui", 1954),
     Livre("Le Pain nu", "Choukri", 1973, True),
     Livre("L'Etranger", "Camus", 1942),
     Livre("La Peste", "Camus", 1947, True)]
trier_par_annee(B)
for l in B:
    afficher_livre(l)
print("empruntes :", nb_empruntes(B), nb_empruntes_rec(B))
print(livres_par_auteur(B))
```

```sortie
L'Etranger (Camus, 1942) - disponible
La Peste (Camus, 1947) - emprunte
La Boite a merveilles (Sefrioui, 1954) - disponible
Nedjma (Kateb, 1956) - emprunte
Le Pain nu (Choukri, 1973) - emprunte
empruntes : 3 3
{'Camus': 2, 'Sefrioui': 1, 'Kateb': 1, 'Choukri': 1}
```

```etapes Ce que le correcteur vérifie
Q17 :: `@dataclass`, les quatre champs annotés, `emprunte: bool = False` en **dernier**
Q19 :: une procédure (`-> None`), une f-string avec les accolades, les deux états
Q20 :: on garde `cle = T[i]`, on décale vers la droite tant que `T[j].annee > cle.annee`, puis `T[j + 1] = cle`
Q22 :: compteur initialisé à 0 **avant** la boucle, `return` **après** la boucle
Q23 :: cas de base liste vide → 0, appel sur `T[1:]`, et la phrase « non terminale »
```

> [!piege] Dans Q23, la version `return 1 + nb_empruntes_rec(T[1:])` est **non terminale** : l'addition est faite après le retour de l'appel. Pour une version terminale, il faut un accumulateur : `def nb_t(T, acc=0)` avec `return nb_t(T[1:], acc + (1 if T[0].emprunte else 0))`.

> [!astuce] Le tri par insertion est **stable** et rapide sur une liste presque triée. Si le sujet dit seulement « trie », `T.sort(key=lambda l: l.annee)` est accepté en pratique, mais quand le prof nomme un algorithme (sélection, insertion), il faut l'écrire à la main.

## Corrigé · Q18 et Q21 (saisie et programme principal)

Ce code lit le clavier, il n'est donc pas exécuté ici ; il réutilise les fonctions du corrigé ci-dessus.

```python nontest
def saisir_livre() -> Livre:                         # Q18
    titre = input("Titre : ")
    auteur = input("Auteur : ")
    annee = int(input("Annee : "))
    rep = input("Emprunte (o/n) : ")
    return Livre(titre, auteur, annee, rep == "o")

def main() -> None:                                   # Q21
    n = int(input("Nombre de livres : "))
    B = []
    for i in range(n):
        B.append(saisir_livre())
    trier_par_annee(B)
    for l in B:
        afficher_livre(l)
    print("Livres empruntes :", nb_empruntes(B))
    print("Verification recursive :", nb_empruntes_rec(B))

main()
```

> [!retenir] Le programme principal rapporte 2 points pour **l'assemblage** : la boucle de saisie qui remplit la liste avec `append`, l'appel du tri **avant** l'affichage, et l'appel des fonctions avec leurs résultats affichés. Un `main()` appelé en dernière ligne montre que tu sais structurer.

## Corrigé · Q24 (coût de la recherche séquentielle)

On applique la méthode du TD 6 : on compte 1 par affectation, par test et par `RETOURNER`, et le coût d'une boucle vaut le nombre de tours × le coût d'un tour + le test final.

| Instruction | Coût | Nombre de fois (pire cas : x absent) |
|---|---|---|
| `i <- 0` | 1 | 1 |
| test `i < n` | 1 | n + 1 (n tours + le test qui sort) |
| test `T[i] = x` | 1 | n |
| `i <- i + 1` | 1 | n |
| `RETOURNER -1` | 1 | 1 |

Coût au pire : 1 + (n + 1) + n + n + 1 = **3n + 3**. La complexité est **linéaire : O(n)**.

Vérification en comptant les opérations dans une version instrumentée :

```python
def recherche(T, x, compteur):
    i = 0; compteur[0] += 1                          # i <- 0
    while True:
        compteur[0] += 1                             # test i < n
        if not i < len(T):
            break
        compteur[0] += 1                             # test T[i] = x
        if T[i] == x:
            compteur[0] += 1                         # RETOURNER i
            return i
        i = i + 1; compteur[0] += 1                  # i <- i + 1
    compteur[0] += 1                                 # RETOURNER -1
    return -1

for n in [1, 10, 100]:
    c = [0]
    recherche(list(range(n)), -5, c)                 # pire cas : x absent
    print("n =", n, ": cout =", c[0], "; 3n + 3 =", 3 * n + 3)
```

```sortie
n = 1 : cout = 6 ; 3n + 3 = 6
n = 10 : cout = 33 ; 3n + 3 = 33
n = 100 : cout = 303 ; 3n + 3 = 303
```

> [!astuce] Le meilleur cas (x en première case) coûte 1 + 1 + 1 + 1 = 4 : constant. À l'examen, précise toujours **quel cas** tu calcules (pire, meilleur) : le prof attend le pire cas.

## Corrigé · Une question piège en plus (style QCM)

```python
def f(L, n):
    L = L + [n]
    n = n * 2
    return L

def g(L):
    L.append(len(L))

A = [7]; k = 3
B = f(A, k)
g(A)
print(A, B, k)
```

```sortie
[7, 1] [7, 3] 3
```

`f` crée une nouvelle liste (A n'est pas touchée) et double un entier local ; `g` ajoute à l'objet partagé A la longueur de A (1).

## S'auto-corriger

```exercice Q22
? Combien de livres sont empruntés dans la liste de test du corrigé ?
reponse: 3
= Nedjma, Le Pain nu et La Peste : 3.
```

```exercice Q20
? Après le tri par année, quel est le rang (1 à 5) de « Nedjma » (1956) ?
reponse: 4
= Ordre : 1942, 1947, 1954, 1956, 1973. Nedjma est 4e.
```

```exercice Q24
? Quel est le coût au pire de la recherche séquentielle pour n = 50, avec la convention du corrigé ?
reponse: 153
= 3 × 50 + 3 = 153.
```

## Flashcards

```cartes
Champ avec défaut dans une dataclass :: toujours après les champs sans défaut
Tri par insertion d'objets :: décaler tant que `T[j].champ > cle.champ`, puis `T[j + 1] = cle`
Compter itérativement :: compteur = 0 avant la boucle, return après la boucle
Compter récursivement :: liste vide → 0 ; `1 + f(T[1:])` ou `f(T[1:])` ; non terminale
Coût de la recherche séquentielle :: 3n + 3 au pire, O(n)
Coût de la dichotomie :: environ log2(n) tours, O(log n)
```

## QCM du chapitre

```qcm
? Que renvoie `f()` si `def f(): print('ok')` ?
+ None, après avoir affiché ok
- 'ok', sans rien afficher
- 'ok', après avoir affiché ok
- une erreur, car il manque return
= Une fonction sans `return` renvoie None ; le `print` affiche seulement.

? Quelle en-tête convient à une procédure qui affiche un livre ?
- `def afficher(l: Livre) -> Livre:`
+ `def afficher(l: Livre) -> None:`
- `def afficher(l) -> print:`
- `procedure afficher(l: Livre):`
= Une procédure ne renvoie rien : `-> None`.

? Avec `def f(L): L = L + [1]` et `A = [0]`, que vaut A après `f(A)` ?
- [0, 1]
- [1]
+ [0]
- [1, 0]
= `L = L + [1]` crée une nouvelle liste et réaffecte le nom local L.

? Avec `def f(L): L += [1]` et `A = [0]`, que vaut A après `f(A)` ?
- [0], car L est locale
- [1], car L est réaffectée
- une erreur, car L est locale
+ [0, 1]
= Sur une liste, `+=` modifie l'objet sur place.

? Avec `t = 0` et `def f(): t = t + 1`, que provoque `f()` ?
+ une UnboundLocalError
- t vaut 1 dans le module
- t vaut 1 localement, 0 dehors
- rien, la ligne est ignorée
= L'affectation rend t locale ; elle est lue avant d'avoir une valeur.

? Quel mot-clé permet de réaffecter une variable du module depuis une fonction ?
- `nonlocal`
+ `global`
- `extern`
- `static`
= `nonlocal` vise la fonction englobante, `global` le module.

? Combien d'appels fait `fact(6)` avec cas de base `n == 0` ?
- 6
- 720
+ 7
- 5
= n + 1 appels : de fact(6) à fact(0).

? Laquelle est une récursion terminale ?
- `return n * f(n - 1)`
- `return 1 + f(n - 1)`
- `return f(n - 1) + f(n - 2)`
+ `return f(n - 1, acc * n)`
= L'appel est la dernière opération ; dans les autres, un calcul suit le retour.

? Combien de déplacements pour les tours de Hanoï à 5 disques ?
+ 31
- 32
- 25
- 10
= 2^5 − 1 = 31.

? Que vaut `Couleur.ROUGE == 1` si `class Couleur(Enum): ROUGE = 1` ?
- True, la valeur est 1
+ False
- 1, la valeur du membre
- une TypeError
= Un membre d'Enum n'est pas égal à sa valeur ; comparer `.value`.

? Que renvoie `sorted(T, key=lambda l: l.annee)` ?
- None, car la liste T est triée sur place
- la liste T elle-même, triée par titre
+ une nouvelle liste triée par année croissante
- l'année la plus petite parmi les livres
= `sorted` renvoie une nouvelle liste ; `T.sort()` renvoie None.

? Quel est le type de `{}` ?
- set
- tuple
- list
+ dict
= L'ensemble vide s'écrit `set()`.

? Que vaut `d.get('x', 0)` si 'x' n'est pas une clé de d ?
+ 0
- None
- une KeyError
- 'x'
= `get` renvoie la valeur par défaut fournie.

? Lequel peut être une clé de dictionnaire ?
- `[1, 2]`
+ `(1, 2)`
- `{1, 2}`
- `{'a': 1}`
= Une clé doit être non modifiable (hachable) : le tuple convient.

? Que fait `open('livres.txt', 'w')` sur un fichier existant ?
- il ajoute à la fin
- il lève FileExistsError
+ il le vide dès l'ouverture
- il l'ouvre en lecture seule
= Le mode w tronque le fichier ; le mode a ajoute.

? Dans `try / except / finally`, quand s'exécute `finally` ?
- seulement sans erreur
- seulement après une erreur
- avant le bloc try
+ toujours, en dernier
= finally s'exécute dans tous les cas, même après un return.

? Quel est le coût au pire, en notation O, d'une recherche séquentielle dans un tableau de n éléments ?
+ O(n)
- O(log n)
- O(1)
- O(n²)
= On peut devoir comparer les n éléments ; la dichotomie (tableau trié) est en O(log n).

? Combien de tours fait au plus une dichotomie sur un tableau trié de 1 000 éléments ?
- 1 000
+ 10
- 500
- 100
= 2^10 = 1 024 ≥ 1 000 : au plus 10 divisions par deux.

? Pourquoi écrire `int(input(...))` pour saisir l'année ?
- `input` renvoie un float
- pour arrondir l'année
+ `input` renvoie toujours une chaîne
- pour vérifier que l'année est positive
= Sans conversion, comparer ou trier les années compare des chaînes.

? Dans le tri par insertion de Q20, quelle condition fait reculer j ?
- `j > 0 or T[j] > cle`
- `T[j].annee < cle.annee`
- `j >= 0 and T[j] > cle`
+ `j >= 0 and T[j].annee > cle.annee`
= On décale tant qu'on n'est pas au début et que le livre à gauche est plus récent ; on compare les champs, pas les objets.
```
