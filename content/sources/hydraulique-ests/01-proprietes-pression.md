---
id: proprietes-pression
titre: Propriétés des fluides et notion de pression
seance: Chapitre I · Introduction
importance: 4
---

## Avant de commencer

Il faut savoir qu'une pression est une force divisée par une surface.

```exercice Vérifie ton prérequis
? Une force de 200 N s'exerce sur 0,01 m². Pression en Pa ?
reponse: 20000
= $P = F/S = 200 / 0{,}01 = 20\,000$ Pa.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « colonne de liquide ».** En hydraulique, une pression se lit souvent comme la hauteur d'une colonne de liquide : 1 atm, c'est 10,33 m d'eau ou 760 mm de mercure.

> [!piege] Mélanger pression absolue et pression effective. Le manomètre mesure la pression **effective** (par rapport à l'atmosphère), qui peut être négative : c'est une dépression.

À la fin, tu sais décrire les trois propriétés d'un fluide, convertir les unités de pression du TD et utiliser le gradient.

## Idée 1 · Trois propriétés des fluides

| Propriété | Sens | À retenir |
|---|---|---|
| Fluidité | les particules sont libres les unes par rapport aux autres | le fluide prend la forme du récipient |
| Viscosité | frottements entre couches en mouvement | n'apparaît que si le fluide bouge ; source de pertes d'énergie |
| Compressibilité | variation de volume sous une variation de pression | $K = -\dfrac{dp}{dv/v}$, homogène à une pression |

**Exemple du cours.** Pour l'eau $K = 20\,000$ bar. Une hausse de 1 bar donne $\Delta v/v = -1/20\,000 = -5\times10^{-5}$ : on considère les liquides comme **incompressibles**.

## Idée 2 · La pression et ses unités

$$P(M) = \lim_{\Delta S \to 0}\frac{\Delta F}{\Delta S} = \frac{dF}{dS}$$

La force de pression est **normale** à la surface.

```grille Conversions utilisées en TD
#cols: Unité, En pascals
1 Pa, 1 N/m²
1 bar, 10⁵
1 daN/cm², 10⁵
1 kgf/cm², 9,8 × 10⁴ ≈ 10⁵
1 atm, 1,01325 × 10⁵
1 mm d'eau, 9,8
```

1 atm = 760 mm Hg = 10,33 m d'eau.

**Pression effective** : $p(M) = P(M) - P_0$, avec en général $P_0 = P_{atm}$.

## Idée 3 · Le gradient

Pour un champ $U(x, y, z)$ :

$$\overrightarrow{\text{grad}}\,U = \frac{\partial U}{\partial x}\vec i + \frac{\partial U}{\partial y}\vec j + \frac{\partial U}{\partial z}\vec k \qquad dU = \overrightarrow{\text{grad}}\,U \cdot \overrightarrow{dOM}$$

Propriétés : il est **normal aux surfaces de niveau** ($U$ = cte), il indique le sens où $U$ **augmente**, il ne dépend pas du repère.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur les séries de TD 1 et 2. L'examen est fait de problèmes chiffrés. Le correcteur regarde la loi posée, les conversions d'unités et le résultat avec son unité : une valeur juste sans unité perd des points. Questions types : calculer une masse volumique, une densité ou un poids volumique, et convertir une pression d'une unité à l'autre.

```etapes
Masse volumique :: $\rho = \frac{m}{V}$ en kg/m³
Densité :: $d = \frac{\rho}{\rho_{eau}}$, sans unité, avec $\rho_{eau} = 1000$ kg/m³
Poids volumique :: $\varpi = \rho g$ en N/m³
Pression :: $p = \frac{F}{S}$ en Pa, avec $1$ bar $= 10^5$ Pa et $1$ kgf/cm² $\approx 0{,}981 \times 10^5$ Pa
```

> [!astuce] Écris toutes les données en unités SI dans une colonne avant de calculer. La moitié des erreurs du module sont des conversions oubliées.

> [!attention] Ce qui coûte des points : confondre pression absolue et effective, et donner une densité avec une unité.

## S'exercer

```exercice Exercices types
? Convertis 1,5 kgf/cm² en Pa (avec 1 kgf/cm² = 9,81 × 10⁴ Pa), arrondi à 100 Pa.
reponse: 147150 ~100
= $1{,}5 \times 9{,}81\times10^4 = 147\,150$ Pa, environ 1,47 bar.

? Variation relative de volume de l'eau ($K = 20\,000$ bar) sous +10 bar ? Donne la valeur décimale.
reponse: -0.0005 ~0.00001
= $\Delta v/v = -\Delta p/K = -10/20\,000 = -5\times10^{-4}$.
```

## Flashcards

```cartes
Viscosité :: Frottements entre particules en mouvement ; n'agit que si le fluide s'écoule.
Coefficient de compressibilité :: $K = -dp/(dv/v)$, homogène à une pression ; eau : 20 000 bar.
Pression effective :: $p = P - P_{atm}$ ; négative = dépression.
1 atm :: $1{,}01325\times10^5$ Pa = 760 mm Hg = 10,33 m d'eau.
1 kgf/cm² :: $9{,}81\times10^4$ Pa ≈ 1 bar.
Gradient :: Normal aux surfaces de niveau, dirigé vers les valeurs croissantes.
```

## QCM du chapitre

```qcm
? Les effets de la viscosité apparaissent…
- au repos
+ quand le fluide est en mouvement
- uniquement dans les gaz
= Ce sont des frottements entre couches en mouvement.

? On considère l'eau comme incompressible car…
+ son volume ne varie presque pas sous pression
- sa masse volumique est nulle à 20 °C
- sa viscosité est nulle dans les conduites
= $K = 20\,000$ bar : variation négligeable.

? Le coefficient $K$ est homogène à…
- un volume
+ une pression
- une masse volumique
= $K = -dp/(dv/v)$ et $dv/v$ est sans unité.

? 1 atm correspond à…
- 1 m d'eau
+ 10,33 m d'eau
- 76 m d'eau
= Ou 760 mm de mercure.

? Une pression effective négative signifie…
+ une dépression
- une erreur de mesure
- un vide absolu
= La pression est inférieure à $P_{atm}$.

? La force de pression sur une paroi est…
- parallèle à la paroi
+ normale à la paroi
- verticale
= Toujours perpendiculaire à la surface.

? Le gradient d'un champ est…
+ normal aux surfaces de niveau
- tangent aux surfaces de niveau
- toujours vertical
= Il pointe vers les valeurs croissantes.

? 1 bar vaut…
+ $10^5$ Pa
- $10^3$ Pa
- $1{,}01325\times10^5$ Pa
= C'est 1 atm qui vaut $1{,}01325\times10^5$ Pa.

? 1 mm d'eau représente environ…
- 1 Pa
+ 9,8 Pa
- 98 Pa
= $\rho g h = 1000 \times 9{,}8 \times 0{,}001$.

? Un fluide prend la forme du récipient grâce à sa…
+ fluidité
- viscosité
- compressibilité
= Ses particules sont libres les unes par rapport aux autres.
```
