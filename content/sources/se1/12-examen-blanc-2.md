---
id: examen-blanc-2
titre: Examen blanc n°2 (1 h 30)
seance: Révision · Examen blanc
importance: 5
---

## Avant de commencer

Ce second examen blanc reprend exactement la structure de celui du Pr El Amrani (TD 6) : **20 QCU à 0,4 point** (8 points), **quatre exercices courts à 2 points** (8 points) et **un script à 4 points**. Les questions sont nouvelles et portent sur les mêmes compétences. Toutes les commandes du corrigé ont été exécutées sous bash.

```exercice Vérifie ton prérequis
? Combien d'arguments reçoit un script lancé par ./s.sh a "b c" d ?
reponse: 3
= Les guillemets gardent « b c » en un seul argument : a, b c, d, donc $# vaut 3. Si tu as répondu 4, relis le chapitre 8 avant de commencer.
```

## Comment aborder ce chapitre

> [!astuce] Fais d'abord les 20 QCU en 20 minutes maximum : ce sont 8 points rapides. Garde ensuite 30 minutes pour le script, qui vaut 4 points à lui seul, et fais les exercices courts dans le temps restant. Au brouillon, écris le script dans l'ordre de la méthode : arguments, fichier, calcul, boucle, affichage.

> [!piege] Les points se perdent sur la syntaxe : espaces dans les crochets, `-ge` au lieu de `>=`, `usermod -G` sans `-a`, `tar -cf` sans `z`. Relis chaque commande en cherchant ces quatre fautes avant de rendre la copie.

À la fin, tu sais traiter le sujet complet en 1 h 30 et tu connais tes points faibles.

## Partie 1 · 20 QCU (8 points)

Les 20 QCU sont dans le QCM de fin de chapitre : une seule bonne réponse par question, 0,4 point chacune. Fais-les en premier, chronomètre lancé.

## Partie 2 · Exercices courts (8 points)

**Exercice 1 · Chemins et liens (2 points).** Tu es dans `/home/alice/td`. Le fichier `/home/alice/docs/rapport.txt` existe.
1. Écris son chemin relatif depuis le répertoire courant.
2. Crée dans `td` un lien symbolique `lien_rapport` vers ce fichier, puis un lien physique `copie_rapport`.
3. Combien de liens physiques le fichier a-t-il alors ?

**Exercice 2 · Utilisateurs (2 points).** Crée le groupe `projet`, puis l'utilisatrice `sara` avec son répertoire personnel, le shell bash et `projet` comme groupe secondaire. Ajoute ensuite l'utilisateur existant `omar` au groupe `projet` sans lui retirer ses autres groupes.

**Exercice 3 · Archives, droits, redirections (2 points).**
1. Crée l'archive compressée `projet.tar.gz` du répertoire `projet`, puis liste son contenu sans l'extraire.
2. Donne au script `projet/a.sh` les droits `rwxr-x---` en une commande octale.
3. Lance `ls projet absent` en envoyant la sortie **et** les erreurs dans `rapport.log`.

**Exercice 4 · Processus (2 points).** Lance `sleep 300` en arrière-plan, affiche les tâches du shell, ramène-la au premier plan, suspends-la, relance-la en arrière-plan, puis arrête-la proprement.

## Partie 3 · Script (4 points)

Écris `bilan.sh FICHIER SEUIL`. Chaque ligne du fichier contient un nom et une note entière. Le script :
1. vérifie qu'il reçoit exactement deux arguments (sinon message d'usage, code 1) ;
2. vérifie que le fichier existe et est lisible (sinon code 2) ;
3. vérifie que le seuil est un entier positif (sinon code 3) ;
4. affiche le nombre d'étudiants, le nombre d'admis (note ≥ seuil), la moyenne entière et le meilleur étudiant.

## Corrigé

**Exercice 1.** Chemin relatif : `../docs/rapport.txt` (une remontée de `td` vers `alice`).

```bash
cd /home/alice/td
ln -s ../docs/rapport.txt lien_rapport
ln ../docs/rapport.txt copie_rapport
```

Vérification (dans un répertoire de test) :

```bash
mkdir -p /tmp/eb/home/alice/docs /tmp/eb/home/alice/td
cd /tmp/eb/home/alice/td
echo "rapport" > ../docs/rapport.txt
ln -s ../docs/rapport.txt lien_rapport
ln ../docs/rapport.txt copie_rapport
cat lien_rapport
stat -c '%h %n' ../docs/rapport.txt
rm -r /tmp/eb
```

```text
rapport
2 ../docs/rapport.txt
```

Le fichier a **2** liens physiques (rapport.txt et copie_rapport) ; le lien symbolique ne compte pas. Barème : 0,5 pour le chemin, 0,5 par lien correct (ordre cible puis nom), 0,5 pour le compte.

**Exercice 2.**

```bash nontest
sudo groupadd projet
sudo useradd -m -s /bin/bash -G projet sara
sudo passwd sara
sudo usermod -aG projet omar
groups omar
```

Barème : 0,5 par commande correcte. Sans `-m`, pas de répertoire personnel ; sans `-a`, omar perd ses autres groupes secondaires : chaque oubli coûte 0,5.

**Exercice 3.**

```bash
tar -czf projet.tar.gz projet
tar -tzf projet.tar.gz
chmod 750 projet/a.sh
ls projet absent > rapport.log 2>&1
```

Vérification (nombre d'entrées de l'archive, droits obtenus, nombre de lignes du journal) :

```bash
mkdir -p projet; echo a > projet/a.sh; echo b > projet/b.txt
tar -czf projet.tar.gz projet
tar -tzf projet.tar.gz | wc -l
chmod 750 projet/a.sh; stat -c '%A' projet/a.sh
ls projet absent > rapport.log 2>&1; wc -l < rapport.log
```

```text
3
-rwxr-x---
4
```

L'archive contient 3 entrées (le répertoire et ses deux fichiers). `rapport.log` contient 4 lignes : le message d'erreur sur `absent`, le titre `projet:`, puis `a.sh` et `b.txt` (un nom par ligne, car la sortie n'est pas un terminal).

**Exercice 4.**

```bash nontest
sleep 300 &      # [1] 12345
jobs             # [1]+  Running  sleep 300 &
fg %1            # au premier plan
                 # Ctrl+Z : suspendu
bg %1            # continue en arrière-plan
kill %1          # SIGTERM : arrêt propre
```

Barème : 0,5 pour `&`, 0,5 pour `jobs`, 0,5 pour le couple `fg` / Ctrl+Z / `bg`, 0,5 pour `kill` (sans `-9` : on demande un arrêt **propre**).

**Partie 3 · le script.**

```etapes Les cinq blocs du script
Arguments :: `if [ $# -ne 2 ]` puis message d'usage et `exit 1`
Fichier :: `[ ! -f "$fichier" ] || [ ! -r "$fichier" ]` puis `exit 2`
Seuil entier :: `case $seuil in ''|*[!0-9]*)` : vide, ou contient autre chose qu'un chiffre
Boucle :: `while read -r nom note; do … done < "$fichier"` : compteur, somme, admis, maximum
Affichage :: moyenne entière `$((somme / n))`
```

```bash
#!/bin/bash
# bilan.sh FICHIER SEUIL : chaque ligne du fichier est « nom note »
if [ $# -ne 2 ]; then
  echo "Usage: $0 <fichier> <seuil>"
  exit 1
fi
fichier="$1"; seuil="$2"
if [ ! -f "$fichier" ] || [ ! -r "$fichier" ]; then
  echo "Erreur : $fichier introuvable ou illisible"
  exit 2
fi
case $seuil in
  ''|*[!0-9]*) echo "Erreur : le seuil doit être un entier"; exit 3 ;;
esac
n=0; somme=0; admis=0; meilleur=""; max=-1
while read -r nom note; do
  n=$((n + 1))
  somme=$((somme + note))
  if [ "$note" -ge "$seuil" ]; then admis=$((admis + 1)); fi
  if [ "$note" -gt "$max" ]; then max=$note; meilleur=$nom; fi
done < "$fichier"
echo "Étudiants : $n"
echo "Admis (>= $seuil) : $admis"
echo "Moyenne entière : $((somme / n))"
echo "Meilleur : $meilleur ($max)"
```

Exécution sur `notes.txt` (Amal 15, Badr 9, Chama 12, Driss 10, Eya 17) :

```bash
./bilan.sh notes.txt 10
echo "code : $?"
./bilan.sh notes.txt; echo "code : $?"
./bilan.sh absent.txt 10; echo "code : $?"
./bilan.sh notes.txt dix; echo "code : $?"
```

```text
Étudiants : 5
Admis (>= 10) : 4
Moyenne entière : 12
Meilleur : Eya (17)
code : 0
Usage: ./bilan.sh <fichier> <seuil>
code : 1
Erreur : absent.txt introuvable ou illisible
code : 2
Erreur : le seuil doit être un entier
code : 3
```

Barème proposé : 1 point pour les trois contrôles (0,5 pour les arguments, 0,25 pour le fichier, 0,25 pour le seuil), 2 points pour la boucle et les calculs, 0,5 pour l'affichage, 0,5 pour les guillemets autour des variables et les codes de sortie différents.

> [!attention] Le barème du vrai examen peut répartir ces points autrement : seule la structure (20 QCU, quatre exercices, un script) vient de l'examen blanc du prof.

```exercice Auto-correction express
? Avec notes.txt (Amal 15, Badr 9, Chama 12, Driss 10, Eya 17), combien d'admis affiche ./bilan.sh notes.txt 12 ?
reponse: 3
= Notes supérieures ou égales à 12 : Amal 15, Chama 12, Eya 17, soit 3.
? Quelle moyenne entière affiche le script sur ce fichier ?
reponse: 12
= Somme 15 + 9 + 12 + 10 + 17 = 63, et 63 / 5 = 12 en division entière.
? Quel code de retour obtient-on avec ./bilan.sh notes.txt dix ?
reponse: 3
= Le seuil contient des lettres : le case l'envoie vers le message d'erreur et exit 3.
```

## Ce qui tombe à l'examen

- **Le script** : contrôle des arguments, test sur le fichier, boucle de lecture, calcul entier. Apprends le squelette en cinq blocs ci-dessus.
- **La syntaxe exacte** des commandes d'administration (`useradd -m`, `usermod -aG`, `tar -czf`, `chmod` octal).
- **Les QCU de cours** : types de SE, états des processus, rôle du noyau, répertoires standards.

## Flashcards

```cartes
Barème de l'examen blanc :: 20 QCU × 0,4 = 8 points ; 4 exercices × 2 = 8 points ; script = 4 points.
Vérifier un entier en shell :: case $x in ''|*[!0-9]*) erreur ;; esac
Lire un fichier « nom note » :: while read -r nom note; do … done < "$fichier"
Arrêt propre ou forcé :: kill PID (SIGTERM, 15) ou kill -9 PID (SIGKILL).
Sortie et erreurs dans un fichier :: commande > f 2>&1
```

## QCM du chapitre

```qcm
? Le rôle principal d'un système d'exploitation est :
+ gérer les ressources matérielles
- compiler les programmes
- protéger contre les virus
- afficher le bureau
= Gestion du processeur, de la mémoire, des fichiers et des E/S.

? Le passage du mode utilisateur au mode noyau se fait par :
- une commande ls
+ un appel système
- un lien symbolique
- une redirection
= C'est l'entrée contrôlée dans le noyau.

? Un SE dont le résultat doit arriver avant une échéance garantie est :
- temps partagé
- par lots
+ temps réel
- multiprogrammé
= Exemple : le système d'un airbag.

? Quelle transition d'état d'un processus est impossible ?
- Élu → Prêt
- Bloqué → Prêt
- Prêt → Élu
+ Prêt → Bloqué
= On ne se bloque qu'en demandant une E/S, donc depuis l'état Élu.

? Pages de 4096 octets : l'adresse logique 8200 est dans la page :
+ 2
- 1
- 3
- 8
= 8200 div 4096 = 2 (déplacement 8).

? Le répertoire qui contient les fichiers de configuration du système :
- /bin
+ /etc
- /var
- /home
= /bin les commandes, /var les données variables (journaux), /home les utilisateurs.

? Un lien physique et son fichier d'origine partagent :
- le même nom
- un chemin vers l'original
+ le même inode
- un inode différent
= Deux noms pour le même inode.

? La commande qui affiche le répertoire courant :
- cd
- ls -d
- whoami
+ pwd
= print working directory.

? grep -i sert à :
+ ignorer la casse
- inverser la sélection
- compter les lignes
- numéroter les lignes
= -v inverse, -c compte, -n numérote.

? Le motif d'expression régulière qui désigne une ligne finissant par un chiffre :
- ^[0-9]
+ [0-9]$
- $[0-9]
- [0-9]*
= $ ancre en fin de ligne.

? Ajouter alice au groupe secondaire admin sans lui retirer ses autres groupes :
- usermod -G admin alice
- groupadd admin alice
+ usermod -aG admin alice
- chgrp admin alice
= Sans -a, la liste des groupes secondaires est remplacée.

? Créer une archive compressée gzip du répertoire projet :
- tar -xzf projet.tar.gz projet
- tar -cf projet.tar.gz projet
- gzip -r projet projet.tar.gz
+ tar -czf projet.tar.gz projet
= c créer, z gzip, f nom de l'archive.

? rwxr-x--- en octal :
+ 750
- 751
- 570
- 755
= 7, 5, 0.

? Avec umask 077, un nouveau fichier reçoit les droits :
- 700
+ 600
- 077
- 644
= 666 sans aucun droit pour le groupe et les autres.

? La redirection qui ajoute à la fin d'un fichier sans l'écraser :
- >
- 2>
+ >>
- <
= > vide d'abord le fichier.

? Pour envoyer la sortie et les erreurs dans le même fichier f :
- commande 2>&1 > f
- commande > f > 2
- commande 2> f 1>
+ commande > f 2>&1
= L'ordre compte : la sortie d'abord, puis les erreurs la suivent.

? La commande qui liste les tâches lancées en arrière-plan depuis le shell courant :
+ jobs
- ps -t
- bg
- top -b
= jobs montre les numéros de tâche utilisables avec fg et bg.

? Forcer l'arrêt d'un processus de PID 4321 :
- kill 4321
+ kill -9 4321
- stop 4321
- kill -15 4321
= SIGKILL ne peut pas être intercepté ; sans option, kill envoie SIGTERM.

? Dans un script, $# contient :
- le nom du script
- le code de retour
+ le nombre d'arguments
- le PID du shell
= $0 le nom, $? le code de retour, $$ le PID.

? Le test correct pour « le nombre n est supérieur ou égal à 10 » :
- [ "$n" >= 10 ]
- ["$n" -ge 10]
- [ "$n" => 10 ]
+ [ "$n" -ge 10 ]
= -ge pour les nombres, et des espaces autour des crochets.
```
