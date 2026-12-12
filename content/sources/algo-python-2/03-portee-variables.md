---
id: portee-variables
titre: Portée des variables · global, local, nonlocal
seance: Chapitre I (§5)
importance: 4
---

## Avant de commencer

Il faut savoir définir une fonction et l'appeler, et savoir qu'une fonction peut être écrite **dans** une autre.

```exercice Vérifie ton prérequis
? `def f(): a = 1` puis `f()` puis `print(a)`. Que se passe-t-il ?
= `NameError` : `a` n'existe que pendant l'appel de `f`.
```

## Comment aborder ce chapitre

> [!astuce] **Pense en boîtes emboîtées.** Le script est la grande boîte (global). Chaque fonction est une boîte dedans (local). Une fonction dans une fonction est une boîte encore plus petite.

> [!piege] Écrire `x = …` dans une fonction en croyant modifier la globale `x`. Sans `global x`, Python crée une **nouvelle** variable locale.

À la fin, tu sais dire, pour chaque variable, où elle vit et qui peut la modifier.

## Idée 1 · Trois niveaux de portée

```html
<svg viewBox="0 0 560 170" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Trois boîtes emboîtées : le script (global), la fonction externe (enclosing, nonlocal), la fonction interne (local).">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="10" y="10" width="540" height="150" rx="10" fill="none" stroke="currentColor"/><text x="24" y="30">Script : variables GLOBALES (modifiables avec global)</text>
<rect x="40" y="45" width="480" height="100" rx="10" fill="none" stroke="currentColor" stroke-dasharray="5 4"/><text x="54" y="65">externe() : z (modifiable depuis interne avec nonlocal)</text>
<rect x="80" y="80" width="400" height="50" rx="10" fill="none" stroke="#D9824F" stroke-width="2"/><text x="280" y="110" text-anchor="middle" fill="#D9824F" font-weight="700">interne() : variables LOCALES</text>
</g></svg>
```

- **Globale** : définie au niveau du script, lisible partout.
- **Locale** : créée dans une fonction à l'appel, détruite à la fin.
- **Nonlocale** : variable de la fonction englobante, modifiée depuis une fonction imbriquée.

## Idée 2 · `global` pour modifier une globale

```python
x: str = "global"

def sans_global() -> None:
    x = "locale"          # crée une locale, la globale ne change pas

def exemple() -> None:
    global x
    x = "modifiée globalement"

sans_global(); print(x)
exemple(); print(x)
```

```sortie
global
modifiée globalement
```

Une locale n'existe pas dehors :

```python nontest
def exemple() -> None:
    y: str = "locale"
    print(y)

exemple()   # affiche : locale
print(y)    # NameError: name 'y' is not defined
```

## Idée 3 · `nonlocal` pour les fonctions imbriquées

```etapes Lire l'exemple nonlocal du prof
Appel de externe() :: z vaut "externe" dans la boîte d'externe.
Appel de interne() :: `nonlocal z` dit : « le z dont je parle est celui de la boîte juste au-dessus ».
Affectation :: z devient "modifiée par interne" dans externe.
print(z) dans externe :: affiche la valeur modifiée.
```

```python
def externe() -> None:
    z: str = "externe"
    def interne() -> None:
        nonlocal z
        z = "modifiée par interne"
    interne()
    print(z)

externe()
```

```sortie
modifiée par interne
```

> [!retenir] `global` vise le script. `nonlocal` vise la fonction englobante **la plus proche**. `nonlocal` ne marche pas pour une variable globale (SyntaxError).

## Niveau examen · trouver quelle variable est utilisée

> [!retenir] **Règle LEGB.** Pour lire un nom, Python cherche dans cet ordre : **L**ocal (la fonction en cours), **E**nglobant (la fonction qui contient celle-ci), **G**lobal (le module), **B**uilt-in (`print`, `len`...). Il prend le premier trouvé.

> [!retenir] **Règle de l'affectation.** Si une fonction **affecte** un nom quelque part dans son corps (`x = ...`, `x += ...`), ce nom est **local dans toute la fonction**, même avant la ligne d'affectation, sauf déclaration `global x` ou `nonlocal x`.

```python
x = 10

def lire():
    print("lire :", x)

def ecrire():
    x = 20
    print("ecrire :", x)

def modifier():
    global x
    x = 30

lire(); ecrire(); print("dehors :", x)
modifier(); print("dehors :", x)
```

```sortie
lire : 10
ecrire : 20
dehors : 10
dehors : 30
```

**Le piège qui tombe : `UnboundLocalError`.** La fonction lit `compteur` puis l'affecte : `compteur` est donc local partout, et sa lecture a lieu avant qu'il ait une valeur.

```python
compteur = 0

def incrementer():
    try:
        compteur = compteur + 1
    except UnboundLocalError as e:
        print("Erreur :", type(e).__name__)

incrementer()
```

```sortie
Erreur : UnboundLocalError
```

> [!piege] Beaucoup d'étudiants répondent « affiche 1 » ou « la globale passe à 1 ». Non : l'affectation rend le nom local, la lecture échoue. La correction est `global compteur` en première ligne de la fonction.

**Modifier un objet n'est pas affecter le nom.** `L.append(3)` ne crée pas de variable locale : pas besoin de `global` pour modifier une liste globale.

```python
L = [1, 2]

def ajoute():
    L.append(3)

ajoute()
print(L)
```

```sortie
[1, 2, 3]
```

**`nonlocal` : la variable de la fonction englobante.**

```python
def externe():
    z = 1
    def interne():
        nonlocal z
        z = z + 1
    interne(); interne()
    return z

print(externe())
```

```sortie
3
```

Une fonction interne qui garde sa variable englobante s'appelle une **fermeture** (closure). Chaque appel de `fabrique_compteur` crée un compteur indépendant :

```python
def fabrique_compteur():
    n = 0
    def suivant():
        nonlocal n
        n += 1
        return n
    return suivant

c1 = fabrique_compteur()
c2 = fabrique_compteur()
print(c1(), c1(), c1(), c2())
```

```sortie
1 2 3 1
```

**Ce qui survit et ce qui disparaît.** La variable d'une boucle `for` existe encore après la boucle (Python n'a pas de portée de bloc), mais une variable locale disparaît à la fin de la fonction :

```python
for i in range(3):
    pass
print("i apres la boucle :", i)

def f():
    y = 5
f()
try:
    print(y)
except NameError:
    print("y n'existe pas hors de f")
```

```sortie
i apres la boucle : 2
y n'existe pas hors de f
```

| Mot-clé | Quand l'écrire | Effet |
|---|---|---|
| aucun | on ne fait que **lire** une globale, ou modifier l'objet (`append`) | lecture de la globale |
| `global x` | on **réaffecte** une variable du module | l'affectation touche la globale |
| `nonlocal x` | on **réaffecte** une variable de la fonction englobante | l'affectation touche la variable englobante |

```etapes Prédire la sortie d'un exercice de portée
1. Pour chaque fonction, liste les noms **affectés** dans son corps : ils sont locaux (sauf `global` / `nonlocal`).
2. Pour chaque lecture, applique LEGB.
3. Une lecture d'un nom local avant son affectation : `UnboundLocalError`.
4. Note la valeur des globales après chaque appel, dans l'ordre des appels.
```

```exercice Vrai ou faux sur la portée
? Vrai ou faux : pour faire `L.append(4)` sur une liste globale L, il faut écrire `global L`.
reponse: faux
= **Faux.** On modifie l'objet sans réaffecter le nom : aucune déclaration n'est nécessaire.

? Vrai ou faux : une variable affectée dans une fonction sans `global` est locale à cette fonction.
reponse: vrai
= **Vrai.** C'est la règle de l'affectation ; la globale du même nom n'est pas touchée.

? Vrai ou faux : après `for i in range(3): pass`, la variable i vaut 2.
reponse: vrai
= **Vrai.** La variable de boucle survit et garde la dernière valeur prise.

? Vrai ou faux : `nonlocal x` permet de réaffecter une variable globale depuis une fonction.
reponse: faux
= **Faux.** `nonlocal` vise la fonction englobante ; pour le module, c'est `global`.
```

```exercice Prédire après plusieurs appels
? Avec `n = 1`, `def a(): global n; n = n * 3` et `def b(): n = 100`, que vaut n après `a(); b(); a()` ?
reponse: 9
= a multiplie la globale par 3 (1 → 3), b crée une locale n = 100 sans toucher la globale, puis a multiplie encore (3 → 9).
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr Biniz (TD 6) a la forme : 16 QCM (A à D) sur une feuille de réponses, puis Q17 à Q20 sur 1 point (dataclass, saisie, affichage, tri) et Q21 à Q24 sur 2 points (programme principal, somme itérative, somme récursive, coût d'un algorithme). Tout s'écrit sur papier, sans ordinateur. La portée tombe en QCM et en « prédire l'affichage » : `global`, `nonlocal` et la variable locale qui masque une globale.

```etapes
Chercher le nom :: local, puis fonction englobante, puis global, puis intégré (règle LEGB)
Lire ou modifier :: on peut lire une globale sans rien déclarer ; la modifier demande `global`
Fonctions imbriquées :: modifier une variable de la fonction parente demande `nonlocal`
Erreur typique :: `x += 1` sans `global` dans une fonction lève `UnboundLocalError`
```

> [!astuce] Dès qu'une fonction affecte un nom (`x = …`, `x += …`), ce nom devient local pour toute la fonction, même avant la ligne d'affectation.

## S'exercer

```exercice Qui modifie quoi ?
? `c = 0`, `def inc(): global c; c += 1`, on appelle `inc()` trois fois. Que vaut `c` ?
reponse: 3
= `global c` fait pointer sur la globale : 0 → 1 → 2 → 3.

? Même code SANS la ligne `global c`. Que se passe-t-il à l'appel ?
= `UnboundLocalError` : `c += 1` fait de `c` une locale, lue avant d'être affectée.

? `def a(): n = 1; def b(): nonlocal n; n = n + 5; b(); return n`. Que renvoie `a()` ?
reponse: 6
= `b` modifie le `n` de `a` : 1 + 5 = 6.
```

## Flashcards

```cartes
Variable globale :: Définie au niveau du script, accessible partout.
Variable locale :: Créée à l'appel d'une fonction, détruite à la fin, invisible dehors.
Mot-clé global :: Permet de modifier une variable globale dans une fonction.
Mot-clé nonlocal :: Permet à une fonction imbriquée de modifier une variable de la fonction englobante la plus proche.
Affectation sans global :: Crée une locale du même nom ; la globale ne change pas.
`c += 1` sans global sur une globale c :: UnboundLocalError.
```

## QCM du chapitre

```qcm
? Une variable créée dans une fonction est…
+ locale
- globale
- nonlocale
= Elle n'existe que pendant l'appel.

? Quel mot-clé permet de modifier une globale dans une fonction ?
- nonlocal
+ global
- extern
= `global x` pointe vers la variable du script.

? `nonlocal` sert…
- à créer une variable globale du module
+ à modifier une variable de la fonction englobante
- à supprimer une variable de la fonction
= Il vise la portée parente la plus proche.

? `x = 1`, `def f(): x = 2`, `f()`, `print(x)` ?
+ 1
- 2
- erreur
= Sans `global`, `x = 2` crée une locale.

? `def f(): y = 3`, `f()`, `print(y)` ?
- 3
- None
+ NameError
= `y` est détruite à la fin de l'appel.

? Combien de types de portée le prof distingue-t-il ?
- 2
+ 3
- 4
= Globale, locale et nonlocale.

? Où utilise-t-on `nonlocal` ?
- dans le script principal
+ dans une fonction imbriquée
- dans une classe uniquement
= Il n'a de sens que dans une fonction définie dans une autre.

? `c = 0`, `def f(): c += 1`, `f()` donne…
- c vaut 1
+ UnboundLocalError
- c vaut 0
= `c` est vue comme locale, lue avant affectation.

? Quand une variable locale est-elle détruite ?
+ à la fin de l'exécution de la fonction
- à la fin du programme tout entier
- jamais, elle reste en mémoire
= Elle vit le temps de l'appel.

? `global x` dans une fonction, puis `x = 5`. Résultat ?
- une locale x = 5
+ la globale x vaut 5
- une erreur
= La globale est modifiée.

? Avec `x = 10` et `def f(): x = 20`, que vaut x (dehors) après `f()` ?
+ 10
- 20, car f modifie x
- None, car x a été effacée
- une erreur, car x existe déjà
= `x = 20` dans f crée une variable locale ; la globale reste 10.

? Avec `c = 0` et `def f(): c = c + 1`, que produit l'appel `f()` ?
- c passe à 1 dans le module
+ une UnboundLocalError
- c passe à 1, mais localement
- rien, l'instruction est ignorée
= L'affectation rend c locale dans toute la fonction ; sa lecture à droite du `=` arrive avant toute valeur.

? Comment corriger `def f(): c = c + 1` pour qu'il incrémente la globale c ?
- ajouter `nonlocal c` en première ligne de f
- écrire `c == c + 1` à la place
+ ajouter `global c` en première ligne de f
- renommer la globale en `C` majuscule
= `global c` indique que c désigne la variable du module.

? Avec `L = []` et `def f(): L.append(1)`, que vaut L après deux appels de `f()` ?
- [], car L n'est pas déclarée globale
- [1], car la liste est recréée
- une UnboundLocalError à cause de L
+ [1, 1]
= `append` modifie l'objet ; le nom L n'est pas réaffecté, donc pas besoin de `global`.

? Quel mot-clé permet à une fonction interne de réaffecter une variable de la fonction qui la contient ?
+ `nonlocal`
- `global`, comme pour le module
- `local`, pour la portée locale
- `extern`, comme en langage C
= `nonlocal` vise la portée englobante (le E de LEGB).

? Dans quel ordre Python cherche-t-il un nom qu'il lit ?
- global, local, englobant, natif
+ local, englobant, global, natif (LEGB)
- natif, global, englobant, local
- local, global, natif, englobant
= C'est la règle LEGB : du plus proche au plus lointain.

? Que vaut i après `for i in range(5): pass` ?
- 5, la borne du range
- 0, la valeur de départ
+ 4
- une NameError, i n'existe plus
= Python n'a pas de portée de bloc : i garde la dernière valeur prise, 4.

? Que vaut `externe()` si `externe` pose `z = 1`, définit `interne` avec `nonlocal z` et `z = z + 1`, appelle `interne()` deux fois puis renvoie z ?
- 1, car interne a sa propre copie
- 2, car un seul appel compte
- une erreur, car z n'est pas globale
+ 3
= Grâce à `nonlocal`, chaque appel augmente la même variable z : 1 → 2 → 3.

? Deux compteurs `c1 = fabrique_compteur()` et `c2 = fabrique_compteur()` sont créés. Que donnent `c1(), c1(), c2()` ?
+ 1, 2, 1
- 1, 2, 3, car ils partagent n
- 1, 1, 1, car n repart de 0
- 0, 1, 0, car on renvoie avant d'augmenter
= Chaque appel de la fabrique crée sa propre variable n, gardée par la fermeture.
```

## Pour viser 18+

```exercice Deux appels avec global
? `x = 5`, puis `def g(): global x; x += 3`, puis `g()` et `g()`. Que vaut `x` ?
reponse: 11
= Chaque appel ajoute 3 à la globale : 5 + 3 + 3 = 11.
```
