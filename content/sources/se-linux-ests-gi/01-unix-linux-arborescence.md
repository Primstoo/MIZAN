---
id: unix-linux-arborescence
titre: Unix et Linux · histoire, noyau, distribution, shell, arborescence des répertoires
seance: Diapos 1 à 9 (introduction, évolution, terminologie, arborescence)
importance: 4
---

## Avant de commencer

Il faut savoir ce qu'est un système d'exploitation : le logiciel qui gère le matériel (processeur, mémoire, disques) et le met à disposition des programmes.

```exercice Vérifie ton prérequis
? En quelle année Linus Torvalds a-t-il créé le noyau Linux ?
reponse: 1991
= Combiné aux outils du projet GNU (1983).
```

## Comment aborder ce chapitre

> [!astuce] **Linux est une maison.** Le **noyau** est la fondation (il parle au matériel), le **shell** est la porte d'entrée (tu tapes des commandes), la **distribution** est la maison meublée (noyau + logiciels), et l'**arborescence** est le plan des pièces, toujours le même.

> [!piege] Dire que Linux est un système d'exploitation complet. Linux est, au sens strict, **le noyau** ; le système complet est souvent appelé GNU/Linux, et c'est la distribution (Ubuntu, Debian, Red Hat) que l'on installe.

À la fin, tu sais situer Unix, GNU et Linux, et dire à quoi sert chaque répertoire principal.

## Idée 1 · Trois dates

```flux De Unix à Linux
Unix (Bell Labs, Thompson et Ritchie, écrit en C) -> projet GNU de Stallman (1983, libre) -> noyau Linux de Torvalds (1991) -> distributions : Ubuntu, Debian, Red Hat
```

Unix est **multitâche** (plusieurs programmes à la fois), **multi-utilisateur** et **portable** (écrit en C).

> [!attention] Les diapos disent « Unix créé dans les années 1960 ». Les travaux commencent en 1969 et la première version date de 1971 ; on parle plutôt du **début des années 1970**.

Avantages cités par le cours : coût, personnalisation, code source ouvert, communauté, performances (serveurs).

## Idée 2 · Le vocabulaire

| Mot | Définition |
|---|---|
| noyau | cœur du système : mémoire, processus, entrées/sorties |
| distribution | noyau + utilitaires + applications + pilotes, prêts à installer |
| shell | programme qui lit tes commandes et les exécute (bash, sh) |
| terminal | fenêtre texte où tu tapes les commandes et lis les résultats |
| répertoire | conteneur de fichiers et d'autres répertoires ; la racine est `/` |

## Idée 3 · L'arborescence

```html
<svg viewBox="0 0 520 170" role="img" aria-label="Arborescence Linux : la racine slash contient bin, boot, dev, etc, home avec les dossiers personnels, tmp, usr et var" style="max-width:520px;width:100%">
  <g font-family="monospace" font-size="13" fill="currentColor">
    <text x="245" y="20" fill="#D9824F">/</text>
    <g stroke="currentColor"><line x1="250" y1="26" x2="250" y2="45"/><line x1="30" y1="45" x2="490" y2="45"/>
    <line x1="30" y1="45" x2="30" y2="60"/><line x1="95" y1="45" x2="95" y2="60"/><line x1="160" y1="45" x2="160" y2="60"/><line x1="225" y1="45" x2="225" y2="60"/><line x1="290" y1="45" x2="290" y2="60"/><line x1="360" y1="45" x2="360" y2="60"/><line x1="425" y1="45" x2="425" y2="60"/><line x1="490" y1="45" x2="490" y2="60"/>
    <line x1="290" y1="80" x2="290" y2="100"/></g>
    <text x="15" y="75">bin</text><text x="78" y="75">boot</text><text x="145" y="75">dev</text><text x="210" y="75">etc</text><text x="272" y="75" fill="#D9824F">home</text><text x="345" y="75">tmp</text><text x="410" y="75">usr</text><text x="475" y="75">var</text>
    <text x="262" y="118">toufik</text><text x="262" y="138">gi/  sir/</text>
  </g>
</svg>
```

| Répertoire | Contenu |
|---|---|
| `/bin` | commandes de base (ls, cp…) |
| `/boot` | noyau et chargeur de démarrage |
| `/dev` | fichiers de périphériques (disques, clavier, USB) |
| `/etc` | fichiers de **configuration** (réseau, utilisateurs : `/etc/passwd`) |
| `/home` | répertoires personnels des utilisateurs (`/home/toufik`) |
| `/lib` | bibliothèques partagées |
| `/mnt` | point de montage des disques externes |
| `/opt` | logiciels optionnels |
| `/proc` | informations en temps réel sur les processus et le système |
| `/root` | répertoire personnel de l'administrateur root |
| `/sbin` | commandes d'administration |
| `/tmp` | fichiers temporaires (tout le monde peut y écrire) |
| `/usr` | programmes et fichiers non essentiels au démarrage |
| `/var` | fichiers qui changent : journaux (`/var/log`), cache |

> [!retenir] Configuration → `/etc` ; utilisateurs → `/home` ; journaux → `/var/log` ; temporaire → `/tmp` ; administrateur → `/root`.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le module du Pr Toufik : ce qui suit s'appuie sur les diapos et les TP 1 à 3. Attends-toi à écrire, sur papier, la commande qui fait une action donnée, à lire une ligne de ls -l, à convertir des droits en octal, et à enchaîner des filtres sur un petit fichier. Une commande juste à une option près vaut souvent zéro : la précision compte. Questions de cours probables : noyau, distribution, shell, et rôle des grands répertoires de l'arborescence.

```etapes
Noyau :: gère le matériel, la mémoire et les processus
Shell :: interprète les commandes tapées par l'utilisateur
Distribution :: noyau plus outils plus logiciels (Ubuntu, Debian)
Arborescence :: /bin, /etc, /home, /root, /tmp, /var, /dev, chacun avec son rôle
```

> [!astuce] Associe chaque répertoire à une question : où sont les commandes (/bin) ? la configuration (/etc) ? mes fichiers (/home) ? les journaux (/var/log) ? Tu retrouves le rôle en une seconde.

> [!attention] Ce qui coûte des points : dire que Linux est un système complet (c'est le noyau), et confondre /root (dossier de l'administrateur) avec / (la racine).

## S'exercer

```exercice Exercices types
? En quelle année Richard Stallman lance-t-il le projet GNU ?
reponse: 1983
= GNU's Not Unix.

? Combien de caractères a le chemin de la racine ?
reponse: 1
= « / ».

? Combien de champs séparés par « : » a une ligne de /etc/passwd (nom, mot de passe, UID, GID, description, dossier personnel, shell) ?
reponse: 7
= Exemple : toufik:x:1000:1000:Fouad Toufik:/home/toufik:/bin/bash.
```

## Flashcards

```cartes
Noyau :: cœur du système, gère mémoire, processus et entrées/sorties.
Shell :: interpréteur de commandes (bash).
Distribution :: noyau + logiciels prêts à installer (Ubuntu, Debian).
/etc :: fichiers de configuration.
/var :: fichiers qui changent (journaux, cache).
/tmp :: fichiers temporaires, accessible à tous.
/dev :: fichiers de périphériques.
/root :: dossier personnel de l'administrateur.
```

## QCM du chapitre

```qcm
? Linux a été créé par…
- Richard Stallman
+ Linus Torvalds
- Ken Thompson
= En 1991.

? Unix a été écrit principalement en…
- assembleur
+ C
- Java
= D'où sa portabilité.

? Les fichiers de configuration sont dans…
+ /etc
- /bin
- /home
= etc = configuration.

? Le répertoire personnel de root est…
- /home/root
+ /root
- /
= Séparé de /home.

? Les journaux système sont dans…
- /tmp
+ /var
- /boot
= /var/log.

? Le programme qui interprète tes commandes est…
- le noyau
+ le shell
- la distribution
= bash, par exemple.

? Ubuntu est…
- un noyau
+ une distribution
- un shell
= Noyau Linux + logiciels.

? Les disques et périphériques apparaissent comme des fichiers dans…
+ /dev
- /proc
- /opt
= Tout est fichier.

? Le noyau gère…
+ la mémoire et les processus
- l'interface graphique de bureau
- les fichiers texte de l'utilisateur
= Cœur du système.

? Un système multi-utilisateur permet…
- un seul compte
+ plusieurs utilisateurs avec leurs droits
- seulement un programme à la fois
= Multitâche = plusieurs programmes.
```
