# Journal des contrôles · bdd-sql

- Supports : cours « Algèbre relationnelle & langage SQL » du Pr Y. Madani (séances 1 à 11, mars à mai 2026), TD2, TD3, TD4, TP1 à TP4, examen final 2024-2025 (session ordinaire, QCM de 30 questions en 1 h 30).
- Toutes les requêtes et les réponses chiffrées des exercices ont été exécutées sous SQLite ; les comportements propres à MySQL (REPLACE, ON DUPLICATE KEY UPDATE, SET, GRANT) viennent de la documentation MySQL.
- Erreurs relevées dans les supports : apostrophes fautives dans le script d'insertion du TP2 ; table Formation_Examen incomplète dans la diapo de la division.

date | question | notion | couverte | niveau entraîné | action
---|---|---|---|---|---
2025 | ≈ 10 QCM MySQL et LDD (port, InnoDB, CHAR/VARCHAR, SET, TIMESTAMP, DROP INDEX) | sql-ldd | oui | appliquer | tableau des syntaxes et exercices chiffrés (chap. 5)
2025 | ≈ 7 QCM d'algèbre relationnelle (σ, π, ρ, τ, jointure naturelle, externes) | algebre-base, algebre-jointures | oui | appliquer | exercices de comptage de lignes (chap. 3 et 4)
2025 | 4 QCM index, vues, utilisateurs | index-vues-utilisateurs | oui | appliquer | exercices sur une vue et GRANT (chap. 9)
2025 | ≈ 3 QCM DF et MCD, 1 QCM 2NF | bdd-merise-mcd, mld-normalisation | oui | appliquer | cardinalités et décomposition en 3NF (chap. 1 et 2)
2025 | ≈ 3 QCM LMD (REPLACE, colonne omise), 2 QCM jointures SQL, LIKE | sql-lmd, sql-select, sql-jointures | oui | appliquer | exercices sur la base du TP2 (chap. 6 à 8)
2026-12-12 | Approfondissement niveau examen (chapitres 1 à 9) et examen blanc n°2 (30 questions, format de l'annale 2025) | toutes | oui | analyser | 109 QCM ajoutés (121 → 230), toutes les requêtes et sorties exécutées sous SQLite ; pièges NULL, NOT IN, REPLACE, LIMIT, préfixe d'index ; barème de l'examen blanc supposé (1 point par question)
