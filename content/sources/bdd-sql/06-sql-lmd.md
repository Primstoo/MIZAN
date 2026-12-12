---
id: sql-lmd
titre: SQL · manipuler les données (INSERT, UPDATE, DELETE, REPLACE)
seance: Séance 8 · 14 avril 2026
importance: 4
---

## Avant de commencer

Il faut savoir créer une table avec ses contraintes (chapitre 5) : ce sont elles qui font accepter ou refuser une insertion.

```exercice Vérifie ton prérequis
? Une table a `cne CHAR(10) PRIMARY KEY`. Que se passe-t-il si on insère deux fois le même CNE ?
= Erreur de clé dupliquée : la clé primaire impose l'unicité.
```

## Comment aborder ce chapitre

> [!astuce] **Avant chaque UPDATE ou DELETE, écris d'abord le SELECT avec le même WHERE.** Tu vois exactement quelles lignes seront touchées.

> [!piege] Oublier le `WHERE` : `UPDATE Etudiant SET ville = 'Rabat';` modifie **toutes** les lignes, `DELETE FROM Etudiant;` les supprime **toutes**.

À la fin, tu sais insérer (une ou plusieurs lignes, depuis un SELECT), gérer les doublons (IGNORE, ON DUPLICATE KEY, REPLACE), modifier et supprimer en respectant les clés étrangères.

## Idée 1 · INSERT sous toutes ses formes

```sql
CREATE TABLE Filiere (id INTEGER PRIMARY KEY, nom VARCHAR(50) UNIQUE NOT NULL);
CREATE TABLE Etudiant (
  cne CHAR(10) PRIMARY KEY, nom VARCHAR(50) NOT NULL, prenom VARCHAR(50),
  age INT DEFAULT 18, ville VARCHAR(50), idFiliere INT REFERENCES Filiere(id));
INSERT INTO Filiere (nom) VALUES ('Informatique'), ('Mathématiques');
INSERT INTO Etudiant VALUES ('CNE1234567', 'Sara', 'Souad', 21, 'Agadir', 1);
INSERT INTO Etudiant (cne, nom, prenom, ville, idFiliere) VALUES ('CNE2233445', 'Omar', 'Hassan', 'Rabat', 1);
INSERT INTO Etudiant (cne, nom, prenom, age, idFiliere) VALUES ('CNE3344556', 'Youssef', 'Youness', 20, 2),
                                                              ('CNE4455667', 'Fahd', 'Mouna', 22, 2);
SELECT * FROM Etudiant;
```

```sortie
cne | nom | prenom | age | ville | idFiliere
CNE1234567 | Sara | Souad | 21 | Agadir | 1
CNE2233445 | Omar | Hassan | 18 | Rabat | 1
CNE3344556 | Youssef | Youness | 20 | NULL | 2
CNE4455667 | Fahd | Mouna | 22 | NULL | 2
```

- Sans liste de colonnes : il faut **toutes** les valeurs, dans l'ordre de la table.
- Colonne omise : elle prend sa valeur **DEFAULT** (Omar → 18) ou **NULL** (ville de Youssef).
- Plusieurs lignes en une instruction : `VALUES (...), (...)`.

> [!attention] Le prof écrit aussi `VALUES ('CNE2233445', 'Omar', 'Hassan', DEFAULT, 'Rabat')` : le mot-clé **DEFAULT dans VALUES** marche en MySQL, pas en SQLite (on omet la colonne à la place).

## Idée 2 · Les doublons : IGNORE, ON DUPLICATE KEY UPDATE, REPLACE

```flux Clé déjà présente ?
INSERT -> erreur
INSERT IGNORE -> ligne ignorée, pas d'erreur
ON DUPLICATE KEY UPDATE -> la ligne existante est modifiée
REPLACE -> l'ancienne ligne est supprimée puis la nouvelle insérée
```

```sql nontest
INSERT IGNORE INTO Etudiant (cne, nom) VALUES ('CNE1234567', 'Doublon');      -- MySQL
INSERT INTO Produit (ref, stock) VALUES ('P001', 10)
  ON DUPLICATE KEY UPDATE stock = stock + 10;                                  -- MySQL
```

Équivalents SQLite, exécutés :

```sql
INSERT OR IGNORE INTO Etudiant (cne, nom) VALUES ('CNE1234567', 'Doublon');
CREATE TABLE Produit (ref TEXT PRIMARY KEY, stock INT);
INSERT INTO Produit VALUES ('P001', 10);
INSERT INTO Produit VALUES ('P001', 10) ON CONFLICT(ref) DO UPDATE SET stock = stock + 10;
REPLACE INTO Etudiant VALUES ('CNE2233445', 'Omar', 'Hassan', 23, 'Fès', 1);
SELECT nom, age, ville FROM Etudiant WHERE cne IN ('CNE1234567', 'CNE2233445');
SELECT * FROM Produit;
```

```sortie
nom | age | ville
Sara | 21 | Agadir
Omar | 23 | Fès
ref | stock
P001 | 20
```

> [!attention] MySQL écrit `INSERT IGNORE` et `ON DUPLICATE KEY UPDATE` ; SQLite écrit `INSERT OR IGNORE` et `ON CONFLICT(col) DO UPDATE`. `REPLACE INTO` existe dans les deux, avec le même sens (supprimer puis insérer).

> [!prof] `REPLACE` met à jour l'étudiant s'il existe (en réalité : suppression + insertion) ou l'insère sinon. Les colonnes non fournies reprennent leur DEFAULT, pas l'ancienne valeur ! `INSERT DELAYED` n'est plus supporté par InnoDB (MySQL ≥ 8).

## Idée 3 · INSERT … SELECT

On copie des lignes d'une table vers une autre, avec un filtre :

```sql
CREATE TABLE Etudiant_Agadir (cne CHAR(10), nom VARCHAR(50));
INSERT INTO Etudiant_Agadir (cne, nom)
  SELECT cne, nom FROM Etudiant WHERE ville IS NOT NULL AND ville = 'Agadir';
SELECT * FROM Etudiant_Agadir;
```

```sortie
cne | nom
CNE1234567 | Sara
```

Pas de mot-clé `VALUES` dans ce cas ; le nombre et les types des colonnes doivent correspondre.

## Idée 4 · UPDATE et DELETE

```sql
UPDATE Etudiant SET age = age + 1, ville = 'Béni Mellal' WHERE cne = 'CNE3344556';
DELETE FROM Etudiant WHERE age > 22;
SELECT cne, nom, age, ville FROM Etudiant;
```

```sortie
cne | nom | age | ville
CNE1234567 | Sara | 21 | Agadir
CNE3344556 | Youssef | 21 | Béni Mellal
CNE4455667 | Fahd | 22 | NULL
```

```etapes Une modification sûre
Écrire le SELECT :: SELECT * FROM Etudiant WHERE cne = 'CNE3344556'; → 1 ligne visée.
Remplacer SELECT * FROM par UPDATE … SET :: Garder exactement le même WHERE.
Vérifier :: Relancer le SELECT pour contrôler la nouvelle valeur.
```

| Commande | Supprime | WHERE | Remet AUTO_INCREMENT à 1 |
|---|---|---|---|
| `DELETE FROM t WHERE …` | les lignes choisies | oui | non |
| `TRUNCATE TABLE t` | toutes les lignes | non | **oui** |
| `DROP TABLE t` | la table entière | non | (table disparue) |

> [!retenir] Avec une clé étrangère, on ne peut pas supprimer une ligne **parente** encore référencée (ex. une filière qui a des étudiants), sauf si la clé a été déclarée `ON DELETE CASCADE` ou `SET NULL`. C'est la question 17 du TD3 : « supprimez le livre si c'est possible ».

## Niveau examen · IGNORE, REPLACE, ON DUPLICATE KEY : ce qui arrive vraiment à la ligne

Les trois variantes d'INSERT face à un doublon de clé reviennent dans les QCM. La différence qui piège : **REPLACE supprime puis réinsère** la ligne, donc les colonnes non fournies **repartent à leur valeur par défaut**.

Les exemples sont exécutés sous SQLite, dont la syntaxe diffère un peu de MySQL :

| MySQL (examen) | SQLite (exemples ci-dessous) | En cas de doublon de clé |
|---|---|---|
| INSERT IGNORE INTO … | INSERT OR IGNORE INTO … | la nouvelle ligne est ignorée, sans erreur |
| REPLACE INTO … | INSERT OR REPLACE INTO … | l'ancienne ligne est **supprimée**, la nouvelle insérée |
| INSERT … ON DUPLICATE KEY UPDATE c = … | INSERT … ON CONFLICT(clé) DO UPDATE SET c = … | l'ancienne ligne est **modifiée** |

```sql
CREATE TABLE piece (ref TEXT PRIMARY KEY, nom TEXT, prix INT, stock INT DEFAULT 0);
INSERT INTO piece VALUES ('P1','Clavier',200,10), ('P2','Souris',50,3);
INSERT OR IGNORE INTO piece VALUES ('P1','Clavier pro',250,7);
SELECT * FROM piece WHERE ref = 'P1';
```

```sortie
ref | nom | prix | stock
P1 | Clavier | 200 | 10
```

INSERT IGNORE : la ligne P1 n'a pas bougé.

```sql
INSERT OR REPLACE INTO piece (ref, prix) VALUES ('P1', 230);
SELECT * FROM piece WHERE ref = 'P1';
```

```sortie
ref | nom | prix | stock
P1 | NULL | 230 | 0
```

REPLACE avec seulement ref et prix : le nom est devenu **NULL** et le stock **0** (valeur par défaut). C'est presque toujours une erreur.

```sql
INSERT INTO piece (ref, prix) VALUES ('P2', 55)
  ON CONFLICT(ref) DO UPDATE SET prix = excluded.prix;
SELECT * FROM piece WHERE ref = 'P2';
```

```sortie
ref | nom | prix | stock
P2 | Souris | 55 | 3
```

ON DUPLICATE KEY UPDATE (ici ON CONFLICT) : seul le prix change, le nom et le stock sont gardés. En MySQL, on écrit `ON DUPLICATE KEY UPDATE prix = VALUES(prix)` (ou un alias de ligne depuis MySQL 8.0.19).

> [!retenir] Le nombre de « lignes affectées » renvoyé par MySQL est une question de QCM : avec ON DUPLICATE KEY UPDATE, **1** si la ligne a été insérée, **2** si une ligne existante a été modifiée, **0** si elle existait déjà avec les mêmes valeurs. Avec REPLACE, **2** quand une ligne a été remplacée (une suppression plus une insertion).

**UPDATE et DELETE sans WHERE.** `UPDATE piece SET prix = prix * 1.1` augmente **tous** les prix ; `DELETE FROM piece` vide la table. Réflexe d'examen et de métier : écris le WHERE **avant** le reste, et teste-le d'abord avec un SELECT.

```sql
UPDATE piece SET stock = stock + 5 WHERE stock < 5;
SELECT ref, stock FROM piece ORDER BY ref;
```

```sortie
ref | stock
P1 | 5
P2 | 8
```

> [!piege] `UPDATE piece SET prix = 60 AND stock = 2 WHERE ref = 'P2'` ne fait **pas** deux affectations : MySQL lit `prix = (60 AND stock = 2)`, une expression logique qui vaut 0 ou 1. Les affectations se séparent par des **virgules** : `SET prix = 60, stock = 2`.

## Ce qui tombe à l'examen

> [!prof] Environ **3 questions sur 30** en 2025 sur le LMD, dont REPLACE INTO et le comportement d'une colonne omise dans un INSERT. Les trois façons de gérer un doublon de clé sont un classique.

> [!retenir] Doublon de clé primaire : MySQL offre trois réponses, et le nombre de lignes affectées les distingue.

| Commande | Si la clé existe déjà | Lignes affectées |
|---|---|---|
| INSERT IGNORE | ne fait rien (avertissement) | 0 |
| INSERT … ON DUPLICATE KEY UPDATE | met à jour la ligne existante | 2 (1 si nouvelle ligne, 0 si rien ne change) |
| REPLACE INTO | supprime puis réinsère | 2 (1 si nouvelle ligne) |

> [!astuce] Avant tout UPDATE ou DELETE, écris d'abord le **SELECT avec le même WHERE** et compte les lignes. C'est le réflexe des pros : tu vois ce que tu vas modifier avant de le modifier.

> [!piege] Les NULL échappent aux comparaisons : `WHERE moyenne < 13` ne touche **pas** les étudiants sans moyenne. Pour eux, il faut `OR moyenne IS NULL`.

## S'exercer

```exercice Exercices types (TD3, TP2)
? (TD3 Q14) Corrige l'année de parution de « Introduction à Python » à 1995.
= UPDATE Livre SET annee_parution = 1995 WHERE titre = 'Introduction à Python';

? (TD3 Q16) Supprime l'association entre l'auteur Youssef Saad (id 2) et son livre.
= DELETE FROM Rediger WHERE id_auteur = 2; (on supprime la ligne de la table associative, pas l'auteur).

? (TD3 Q17) Peut-on supprimer le livre 101 alors qu'il est référencé dans Rediger ?
= Oui seulement si la clé étrangère de Rediger vers Livre est en ON DELETE CASCADE (c'est le cas dans la correction du TD3) : les lignes de Rediger sont supprimées avec lui. Sinon, MySQL refuse (erreur de contrainte de clé étrangère).
```

## Flashcards

```cartes
INSERT IGNORE (MySQL) :: Ignore la ligne en cas de doublon de clé, sans erreur.
ON DUPLICATE KEY UPDATE :: Si la clé existe déjà, modifie la ligne existante au lieu d'insérer.
REPLACE INTO :: Supprime la ligne de même clé puis insère la nouvelle (ou insère simplement).
Colonne omise dans un INSERT :: Elle prend sa valeur DEFAULT, sinon NULL.
UPDATE sans WHERE :: Modifie toutes les lignes de la table.
TRUNCATE vs DELETE :: TRUNCATE vide tout et réinitialise AUTO_INCREMENT ; DELETE peut filtrer avec WHERE.
INSERT … SELECT :: Insère le résultat d'une requête, sans VALUES.
```

## QCM du chapitre

```qcm
? Que fait REPLACE INTO Etudiant VALUES (5, 'Karim', NULL, DEFAULT, 15.5); ?
- Insère un deuxième étudiant numéro 5
- Supprime l'étudiant 5 sans le remplacer
- Génère une erreur à cause du NULL
+ Supprime puis réinsère l'étudiant 5 s'il existe
= Examen 2025.

? Une colonne omise dans un INSERT avec liste de colonnes prend :
+ sa valeur DEFAULT, ou NULL s'il n'y en a pas
- toujours 0
- la valeur saisie à la ligne d'avant
= Si elle est NOT NULL sans DEFAULT, MySQL strict refuse l'insertion.

? `UPDATE Etudiant SET ville = 'Rabat';` :
- ne modifie rien sans WHERE
+ modifie toutes les lignes
- provoque une erreur
= Le WHERE est facultatif : c'est le piège classique.

? Quelle commande vide une table et remet l'auto-incrément à zéro ?
- DELETE FROM t;
+ TRUNCATE TABLE t;
- DROP TABLE t;
= DROP supprime aussi la structure.

? Équivalent SQLite de INSERT IGNORE :
+ INSERT OR IGNORE
- INSERT SKIP
- IGNORE INSERT
= Même effet, autre syntaxe.

? INSERT INTO Produit VALUES ('P001', 10) ON DUPLICATE KEY UPDATE stock = stock + 10; alors que P001 a un stock de 10 :
- stock = 10
+ stock = 20
- erreur de doublon
= La ligne existante est mise à jour.

? Pour INSERT … SELECT :
- on écrit VALUES (SELECT …)
+ on écrit le SELECT directement après la liste de colonnes
- le SELECT doit renvoyer une seule ligne
= Le SELECT peut renvoyer plusieurs lignes.

? Supprimer une filière référencée par des étudiants (clé étrangère sans option) :
+ est refusé
- supprime aussi les étudiants
- met les étudiants à NULL
= Le comportement par défaut est RESTRICT / NO ACTION.

? INSERT DELAYED en MySQL 8 avec InnoDB :
- est le mode par défaut
+ n'est plus supporté
- accélère toujours les insertions
= Remarque de la séance 8.

? Plusieurs lignes en un seul INSERT s'écrivent :
+ VALUES (…), (…), (…)
- VALUES (…); VALUES (…)
- INSERT MULTI
= Syntaxe standard.

? INSERT IGNORE sur une clé déjà présente :
+ ignore la nouvelle ligne sans erreur
- remplace l'ancienne ligne
- modifie l'ancienne ligne
- provoque une erreur
= C'est le but de IGNORE : transformer l'erreur de doublon en avertissement.

? REPLACE INTO piece (ref, prix) VALUES ('P1', 230) sur une ligne P1 existante : que devient son nom ?
- Il est conservé
+ NULL (ou sa valeur par défaut)
- Il devient 'P1'
- La requête échoue
= REPLACE supprime la ligne puis insère une ligne neuve avec seulement ref et prix.

? Quelle instruction modifie la ligne existante en gardant les autres colonnes ?
- REPLACE INTO
- INSERT IGNORE
+ INSERT … ON DUPLICATE KEY UPDATE
- INSERT INTO … VALUES
= Elle fait un UPDATE de la ligne en conflit.

? Lignes affectées par ON DUPLICATE KEY UPDATE quand une ligne existante est modifiée :
- 1
- 0
- 3
+ 2
= Convention MySQL : 1 pour une insertion, 2 pour une modification, 0 si rien ne change.

? Lignes affectées par un REPLACE qui remplace une ligne existante :
+ 2
- 1
- 0
- -1
= Une suppression plus une insertion.

? UPDATE piece SET prix = 60, stock = 2 WHERE ref = 'P2' :
- modifie toutes les lignes
+ modifie deux colonnes de la ligne P2
- est une erreur de syntaxe
- ne modifie que le prix
= Les affectations se séparent par des virgules.

? UPDATE piece SET prix = 60 AND stock = 2 WHERE ref = 'P2' en MySQL :
- met prix à 60 et stock à 2
- est refusé
+ met prix à 0 ou 1
- met stock à 2 seulement
= AND est un opérateur logique : prix reçoit la valeur de (60 AND stock = 2).

? DELETE FROM piece sans WHERE :
- supprime la table
- ne fait rien
- demande une confirmation
+ supprime toutes les lignes
= La structure reste ; seules les lignes partent. DROP supprimerait la table.

? Le bon réflexe avant un UPDATE ou un DELETE sur des données réelles :
+ tester la condition avec un SELECT
- faire un TRUNCATE
- désactiver les clés étrangères
- supprimer le WHERE
= Le SELECT montre exactement les lignes qui seront touchées.
```

## Pour viser 18+

```exercice LMD sur la base du TP2
? Sur la base du TP2 (10 étudiants), combien de lignes modifie UPDATE etudiant SET moyenne = moyenne + 1 WHERE moyenne < 13; ?
reponse: 3
= **3** : Kamal (12,80), Said (11,50) et Salma (12,50). Hanane, qui n'a pas de moyenne (NULL), n'est pas touchée : NULL < 13 n'est ni vrai ni faux.
? Combien de lignes supprime DELETE FROM etudiant WHERE ville IS NULL; ?
reponse: 1
= **1** : Saad, dont la ville est NULL. Avec `WHERE ville = NULL`, la requête ne supprimerait rien.
? En MySQL, combien de lignes affectées annonce REPLACE INTO quand la clé existait déjà ?
reponse: 2
= **2** : une ligne supprimée plus une ligne insérée. Si la clé n'existait pas, MySQL annonce 1.
```
