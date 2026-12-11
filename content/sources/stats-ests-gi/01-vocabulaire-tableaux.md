---
id: vocabulaire-tableaux
titre: Vocabulaire et tableaux · population, variables, effectifs, fréquences, cumulés, diagrammes
seance: Cours « Statistiques descriptives » (introduction, opérateur somme, tableaux et graphiques) · TD 1, exercices 1, 2 et 4
importance: 5
---

## Avant de commencer

Il faut savoir calculer un pourcentage : une part divisée par le total, fois 100.

```exercice Vérifie ton prérequis
? 60 personnes sur 300 ont les yeux bleus. Quel pourcentage ?
reponse: 20
= 60 / 300 = 0,2, soit 20 %.
```

## Comment aborder ce chapitre

> [!astuce] **Commence toujours par la nature de la variable.** Qualitative ou quantitative, discrète ou continue : c'est elle qui décide du tableau, du graphique et des calculs permis. La première question de chaque sujet d'examen est « Quel type est la variable ? ».

> [!piege] Croire qu'une variable codée par des chiffres est quantitative. Dans le TD, les villes sont codées 1 à 6 : la variable reste **qualitative nominale** (la « moyenne des villes » n'a aucun sens).

À la fin, tu sais construire le tableau statistique complet (effectifs, fréquences, cumulés) et choisir le bon graphique.

## Idée 1 · Le vocabulaire

| Mot | Définition | Exemple (examen 2023-2024) |
|---|---|---|
| population | ensemble étudié | les 1000 ménages |
| individu | un élément de la population | un ménage |
| caractère (variable) | ce qu'on observe | le nombre de pièces du logement |
| modalité | valeur possible du caractère | 1, 2, 3, 4 ou 5 pièces |
| effectif $n_i$ | nombre d'individus de la modalité $i$ | 296 ménages ont 3 pièces |
| fréquence $f_i$ | $f_i = n_i / n$ | $296/1000 = 0{,}296$ |

```grille Les quatre types de variables
#cols: type exemple graphique
#rows: 1 2 3 4
*qualitative_nominale couleur_des_yeux barres_ou_camembert
*qualitative_ordinale mention barres_dans_l'ordre
!quantitative_discrète nombre_de_pièces bâtons
!quantitative_continue salaire_en_DH histogramme
```

> [!retenir] **Quantitative** = les calculs (somme, moyenne) ont un sens. **Discrète** = valeurs isolées (souvent entières) ; **continue** = n'importe quelle valeur d'un intervalle, présentée en **classes**.

## Idée 2 · L'opérateur somme

$\sum_{i=1}^{k} n_i x_i = n_1x_1 + n_2x_2 + \dots + n_kx_k$. Propriétés du cours :

- $\sum k\,a_i = k \sum a_i$ (on sort une constante) ;
- $\sum (a_i + b_i) = \sum a_i + \sum b_i$ ;
- $\sum_{i=1}^{n} k = nk$ et $\sum_{i=p}^{q} k = (q-p+1)\,k$.

## Idée 3 · Le tableau statistique

```etapes Construire le tableau (examen 2023-2024, 1000 ménages)
Effectifs :: xᵢ = 1, 2, 3, 4, 5 et nᵢ = 127, 273, 296, 166, 138 ; total n = 1000.
Fréquences :: fᵢ = nᵢ / n : 0,127 ; 0,273 ; 0,296 ; 0,166 ; 0,138 (somme 1).
Cumulés croissants Nᵢ :: on additionne depuis le haut : 127, 400, 696, 862, 1000.
Cumulés décroissants N'ᵢ :: on additionne depuis le bas : 1000, 873, 600, 304, 138.
Lire le tableau :: N₃ = 696 ménages ont **au plus** 3 pièces ; N'₄ = 304 ménages ont **au moins** 4 pièces.
```

| $x_i$ | $n_i$ | $f_i$ | $N_i$ (≤) | $N'_i$ (≥) | $F_i$ |
|---|---|---|---|---|---|
| 1 | 127 | 0,127 | 127 | 1000 | 0,127 |
| 2 | 273 | 0,273 | 400 | 873 | 0,400 |
| 3 | 296 | 0,296 | 696 | 600 | 0,696 |
| 4 | 166 | 0,166 | 862 | 304 | 0,862 |
| 5 | 138 | 0,138 | 1000 | 138 | 1 |

```python
import numpy as np
x = np.array([1, 2, 3, 4, 5])
n = np.array([127, 273, 296, 166, 138])
print("total :", n.sum())
print("f :", n / n.sum())
print("N croissants :", np.cumsum(n))
print("N décroissants :", np.cumsum(n[::-1])[::-1])
```

```sortie
total : 1000
f : [0.127 0.273 0.296 0.166 0.138]
N croissants : [ 127  400  696  862 1000]
N décroissants : [1000  873  600  304  138]
```

> [!retenir] $N_i + N'_{i+1} = n$ : les deux courbes cumulatives sont symétriques. Pour les fréquences, $F(x) + F'(x) = 1$.

## Idée 4 · Le bon graphique

```html
<svg viewBox="0 0 360 170" role="img" aria-label="Diagramme en bâtons des 1000 ménages : 127, 273, 296, 166 et 138 ménages pour 1 à 5 pièces" style="max-width:360px;width:100%">
  <g fill="none" stroke="currentColor">
    <line x1="30" y1="150" x2="340" y2="150"/>
    <line x1="30" y1="10" x2="30" y2="150"/>
  </g>
  <g stroke="#D9824F" stroke-width="6">
    <line x1="80" y1="150" x2="80" y2="107"/>
    <line x1="140" y1="150" x2="140" y2="57"/>
    <line x1="200" y1="150" x2="200" y2="49"/>
    <line x1="260" y1="150" x2="260" y2="94"/>
    <line x1="320" y1="150" x2="320" y2="103"/>
  </g>
  <g font-size="12" fill="currentColor" text-anchor="middle">
    <text x="80" y="165">1</text><text x="140" y="165">2</text><text x="200" y="165">3</text><text x="260" y="165">4</text><text x="320" y="165">5</text>
    <text x="200" y="42">296</text>
  </g>
</svg>
```

- **Discrète** : diagramme en **bâtons** (traits fins, car les valeurs sont isolées) et courbe cumulative **en escalier**.
- **Qualitative** : diagramme en **barres** (ou camembert : angle = $f_i \times 360°$).
- **Continue** : **histogramme** (chapitre suivant).

## Ce qui tombe à l'examen

> [!prof] Les examens de statistique descriptive de l'EST Salé (2022-2023, 2023-2024) et le CC SIR1 suivent le même schéma en 1 h 30 : une série, souvent classée en amplitudes inégales, puis une suite de questions (tableau, graphique, tendance centrale, dispersion, forme). Les points se gagnent sur le tableau de calcul et les justifications. Ce chapitre donne les premières questions du sujet : nommer la population, l'unité, la variable et son type, puis compléter le tableau.

```etapes
Population et unité :: qui est étudié, et quel est un individu
Variable :: qualitative (nominale ou ordinale) ou quantitative (discrète ou continue), avec une phrase de justification
Tableau :: effectifs $n_i$, fréquences $f_i = \frac{n_i}{N}$, cumulés croissants et décroissants
Graphique :: bâtons pour une variable discrète, secteurs ou tuyaux d'orgue pour une qualitative
```

> [!astuce] Vérifie ton tableau avec deux contrôles : la somme des fréquences vaut 1, et le dernier effectif cumulé croissant vaut $N$. Dix secondes, et une erreur de recopie se voit tout de suite.

> [!attention] Ce qui coûte des points : déclarer quantitative une variable codée par des chiffres, et tracer un histogramme pour une variable discrète.

## S'exercer

```exercice TD 1 et sujets
? TD ex. 1 : effectifs 27, 52, 48, 37, 68, 62 candidats par ville. Effectif total ?
reponse: 294
= Somme des nᵢ.

? TD ex. 2 : mentions 127, 57, 48, 7, 1. Effectif total ?
reponse: 240
= La mention dominante est « Passable » (fréquence 0,529).

? TD ex. 4 (40 notes) : combien d'étudiants ont exactement 14 ?
reponse: 8
= On compte les 14 dans la liste.

? TD ex. 4 : combien ont au moins 18 ?
reponse: 6
= 4 notes de 18 et 2 de 20.

? Examen 2022-2023 : pièces par appartement 48, 72, 96, 64, 39, 25, 3. Effectif total ?
reponse: 347
= Ne suppose pas 100 ou 1000 : additionne.

? Même série : effectif cumulé croissant pour 3 pièces ?
reponse: 216
= 48 + 72 + 96.
```

## Flashcards

```cartes
Population / individu :: l'ensemble étudié / un de ses éléments.
Fréquence :: fᵢ = nᵢ / n, la somme vaut 1.
Effectif cumulé croissant Nᵢ :: nombre d'individus avec une valeur ≤ xᵢ.
Effectif cumulé décroissant N'ᵢ :: nombre d'individus avec une valeur ≥ xᵢ.
Variable codée par des chiffres (villes 1 à 6) :: reste qualitative.
Graphique d'une variable discrète :: diagramme en bâtons.
Graphique d'une qualitative :: barres ou camembert.
Mention (passable… excellent) :: qualitative ordinale.
```

## QCM du chapitre

```qcm
? Le nombre de pièces d'un logement est une variable…
- qualitative ordinale
+ quantitative discrète
- quantitative continue
= Valeurs entières isolées.

? Le salaire horaire en DH, donné en classes, est…
- qualitatif
- quantitatif discret
+ quantitatif continu
= Valeurs dans des intervalles.

? La mention (passable, bien…) est…
+ qualitative ordinale
- qualitative nominale
- quantitative discrète
= Les modalités sont ordonnées.

? La somme des fréquences vaut…
- n
+ 1
- 100
= 100 si on parle en pourcentages.

? Dans la série des 1000 ménages, N₂ = 400 signifie…
+ 400 ménages ont au plus 2 pièces
- 400 ménages ont exactement 2 pièces
- 400 ménages ont au moins 2 pièces
= Cumul croissant.

? Pour une variable discrète, on trace…
- un histogramme
+ un diagramme en bâtons
- un camembert obligatoirement
= Bâtons sur les valeurs isolées.

? $\sum_{i=1}^{5} 3$ vaut…
- 3
+ 15
- 8
= nk = 5 × 3.

? Les villes codées 1 à 6 forment une variable…
- quantitative discrète
+ qualitative nominale
- quantitative continue
= Le code n'est pas une quantité.

? N'₄ = 304 pour les ménages signifie…
- 304 ménages ont moins de 4 pièces
+ 304 ménages ont au moins 4 pièces
- 304 ménages ont 4 pièces
= Cumul décroissant.

? La fréquence de 3 pièces (296 sur 1000) est…
+ 0,296
- 2,96
- 29,6
= 296 / 1000.
```
