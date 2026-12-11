---
id: droits-liens-utilisateurs
titre: Droits, liens et utilisateurs · ls -l, rwx, chmod en octal, chown, chgrp, ln, adduser
seance: Diapos 18 à 20 et 26 à 28 (ls -ail, permissions, types, ln) et 35 à 43 (adduser, addgroup, chmod, chown, chgrp) · TP 3, exercice 3
importance: 5
---

## Avant de commencer

Il faut savoir lister un répertoire avec `ls -l` (chapitre 2) et compter en binaire sur 3 bits (4, 2, 1).

```exercice Vérifie ton prérequis
? Combien vaut 4 + 2 + 1 ?
reponse: 7
= C'est le chiffre octal de rwx.
```

## Comment aborder ce chapitre

> [!astuce] **Trois questions, trois personnes.** Pour chaque fichier, Linux se demande : **qui** (propriétaire u, groupe g, autres o) a le droit de **quoi** (lire r, écrire w, exécuter x) ? Chaque trio rwx devient un chiffre : r = 4, w = 2, x = 1.

> [!piege] Penser qu'un lien physique est une « copie » ou un « raccourci ». C'est **un deuxième nom** pour le même contenu (même inode). Supprimer le nom d'origine ne supprime pas le contenu tant qu'il reste un nom.

À la fin, tu lis une ligne de `ls -l`, tu convertis des droits en octal et tu expliques la différence entre lien physique et symbolique.

## Idée 1 · Lire une ligne de ls -ail

```text
95435 -rw-r--r-- 1 toufik toufik    0 Mar 22 09:58 data.txt
95433 drwxr-xr-x 2 toufik toufik 4096 Mar 22 10:00 gi
```

```grille -rw-r--r-- décomposé
#cols: type u g o
#rows: lettres chiffre
~- *rw- !r-- r--
fichier *6 !4 4
```

u = propriétaire, g = groupe, o = autres. Les colonnes de ls -ail : inode, type et droits, **nombre de liens**, propriétaire, groupe, taille, date, nom.

| Type | Signification |
|---|---|
| `-` | fichier régulier |
| `d` | répertoire |
| `l` | lien symbolique |
| `b` / `c` | périphérique bloc / caractère (dans `/dev`) |
| `s` / `p` | socket / tube nommé (communication entre processus) |

## Idée 2 · chmod en octal et en lettres

```python
import stat
for m in (0o755, 0o644, 0o700, 0o640, 0o777):
    print(oct(m)[2:], stat.filemode(stat.S_IFREG | m))
```

```sortie
755 -rwxr-xr-x
644 -rw-r--r--
700 -rwx------
640 -rw-r-----
777 -rwxrwxrwx
```

```etapes Convertir rwxr-x--- en octal
Découper :: rwx | r-x | ---.
Additionner :: rwx = 4 + 2 + 1 = 7 ; r-x = 4 + 1 = 5 ; --- = 0.
Résultat :: chmod 750 fichier : tout pour le propriétaire, lire et exécuter pour le groupe, rien pour les autres.
```

En lettres : `chmod u+rwx f` (ajoute tout au propriétaire), `chmod go-rwx f` (retire tout au groupe et aux autres), `chmod a+r f` (lecture pour tous). Option `-R` : récursif.

> [!retenir] Sur un **répertoire** : r = lister son contenu, w = créer ou supprimer dedans, x = pouvoir y entrer (`cd`).

## Idée 3 · Propriétaires et utilisateurs

| Commande | Rôle |
|---|---|
| `chown user f` | change le propriétaire (`chown user:groupe f` change les deux) |
| `chgrp groupe f` | change le groupe (`-R` récursif) |
| `adduser toto` | crée l'utilisateur toto et son dossier `/home/toto` |
| `addgroup ests` | crée un groupe (`addgroup --gid 1500 ests` avec un GID choisi) |
| `adduser toufik developpeurs` | ajoute toufik au groupe developpeurs |
| `groups toufik` | liste les groupes de toufik |

> [!attention] La diapo dit que `chown user dossier/` change le propriétaire du dossier « et de tous ses fichiers et sous-dossiers ». **Faux** sans option : il faut `chown -R user dossier/`. Les diapos montrent aussi la syntaxe Alpine Linux ; sur Ubuntu/Debian `adduser user groupe` marche aussi, et ailleurs on utilise `usermod -aG groupe user`. Ces commandes demandent les droits root (`sudo`). Après l'ajout à un groupe, il faut se **reconnecter**.

## Idée 4 · Lien physique contre lien symbolique (TP 3, exercice 3)

```bash
echo bonjour > fichier1
ln fichier1 lien1          # lien physique
ln -s fichier1 liensymb1   # lien symbolique
ls -li
rm fichier1
cat liensymb1
cat lien1
ln lien1 fichier1          # on recrée le nom fichier1
cat liensymb1
```

Résultat (exécuté, numéros d'inode simplifiés) :

```text
713381 -rw-r--r-- 2 ... fichier1
713381 -rw-r--r-- 2 ... lien1
713382 lrwxrwxrwx 1 ... liensymb1 -> fichier1
cat: liensymb1: No such file or directory
bonjour
bonjour
```

```etapes Ce qu'il faut remarquer
Même inode :: fichier1 et lien1 ont le même numéro (713381) et un compteur de liens à 2 : ce sont deux noms du même contenu.
Inode propre :: liensymb1 a son propre inode ; il contient seulement le **chemin** « fichier1 ».
Après rm fichier1 :: le contenu existe toujours (compteur à 1, via lien1) ; le symbolique est « cassé » car le nom qu'il vise n'existe plus.
Rétablir :: ln lien1 fichier1 recrée le nom : le lien symbolique refonctionne.
```

> [!attention] La diapo 27 dit qu'à la suppression de l'original « tous les liens physiques sont rompus ». C'est **faux**, et la diapo 28 dit d'ailleurs le contraire : le lien physique **continue de fonctionner**. Autres différences : un lien physique ne peut pas viser un répertoire ni un autre système de fichiers ; un lien symbolique le peut. Dans le TP, le fichier s'appelle « fiche1 » puis « fichier1 » : c'est le même.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le module du Pr Toufik : ce qui suit s'appuie sur les diapos et les TP 1 à 3. Attends-toi à écrire, sur papier, la commande qui fait une action donnée, à lire une ligne de ls -l, à convertir des droits en octal, et à enchaîner des filtres sur un petit fichier. Une commande juste à une option près vaut souvent zéro : la précision compte. Questions types : lire une ligne de ls -l, écrire un chmod en octal, distinguer lien physique et lien symbolique.

```etapes
Lire ls -l :: type, droits (propriétaire, groupe, autres), nombre de liens, propriétaire, groupe, taille, date, nom
Octal :: r = 4, w = 2, x = 1, à additionner par groupe de trois
chmod :: chmod 750 fichier donne rwxr-x---
Liens :: ln crée un lien physique (même inode), ln -s un lien symbolique (un raccourci)
```

> [!astuce] Calcule l'octal groupe par groupe : rwx = 4 + 2 + 1 = 7, r-x = 4 + 1 = 5, --- = 0. Puis vérifie dans l'autre sens avant d'écrire ta réponse.

> [!attention] Ce qui coûte des points : dire qu'un lien physique disparaît quand on supprime l'original (il survit, même inode), et lire les droits dans le mauvais ordre.

## S'exercer

```exercice Exercices types
? Valeur octale de rw-r----- ?
reponse: 640
= 6, 4, 0.

? Valeur octale de rwxr-xr-x ?
reponse: 755
= 7, 5, 5.

? Après « ln a b » (lien physique), combien de liens affiche ls -l pour a ?
reponse: 2
= Deux noms pour le même inode.

? Après « ln a b » puis « rm a », combien de liens pour b ?
reponse: 1
= Le contenu existe encore.

? Valeur octale qui donne rw------- (fichier privé) ?
reponse: 600
= Seul le propriétaire lit et écrit.
```

## Flashcards

```cartes
r / w / x en octal :: 4 / 2 / 1.
chmod 755 :: rwxr-xr-x.
chmod 644 :: rw-r--r--.
u, g, o, a :: propriétaire, groupe, autres, tous.
x sur un répertoire :: droit d'y entrer (cd).
Lien physique :: même inode, survit à la suppression de l'original.
Lien symbolique :: inode propre, contient un chemin ; cassé si la cible disparaît.
chown -R :: change le propriétaire récursivement.
3e colonne de ls -l :: nombre de liens physiques.
```

## QCM du chapitre

```qcm
? Le premier caractère « d » dans ls -l signifie…
- fichier supprimé
+ répertoire
- droit de lecture
= Type de fichier.

? chmod 644 donne…
+ rw-r--r--
- rwxr--r--
- rw-rw-rw-
= 6 = rw, 4 = r.

? Pour retirer tous les droits au groupe et aux autres…
- chmod u-rwx f
+ chmod go-rwx f
- chmod a+rwx f
= g = groupe, o = autres.

? Un lien physique…
+ partage l'inode du fichier original
- a toujours son propre inode
- devient inutilisable si l'original est supprimé
= Deuxième nom du même contenu.

? Après suppression de la cible, un lien symbolique…
- affiche toujours le contenu
+ est cassé
- est supprimé automatiquement
= Il pointe vers un nom absent.

? Pour créer un lien symbolique…
- ln cible lien
+ ln -s cible lien
- cp -s cible lien
= Option -s.

? Le droit x sur un répertoire permet…
- de le supprimer
+ d'y entrer
- de le renommer
= cd dedans.

? Pour changer le propriétaire d'un dossier et de tout son contenu…
- chown user dossier/
+ chown -R user dossier/
- chgrp user dossier/
= Sans -R, seul le dossier change.

? Le chiffre octal de r-x est…
- 6
+ 5
- 3
= 4 + 1.

? La commande qui crée un groupe est…
+ addgroup
- adduser -g
- chgrp -n
= addgroup ests.
```
