---
id: architecture-etl
titre: Architecture d'un système BI · sources, ETL, entrepôt de données, datamarts
seance: « Business Intelligence - Introduction » (architecture, stockage, fonctions, ETL) · « POWER BI » (architecture en 5 blocs, 9 étapes de l'ETL)
importance: 5
---

## Avant de commencer

Il faut savoir qu'une base de données range des tables de lignes et de colonnes.

```exercice Vérifie ton prérequis
? Combien de lettres dans le sigle ETL ?
reponse: 3
= Extract, Transform, Load.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « usine de traitement de l'eau ».** Les sources sont les rivières (eau sale, de partout), l'ETL est l'usine (filtrer, traiter), l'entrepôt est le château d'eau (propre, stable), les datamarts sont les robinets de chaque quartier.

> [!piege] Croire que l'entrepôt remplace la base opérationnelle. La base opérationnelle fait **tourner** l'entreprise au quotidien ; l'entrepôt garde **l'historique** pour l'analyse.

À la fin, tu dessines l'architecture d'un système BI et tu expliques chaque bloc.

## Idée 1 · Les 5 blocs de l'architecture

```flux Architecture d'un système BI (cours « POWER BI »)
(1) sources de données -> (2) outils ETL -> (3) entrepôt et magasins de données -> (4) logiciels d'analyse (OLAP, data mining) -> (5) résultats : rapports, tableaux de bord, scorecards
```

**Sources hétérogènes** : fichiers plats, fichiers Excel, bases de données (DB2, Oracle, SQL Server), services web, données massives, web scraping.

## Idée 2 · ETL : Extract, Transform, Load

| Étape | Ce qu'on fait |
|---|---|
| Extract | extraire les données des sources hétérogènes |
| Transform | nettoyer, standardiser, recoder (forme canonique unique), agréger |
| Load | charger dans l'entrepôt |

```etapes Les 9 étapes de mise en place de l'ETL (cours)
1-2 :: déterminer les données nécessaires, puis les sources internes et externes qui les contiennent.
3-4 :: spécifier les règles d'extraction, puis les règles de transformation et de nettoyage.
5-6 :: planifier les agrégations ; préparer la zone de préparation et les outils de qualité.
7 :: définir les procédures de chargement.
8-9 :: ETL des tables de dimensions, puis ETL des tables de faits.
```

> [!retenir] On charge les **dimensions avant les faits** : une ligne de fait (une vente) fait référence à un produit, un client, une date qui doivent déjà exister.

Logiciels d'ETL cités : Microsoft SSIS, Informatica PowerCenter, Talend, Pentaho Data Integration, Oracle Data Integrator, SAP Data Services, SAS Data Integration Studio…

## Idée 3 · Base opérationnelle, entrepôt, datamart

| | Base opérationnelle | Entrepôt (data warehouse) | Datamart |
|---|---|---|---|
| rôle | fonctionnement quotidien | stockage pour la BI | vue d'un métier |
| historique | court | toute l'histoire de l'entreprise | selon le besoin |
| format | change dans le temps | stable | stable, simplifié |
| utilisateurs | employés, applications | analystes | décideurs d'un service |

Le **datamart** est un **sous-ensemble** de l'entrepôt, orienté vers un service (marketing, RH) : moins de données, plus facile à comprendre, temps de réponse meilleurs.

## Idée 4 · Les quatre fonctions

```flux Fonctions d'un système décisionnel
collecte (datapumping) -> intégration (entrepôt unique, fiable) -> diffusion (selon le profil, OLAP) -> présentation (IHM : rapports, visualisation)
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet du Pr Oubedda n'a été fourni : ce qui suit vient du cours. Attends-toi à un mélange de questions de cours (définitions, schéma d'architecture, opérations OLAP) et d'un petit cas d'entreprise où l'on choisit des KPI et calcule des écarts. Une définition précise et un schéma propre rapportent la majorité des points. Question probable : dessiner l'architecture d'un système BI et expliquer le rôle de l'ETL, de l'entrepôt et des datamarts.

```etapes
Sources :: bases opérationnelles, fichiers, données externes
ETL :: extraire, transformer (nettoyer, harmoniser), charger
Entrepôt :: données historisées, intégrées, orientées sujet
Datamarts :: sous-ensembles de l'entrepôt par métier
Restitution :: rapports, tableaux de bord, analyses OLAP
```

> [!astuce] Dessine le schéma de gauche à droite, avec une flèche par flux : le correcteur vérifie d'abord l'ordre des blocs, puis les noms.

> [!attention] Ce qui coûte des points : dire que l'entrepôt remplace la base opérationnelle, et oublier l'étape Transform de l'ETL.

## S'exercer

```exercice Exercices types
? Combien d'étapes dans la mise en place de l'ETL selon le cours ?
reponse: 9
= De « déterminer les données » à « ETL des tables de faits ».

? Combien de blocs dans l'architecture d'un système BI du cours ?
reponse: 5
= Sources, ETL, stockage, analyse, résultats.

? Combien de fonctions d'un système décisionnel ?
reponse: 4
= Collecte, intégration, diffusion, présentation.
```

## Flashcards

```cartes
ETL :: Extract (extraire), Transform (nettoyer, standardiser), Load (charger).
Entrepôt de données :: base décisionnelle qui centralise et historise les données de l'entreprise.
Datamart :: sous-ensemble de l'entrepôt orienté vers un métier.
Base opérationnelle :: données du fonctionnement quotidien, peu d'historique.
Ordre de chargement :: dimensions puis faits.
Fonctions du décisionnel :: collecte, intégration, diffusion, présentation.
```

## QCM du chapitre

```qcm
? Le T de ETL signifie…
- Transfer
+ Transform
- Table
= Nettoyage et standardisation.

? Un datamart est…
+ un sous-ensemble métier de l'entrepôt
- une base opérationnelle
- un logiciel de visualisation
= Magasin de données.

? L'historique complet de l'entreprise est conservé dans…
- la base opérationnelle
+ l'entrepôt de données
- le tableau de bord
= Archivage pour la BI.

? Dans l'ETL, on charge en dernier…
- les tables de dimensions
+ les tables de faits
- les sources
= Les faits référencent les dimensions.

? Un fichier Excel est…
+ une source de données possible
- un entrepôt de données à lui seul
- un datamart pour un métier
= Sources hétérogènes.

? Mettre toutes les dates au même format, c'est…
- extraire
+ transformer
- charger
= Recodage, forme canonique.

? Le datamart améliore…
+ les temps de réponse pour un service
- la taille de l'entrepôt
- la vitesse du réseau
= Moins de données, ciblées.

? La fonction de présentation concerne…
- l'extraction des données sources
+ l'interface avec l'utilisateur final
- le stockage dans l'entrepôt
= Rapports, visualisation.

? SSIS est…
+ un outil d'ETL de Microsoft
- un tableau de bord
- une base opérationnelle
= SQL Server Integration Services.

? La base opérationnelle a un format qui…
+ peut changer dans le temps
- reste figé une fois créé
- est un cube à plusieurs dimensions
= Contrairement à l'entrepôt.
```
