---
id: tp-examen-blanc
titre: Révision et examen blanc · commandes, droits, liens, redirections et filtres sur un fichier
seance: Synthèse des diapos du Pr Toufik et des TP 1 à 3 (aucun sujet d'examen fourni)
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 6.

```exercice Vérifie ton prérequis
? Valeur octale de rwxr-x--- ?
reponse: 750
= 7, 5, 0.
```

## Comment aborder ce chapitre

> [!astuce] **Une question, une commande, un résultat.** À l'écrit, on te demande souvent « quelle commande permet de… » ou « qu'affiche cette commande ? ». Réponds avec la commande exacte (options comprises), puis justifie en une phrase.

> [!piege] Oublier les guillemets autour d'un motif contenant `*`, `[` ou une espace (`find . -name "*.txt"`, `tr '[a-z]' '[A-Z]'`) : sans eux, le shell transforme le motif avant que la commande ne le voie.

À la fin, tu as traité un sujet type complet.

> [!attention] Aucun sujet d'examen de Linux n'a été fourni : cet examen blanc est construit à partir des diapos et des TP ; le barème est indicatif.

## Idée 1 · Fiche express

| Besoin | Commande |
|---|---|
| où suis-je ? | `pwd` |
| créer une arborescence | `mkdir -p a/b/c` |
| supprimer un dossier non vide | `rm -r dossier` |
| droits 640 | `chmod 640 f` ou `chmod u=rw,g=r,o= f` |
| lien symbolique | `ln -s cible nom` |
| lignes contenant « GI » | `grep GI f` |
| combien de lignes | `wc -l f` |
| fichiers .c sous ~ | `find ~ -name "*.c"` |
| erreurs dans un fichier | `cmd 2> erreurs.txt` |
| tout dans un fichier | `cmd > f 2>&1` |
| archive compressée | `tar -czvf a.tar.gz dossier` |

## Idée 2 · Examen blanc (sur 20)

**Exercice 1 · Cours (5 pts).**
1. Donner le rôle de `/etc`, `/var` et `/tmp`.
2. Différence entre lien physique et lien symbolique (deux critères).
3. Différence entre `>` et `>>`.

**Exercice 2 · Droits (4 pts).** `ls -l` affiche `-rwxr-x--x 1 ali gi 2048 projet.sh`.
1. Type du fichier, propriétaire, groupe.
2. Droits en octal.
3. Commande pour retirer l'exécution aux « autres », puis valeur octale obtenue.

**Exercice 3 · Filtres (7 pts).** Fichier `notes.csv` :

```text
Alami,GI,14
Bennani,SIR,11
Chraibi,GI,17
Dahbi,GI,9
Elfassi,SIR,15
Filali,GI,12
```

Donner le résultat de : (a) `grep -c GI notes.csv` ; (b) `sort -t, -k3nr notes.csv | head -n 2 | cut -d, -f1` ; (c) `cut -d, -f2 notes.csv | sort | uniq -c`. (d) Écrire la commande qui affiche la plus petite note des GI.

**Exercice 4 · Pratique (4 pts).** Écrire les commandes pour : créer `~/tp/linux/td1`, y créer un fichier vide `rapport.txt`, le copier en `rapport.bak`, puis archiver et compresser `~/tp` dans `tp.tar.gz`.

## Idée 3 · Corrigé

```etapes Exercice 1
Répertoires :: /etc configuration ; /var données qui changent (journaux /var/log) ; /tmp fichiers temporaires.
Liens :: physique = même inode, survit à la suppression de l'original, pas de répertoire ; symbolique = inode propre, contient un chemin, cassé si la cible disparaît, peut viser un répertoire.
Redirections :: > écrase le fichier ; >> ajoute à la fin.
```

```etapes Exercice 2
Lecture :: « - » fichier régulier ; propriétaire ali ; groupe gi.
Octal :: rwx = 7, r-x = 5, --x = 1 → 751.
Retirer :: chmod o-x projet.sh → -rwxr-x--- = 750.
```

Résultats de l'exercice 3 (exécutés) :

```text
$ grep -c GI notes.csv
4
$ sort -t, -k3nr notes.csv | head -n 2 | cut -d, -f1
Chraibi
Elfassi
$ cut -d, -f2 notes.csv | sort | uniq -c
      4 GI
      2 SIR
$ grep GI notes.csv | cut -d, -f3 | sort -n | head -n 1
9
```

```etapes Exercice 4
Créer :: mkdir -p ~/tp/linux/td1
Fichier :: touch ~/tp/linux/td1/rapport.txt
Copier :: cp ~/tp/linux/td1/rapport.txt ~/tp/linux/td1/rapport.bak
Archiver :: cd ~ puis tar -czvf tp.tar.gz tp
```

> [!retenir] Dans (b), `sort -t, -k3nr` trie sur le 3e champ (la note) en numérique décroissant : 17 (Chraibi), 15 (Elfassi), 14… ; `head -n 2` garde les deux premiers ; `cut -d, -f1` garde le nom.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le module du Pr Toufik : ce qui suit s'appuie sur les diapos et les TP 1 à 3. Attends-toi à écrire, sur papier, la commande qui fait une action donnée, à lire une ligne de ls -l, à convertir des droits en octal, et à enchaîner des filtres sur un petit fichier. Une commande juste à une option près vaut souvent zéro : la précision compte. Refais l'examen blanc sur papier, puis teste chacune de tes commandes dans un terminal.

```etapes
Commandes :: une ligne par question, avec toutes les options
Droits :: écrire l'octal et la forme rwx
Filtres :: construire chaque pipe étape par étape
Vérifier :: taper tes réponses dans un terminal après l'entraînement
```

> [!astuce] Tester tes réponses dans un vrai terminal transforme chaque erreur en souvenir : tu ne referas pas la même le jour de l'examen.

> [!attention] Ce qui coûte des points : une option oubliée ou inventée, et des motifs sans guillemets.

## S'exercer

```exercice Exercices types
? notes.csv : combien de lignes affiche « grep SIR notes.csv | wc -l » ?
reponse: 2
= Bennani et Elfassi.

? Valeur octale de -rwxr-x--x ?
reponse: 751
= 7, 5, 1.

? notes.csv : quelle est la meilleure note ?
reponse: 17
= sort -t, -k3nr | head -n 1.

? notes.csv : combien de lignes affiche « cut -d, -f2 notes.csv | sort -u » ?
reponse: 2
= GI et SIR.
```

## Flashcards

```cartes
Plus petite note des GI :: grep GI f | cut -d, -f3 | sort -n | head -n 1.
Compter par catégorie :: cut … | sort | uniq -c.
chmod o-x :: retire l'exécution aux autres.
Archiver et compresser :: tar -czvf a.tar.gz dossier.
Lien physique vs symbolique :: même inode / chemin vers la cible.
```

## QCM du chapitre

```qcm
? grep -c GI notes.csv affiche…
- 2
+ 4
- 6
= Quatre lignes contiennent GI.

? Le meilleur étudiant d'après sort -t, -k3nr est…
+ Chraibi
- Alami
- Elfassi
= 17.

? -rwxr-x--x vaut en octal…
- 755
+ 751
- 711
= 7, 5, 1.

? Pour créer ~/tp/linux/td1 d'un coup…
- mkdir ~/tp/linux/td1
+ mkdir -p ~/tp/linux/td1
- touch -p ~/tp/linux/td1
= -p crée les parents.

? cut -d, -f2 notes.csv | sort | uniq -c affiche pour SIR…
+ 2
- 4
- 1
= Bennani et Elfassi.

? Pour rediriger seulement les erreurs vers erreurs.txt…
- cmd > erreurs.txt
+ cmd 2> erreurs.txt
- cmd | erreurs.txt
= 2 = stderr.

? Pour archiver et compresser tp…
+ tar -czvf tp.tar.gz tp
- gzip -r tp.tar tp
- tar -xzvf tp.tar.gz tp
= c = créer, z = gzip.

? Le répertoire des journaux système est…
- /etc/log
+ /var/log
- /tmp/log
= /var = données variables.

? Pour copier rapport.txt en rapport.bak…
- mv rapport.txt rapport.bak
+ cp rapport.txt rapport.bak
- ln rapport.txt rapport.bak
= mv déplacerait, ln créerait un lien.

? Sans guillemets, find . -name *.txt risque…
+ d'être transformé par le shell avant find
- de supprimer les fichiers trouvés par find
- de lancer la recherche à partir de /
= Le shell remplace *.txt.
```
