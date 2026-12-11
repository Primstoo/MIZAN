---
id: olap-hypercube
titre: OLAP et hypercube · faits, dimensions, drill-down, slicing
seance: « Business Intelligence - Introduction » (OLAP, hypercube, opérations) · « POWER BI » (analyses multidimensionnelles)
importance: 5
---

## Avant de commencer

Il faut savoir lire un tableau croisé : des lignes, des colonnes et une valeur à chaque croisement.

```exercice Vérifie ton prérequis
? Un tableau croisé de 4 produits sur 3 villes a combien de cases de valeurs ?
reponse: 12
= $4\times3$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « Rubik's cube de chiffres ».** Chaque axe du cube est une **dimension** (produit, géographie, temps) ; chaque petite case contient une **mesure** (chiffre d'affaires). Analyser, c'est tourner, couper ou zoomer dans ce cube.

> [!piege] Inverser drill-up et drill-down. **Down = descendre dans le détail** (année → mois → jour) ; **up = remonter vers la synthèse**.

À la fin, tu nommes l'opération OLAP qui répond à une question de décideur.

## Idée 1 · Faits, mesures, dimensions

- **Dimension** : axe d'analyse (Produit, Géographie, Temps), souvent hiérarchisé (jour → mois → année ; ville → région → pays).
- **Mesure** (métrique) : valeur chiffrée analysée (chiffre d'affaires, quantité).
- **Table de faits** : une ligne par événement (une vente), avec les clés des dimensions et les mesures.

```html
<svg viewBox="0 0 260 180" style="width:100%;max-width:300px;display:block;margin:10px auto" role="img" aria-label="Hypercube à trois dimensions : produit, géographie et temps ; une tranche colorée représente le slicing sur une année">
<g font-family="sans-serif" font-size="12" fill="currentColor" stroke="currentColor" fill-opacity="0">
<polygon points="40,60 160,60 160,160 40,160"/><polygon points="40,60 90,20 210,20 160,60"/><polygon points="160,60 210,20 210,120 160,160"/>
<polygon points="40,60 80,60 80,160 40,160" fill="#D9824F" fill-opacity=".35" stroke="#D9824F"/>
<polygon points="40,60 90,20 130,20 80,60" fill="#D9824F" fill-opacity=".35" stroke="#D9824F"/>
</g>
<g font-family="sans-serif" font-size="12" fill="currentColor">
<text x="70" y="176">Produit</text><text x="214" y="80">Géographie</text><text x="100" y="14">Temps</text><text x="44" y="110" fill="#D9824F">2026</text>
</g></svg>
```

## Idée 2 · Les opérations sur l'hypercube

| Opération | Effet | Question type |
|---|---|---|
| rotate | changer le couple de dimensions affiché | « Montre-moi par ville plutôt que par produit » |
| slicing | extraire une tranche (une valeur d'une dimension) | « Seulement l'année 2026 » |
| scoping (dice) | extraire un bloc (plusieurs valeurs) | « Salé et Rabat, au 1er trimestre » |
| drill-up | synthétiser : monter dans la hiérarchie | « Le total de l'année » |
| drill-down | zoomer : descendre dans la hiérarchie | « Le détail par mois » |
| drill-through | accéder aux lignes détaillées derrière un total | « Quelles ventes font ce total ? » |

```python
import pandas as pd

ventes = pd.DataFrame({
    "ville": ["Salé", "Salé", "Rabat", "Rabat", "Salé", "Rabat"],
    "produit": ["PC", "Souris", "PC", "Souris", "PC", "PC"],
    "mois": ["Jan", "Jan", "Jan", "Fév", "Fév", "Fév"],
    "ca": [8000, 300, 9000, 250, 7000, 6000],
})
print(ventes.pivot_table(index="ville", columns="produit", values="ca", aggfunc="sum"))
print("Slicing mois = Jan :", ventes[ventes.mois == "Jan"].ca.sum())
print("Drill-up (total) :", ventes.ca.sum())
```

```sortie
produit     PC  Souris
ville                 
Rabat    15000     250
Salé     15000     300
Slicing mois = Jan : 17300
Drill-up (total) : 30550
```

## Idée 3 · Le schéma en étoile

```flux Schéma en étoile
Dimension Produit -> Table de faits Ventes (clés + CA, quantité) <- Dimension Temps
Dimension Géographie -> Table de faits Ventes
```

La table de faits est au centre, les dimensions autour : c'est la forme de l'entrepôt qui permet l'analyse « selon des dimensions hiérarchisées » du cours. C'est aussi la forme conseillée pour un modèle Power BI.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet du Pr Oubedda n'a été fourni : ce qui suit vient du cours. Attends-toi à un mélange de questions de cours (définitions, schéma d'architecture, opérations OLAP) et d'un petit cas d'entreprise où l'on choisit des KPI et calcule des écarts. Une définition précise et un schéma propre rapportent la majorité des points. Question probable : sur un cube ventes (produit, magasin, temps), dire quelle opération donne un résultat demandé.

```etapes
Faits et mesures :: ce qu'on compte (montant, quantité)
Dimensions :: les axes d'analyse (produit, lieu, temps)
Opération :: drill-down (plus de détail), drill-up (synthèse), slicing (une valeur fixée), dicing ou scoping (un bloc)
Résultat :: décrire le tableau obtenu
```

> [!astuce] « Down » descend dans le détail (année vers mois), « up » remonte vers le total. Pense à un ascenseur qui descend vers les étages détaillés.

> [!attention] Ce qui coûte des points : inverser drill-up et drill-down, et confondre une mesure avec une dimension.

## S'exercer

```exercice Exercices types
? Dans l'exemple, chiffre d'affaires des PC à Rabat ?
reponse: 15000
= 9000 + 6000.

? Chiffre d'affaires total de février ?
reponse: 13250
= 250 + 7000 + 6000.

? Un cube a 3 dimensions de 10, 4 et 12 valeurs. Combien de cases ?
reponse: 480
= $10\times4\times12$.

? Chiffre d'affaires total de Salé ?
reponse: 15300
= 8000 + 300 + 7000.
```

## Flashcards

```cartes
OLAP :: Online Analytical Processing, analyse multidimensionnelle rapide.
Dimension :: axe d'analyse (produit, temps, géographie).
Mesure :: valeur chiffrée dans les cases (CA, quantité).
Slicing :: extraire une tranche du cube (une valeur d'une dimension).
Drill-down :: zoomer vers le détail.
Drill-up :: remonter vers la synthèse.
Drill-through :: accéder aux lignes détaillées derrière un agrégat.
Schéma en étoile :: table de faits au centre, dimensions autour.
```

## QCM du chapitre

```qcm
? Passer du CA annuel au CA mensuel est…
+ un drill-down
- un drill-up
- un slicing
= Descendre dans la hiérarchie du temps.

? Ne garder que l'année 2026 est…
- un drill-up
+ un slicing
- une rotation
= Une tranche.

? Le chiffre d'affaires est…
+ une mesure
- une dimension
- une hiérarchie
= Valeur analysée.

? Le temps est…
- une mesure
+ une dimension
- un fait
= Axe d'analyse.

? Échanger les axes « ville » et « produit » d'un tableau croisé est…
+ une rotation (rotate)
- un drill-through
- un chargement
= Changer le couple de dimensions.

? Dans un schéma en étoile, au centre on trouve…
+ la table de faits
- la dimension temps
- le tableau de bord
= Dimensions autour.

? Voir les ventes individuelles derrière un total est…
- un drill-up
+ un drill-through
- un slicing
= Accès au détail élémentaire.

? Une hiérarchie de la dimension géographie est…
+ ville → région → pays
- PC → souris
- CA → marge
= Niveaux de détail.

? Le scoping extrait…
+ un bloc (plusieurs valeurs sur plusieurs dimensions)
- une seule case, à l'intersection des dimensions
- tout le cube, résumé en un total
= Plus général que le slicing.

? Un tableau croisé dynamique (pivot) est…
+ une vue 2D d'un cube
- un ETL
- une base opérationnelle
= Lignes et colonnes = deux dimensions.
```
