# Contrôles · Systèmes d'exploitation Linux (GI), EST Salé

Établissement : diapos « Système d'Exploitation : Linux, Pr F. TOUFIK, EST de Salé, 2022/2023 » et dossier EST Salé S1 (GI 1). Certitude : élevée.

## Vérifié
- Toutes les commandes et leurs résultats (TP 1, 2, 3 et exemples des diapos) exécutés sous GNU/Linux (bash, coreutils, GNU tar, vim) ; chemins et droits octaux vérifiés par des blocs Python exécutés par `npm run verifier-module`.

## Erreurs ou imprécisions des supports
- Diapo 27 : « lorsque le fichier original est supprimé, tous les liens physiques sont rompus » : faux (et contredit par la diapo 28).
- touch -t 202201011200.00 : la diapo annonce 2023 ; c'est le 1er janvier 2022.
- tr : options -u et -r inexistantes, -t mal décrite ; `tr [a-z] [A-Z]` sans guillemets.
- uniq : « afficher uniquement les lignes uniques » et « cat f1 f2 | uniq » pour supprimer les doublons : incorrect (doublons consécutifs seulement).
- chown user dossier/ ne change pas le contenu sans -R.
- Exemple sort : ligne « Nom,Age » parasite dans le résultat ; exemple paste : résultat en minuscules différent du fichier.
- « Unix créé dans les années 1960 » : plutôt 1969-1971.
- TP 1 : l'exercice 4 crée `travail` dans projet1, donc `rmdir projet1` (exercice 5) échoue.
- TP 2 : « cd » mène au dossier personnel, pas à /home ; « ls/etc » sans espace ; message de ls > /dev/tty1 mal expliqué.
- TP 3 : « fiche1 » / « fichier1 » ; tar -C /tmp extrait dans /tmp/home/$USER/repert1/f1, pas /tmp/f1.

## Ce qui manque
- Aucun sujet d'examen : examen blanc construit à partir des diapos et TP.
- vi, history et tar ne sont que dans les TP (pas dans les diapos).
