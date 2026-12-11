---
id: affichage-recherche
titre: Afficher et rechercher · cat, more, less, head, tail, grep, wc, find
seance: Diapos 44 à 53 (cat, more, less, head, tail, grep et options, wc, find et options)
importance: 5
---

## Avant de commencer

Il faut savoir se déplacer et créer des fichiers (chapitre 2).

```exercice Vérifie ton prérequis
? Combien de lignes head affiche-t-il par défaut ?
reponse: 10
= Les 10 premières.
```

## Comment aborder ce chapitre

> [!astuce] **Un fichier texte est une pile de lignes.** `head` prend le haut de la pile, `tail` le bas, `grep` garde les lignes qui contiennent un motif, `wc` les compte. `find`, lui, ne regarde pas l'intérieur des fichiers mais leurs **noms et propriétés**.

> [!piege] Confondre `grep` et `find`. `grep motif fichier` cherche **dans le contenu** ; `find chemin -name motif` cherche **des fichiers** dans l'arborescence.

À la fin, tu sais afficher une partie d'un fichier, filtrer ses lignes et retrouver un fichier par son nom.

## Idée 1 · Afficher

| Commande | Rôle | Touches utiles |
|---|---|---|
| `cat f` | tout afficher d'un coup | |
| `more f` | page par page, vers l'avant | Espace page suivante, Entrée ligne suivante, q quitter |
| `less f` | page par page, on peut **remonter** | b page précédente, /mot chercher, q quitter |
| `head -n 5 f` | 5 premières lignes (10 par défaut) | |
| `tail -n 5 f` | 5 dernières lignes | `tail -f` suit un journal en direct |

## Idée 2 · Le fichier d'exemple du cours

```text
Nom,Prenom,Age,Sexe,Note
Mouradi,Amine,19,M,15
Saadoune,Meriem,20,F,18
Nasri,Youssra,18,F,16
```

Résultats réels sur ce fichier `data.txt` :

```text
$ wc data.txt
 4  4 93 data.txt
$ wc -l data.txt
4 data.txt
$ head -n 2 data.txt
Nom,Prenom,Age,Sexe,Note
Mouradi,Amine,19,M,15
$ tail -n 1 data.txt
Nasri,Youssra,18,F,16
$ grep -n ",F," data.txt
3:Saadoune,Meriem,20,F,18
4:Nasri,Youssra,18,F,16
$ grep -v ",F," data.txt
Nom,Prenom,Age,Sexe,Note
Mouradi,Amine,19,M,15
$ grep -ic "mouradi" data.txt
1
```

> [!retenir] `wc` affiche **lignes, mots, octets** dans cet ordre (4 lignes, 4 « mots » car aucune ligne ne contient d'espace, 93 octets).

## Idée 3 · grep et ses options

| Option | Effet |
|---|---|
| `-i` | ignore majuscules/minuscules |
| `-v` | garde les lignes qui **ne** contiennent **pas** le motif |
| `-n` | numéro de ligne |
| `-c` | nombre de lignes trouvées |
| `-r` | récursif dans les sous-répertoires |
| `-w` | mot entier |
| `-A n`, `-B n`, `-C n` | n lignes après, avant, autour |

Le motif peut être une **expression régulière** : `grep '^M' f` (lignes qui commencent par M), `grep '18$' f` (lignes qui finissent par 18).

## Idée 4 · find

```etapes find chemin critères
Par nom :: find tp -name "*.txt" → tp/a.txt et tp/gi/b.txt (les guillemets empêchent le shell d'interpréter *).
Par type :: find tp -type d → tp et tp/gi (d dossier, f fichier, l lien).
Par taille :: find /var -size +10M → fichiers de plus de 10 Mo.
Par date :: find . -mtime -2 → modifiés il y a moins de 2 jours.
Agir :: find . -name "*.tmp" -exec rm {} \; supprime chaque fichier trouvé ({} = le fichier, \; termine la commande).
```

> [!attention] La diapo sur `wc` liste `-c` (octets) et `-m` (caractères) : ils diffèrent dès qu'il y a des accents (en UTF-8, « é » = 2 octets mais 1 caractère).

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le module du Pr Toufik : ce qui suit s'appuie sur les diapos et les TP 1 à 3. Attends-toi à écrire, sur papier, la commande qui fait une action donnée, à lire une ligne de ls -l, à convertir des droits en octal, et à enchaîner des filtres sur un petit fichier. Une commande juste à une option près vaut souvent zéro : la précision compte. Question type : sur un fichier donné, écrire la commande qui affiche certaines lignes ou cherche un motif.

```etapes
Afficher :: cat (tout), head -n et tail -n (début et fin), less (page par page)
Chercher dans le contenu :: grep motif fichier, avec -i, -v, -c, -n selon la question
Chercher des fichiers :: find chemin -name "motif"
Compter :: wc -l pour les lignes
```

> [!astuce] Pour afficher la ligne 5 d'un fichier, enchaîne head -n 5 fichier puis tail -n 1. Ce réflexe règle beaucoup de questions « affiche la ligne n ».

> [!attention] Ce qui coûte des points : confondre grep (dans le contenu) et find (des fichiers), et oublier les guillemets autour d'un motif avec *.

## S'exercer

```exercice Exercices types
? Sur data.txt, combien de lignes affiche grep -c ",M," ?
reponse: 1
= Seul Mouradi.

? Combien de lignes affiche « tail -n 3 data.txt » ?
reponse: 3
= Les trois étudiants.

? Combien de lignes affiche « grep -v Nom data.txt » ?
reponse: 3
= Toutes sauf l'en-tête.

? « é » en UTF-8 : combien d'octets compte wc -c (sans le retour à la ligne) ?
reponse: 2
= Un seul caractère pour wc -m.
```

## Flashcards

```cartes
cat / less :: tout afficher / afficher page par page en pouvant remonter.
head -n N :: N premières lignes (10 par défaut).
tail -f :: suit un fichier qui grandit (journaux).
grep -v :: lignes qui ne contiennent pas le motif.
grep -i :: ignore la casse.
wc :: lignes, mots, octets.
find -name :: cherche des fichiers par nom.
find -type d :: seulement les répertoires.
```

## QCM du chapitre

```qcm
? Pour voir un long fichier en pouvant remonter…
- more
+ less
- cat
= less permet b (page précédente).

? Pour suivre un journal en temps réel…
- head -f
+ tail -f
- cat -f
= f = follow.

? grep -v motif f affiche…
- les lignes contenant le motif
+ les lignes sans le motif
- le nombre de lignes
= Inversion.

? wc -l compte…
+ les lignes
- les lettres
- les mots
= l = lines.

? Pour chercher les fichiers .txt dans tp…
- grep "*.txt" tp
+ find tp -name "*.txt"
- ls -R "*.txt"
= find cherche des fichiers.

? L'ordre de sortie de wc est…
- mots, lignes, octets
+ lignes, mots, octets
- octets, mots, lignes
= 4 4 93 data.txt.

? Pour ignorer majuscules et minuscules avec grep…
+ -i
- -c
- -w
= i = ignore case.

? find . -type d liste…
- les fichiers
+ les répertoires
- les liens
= d = directory.

? head sans option affiche…
- 5 lignes
+ 10 lignes
- 20 lignes
= Par défaut.

? grep '^M' f garde les lignes…
+ qui commencent par M
- qui finissent par M
- qui ne contiennent pas M
= ^ = début de ligne.
```
