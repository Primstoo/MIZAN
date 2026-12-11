---
id: power-bi-pratique
titre: Premiers pas dans Power BI Desktop · données, Power Query, modèle, mesures DAX, visuels
seance: Ajout ToumaiLearn (manipulation non détaillée dans les supports) · exemple « Dashboard Power BI pour piloter vos ventes e-commerce »
importance: 4
---

## Avant de commencer

Il faut connaître l'ETL et le schéma en étoile (chapitres 2 et 3).

```exercice Vérifie ton prérequis
? Dans un schéma en étoile Ventes / Produit / Date / Ville, combien de tables de dimensions ?
reponse: 3
= Produit, Date, Ville.
```

## Comment aborder ce chapitre

> [!attention] Ce chapitre est un **ajout** : les diapos montrent des tableaux de bord Power BI mais pas la manière de les construire. Les menus cités sont ceux de Power BI Desktop en français (version 2025-2026) ; ils peuvent changer légèrement.

> [!astuce] **Pense « les 4 vues = la chaîne BI ».** Power BI Desktop reprend toute la chaîne du cours : obtenir les données (Extract), Power Query (Transform), Modèle (entrepôt en étoile), Rapport (présentation).

> [!piege] Faire les calculs dans des colonnes Excel avant l'import. Les totaux et pourcentages se font en **mesures DAX**, qui se recalculent selon les filtres.

À la fin, tu sais construire un petit tableau de bord des ventes de A à Z.

## Idée 1 · Les étapes dans Power BI Desktop

```etapes Un tableau de bord des ventes
Obtenir les données :: Accueil → Obtenir les données → Excel (ou CSV, SQL Server, Web).
Transformer :: Transformer les données ouvre Power Query : types de colonnes, suppression des lignes vides, remplacement des valeurs, colonnes calculées simples. Fermer et appliquer.
Modéliser :: vue Modèle : relier Ventes[IdProduit] à Produits[IdProduit] (plusieurs à un), etc. On obtient une étoile.
Mesurer :: Nouvelle mesure, en DAX : totaux, marges, taux.
Visualiser :: vue Rapport : carte (KPI), histogramme, secteurs, carte géographique, segment (filtre).
Publier :: Publier vers le service Power BI (en ligne) pour partager et planifier l'actualisation.
```

## Idée 2 · Mesures DAX de base

```text
Total CA      = SUM(Ventes[CA])
Total Coût    = SUM(Ventes[Coût])
Marge         = [Total CA] - [Total Coût]
Taux de marge = DIVIDE([Marge], [Total CA])
CA Salé       = CALCULATE([Total CA], Villes[Ville] = "Salé")
Nb commandes  = DISTINCTCOUNT(Ventes[IdCommande])
Panier moyen  = DIVIDE([Total CA], [Nb commandes])
```

> [!retenir] `DIVIDE(a, b)` vaut mieux que `a / b` : il renvoie vide au lieu d'une erreur quand b vaut 0. `CALCULATE` change le filtre d'une mesure.

Ce que calculent ces mesures, vérifié sur un petit jeu de données :

```python
ventes = [  # (commande, ville, CA, coût)
    (1, "Salé", 1200, 900), (1, "Salé", 300, 200), (2, "Rabat", 2500, 1800),
    (3, "Salé", 800, 650), (4, "Rabat", 1200, 1000),
]
ca = sum(v[2] for v in ventes)
cout = sum(v[3] for v in ventes)
commandes = len({v[0] for v in ventes})
print("Total CA", ca, "| Marge", ca - cout, "| Taux de marge", round((ca - cout) / ca * 100, 1), "%")
print("CA Salé", sum(v[2] for v in ventes if v[1] == "Salé"), "| Panier moyen", ca / commandes)
```

```sortie
Total CA 6000 | Marge 1450 | Taux de marge 24.2 %
CA Salé 2300 | Panier moyen 1500.0
```

## Idée 3 · Choisir le bon visuel

| Question | Visuel |
|---|---|
| un chiffre clé (CA du mois) | carte / KPI |
| comparer des catégories | histogramme / barres |
| évolution dans le temps | courbe |
| part d'un total (peu de parts) | secteurs / anneau |
| par ville / pays | carte géographique |
| laisser l'utilisateur filtrer | segment (slicer) |

## Ce qui tombe à l'examen

> [!prof] Aucun sujet du Pr Oubedda n'a été fourni : ce qui suit vient du cours. Attends-toi à un mélange de questions de cours (définitions, schéma d'architecture, opérations OLAP) et d'un petit cas d'entreprise où l'on choisit des KPI et calcule des écarts. Une définition précise et un schéma propre rapportent la majorité des points. La pratique sur Power BI se teste surtout en TP ; à l'écrit, attends-toi à décrire les étapes ou à choisir un visuel.

```etapes
Obtenir les données :: importer Excel, CSV ou base de données
Power Query :: nettoyer et transformer (la partie ETL)
Modèle :: relier les tables par leurs clés
Mesures DAX :: totaux et ratios qui suivent les filtres
Visuels :: choisir le graphique selon la question posée
```

> [!astuce] Le bon visuel suit la question : une évolution dans le temps donne une courbe, une comparaison donne des barres, une part d'un total donne un anneau, une cible donne une jauge.

> [!attention] Ce qui coûte des points : calculer les totaux dans Excel avant l'import, et choisir un camembert pour une évolution dans le temps.

## S'exercer

```exercice Exercices types
? Dans l'exemple, nombre de commandes distinctes ?
reponse: 4
= Commandes 1, 2, 3, 4.

? Dans l'exemple, marge réalisée à Rabat ?
reponse: 900
= $(2500 + 1200) - (1800 + 1000)$.

? `DIVIDE(10, 0)` renvoie-t-il une erreur ? (1 = oui, 0 = non)
reponse: 0
= Il renvoie une valeur vide.
```

## Flashcards

```cartes
Power Query :: éditeur de transformation des données (le T de l'ETL).
Vue Modèle :: relations entre tables (schéma en étoile).
Mesure DAX :: calcul dynamique qui suit les filtres (SUM, DIVIDE, CALCULATE).
DIVIDE :: division protégée contre la division par zéro.
CALCULATE :: évalue une mesure dans un filtre modifié.
Segment (slicer) :: visuel qui filtre le rapport.
Service Power BI :: version en ligne pour partager et actualiser.
```

## QCM du chapitre

```qcm
? Nettoyer les données dans Power BI se fait dans…
+ Power Query
- la vue Rapport
- le service en ligne
= Transformer les données.

? Relier Ventes et Produits se fait dans…
- Power Query
+ la vue Modèle
- un segment
= Relations.

? Pour une évolution mensuelle du CA, le visuel adapté est…
+ une courbe
- des secteurs
- une carte géographique
= Le temps en abscisse.

? `DIVIDE([Marge], [Total CA])` calcule…
+ le taux de marge
- le CA total
- le nombre de commandes
= Marge / CA.

? Un segment (slicer) sert à…
- dessiner une carte
+ filtrer le rapport
- importer des données
= Filtre interactif.

? Une mesure DAX…
+ se recalcule selon les filtres
- est figée à l'import
- ne marche qu'avec Excel
= Calcul dynamique.

? `CALCULATE([Total CA], Villes[Ville] = "Salé")` donne…
+ le CA de Salé
- le CA hors Salé
- le nombre de villes
= Filtre modifié.

? Pour partager un tableau de bord en ligne, on…
+ le publie vers le service Power BI
- l'exporte en PDF et l'imprime
- l'envoie par mail en fichier .txt
= Service en ligne.

? Power BI Desktop correspond à quelle chaîne du cours ?
+ ETL → modèle → présentation
- la collecte des données, sans le reste
- le stockage dans un entrepôt
= Toute la chaîne.

? Pour un seul chiffre clé, on utilise…
+ une carte (KPI)
- un nuage de points
- un tableau de 1000 lignes
= Lisible d'un coup d'œil.
```
