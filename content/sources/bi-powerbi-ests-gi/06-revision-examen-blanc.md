---
id: revision-bi
titre: Révision et examen blanc · questions de cours et cas « magasin »
seance: Synthèse des deux cours du Pr Oubedda et du document « Tableau de bord »
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 5.

```exercice Vérifie ton prérequis
? Combien de lettres dans OLAP ?
reponse: 4
= Online Analytical Processing.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une définition + un exemple ».** Pour chaque question de cours, donne la définition du cours puis un exemple concret (un magasin, une école) : c'est ce qui montre que tu as compris.

> [!piege] Réciter la liste des logiciels d'ETL. On attend plutôt le **rôle** de l'ETL et ses trois étapes.

À la fin, tu as révisé tout le module et traité un cas complet.

## Idée 1 · Les définitions à savoir

| Notion | Définition courte |
|---|---|
| BI | informatique à l'usage des décideurs, pour piloter et décider |
| ETL | extraire, transformer, charger les données des sources vers l'entrepôt |
| entrepôt | base décisionnelle qui centralise, historise et stabilise les données |
| datamart | sous-ensemble de l'entrepôt pour un métier |
| OLAP | analyse multidimensionnelle rapide sur un hypercube |
| KPI | indicateur relié à un objectif mesurable |
| tableau de bord | synthèse stable et régulière d'indicateurs pour piloter |

## Idée 2 · Cas « magasin de pièces détachées »

```etapes Un magasin veut suivre ses ventes à Salé et Rabat
Sources :: caisse (base SQL), fichier Excel des achats, site web de commande.
ETL :: extraire chaque jour ; transformer (mêmes codes produits, dates au même format, doublons supprimés) ; charger dans l'entrepôt.
Modèle :: table de faits Ventes (date, produit, magasin, quantité, CA) ; dimensions Date, Produit, Magasin.
Analyse OLAP :: CA par mois (drill-down depuis l'année), tranche « Salé » (slicing).
Tableau de bord :: carte « CA du mois », courbe mensuelle, barres par famille de produits, feu rouge si le taux de réalisation < 90 %.
```

## Idée 3 · Exemple de calculs du cas

```python
prevu, realise = 120000, 102000
commandes, ca = 340, 102000
print("Taux de réalisation :", realise / prevu * 100, "%")
print("Panier moyen :", round(ca / commandes, 2), "DH")
```

```sortie
Taux de réalisation : 85.0 %
Panier moyen : 300.0 DH
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet du Pr Oubedda n'a été fourni : ce qui suit vient du cours. Attends-toi à un mélange de questions de cours (définitions, schéma d'architecture, opérations OLAP) et d'un petit cas d'entreprise où l'on choisit des KPI et calcule des écarts. Une définition précise et un schéma propre rapportent la majorité des points. Refais l'examen blanc (questions de cours et cas « magasin ») en temps limité, puis compare avec le corrigé.

```etapes
Cours :: définitions courtes et précises
Schéma :: architecture du système BI
Cas :: KPI, écarts et interprétation
Conclusion :: une recommandation pour la direction
```

> [!astuce] Dans le cas d'entreprise, termine chaque calcul par une phrase de décision (« l'écart est défavorable de 8 % : relancer les ventes de la région Nord »). La BI sert à décider, le correcteur l'attend.

> [!attention] Ce qui coûte des points : des calculs justes sans interprétation, et des définitions recopiées sans exemple.

## S'exercer

```exercice Examen blanc
? Ex. 1. Dans le cas, le taux de réalisation (85 %) déclenche-t-il le feu rouge (seuil 90 %) ? (1 = oui, 0 = non)
reponse: 1
= 85 < 90.

? Ex. 2. Combien de tables dans le modèle en étoile du cas (faits + dimensions) ?
reponse: 4
= Ventes + Date, Produit, Magasin.

? Ex. 3. Combien d'étapes dans l'ETL ?
reponse: 3
= Extract, Transform, Load.

? Ex. 4. Panier moyen si le CA vaut 45 000 DH pour 150 commandes ?
reponse: 300
= $45\,000 / 150$.
```

## Flashcards

```cartes
Réponse type à « Qu'est-ce que l'ETL ? » :: extraire de sources hétérogènes, transformer (nettoyer, standardiser), charger dans l'entrepôt.
Réponse type à « Entrepôt ou datamart ? » :: le datamart est un sous-ensemble métier de l'entrepôt.
Réponse type à « Drill-down ? » :: zoomer vers un niveau plus détaillé d'une dimension.
Cas « magasin » :: faits Ventes, dimensions Date, Produit, Magasin.
Seuil d'alerte :: un taux de réalisation sous l'objectif passe au rouge.
```

## QCM du chapitre

```qcm
? Les doublons sont supprimés pendant…
- l'extraction
+ la transformation
- la présentation
= Nettoyage.

? Dans le cas, « Magasin » est…
+ une dimension
- une mesure
- un fait
= Axe d'analyse.

? Dans le cas, « quantité vendue » est…
+ une mesure
- une dimension
- une source
= Valeur chiffrée.

? Passer de « 2026 » à « janvier, février… » est…
+ un drill-down
- un drill-up
- une rotation
= Plus de détail.

? Le site web de commande est…
+ une source de données
- un datamart
- un KPI
= Il alimente l'ETL.

? Pour la direction commerciale seule, on crée…
+ un datamart commercial
- un nouvel entrepôt complet
- une base opérationnelle
= Vue métier.

? Un KPI pertinent pour la logistique du magasin est…
+ le nombre de ruptures de stock
- le turnover
- le taux de conversion du site
= Gestion des stocks.

? La couche qui fait « tourner » la caisse au quotidien est…
+ la base opérationnelle
- l'entrepôt
- le tableau de bord
= Fonctionnement normal.

? Le contrôleur de gestion utilise le tableau de bord pour…
+ analyser les écarts et proposer des corrections
- saisir les ventes au jour le jour
- administrer les serveurs de données
= Pilotage.

? Pentaho est cité comme…
+ une suite BI complète (ETL, OLAP, rapports, data mining)
- un langage de requêtes pour les cubes OLAP
- un entrepôt de données prêt à l'emploi
= Suite libre.
```
