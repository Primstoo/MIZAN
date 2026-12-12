---
id: examen-blanc-2
titre: Examen blanc n°2 (30 questions, 1 h 30)
seance: Révision · Examen blanc
importance: 4
---

## Avant de commencer

Ce second examen blanc suit le format de l'annale 2025 : **30 questions à choix multiples en 1 h 30**, réparties comme l'examen réel (environ 10 questions sur MySQL et le LDD, 7 sur l'algèbre, 4 sur les index, vues et utilisateurs, 3 sur les DF et le MCD, 3 sur le LMD, 2 sur les jointures SQL, 1 sur la normalisation). Les questions sont nouvelles : elles reprennent les points de l'annale avec d'autres données, plus les pièges vus aux chapitres 6 à 9.

```exercice Vérifie ton prérequis
? Combien de lignes renvoie SELECT COUNT(*) FROM client WHERE ville = NULL, quelle que soit la table ?
reponse: 0
= Une comparaison = NULL n'est jamais vraie, donc COUNT(*) vaut 0. Il fallait écrire IS NULL. Si tu as hésité, relis le chapitre 7 avant de commencer.
```

## Comment aborder ce chapitre

> [!astuce] Mets-toi dans les conditions réelles : 1 h 30, sans notes, environ 3 minutes par question. Fais un premier passage rapide en répondant à tout ce qui est sûr, marque les autres, et reviens-y ensuite. Les questions de syntaxe MySQL se règlent en 30 secondes ; garde ton temps pour les questions où il faut compter des lignes.

> [!piege] Pour les questions qui demandent un nombre de lignes, ne réponds jamais de tête : recopie les tables au brouillon et raye les lignes. Les NULL (Chama sans ville, la commande 6 sans client) sont placés exprès pour faire tomber le calcul rapide.

À la fin, tu connais ton niveau sur le format réel de l'examen et tu sais quels chapitres relire.

## Les données du sujet

Une dizaine de questions (algèbre, comptage de lignes, GROUP BY) portent sur ces deux tables. Note bien les deux NULL : Chama n'a pas de ville, la commande 6 n'a pas de client.

```sql
CREATE TABLE client (id INTEGER PRIMARY KEY, nom TEXT, ville TEXT);
CREATE TABLE commande (id INTEGER PRIMARY KEY, id_client INT REFERENCES client(id), produit TEXT, montant INT);
INSERT INTO client VALUES (1,'Amal','Rabat'), (2,'Badr','Fès'), (3,'Chama',NULL), (4,'Driss','Rabat');
INSERT INTO commande VALUES (1,1,'clavier',200), (2,1,'souris',50), (3,2,'clavier',180),
  (4,2,'écran',900), (5,2,'souris',60), (6,NULL,'écran',850);
```

**client**

| id | nom | ville |
|---|---|---|
| 1 | Amal | Rabat |
| 2 | Badr | Fès |
| 3 | Chama | NULL |
| 4 | Driss | Rabat |

**commande**

| id | id_client | produit | montant |
|---|---|---|---|
| 1 | 1 | clavier | 200 |
| 2 | 1 | souris | 50 |
| 3 | 2 | clavier | 180 |
| 4 | 2 | écran | 900 |
| 5 | 2 | souris | 60 |
| 6 | NULL | écran | 850 |

## Le sujet

Le sujet est le QCM ci-dessous (30 questions, une seule bonne réponse par question). Lance le chronomètre, réponds aux 30 questions, puis lis le corrigé de chaque question et le barème.

## Barème et corrigé express

Le barème officiel n'est pas publié : on suppose **1 point par bonne réponse, sans point négatif**, soit une note sur 30 ramenée sur 20 (note sur 20 = bonnes réponses × 2 / 3). Vérifie auprès du prof s'il retire des points pour une mauvaise réponse ; si c'est le cas, ne coche pas au hasard.

| Bonnes réponses | Note sur 20 | Ce que ça veut dire |
|---|---|---|
| 27 à 30 | 18 à 20 | niveau major : relis seulement les questions ratées |
| 21 à 26 | 14 à 17,3 | solide : refais les QCM des chapitres concernés |
| 15 à 20 | 10 à 13,3 | juste : reprends les encadrés « Piège » des chapitres 5 à 9 |
| moins de 15 | moins de 10 | relis le cours chapitre par chapitre avant de refaire ce sujet |

Toutes les réponses qui demandent un comptage ont été vérifiées en exécutant les requêtes :

```sql
SELECT COUNT(*) AS produit_cartesien FROM client, commande;
SELECT COUNT(*) AS jointure_interne FROM client c JOIN commande o ON o.id_client = c.id;
SELECT COUNT(*) AS jointure_gauche FROM client c LEFT JOIN commande o ON o.id_client = c.id;
SELECT COUNT(ville) AS villes_renseignees, COUNT(DISTINCT ville) AS villes_distinctes FROM client;
SELECT nom FROM client WHERE ville = 'Rabat' ORDER BY nom;
SELECT id_client, SUM(montant) AS total FROM commande GROUP BY id_client HAVING SUM(montant) > 300 ORDER BY id_client;
```

```sortie
produit_cartesien
24
jointure_interne
5
jointure_gauche
7
villes_renseignees | villes_distinctes
3 | 2
nom
Amal
Driss
id_client | total
NULL | 850
2 | 1140
```

```exercice Auto-correction express
? Sans regarder ci-dessus : combien de lignes renvoie SELECT * FROM client LEFT JOIN commande ON commande.id_client = client.id ?
indice: Les 5 lignes de la jointure interne, plus une ligne par client sans commande.
reponse: 7
= 5 commandes ont un client ; Chama et Driss n'ont aucune commande et apparaissent chacun une fois avec des NULL : 5 + 2 = 7. La commande 6 n'apparaît pas, puisque c'est une jointure gauche depuis client.
? Combien de lignes renvoie SELECT * FROM client, commande ?
reponse: 24
= Produit cartésien : 4 × 6 = 24 lignes.
? Quel est le total des montants du client 2 (Badr) ?
reponse: 1140
= 180 + 900 + 60 = 1140.
```

## Ce qui tombe à l'examen

- **Les détails MySQL** (un tiers des points) : port, moteur, syntaxe ALTER (ADD, MODIFY, CHANGE, DROP INDEX), ENUM et SET, TRUNCATE. Ce sont les points les plus faciles à prendre si tu as appris le tableau du chapitre 5.
- **L'algèbre** : reconnaître l'opérateur (σ, π, ρ, ÷) et compter les tuples d'une jointure ou d'un produit.
- **Les NULL** dans tous leurs effets : COUNT(colonne), = NULL, jointures, NOT IN, GROUP BY.

## Flashcards

```cartes
Port MySQL :: 3306 (PostgreSQL : 5432).
Moteur par défaut :: InnoDB : clés étrangères et transactions.
Supprimer un UNIQUE :: ALTER TABLE t DROP INDEX nom_de_la_contrainte.
ENUM ou SET :: ENUM : une valeur de la liste ; SET : plusieurs à la fois.
REPLACE sur un doublon :: Supprime puis réinsère : 2 lignes affectées, colonnes non fournies remises par défaut.
« tous » en algèbre :: Division ÷.
Lignes d'un LEFT JOIN :: Lignes de la jointure interne + une par ligne de gauche sans partenaire.
```

## QCM du chapitre

```qcm
? Si A → B et B → C, l'axiome d'Armstrong qui donne A → C est :
+ la transitivité
- la réflexivité
- l'augmentation
- la décomposition
= A → B et B → C donnent A → C par transitivité.

? CLIENT (1,1) — passe — (0,N) COMMANDE, lue côté commande : une commande est passée par exactement un client. Où va la clé étrangère ?
- dans la table du client
+ dans la table de la commande
- dans une table d'association
- dans les deux tables
= La clé étrangère migre vers l'entité du côté 1,1 (la commande), qui pointe vers son unique client.

? Une association N:M entre ÉTUDIANT et MODULE devient au MLD :
- une clé étrangère dans ÉTUDIANT
- une clé étrangère dans MODULE
+ une table d'association
- un attribut multivalué
= Chaque côté peut avoir plusieurs partenaires : il faut une table d'association.

? NOTE(numEtu, codeModule, nomEtu, note), clé (numEtu, codeModule), et numEtu → nomEtu. Cette relation :
- est en 3NF
- n'est pas en 1NF
- est en BCNF
+ n'est pas en 2NF
= nomEtu dépend d'une partie seulement de la clé : dépendance partielle, donc pas en 2NF.

? π nom (σ ville = 'Rabat' (client)) s'écrit en SQL :
+ SELECT DISTINCT nom FROM client WHERE ville = 'Rabat'
- SELECT ville FROM client WHERE nom = 'Rabat'
- SELECT * FROM client WHERE ville = 'Rabat'
- SELECT nom FROM client GROUP BY ville
= σ devient le WHERE, π la liste du SELECT ; DISTINCT car l'algèbre élimine les doublons.

? L'opérateur qui change le nom d'une relation ou d'un attribut est :
- π
+ ρ
- σ
- τ
= ρ renomme ; π projette, σ sélectionne, τ trie.

? « Les clients qui ont commandé tous les produits » se traduit par :
- une union ∪
- une jointure externe ⟕
+ une division ÷
- une différence seule
= Le mot « tous » signale la division.

? client a 4 tuples et commande 6 tuples. Le produit cartésien client × commande a :
- 10 tuples
- 6 tuples
- 4 tuples
+ 24 tuples
= 4 × 6 = 24, vérifié par la requête du sujet.

? Jointure interne client ⋈ commande sur id = id_client avec les données du sujet :
+ 5 tuples
- 6 tuples
- 7 tuples
- 24 tuples
= La commande 6 (id_client NULL) ne trouve aucun client ; Chama et Driss n'ont pas de commande.

? Jointure externe gauche client ⟕ commande sur id = id_client :
- 5 tuples
+ 7 tuples
- 6 tuples
- 4 tuples
= Les 5 tuples de la jointure, plus Chama et Driss complétés par des NULL.

? R − S contient :
- les tuples communs à R et S
- les tuples de S absents de R
+ les tuples de R absents de S
- tous les tuples de R et de S
= La différence n'est pas symétrique : R − S ≠ S − R.

? Le port par défaut du serveur MySQL est :
- 5432
- 1521
- 8080
+ 3306
= 5432 est celui de PostgreSQL, 1521 celui d'Oracle.

? Le moteur de stockage par défaut de MySQL, qui gère clés étrangères et transactions :
+ InnoDB
- MyISAM
- MEMORY
- CSV
= MyISAM ne gère ni les clés étrangères ni les transactions.

? Ajouter une colonne tel à client :
- ALTER TABLE client INSERT COLUMN tel VARCHAR(15);
+ ALTER TABLE client ADD COLUMN tel VARCHAR(15);
- UPDATE client ADD tel VARCHAR(15);
- INSERT INTO client COLUMN tel VARCHAR(15);
= INSERT COLUMN n'existe pas ; ADD [COLUMN] est la bonne syntaxe.

? Changer le type de la colonne tel sans la renommer, en MySQL :
- ALTER TABLE client ALTER tel VARCHAR(20);
- UPDATE client SET tel = VARCHAR(20);
+ ALTER TABLE client MODIFY tel VARCHAR(20);
- ALTER TABLE client RETYPE tel VARCHAR(20);
= MODIFY change la définition ; CHANGE permet en plus de renommer.

? Supprimer une contrainte UNIQUE nommée u_tel en MySQL :
- ALTER TABLE client DROP UNIQUE u_tel;
- DROP CONSTRAINT u_tel;
- DELETE INDEX u_tel FROM client;
+ ALTER TABLE client DROP INDEX u_tel;
= Une contrainte UNIQUE est implémentée par un index : on la supprime avec DROP INDEX.

? Une colonne de type SET('sms','mail','appel') peut contenir :
+ plusieurs valeurs de la liste à la fois
- une seule valeur de la liste
- n'importe quelle chaîne
- un ensemble de nombres
= ENUM n'accepte qu'une valeur ; SET en accepte une combinaison, comme 'sms,mail'.

? Une clé étrangère avec ON DELETE CASCADE : on supprime le client 2.
- la suppression est refusée
+ ses commandes sont supprimées aussi
- ses commandes passent à NULL
- rien n'arrive aux commandes
= CASCADE propage la suppression ; SET NULL mettrait NULL ; RESTRICT refuserait.

? Après TRUNCATE TABLE commande sur une table InnoDB, le compteur AUTO_INCREMENT :
- garde sa dernière valeur
- devient NULL
+ repart de sa valeur de départ
- est supprimé avec la table
= TRUNCATE recrée la table vide ; DELETE FROM, lui, garde le compteur.

? CHAR(10) comparé à VARCHAR(10) :
- accepte plus de 10 caractères
- n'accepte que des chiffres
- occupe la taille de la chaîne
+ occupe toujours 10 caractères
= CHAR est de longueur fixe (complété par des espaces), VARCHAR de longueur variable.

? REPLACE INTO sur une ligne dont la clé existe déjà : MySQL annonce combien de lignes affectées ?
+ 2
- 1
- 0
- 3
= Une suppression plus une insertion.

? INSERT IGNORE avec une clé primaire déjà présente :
- remplace la ligne existante
+ ignore la ligne avec un avertissement
- modifie la ligne existante
- arrête le script sur une erreur
= IGNORE transforme l'erreur de doublon en avertissement.

? UPDATE commande SET montant = 0; (sans WHERE) :
- ne modifie aucune ligne
- est refusé par MySQL
+ modifie toutes les lignes
- modifie la première ligne
= Sans WHERE, l'UPDATE touche toutes les lignes (sauf si le mode « safe updates » du client est activé).

? SELECT COUNT(ville) FROM client; avec les données du sujet :
- 4
- 2
- NULL
+ 3
= COUNT(colonne) ignore le NULL de Chama.

? Les clients sans aucune commande s'obtiennent par :
+ LEFT JOIN commande … WHERE commande.id IS NULL
- INNER JOIN commande … WHERE commande.id IS NULL
- RIGHT JOIN commande … WHERE client.id IS NULL
- CROSS JOIN commande … WHERE commande.id = NULL
= La jointure gauche garde tous les clients, et le NULL marque ceux sans partenaire.

? SELECT id_client FROM commande GROUP BY id_client HAVING SUM(montant) > 300; renvoie :
- 2 seulement
+ 2 et NULL
- 1 et 2
- 1, 2 et NULL
= Totaux : client 1 = 250, client 2 = 1140, groupe NULL = 850. GROUP BY regroupe les NULL dans un seul groupe.

? Donner le droit de lecture sur toute la base boutique à ali :
- GRANT SELECT ON boutique.* FROM 'ali'@'localhost';
- GIVE SELECT ON boutique TO ali;
+ GRANT SELECT ON boutique.* TO 'ali'@'localhost';
- REVOKE SELECT ON boutique.* TO 'ali'@'localhost';
= GRANT … TO, REVOKE … FROM.

? Une vue :
- est une copie figée des données
- occupe autant de place que la table
- ne peut porter que sur une table
+ est une requête enregistrée, relue à chaque appel
= Elle reflète toujours l'état actuel des tables.

? Un index sur (nom, ville) accélère :
+ WHERE nom = 'Amal'
- WHERE ville = 'Rabat'
- WHERE ville LIKE '%bat'
- WHERE nom LIKE '%al'
= Règle du préfixe gauche ; un joker au début empêche l'usage de l'index.

? WITH GRANT OPTION ajouté à un GRANT permet à l'utilisateur :
- de créer des utilisateurs
+ de transmettre ce droit à d'autres
- d'avoir tous les droits
- de garder le droit après REVOKE
= Il peut lui-même faire des GRANT de ce droit.
```
