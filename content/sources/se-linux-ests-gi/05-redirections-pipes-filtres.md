---
id: redirections-pipes-filtres
titre: Redirections, pipes et filtres · > >> 2> 2>&1, |, tee, tr, cut, sort, uniq, paste, join
seance: Diapos 54 à 67 (filtres tr, uniq, cut, sort, paste, join) · TP 2, exercice 1 (redirections et pipes)
importance: 5
---

## Avant de commencer

Il faut savoir afficher et filtrer un fichier avec `cat`, `grep` et `wc` (chapitre 4).

```exercice Vérifie ton prérequis
? Combien de lignes affiche « head -n 3 » sur un fichier de 10 lignes ?
reponse: 3
= Les trois premières.
```

## Comment aborder ce chapitre

> [!astuce] **Pense plomberie.** Chaque commande a un robinet d'entrée (0, stdin) et deux tuyaux de sortie : la sortie normale (1, stdout) et les erreurs (2, stderr). `>` branche un tuyau sur un fichier, `|` branche la sortie d'une commande sur l'entrée de la suivante.

> [!piege] Écrire `commande 2>&1 > fichier` en pensant tout envoyer dans le fichier. L'ordre compte : il faut **`commande > fichier 2>&1`** (d'abord la sortie vers le fichier, puis les erreurs vers « là où va la sortie »).

À la fin, tu sais rediriger sorties et erreurs, enchaîner des filtres et répondre à « quelle commande donne ce résultat ? ».

## Idée 1 · Les redirections

| Écriture | Effet |
|---|---|
| `cmd > f` | sortie standard dans f (f est **écrasé**) |
| `cmd >> f` | sortie ajoutée **à la fin** de f |
| `cmd 2> f` | erreurs dans f |
| `cmd > f 2>&1` | sortie **et** erreurs dans f |
| `cmd < f` | f devient l'entrée de la commande |
| `cmd > /dev/null` | sortie jetée (le « trou noir ») |

```etapes TP 2, exercice 1 (résultats exécutés)
ls > /dev/null :: rien ne s'affiche : la sortie est jetée.
ls ilwehgi > /dev/null :: le message « No such file or directory » s'affiche quand même : c'est une erreur (stderr), pas la sortie.
ls ilwehgi 2> /dev/null :: plus rien : les erreurs sont jetées.
ls ilwehgi Documents > /dev/null 2> output :: le contenu de Documents est jeté, l'erreur va dans output ; cat output affiche « ls: cannot access 'ilwehgi': No such file or directory ».
ls -R / | less :: la très longue liste passe dans le paginateur (q pour quitter).
ls /etc 2>&1 | tee fichier.txt :: tee affiche à l'écran ET écrit dans fichier.txt.
```

> [!attention] Corrections du TP 2 : (1) `cd` seul mène à **ton dossier personnel** (`/home/<toi>`), pas au dossier `/home` ; (2) écris `ls /etc` avec une espace (le sujet imprime « ls/etc ») ; (3) `ls > /dev/tty1` échoue avec « Permission denied » si tu n'es pas root **ou** si tu n'es pas connecté sur la console tty1 : ce n'est pas la commande qui demande root, c'est le droit d'écrire sur ce terminal.

Démonstration de l'ordre de `2>&1` (exécuté) :

```text
$ ls ilwehgi > out.txt 2>&1 ; cat out.txt
ls: cannot access 'ilwehgi': No such file or directory
$ ls ilwehgi 2>&1 > out2.txt
ls: cannot access 'ilwehgi': No such file or directory
```

Dans le second cas, l'erreur s'affiche à l'écran et `out2.txt` reste vide (0 octet).

## Idée 2 · Les pipes

```flux Compter les villes les plus fréquentes
cat villes.txt -> sort (regroupe les doublons) -> uniq -c (compte) -> sort -nr (plus grand d'abord)
```

```text
$ sort villes.txt | uniq -c | sort -nr
      3 rabat
      2 sale
      1 fes
```

## Idée 3 · Les filtres du cours

| Filtre | Rôle | Exemple |
|---|---|---|
| `tr a b` | remplace des caractères | `tr '[:lower:]' '[:upper:]'` → majuscules |
| `tr -d c` | supprime des caractères | `tr -d ' '` → Bonjourlemonde |
| `tr -s c` | réduit les répétitions | `echo "a  b   c" \| tr -s ' '` → a b c |
| `cut -d, -f1,3` | extrait des champs | nom et âge de data.txt |
| `sort -t, -k5nr` | trie (champ 5, numérique, décroissant) | meilleure note d'abord |
| `uniq` | enlève les doublons **consécutifs** | `sort \| uniq` |
| `paste f1 f2` | colle les lignes côte à côte (tabulation) | Sale ↔ Morocco:Rabat |
| `join -t: -1 3 -2 1 f1 f2` | joint sur un champ commun | 5:TOUFIK:FOUAD:Dev Web |

```text
$ cut -d ',' -f 1,3 data.txt
Nom,Age
Mouradi,19
Saadoune,20
Nasri,18
$ sort -t ',' -k5nr data.txt      (fichier sans ligne d'en-tête)
Saadoune,Meriem,20,F,18
Nasri,Youssra,18,F,16
Mouradi,Amine,19,M,15
```

> [!attention] Erreurs des diapos sur les filtres (vérifiées) :
> - `tr` : les options `-u` et `-r` **n'existent pas** dans GNU tr, et `-t` ne « spécifie pas la chaîne de remplacement » : il **tronque** le premier ensemble à la longueur du second. Écris aussi `tr '[a-z]' '[A-Z]'` **entre guillemets**, sinon le shell peut remplacer `[a-z]` par un nom de fichier.
> - `uniq fichier` n'affiche pas « uniquement les lignes uniques » : il fusionne les doublons **voisins**. Les lignes sans doublon s'obtiennent avec `uniq -u`, et `uniq -c` préfixe chaque ligne par son nombre d'occurrences. L'exemple `cat f1 f2 | uniq` ne supprime pas les doublons éloignés : il faut `sort f1 f2 | uniq` (ou `sort -u`).
> - Le résultat du `sort` affiche une ligne « Nom,Age » qui n'existe pas dans le fichier trié ; avec une ligne d'en-tête dans le fichier, elle serait triée avec les autres (en dernier avec `-k5nr`).
> - Le résultat de `paste` est écrit en minuscules (« maroc:rabat ») alors que le fichier contient « Morocco:Rabat » : paste ne modifie pas le texte.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le module du Pr Toufik : ce qui suit s'appuie sur les diapos et les TP 1 à 3. Attends-toi à écrire, sur papier, la commande qui fait une action donnée, à lire une ligne de ls -l, à convertir des droits en octal, et à enchaîner des filtres sur un petit fichier. Une commande juste à une option près vaut souvent zéro : la précision compte. Exercice type : enchaîner des filtres sur un fichier (cut, sort, uniq, tr, wc) et rediriger la sortie ou les erreurs.

```etapes
Rediriger la sortie :: > écrase, >> ajoute
Rediriger les erreurs :: 2> fichier, ou > fichier 2>&1 pour tout envoyer au même endroit
Pipe :: la sortie d'une commande devient l'entrée de la suivante
Filtres :: cut -d -f pour une colonne, sort, uniq après sort, tr pour remplacer des caractères
```

> [!astuce] Construis un pipe étape par étape : écris la première commande, imagine sa sortie, puis ajoute le filtre suivant. Une chaîne de quatre commandes se lit alors sans erreur.

> [!attention] Ce qui coûte des points : uniq sans sort (il n'enlève que les doublons consécutifs), et 2>&1 placé avant la redirection de la sortie.

## S'exercer

```exercice Exercices types
? « echo un > f ; echo deux >> f » : combien de lignes dans f ?
reponse: 2
= >> ajoute à la fin.

? « echo un > f ; echo deux > f » : combien de lignes dans f ?
reponse: 1
= > écrase : seulement « deux ».

? Numéro du descripteur de la sortie d'erreur ?
reponse: 2
= 0 entrée, 1 sortie, 2 erreurs.

? villes : rabat, sale, rabat, fes, sale, rabat. Combien de lignes affiche « uniq villes.txt » (sans tri) ?
reponse: 6
= Aucun doublon n'est voisin : rien n'est fusionné.

? Même fichier : combien de lignes affiche « sort villes.txt | uniq » ?
reponse: 3
= fes, rabat, sale.
```

## Flashcards

```cartes
> / >> :: écrase / ajoute à la fin.
2> :: redirige les erreurs.
cmd > f 2>&1 :: sortie et erreurs dans f (l'ordre compte).
/dev/null :: poubelle, tout ce qui y est écrit disparaît.
| (pipe) :: la sortie d'une commande devient l'entrée de la suivante.
tee :: affiche et écrit dans un fichier en même temps.
uniq :: fusionne seulement les doublons consécutifs → trier d'abord.
cut -d, -f1,3 :: champs 1 et 3, séparateur virgule.
sort -t, -k5nr :: trie sur le champ 5, numérique, décroissant.
```

## QCM du chapitre

```qcm
? Pour ajouter une ligne à la fin d'un fichier sans l'écraser…
- >
+ >>
- 2>
= Double chevron.

? stderr correspond au descripteur…
- 0
- 1
+ 2
= Sortie d'erreur.

? Pour envoyer sortie et erreurs dans f…
+ cmd > f 2>&1
- cmd 2>&1 > f
- cmd | f
= L'ordre compte.

? « ls inexistant > /dev/null » affiche…
- rien
+ le message d'erreur
- la liste du dossier
= Seule stdout est jetée.

? tee sert à…
- trier les lignes d'un fichier
+ écrire dans un fichier tout en affichant
- compter les lignes d'un fichier
= Comme un T de plomberie.

? Pour mettre un texte en majuscules…
+ tr '[:lower:]' '[:upper:]'
- cut -d ' ' -f upper
- sort -u --upper
= Ou tr 'a-z' 'A-Z'.

? uniq supprime…
- tous les doublons du fichier
+ les doublons consécutifs
- les lignes vides
= Trier d'abord.

? cut -d ',' -f 1,3 data.txt affiche…
+ les champs 1 et 3
- les lignes 1 à 3
- les 3 premiers caractères
= -f = fields.

? sort -n trie…
- par ordre alphabétique
+ par ordre numérique
- au hasard
= -r pour inverser.

? join a besoin que les fichiers soient…
- de même taille
+ triés sur le champ commun
- en majuscules
= Condition rappelée par le cours.
```
