---
id: vi-historique-archives
titre: vi, historique et archives · modes de vim, history et !n, tar, gzip
seance: TP 2, exercices 2 et 3 (history, vi) · TP 3, exercice 4 (tar, gzip)
importance: 4
---

## Avant de commencer

Il faut savoir créer des fichiers et des répertoires (chapitre 2) et utiliser un pipe (chapitre 5).

```exercice Vérifie ton prérequis
? Dans « history | grep cat », combien de commandes sont enchaînées ?
reponse: 2
= history puis grep, reliées par le pipe.
```

## Comment aborder ce chapitre

> [!astuce] **vi a deux visages.** En mode **commande** (au démarrage), chaque touche est un ordre : `dd` supprime une ligne, `u` annule. En mode **insertion** (touche `i`), tu tapes du texte. `Échap` te ramène toujours en mode commande. Si vi « fait n'importe quoi », c'est que tu tapes du texte en mode commande.

> [!piege] Croire que `tar` compresse. `tar` **regroupe** plusieurs fichiers en un seul (archive) ; c'est `gzip` (ou l'option `z` de tar) qui **compresse**.

À la fin, tu édites un fichier avec vi, tu réutilises une ancienne commande et tu crées puis extrais une archive.

> [!attention] Ces notions viennent des TP : les diapos fournies ne parlent ni de vi, ni de history, ni de tar.

## Idée 1 · vi / vim

| Touche (mode commande) | Effet |
|---|---|
| `i` / `o` | insérer avant le curseur / ouvrir une ligne en dessous |
| `Échap` | revenir en mode commande |
| `:w` / `:q` / `:wq` / `:q!` | enregistrer / quitter / les deux / quitter sans enregistrer |
| `:3` | aller à la ligne 3 |
| `dd` | supprimer la ligne |
| `u` | annuler la dernière modification |
| `:%s/ox/OX/g` | remplacer ox par OX dans tout le fichier |

```etapes TP 2, exercice 3 (exécuté dans vim)
Saisie :: vim ~/testfile, i, puis cow, sheep, ox, chicken, snake, fish, oxygen ; Échap ; :w.
:3 puis dd dd :: on supprime « ox » puis « chicken » (qui est remonté en ligne 3).
u :: annule seulement la **dernière** suppression : « chicken » revient, « ox » reste supprimé.
o + tree farm :: ouvre une ligne sous « chicken » et y écrit « tree farm » ; Échap.
:%s/ox/OX/g puis :wq :: seul « oxygen » contient encore « ox » : il devient « OXygen ».
```

Fichier final (vérifié avec vim) :

```text
cow
sheep
chicken
tree farm
snake
fish
OXygen
```

## Idée 2 · L'historique

| Commande | Effet |
|---|---|
| `history` | liste numérotée des commandes tapées |
| `history \| grep cat` | seulement celles qui contiennent cat |
| `!42` | relance la commande numéro 42 |
| `!!` | relance la dernière commande |
| `history -c` | efface l'historique **en mémoire** |

> [!retenir] L'historique est gardé en mémoire pendant la session et écrit dans `~/.bash_history` à la **fermeture** du terminal. C'est pourquoi un deuxième terminal ne voit pas tout de suite les commandes du premier, et pourquoi `history -c` ne vide pas `.bash_history` (TP 2, exercice 2).

## Idée 3 · tar et gzip (TP 3, exercice 4)

| Lettre de tar | Sens |
|---|---|
| `c` | créer une archive |
| `x` | extraire |
| `t` | lister le contenu |
| `v` | afficher les fichiers traités |
| `f` | le nom de l'archive suit |
| `z` | compresser / décompresser avec gzip |
| `-C rep` | extraire dans le répertoire rep |

```etapes Enchaînement du TP (exécuté)
Créer :: tar -cvf repert1.tar /home/$USER/repert1 → message « Removing leading '/' from member names » : tar enregistre home/<toi>/repert1/… sans le / initial.
Vérifier :: file repert1.tar → « POSIX tar archive (GNU) ».
Compresser :: gzip repert1.tar → repert1.tar.gz (l'ancien .tar disparaît).
Lister :: tar tvf repert1.tar.gz fonctionne directement : GNU tar reconnaît le gzip tout seul.
Extraire un fichier :: tar xvf repert1.tar.gz home/$USER/repert1/f1 recrée home/<toi>/repert1/f1 **dans le répertoire courant**.
Décompresser :: gunzip repert1.tar.gz → repert1.tar.
Extraire ailleurs :: tar xvf repert1.tar -C /tmp home/$USER/repert1/f1.
```

> [!attention] Le TP dit que la dernière commande « extrait le fichier f1 dans le répertoire /tmp ». En réalité, f1 arrive dans **/tmp/home/<toi>/repert1/f1** (vérifié) : tar recrée le chemin enregistré. Pour obtenir directement /tmp/f1, ajoute `--strip-components=3`.

Une seule commande pour archiver et compresser : `tar -czvf repert1.tar.gz repert1` ; pour extraire : `tar -xzvf repert1.tar.gz`.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le module du Pr Toufik : ce qui suit s'appuie sur les diapos et les TP 1 à 3. Attends-toi à écrire, sur papier, la commande qui fait une action donnée, à lire une ligne de ls -l, à convertir des droits en octal, et à enchaîner des filtres sur un petit fichier. Une commande juste à une option près vaut souvent zéro : la précision compte. Questions probables : les modes de vi et leurs touches, rappeler une commande avec l'historique, créer et extraire une archive.

```etapes
vi :: i pour insérer, Échap pour revenir au mode commande, :wq pour enregistrer et quitter
Historique :: history, puis !n pour relancer la commande numéro n
Archiver :: tar -cvf archive.tar dossier
Compresser :: tar -czvf archive.tar.gz dossier ; extraire avec -xzvf
```

> [!astuce] Pour tar, retiens c = créer, x = extraire, z = gzip, v = afficher, f = nom du fichier. L'option f se met toujours en dernier, juste avant le nom.

> [!attention] Ce qui coûte des points : croire que tar compresse seul, et oublier le mode commande de vi avant :wq.

## S'exercer

```exercice Exercices types
? Après le TP vi, combien de lignes contient testfile ?
reponse: 7
= 7 mots tapés − ox + tree farm.

? Dans la commande « tar -cvf a.tar rep », combien de lettres d'option ?
reponse: 3
= c, v, f.

? Pour relancer la commande numéro 15 de l'historique, on tape « ! » suivi de quel nombre ?
reponse: 15
= !15.

? Une archive contient home/ali/repert1/f1. Combien de composantes faut-il retirer avec --strip-components pour obtenir f1 seul ?
reponse: 3
= home, ali, repert1.
```

## Flashcards

```cartes
i / Échap :: passer en insertion / revenir en mode commande.
:wq / :q! :: enregistrer et quitter / quitter sans enregistrer.
dd / u :: supprimer la ligne / annuler la dernière modification.
:%s/a/b/g :: remplacer a par b partout.
!n :: relance la commande n de l'historique.
history -c :: vide l'historique en mémoire, pas ~/.bash_history.
tar -cvf / -xvf / -tvf :: créer / extraire / lister.
tar z ou gzip :: compression (tar seul ne compresse pas).
tar -C rep :: extraire dans rep (le chemin enregistré est recréé).
```

## QCM du chapitre

```qcm
? Pour passer en mode insertion dans vi…
+ i
- :i
- Échap
= Échap fait l'inverse.

? Pour quitter vi en enregistrant…
- :q!
+ :wq
- :x!
= w = write, q = quit.

? Dans vi, u…
- supprime une ligne
+ annule la dernière modification
- passe en majuscules
= undo.

? tar seul…
- compresse les fichiers
+ regroupe les fichiers en une archive
- chiffre les fichiers
= gzip compresse.

? Pour lister le contenu d'une archive sans l'extraire…
- tar xvf
+ tar tvf
- tar cvf
= t = table of contents.

? gzip repert1.tar produit…
+ repert1.tar.gz
- repert1.zip
- repert1.gz.tar
= L'original est remplacé.

? history -c efface…
- le fichier ~/.bash_history
+ l'historique en mémoire de la session
- le fichier et la mémoire
= Le fichier reste.

? Un deuxième terminal ne voit pas les commandes du premier car…
+ l'historique est écrit à la fermeture du terminal
- history est désactivé
- les terminaux n'ont pas d'historique
= ~/.bash_history n'est pas encore à jour.

? Après u, puis o dans vi, on est en mode…
- commande
+ insertion
- remplacement
= o ouvre une ligne et passe en insertion.

? tar xvf a.tar -C /tmp home/ali/f1 crée…
- /tmp/f1
+ /tmp/home/ali/f1
- /home/ali/f1
= Le chemin enregistré est recréé.
```
