---
id: navigation-fichiers
titre: Naviguer et gérer les fichiers · pwd, cd, ls, mkdir, rmdir, touch, cp, mv, rm, chemins
seance: Diapos 10 à 34 (pwd, cd, ls, basename, dirname, mkdir, rmdir, mv, cp, rm, touch) · TP 1 complet · TP 3, exercices 1 et 2
importance: 5
---

## Avant de commencer

Il faut savoir que l'arborescence part de la racine `/` et que chaque utilisateur a un dossier personnel dans `/home`.

```exercice Vérifie ton prérequis
? Combien de « / » dans le chemin /home/toufik/Documents ?
reponse: 3
= Un pour la racine, puis un entre chaque répertoire.
```

## Comment aborder ce chapitre

> [!astuce] **Tu es toujours « quelque part ».** Le shell a un répertoire courant, comme un explorateur de fichiers ouvert sur un dossier. `pwd` dit où tu es, `cd` te déplace, `ls` montre ce qu'il y a autour. Avant toute commande qui crée ou supprime, regarde où tu es.

> [!piege] Utiliser `rmdir` sur un répertoire qui contient encore quelque chose : la commande **échoue**. Il faut vider le répertoire d'abord, ou utiliser `rm -r` (avec prudence : pas de corbeille sous Linux).

À la fin, tu refais le TP 1 sans aide et tu sais distinguer chemin absolu et chemin relatif.

## Idée 1 · Chemins absolus et relatifs

- **Absolu** : commence par `/`, part de la racine (`/home/toufik/gi`).
- **Relatif** : part du répertoire courant (`gi`, `../sir`).
- `.` = répertoire courant ; `..` = répertoire parent ; `~` = ton dossier personnel.

```etapes Où suis-je ? (départ : /home/toufik/Documents)
cd .. :: on monte d'un niveau : /home/toufik.
cd gi :: chemin relatif : /home/toufik/gi.
cd ../sir :: on remonte puis on redescend : /home/toufik/sir.
cd / :: la racine.
cd (seul) ou cd ~ :: retour au dossier personnel /home/toufik.
```

On peut vérifier ces calculs de chemins avec Python (même logique que le shell) :

```python
import posixpath as p
courant = "/home/toufik/Documents"
for cible in ["..", "../gi", "../../..", "../sir/./td"]:
    print(cible, "->", p.normpath(p.join(courant, cible)))
print(p.basename("/home/toufik/est"), p.dirname("/home/toufik/est"))
```

```sortie
.. -> /home/toufik
../gi -> /home/toufik/gi
../../.. -> /
../sir/./td -> /home/toufik/sir/td
est /home/toufik
```

La dernière ligne correspond aux commandes `basename /home/toufik/est` (affiche `est`) et `dirname /home/toufik/est` (affiche `/home/toufik`).

## Idée 2 · Les commandes de base

| Commande | Rôle | Exemple |
|---|---|---|
| `pwd` | afficher le chemin absolu du répertoire courant | `/home/toufik` |
| `cd rep` | changer de répertoire | `cd /tmp`, `cd ..`, `cd ~` |
| `ls` | lister | `ls -l` (détails), `-a` (cachés), `-h` (tailles lisibles), `-i` (inodes), `-R` (récursif) |
| `mkdir rep` | créer un répertoire | `mkdir -p travail/2024/projets` crée aussi les parents |
| `rmdir rep` | supprimer un répertoire **vide** | `rmdir projet1` |
| `touch f` | créer un fichier vide ou mettre à jour sa date | `touch fichier.txt` |
| `cp src dest` | copier | `cp -r dossier sauvegarde` pour un répertoire |
| `mv src dest` | déplacer **ou** renommer | `mv file1.txt file2.txt` |
| `rm f` | supprimer | `rm -r dossier`, `-f` sans confirmation |

> [!attention] La diapo sur `touch -t 202201011200.00 fichier.txt` annonce « 1er janvier **2023** à 12 h 00 ». Le format est `AAAAMMJJhhmm.ss` : c'est le **1er janvier 2022** à 12 h 00 (vérifié en exécutant la commande).

> [!retenir] `cp` et `mv` **écrasent** la destination sans demander si elle existe déjà. Ajoute `-i` pour être prévenu.

## Idée 3 · Corrigé du TP 1

```etapes TP 1 · enchaînement complet
Explorer :: pwd affiche /home/<toi> ; ls liste ; ls -l détaille ; ls -a montre aussi les fichiers cachés (qui commencent par un point).
Naviguer :: cd /tmp puis pwd → /tmp ; cd ~ → retour au dossier personnel ; cd .. → on monte d'un niveau.
Manipuler :: mkdir projet1 ; cd projet1 ; touch fichier.txt ; ls → fichier.txt.
Enchaîner :: mkdir -p travail/2024/projets crée les trois niveaux d'un coup ; cd travail/2024 ; ls -l montre le dossier projets (ligne commençant par d).
Nettoyer :: dans projet1 : rm fichier.txt ; puis dans le dossier personnel : rmdir projet1 (il est vide, ça marche).
```

> [!attention] Dans le TP 1, l'exercice 4 est fait **depuis** projet1 (on y est encore après l'exercice 3) : `travail` est donc créé dans projet1, et l'exercice 5 `rmdir projet1` échouera (« Directory not empty »). Pour que tout marche, fais `cd ~` avant l'exercice 4, ou supprime `travail` avec `rm -r travail` avant le `rmdir`.

## Idée 4 · Fichiers cachés et copie (TP 3, exercice 2)

```bash
mkdir nouveauRep ancienRep
touch nouveauRep/.fichiercache ancienRep/fichier
cd ancienRep
cp -a ../nouveauRep/* .      # échoue : * ne voit pas les fichiers cachés
cp -a ../nouveauRep/. .      # copie tout le contenu, cachés compris
ls -a
```

Résultat (exécuté) :

```text
cp: cannot stat '../nouveauRep/*': No such file or directory
.
..
.fichiercache
fichier
```

> [!piege] Le joker `*` ne capture **pas** les fichiers qui commencent par un point. Pour copier « tout le contenu » d'un dossier, on copie `dossier/.` (le dossier lui-même, son contenu y compris caché). `cp -a` copie récursivement en gardant droits et dates.

Dans le TP 3, exercice 1 : `cd /` puis `touch file2` donne « Permission denied » (un utilisateur normal n'écrit pas à la racine), alors que `cd /tmp` puis `touch file2` fonctionne. `$USER` est une **variable d'environnement** qui contient ton nom d'utilisateur : `mkdir /home/$USER/repert2` crée repert2 dans ton dossier personnel.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le module du Pr Toufik : ce qui suit s'appuie sur les diapos et les TP 1 à 3. Attends-toi à écrire, sur papier, la commande qui fait une action donnée, à lire une ligne de ls -l, à convertir des droits en octal, et à enchaîner des filtres sur un petit fichier. Une commande juste à une option près vaut souvent zéro : la précision compte. Exercice type du TP 1 : créer une arborescence donnée, s'y déplacer et y copier ou déplacer des fichiers, avec des chemins absolus et relatifs.

```etapes
Où suis-je :: pwd
Créer :: mkdir -p pour plusieurs niveaux d'un coup
Se déplacer :: cd avec un chemin absolu (commence par /) ou relatif (.. pour remonter)
Copier, déplacer, supprimer :: cp, mv, rm, avec -r pour un répertoire
```

> [!astuce] Dessine l'arborescence en arbre avant d'écrire les commandes, et note à chaque ligne le répertoire courant. La plupart des erreurs de chemin relatif viennent d'un cd oublié.

> [!attention] Ce qui coûte des points : rmdir sur un répertoire non vide, et oublier que le joker * ne prend pas les fichiers cachés.

## S'exercer

```exercice Exercices types
? Depuis /home/toufik/gi, combien de « cd .. » pour arriver à la racine ?
reponse: 3
= gi → toufik → home → /.

? mkdir -p a/b/c crée combien de répertoires (s'ils n'existent pas) ?
reponse: 3
= Les parents sont créés.

? Après « mkdir r ; touch r/f », combien de commandes rmdir r faut-il pour supprimer r sans rm ? (0 si impossible)
reponse: 0
= rmdir refuse un dossier non vide : il faut d'abord rm r/f.

? Combien d'entrées affiche « ls -a » dans un dossier vide ?
reponse: 2
= . (le dossier lui-même) et .. (le parent).
```

## Flashcards

```cartes
pwd :: affiche le chemin absolu du répertoire courant.
cd .. / cd ~ :: monter d'un niveau / retour au dossier personnel.
Chemin absolu :: commence par /.
mkdir -p :: crée aussi les répertoires parents.
rmdir :: supprime seulement un répertoire vide.
mv :: déplace ou renomme.
cp -r (ou -a) :: copie un répertoire récursivement.
Fichier caché :: nom qui commence par un point ; ls -a pour le voir.
touch -t AAAAMMJJhhmm.ss :: fixe la date de modification.
```

## QCM du chapitre

```qcm
? Pour afficher le répertoire courant, on tape…
+ pwd
- cd
- ls -l
= Print working directory.

? « cd .. » depuis /home/toufik/Documents mène à…
- /home
+ /home/toufik
- /
= Le parent.

? Pour voir les fichiers cachés, on utilise…
- ls -l
+ ls -a
- ls -h
= a = all.

? Pour renommer f1.txt en f2.txt…
- cp f1.txt f2.txt
+ mv f1.txt f2.txt
- rn f1.txt f2.txt
= mv renomme.

? rmdir sur un répertoire non vide…
- supprime tout
+ échoue
- supprime seulement les fichiers
= Il faut rm -r.

? Pour copier un répertoire et son contenu…
- cp rep dest
+ cp -r rep dest
- mv -r rep dest
= -r = récursif.

? touch -t 202201011200.00 f fixe la date au…
- 1er janvier 2023
+ 1er janvier 2022
- 12 janvier 2020
= Format AAAAMMJJhhmm.ss.

? basename /home/toufik/est affiche…
+ est
- /home/toufik
- toufik
= Le dernier élément.

? cp -a ../rep/* . copie…
- aussi les fichiers cachés
+ seulement les fichiers non cachés
- rien jamais
= * ignore les noms en point.

? Un chemin relatif…
- commence par /
+ part du répertoire courant
- part de /home
= Absolu = depuis la racine.
```
