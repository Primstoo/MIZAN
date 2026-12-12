# Journal des contrôles · java-lst

- Supports : cours « Langage JAVA » du Pr R. El Ayachi, chapitres 1 à 8 (FST Béni Mellal, Département d'Informatique) ; TP 1 à 5 LST Info 2020-2021 et leurs corrections (rédigées par une étudiante) ; corrections « calculatrice AWT », « interface + BDD », « multiplication de matrices par threads » ; proposition de mini-projets 2020-2021.
- Tous les programmes avec sortie (39) ont été compilés et exécutés avec Java 17 ; les blocs graphiques, JDBC et threads non déterministes ont été compilés.
- Erreurs relevées dans les diapos : guillemets typographiques, `Void`, `ToString`, boucle `<=` (Repetiteur) ; tableau des modificateurs décalé ; `long` comme nom d'attribut, `lar`/`larg`, `new Formes` (Forme/Rectangle) ; `interface AfficheTexte()`, `Class`, `printn` ; types `long`/`double` inversés ; `OutOfMemoryException` ; `AxceptionException`, `EXCeption` ; lecture binaire dans le mauvais ordre et nom de fichier `" test,txt"` ; `javax.io` ; `Color.Blue`, `f.size(...)`, `drawRectangle` ; FlowLayout présenté comme défaut d'une Frame (c'est BorderLayout) ; curseur du ResultSet « sur la ligne 1 » ; pont JDBC-ODBC supprimé en Java 8.
- Erreurs des corrections : TP 3 ne compile pas (`verifierPoidsAbatt` / `verificationPoidsAbatt`) ; TP 4 bouton Bold (`style + Font.BOLD`) ; threads matrices (`s = 3`, `start` + `join` dans la même boucle) ; contrôle 2019-2020 (barème `else b = 4`, suppression sans `nbe--`, tri qui écrase l'attribut `max`).
- Non lu : les exemples en image des diapos du chapitre 8 (threads) et du chapitre 2 (exemples 1 à 4) ; aucun barème officiel du contrôle 2022-2023.

date | question | notion | couverte | niveau entraîné | action
---|---|---|---|---|---
2019-2020 | Candidat extends Personne, Concours (ajout, affichage, barème, suppression hors profil, ordre de mérite) | heritage-interfaces, tp-corriges, revision-examen | oui | appliquer | correction officielle reprise et corrigée (chap. 10)
2019-2020 | Course de 8 athlètes en threads, podium | threads | oui | comprendre | programme complet (chap. 8, idée 6)
2020-2021 | CitoyenVac extends Personne, GestionVac, comptage par type de vaccin, date de 2e dose | heritage-interfaces, tp-corriges, revision-examen | oui | appliquer | classe de date + n jours vérifiée contre LocalDate (chap. 9, niveau examen) ; délai exact du sujet original non reçu, reconstitué
2022-2023 | Etudiant, Compte, GestionFST avec List, chiffrement par décalage, relevé dans un fichier | revision-examen, fichiers | oui | appliquer | chiffrement exécuté (chap. 10, idée 4)
2026-12-12 (examen blanc n°2) | Adherent extends Personne, Club (types d'abonnement, expirés à une date, suppression, tri par prix, relevé fichier), tourniquets en threads | heritage-interfaces, fichiers, threads, revision-examen | oui | appliquer | corrigé complet compilé et exécuté sous Java 21 (chap. 11)
