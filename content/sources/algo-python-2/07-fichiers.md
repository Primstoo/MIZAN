---
id: fichiers
titre: Manipulation des fichiers et gestion des erreurs
seance: Chapitre V
importance: 4
---

## Avant de commencer

Il faut savoir manipuler les chaînes de caractères (`len`, tranches `s[0:10]`) et les listes.

```exercice Vérifie ton prérequis
? `s = "Beni Mellal"`. Que vaut `s[0:4]` ?
reponse: Beni
= Indices 0 à 3 (le 4 est exclu).
```

## Comment aborder ce chapitre

> [!astuce] **Imagine un curseur de traitement de texte.** Chaque lecture ou écriture le fait avancer. `tell()` dit où il est, `seek()` le déplace.

> [!piege] Ouvrir en mode `"w"` un fichier qui contient déjà des données : il est **vidé** à l'ouverture. Pour ajouter à la fin, c'est `"a"`.

À la fin, tu sais ouvrir, lire, écrire un fichier texte ou CSV, déplacer le curseur et gérer l'erreur « fichier introuvable ».

## Idée 1 · Ouvrir, lire, fermer

Deux types de fichiers : **texte** (lisible par l'humain) et **binaire** (images, audio…).

```flux Cycle de vie d'un fichier
OUVRIR (open) -> LIRE / ÉCRIRE (read, write) -> FERMER (close)
```

| Mode | Rôle | Si le fichier existe | S'il n'existe pas |
|---|---|---|---|
| `"r"` | lecture | lit | FileNotFoundError |
| `"w"` | écriture | **l'efface** | le crée |
| `"a"` | ajout | écrit à la fin | le crée |
| `"b"` | binaire (avec r/w/a : `"rb"`) | | |

```python
with open("mon_fichier.txt", "w") as f:
    f.write("Bonjour\nFSABM\n")
with open("mon_fichier.txt", "a") as f:
    f.write("Python 2\n")

f = open("mon_fichier.txt", "r")
for ligne in f:
    print(ligne.strip())       # strip enlève le \n de fin de ligne
f.close()

with open("mon_fichier.txt") as f:
    print(f.readlines())
```

```sortie
Bonjour
FSABM
Python 2
['Bonjour\n', 'FSABM\n', 'Python 2\n']
```

> [!retenir] `with open(...) as f:` ferme le fichier **automatiquement**, même en cas d'erreur. C'est l'équivalent de `OUVRIR ... COMME f` du pseudo-code du prof.

> [!attention] Dans l'exemple du polycopié, `print(ligne)` affiche une ligne vide entre chaque ligne : la ligne lue contient déjà son `\n`, et `print` en ajoute un. Utilise `ligne.strip()` ou `print(ligne, end="")`.

## Idée 2 · Le curseur : `read(n)`, `tell()`, `seek()`

```html
<svg viewBox="0 0 600 90" style="width:100%;max-width:600px;display:block;margin:10px auto" role="img" aria-label="Fichier de 25 caractères : read(10) lit les positions 0 à 9, seek saute les positions 10 à 14, read(10) lit 15 à 24.">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="20" y="30" width="200" height="30" fill="none" stroke="#D9824F" stroke-width="2"/><text x="120" y="50" text-anchor="middle">read(10) : 0 → 9</text>
<rect x="220" y="30" width="100" height="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><text x="270" y="50" text-anchor="middle">sauté (5)</text>
<rect x="320" y="30" width="200" height="30" fill="none" stroke="#D9824F" stroke-width="2"/><text x="420" y="50" text-anchor="middle">read(10) : 15 → 24</text>
<text x="220" y="80" text-anchor="middle">tell() = 10</text><text x="320" y="80" text-anchor="middle">seek(15)</text></g></svg>
```

```python
with open("exemple.txt", "w") as f:
    f.write("ABCDEFGHIJ-----KLMNOPQRST")

with open("exemple.txt", "r") as fichier:
    premier_bloc: str = fichier.read(10)
    print("Premier bloc :", premier_bloc, "| position :", fichier.tell())
    fichier.seek(fichier.tell() + 5)
    deuxieme_bloc: str = fichier.read(10)
    print("Deuxième bloc :", deuxieme_bloc)
```

```sortie
Premier bloc : ABCDEFGHIJ | position : 10
Deuxième bloc : KLMNOPQRST
```

## Idée 3 · Gérer fichiers et dossiers : `shutil` et `os`

| Action | Code |
|---|---|
| copier | `shutil.copy(source, destination)` |
| déplacer | `shutil.move(source, destination)` |
| supprimer | `os.remove(chemin)` (après `os.path.exists(chemin)`) |
| créer un dossier | `os.mkdir(nom)` |

```python
import os, shutil
with open("source.txt", "w") as f:
    f.write("data")
os.mkdir("nouveau_dossier")
shutil.copy("source.txt", "copie.txt")
shutil.move("copie.txt", "nouveau_dossier/destination.txt")
if os.path.exists("source.txt"):
    os.remove("source.txt")
print(os.listdir("nouveau_dossier"), os.path.exists("source.txt"))
```

```sortie
['destination.txt'] False
```

## Idée 4 · CSV et `try … except`

```python
import csv
with open("nouveau.csv", "w", newline="") as fichier_csv:
    ecrivain = csv.writer(fichier_csv)
    ecrivain.writerow(["Nom", "Age"])
    ecrivain.writerow(["Alice", 25])

with open("nouveau.csv", "r") as fichier_csv:
    for ligne in csv.reader(fichier_csv):
        print(ligne)
```

```sortie
['Nom', 'Age']
['Alice', '25']
```

> [!piege] `csv.reader` renvoie **toujours des chaînes** : `'25'`, pas `25`. Convertis avec `int(ligne[1])`.

```etapes Lire un fichier sans planter
Essaie :: `try:` puis `with open('donnees.csv', 'r') as f:` et la lecture.
Cas prévu :: `except FileNotFoundError:` affiche « Le fichier n'a pas été trouvé. »
Cas imprévu :: `except Exception as e:` affiche le message de l'erreur `e`.
Ordre :: l'exception la plus précise d'abord, `Exception` en dernier.
```

```python
import csv
try:
    with open('absent.csv', 'r') as f:
        for ligne in csv.reader(f):
            print(ligne)
except FileNotFoundError:
    print("Le fichier n'a pas été trouvé.")
except Exception as e:
    print(f"Une erreur est survenue: {e}")
```

```sortie
Le fichier n'a pas été trouvé.
```

## Niveau examen · prédire ce que lit un programme et ne jamais perdre de données

**1. Le curseur : chaque lecture continue là où la précédente s'est arrêtée.**

```python
with open("notes.txt", "w") as f:
    n = f.write("Ali;12\nSara;15\n")
    print("caracteres ecrits :", n)

with open("notes.txt", "a") as f:
    f.write("Omar;8")

with open("notes.txt") as f:
    print(repr(f.readline()))
    print(repr(f.read()))
    print(repr(f.read()))
```

```sortie
caracteres ecrits : 15
'Ali;12\n'
'Sara;15\nOmar;8'
''
```

> [!retenir] `readline()` garde le `\n` final ; `read()` lit tout ce qui reste ; un second `read()` renvoie une chaîne **vide** (le curseur est à la fin). `write()` n'ajoute **pas** de retour à la ligne et renvoie le nombre de caractères écrits.

**2. `tell` et `seek` : où est le curseur.**

```python
with open("abc.txt", "w") as f:
    f.write("ABCDEFGH")

with open("abc.txt") as f:
    print(f.read(3), f.tell())
    f.seek(5)
    print(f.read(2), f.tell())
    f.seek(0)
    print(f.read())
```

```sortie
ABC 3
FG 7
ABCDEFGH
```

**3. Le motif de traitement ligne par ligne.**

```python
with open("notes.txt", "w") as f:
    f.write("Ali;12\nSara;15\nOmar;8\n")

total = 0
with open("notes.txt") as f:
    for ligne in f:
        nom, note = ligne.strip().split(";")
        total = total + int(note)
print("moyenne :", round(total / 3, 2))
```

```sortie
moyenne : 11.67
```

> [!piege] Oublier `strip()` laisse le `\n` dans le dernier champ ; et tout ce qui est lu dans un fichier est une **chaîne** : `int(note)` est obligatoire avant de calculer.

**4. Les modes : `w` efface tout, tout de suite.**

```python
with open("w.txt", "w") as f:
    f.write("ancien contenu")
with open("w.txt", "w") as f:
    pass
with open("w.txt") as f:
    print(repr(f.read()))
try:
    open("w.txt", "x")
except FileExistsError:
    print("mode x : le fichier existe deja")
```

```sortie
''
mode x : le fichier existe deja
```

| Mode | Fichier absent | Fichier présent | Curseur |
|---|---|---|---|
| `r` | FileNotFoundError | lu | début |
| `w` | créé | **vidé** dès l'ouverture | début |
| `a` | créé | gardé | fin (ajout) |
| `x` | créé | FileExistsError | début |
| `r+` | FileNotFoundError | lu et écrit | début |

**5. `try`, `except`, `else`, `finally` : l'ordre d'exécution.**

```python
def lire(nom):
    try:
        f = open(nom)
    except FileNotFoundError:
        print("1. fichier absent")
        return -1
    else:
        print("2. ouverture reussie")
        n = len(f.readlines())
        f.close()
        return n
    finally:
        print("3. finally toujours execute")

print(lire("inexistant.txt"))
```

```sortie
1. fichier absent
3. finally toujours execute
-1
```

```etapes Ordre d'exécution d'un try
1. Le bloc `try` s'exécute jusqu'à la première erreur.
2. Erreur prévue : le `except` correspondant s'exécute (le reste du `try` est sauté).
3. Pas d'erreur : le bloc `else` s'exécute.
4. Dans tous les cas, `finally` s'exécute en dernier, même après un `return`.
```

> [!astuce] Un `return` dans `except` n'empêche pas le `finally` : la valeur est renvoyée **après** l'affichage de « finally ». C'est le piège favori des QCM sur les exceptions.

**6. CSV : `newline=""` et des chaînes partout.**

```python
import csv
with open("etudiants.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["nom", "moyenne"])
    w.writerows([["Ali", 12.5], ["Sara", 15]])

with open("etudiants.csv", newline="", encoding="utf-8") as f:
    for ligne in csv.reader(f):
        print(ligne)

with open("etudiants.csv", newline="", encoding="utf-8") as f:
    for d in csv.DictReader(f):
        print(d["nom"], float(d["moyenne"]) + 1)
```

```sortie
['nom', 'moyenne']
['Ali', '12.5']
['Sara', '15']
Ali 13.5
Sara 16.0
```

> [!attention] `csv.reader` renvoie des listes de **chaînes** (même « 12.5 ») ; `csv.DictReader` utilise la première ligne comme noms de colonnes. Sans `newline=""` à l'écriture, Windows ajoute des lignes vides entre les enregistrements.

```exercice Curseur
? Un fichier contient exactement « ABCDEFGH ». Après `f.read(3)` puis `f.seek(5)`, combien de caractères renvoie `f.read()` ?
reponse: 3
= Après seek(5), le curseur est avant « F » : il reste F, G, H, soit 3 caractères.
```

```exercice Ordre d'exécution
? Avec la fonction `lire` du point 5 et un fichier qui existe et contient 4 lignes, combien de lignes affiche `print(lire(nom))` au total ?
reponse: 3
= « 2. ouverture reussie », puis « 3. finally toujours execute », puis la valeur renvoyée 4 : 3 lignes.
```

```exercice Vrai ou faux sur les fichiers
? Vrai ou faux : ouvrir un fichier existant en mode `w` sans rien écrire le laisse intact.
reponse: faux
= **Faux.** Le mode w vide le fichier dès l'ouverture.

? Vrai ou faux : `f.write('abc')` ajoute automatiquement un retour à la ligne.
reponse: faux
= **Faux.** Il faut écrire `'abc\n'` soi-même (contrairement à `print(..., file=f)`).

? Vrai ou faux : le bloc `finally` s'exécute même si le `except` contient un `return`.
reponse: vrai
= **Vrai.** finally passe toujours en dernier.

? Vrai ou faux : `csv.reader` convertit automatiquement les nombres en float.
reponse: faux
= **Faux.** Tout est lu comme chaîne : il faut `float(...)`.
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr Biniz (TD 6) a la forme : 16 QCM (A à D) sur une feuille de réponses, puis Q17 à Q20 sur 1 point (dataclass, saisie, affichage, tri) et Q21 à Q24 sur 2 points (programme principal, somme itérative, somme récursive, coût d'un algorithme). Tout s'écrit sur papier, sans ordinateur. Les fichiers tombent surtout en QCM : modes d'ouverture, position du curseur et exception levée.

```etapes
Ouvrir :: `with open(nom, "r")` (lire), `"w"` (écrase), `"a"` (ajoute à la fin)
Curseur :: `read(n)` lit n caractères et avance ; `tell()` donne la position ; `seek(k)` y revient
Erreurs :: fichier absent en lecture, `FileNotFoundError`, à capturer avec `try … except`
Fermer :: `with` ferme seul, même en cas d'erreur
```

> [!astuce] `"w"` sur un fichier existant l'efface sans prévenir. En QCM, une question sur « le contenu après ouverture en w » attend presque toujours « vide ».

## S'exercer

```exercice Fichiers
? Un fichier contient 3 lignes. On l'ouvre en `"w"` et on écrit `"x"`. Combien de lignes contient-il ensuite ?
reponse: 1
= Le mode `"w"` efface le contenu : il ne reste que `x`.

? Après `f.read(7)` sur un fichier neuf, que renvoie `f.tell()` ?
reponse: 7
= Le curseur a avancé de 7 caractères.

? Écris une fonction `compter_lignes(nom: str) -> int` qui renvoie -1 si le fichier n'existe pas.
= `try:` `with open(nom) as f: return len(f.readlines())` puis `except FileNotFoundError: return -1`.
```

## Flashcards

```cartes
Mode "r" :: Lecture ; FileNotFoundError si le fichier n'existe pas.
Mode "w" :: Écriture ; crée le fichier ou l'efface s'il existe.
Mode "a" :: Ajout à la fin du fichier.
`with open(...) as f:` :: Ouvre et ferme automatiquement le fichier.
`f.tell()` :: Position actuelle du curseur.
`f.seek(p)` :: Déplace le curseur à la position p.
read / readline / readlines :: Tout le texte (ou n caractères) / une ligne / la liste des lignes.
shutil.copy / shutil.move :: Copier / déplacer un fichier.
os.remove / os.mkdir :: Supprimer un fichier / créer un dossier.
csv.reader :: Renvoie chaque ligne comme une liste de chaînes.
```

## QCM du chapitre

```qcm
? Quel mode ajoute du texte à la fin sans effacer ?
- "w"
+ "a"
- "r"
= "a" = append.

? Ouvrir en "r" un fichier inexistant provoque…
+ FileNotFoundError
- la création du fichier
- None
= Le mode lecture n'en crée pas.

? `f.read(10)` lit…
- 10 lignes
+ 10 caractères
- 10 octets en binaire seulement
= En mode texte, read(n) lit n caractères.

? Quelle méthode renvoie la position du curseur ?
- seek()
+ tell()
- pos()
= seek déplace, tell indique.

? Quel module sert à copier un fichier ?
- os
+ shutil
- csv
= `shutil.copy(source, destination)`.

? Quelle fonction supprime un fichier ?
+ `os.remove`
- `shutil.delete`
- `os.mkdir`
= os.remove(chemin).

? Que renvoie `readlines()` ?
- une chaîne
+ une liste de lignes
- le nombre de lignes
= Chaque élément garde son `\n`.

? Avantage de `with open(...)` ?
+ le fichier est fermé automatiquement
- il lit plus vite
- il évite toutes les erreurs
= La fermeture est garantie à la sortie du bloc.

? csv.reader renvoie l'âge 25 sous la forme…
- 25
+ '25'
- 25.0
= Tout est lu comme chaîne.

? Dans `try ... except`, où place-t-on `except Exception` ?
- en premier
+ en dernier
- jamais
= Les exceptions précises d'abord, la générale ensuite.

? Un fichier contient « Ali;12\nSara;15 ». Que renvoie le premier `f.readline()` ?
+ 'Ali;12\n'
- 'Ali;12' sans retour à la ligne
- ['Ali', '12']
- 'Ali;12\nSara;15'
= `readline` lit jusqu'au retour à la ligne inclus.

? Que renvoie un second `f.read()` juste après un premier `f.read()` ?
- à nouveau tout le contenu
+ une chaîne vide ''
- None, car le fichier est fermé
- une erreur EOFError
= Le curseur est à la fin du fichier ; il faut `f.seek(0)` pour relire.

? Que fait `open('notes.txt', 'w')` si notes.txt contient déjà des données ?
- il ajoute à la fin du fichier
- il lève une FileExistsError
+ il vide le fichier dès l'ouverture
- il garde les données jusqu'au premier write
= Le mode w tronque le fichier ; pour ajouter, c'est le mode a.

? Quel mode ouvre un fichier pour écrire à la fin sans effacer son contenu ?
- 'w'
- 'r'
- 'x'
+ 'a'
= a (append) place le curseur à la fin et crée le fichier s'il n'existe pas.

? Dans `try / except / else / finally`, quand s'exécute le bloc `else` ?
+ seulement si le `try` n'a levé aucune exception
- toujours, après le `except`
- seulement si une exception a été levée
- avant le bloc `try`
= else s'exécute quand le try réussit ; finally s'exécute dans tous les cas.

? Une fonction fait `return -1` dans son `except`, et a un `finally` qui affiche « fin ». Que se passe-t-il quand l'exception survient ?
- la fonction renvoie -1 sans afficher « fin »
+ « fin » est affiché, puis la fonction renvoie -1
- « fin » est affiché, puis la fonction renvoie None
- une erreur, car finally suit un return
= finally s'exécute avant que la valeur ne soit réellement renvoyée.

? Après `f.read(3)` sur un fichier « ABCDEFGH », que renvoie `f.tell()` ?
- 2, l'indice du dernier caractère lu
- 4, la position suivante comptée à partir de 1
+ 3
- 'C', le dernier caractère lu
= tell donne la position du curseur : 3 caractères ont été lus.

? Que contient la variable `ligne` dans `for ligne in csv.reader(f):` sur la ligne « Ali,12.5 » ?
- ['Ali', 12.5]
- 'Ali,12.5'
- ('Ali', 12.5)
+ ['Ali', '12.5']
= csv.reader découpe en liste de chaînes ; il faut convertir avec float.

? Quelle exception lève `open('absent.txt')` si le fichier n'existe pas ?
+ FileNotFoundError
- FileExistsError
- KeyError
- IndexError
= En lecture, un fichier absent lève FileNotFoundError ; c'est le mode x qui lève FileExistsError sur un fichier présent.
```

## Pour viser 18+

```exercice Position du curseur
? Un fichier contient `bonjour`. Après `f.read(4)`, que renvoie `f.tell()` ?
reponse: 4
= Le curseur a avancé de 4 caractères (sur un texte ASCII, la position vaut le nombre de caractères lus). Ensuite `f.seek(3)` puis `f.read(2)` donne `jo`.
```
