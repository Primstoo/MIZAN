---
id: ellingham
titre: Diagrammes d'Ellingham
seance: Chapitre 3 · Initiation à la réactivité en chimie minérale
importance: 5
---

## Avant de commencer

Il faut connaître $\Delta_rG° = \Delta_rH° - T\Delta_rS°$ et savoir que $\Delta_rG° < 0$ favorise la réaction.

```exercice Vérifie ton prérequis
? ΔH° = −1000 kJ/mol, ΔS° = −0,2 kJ/(mol·K). ΔG° à 1000 K ?
= −1000 − 1000 × (−0,2) = −800 kJ/mol.
reponse: -800
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une droite par couple oxyde/métal, toujours pour 1 mol de O₂ ».** Plus une droite est basse, plus l'oxyde est stable. Un métal réduit l'oxyde d'un couple situé **au-dessus** de lui.

> [!piege] Écrire les réactions avec des coefficients quelconques. Les droites ne se comparent que si chaque réaction consomme **1 mol de O₂**.

À la fin, tu sais tracer $\Delta_rG°(T)$, trouver une température d'inversion et prévoir une réduction.

## Idée 1 · L'approximation d'Ellingham

ΔH° et ΔS° sont supposés indépendants de T : $\Delta_rG°(T) = \Delta_rH° - T\Delta_rS°$ est une **droite**. Pour une oxydation $2M + O_2 \to 2MO$, un gaz disparaît : ΔS° < 0, donc la pente $-\Delta_rS°$ est **positive**.

```html
<svg viewBox="0 0 320 140" role="img" aria-label="Deux droites d'Ellingham : la plus basse correspond à l'oxyde le plus stable ; le métal du bas réduit l'oxyde du haut" style="max-width:380px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M30 10v120h270"/><path d="M30 40L290 20"/><path d="M30 100L290 60" stroke="#D9824F"/></g>
<g fill="currentColor" font-size="10"><text x="200" y="22">Cu₂O/Cu</text><text x="200" y="68">Al₂O₃/Al</text><text x="230" y="140">T</text><text x="0" y="12">ΔG°</text></g>
</svg>
```

## Idée 2 · Domaines de stabilité

Pour un couple, au-dessus de la droite (si la pression de O₂ est supérieure) l'oxyde est stable ; en dessous, le métal. Quand un métal a plusieurs oxydes (MO, M₃O₄, M₂O₃), un oxyde intermédiaire n'est stable que si son domaine existe : là où deux droites se croisent, il peut disparaître (**dismutation**).

```etapes Trouver une température d'inversion Ti
1. Écris les deux réactions pour 1 mol de O₂.
2. Exprime $\Delta_rG°_1(T)$ et $\Delta_rG°_2(T)$.
3. Résous $\Delta_rG°_1(T_i) = \Delta_rG°_2(T_i)$ : $T_i = \frac{\Delta H_1 - \Delta H_2}{\Delta S_1 - \Delta S_2}$.
4. De part et d'autre de Ti, l'ordre des droites s'inverse.
```

## Idée 3 · Combiner des réactions

Si (4) = a·(1) + b·(2), alors $\Delta_rG°_4 = a\,\Delta_rG°_1 + b\,\Delta_rG°_2$ (loi de Hess).

**Exemple.** $6MO + O_2 \to 2M_3O_4$ (2) et $2M + O_2 \to 2MO$ (1). Pour $\frac32M + O_2 \to \frac12M_3O_4$ (4) : (4) = ¾·(1) + ¼·(2), donc $\Delta_rG°_4 = \frac34\Delta_rG°_1 + \frac14\Delta_rG°_2$.

## Niveau examen · un métal à deux oxydes, de A à Z

**Données (énoncé type, métal fictif M).** Pour 1 mol de O₂ :
- (1) $2M + O_2 \to 2MO$ : $\Delta H°_1 = -530\ \text{kJ}$, $\Delta S°_1 = -130\ \text{J/K}$
- (2) $6MO + O_2 \to 2M_3O_4$ : $\Delta H°_2 = -620\ \text{kJ}$, $\Delta S°_2 = -250\ \text{J/K}$

**1. Température d'inversion.** $T_i = \dfrac{\Delta H°_1 - \Delta H°_2}{\Delta S°_1 - \Delta S°_2} = \dfrac{90\,000}{120} = 750\ \text{K}$ (attention : les deux en joules).

**2. De quel côté MO est-il stable ?** Calcule les deux droites à une température test, par exemple 500 K :

| T | $\Delta G°_1$ | $\Delta G°_2$ | Conclusion |
|---|---|---|---|
| 500 K | $-465\ \text{kJ}$ | $-495\ \text{kJ}$ | (2) sous (1) : MO se dismute |
| 1000 K | $-400\ \text{kJ}$ | $-370\ \text{kJ}$ | (2) au-dessus de (1) : MO stable |

```etapes La dismutation, proprement
Réaction :: (2) − (1) : $8MO \to 2M + 2M_3O_4$, soit $4MO \to M + M_3O_4$
Enthalpie libre :: $\Delta G° = \Delta G°_2 - \Delta G°_1$ (pour 8 MO)
Signe :: négatif sous 750 K : la dismutation est favorable, **MO n'existe qu'au-dessus de 750 K**
Nouvelle droite :: sous $T_i$, on trace (4) $\tfrac32 M + O_2 \to \tfrac12 M_3O_4$ = ¾(1) + ¼(2) : $\Delta H°_4 = -552{,}5\ \text{kJ}$, $\Delta S°_4 = -160\ \text{J/K}$
```

C'est exactement le cas du fer réel : FeO n'est stable qu'au-dessus d'environ 570 °C.

**3. La pression d'oxygène d'équilibre.** Pour (1), solides purs : $K° = p°/p_{O_2}$, donc $\Delta G°_1 = RT\ln\dfrac{p_{O_2,\text{éq}}}{p°}$. À 1000 K : $p_{O_2,\text{éq}} \approx 1{,}3\times10^{-21}\ \text{bar}$. L'air ($0{,}21\ \text{bar}$) est bien au-dessus : M s'oxyde.

**4. Réduction par le carbone.** (C) $2C + O_2 \to 2CO$ : $\Delta H° = -221\ \text{kJ}$, $\Delta S° = +179\ \text{J/K}$, droite **descendante**. Elle croise (1) à $T = \dfrac{-530\,000 + 221\,000}{-130 - 179} \approx 1000\ \text{K}$. Au-dessus, la droite du carbone passe sous celle de M : le carbone réduit MO ($2MO + 2C \to 2M + 2CO$).

> [!retenir] Plus bas = plus stable. Le réducteur d'un couple **en dessous** réduit l'oxyde d'un couple **au-dessus**. La droite de CO descend : à assez haute température, le carbone réduit presque tous les oxydes. C'est le principe du haut fourneau.

> [!piege] Une droite d'Ellingham change de pente à chaque changement d'état (fusion, ébullition du métal ou de l'oxyde). Si l'énoncé donne une température de fusion, ta droite unique n'est valable que d'un côté.

```exercice Inversion
? $\Delta H°_1 = -400\ \text{kJ}$, $\Delta S°_1 = -100\ \text{J/K}$ ; $\Delta H°_2 = -460\ \text{kJ}$, $\Delta S°_2 = -160\ \text{J/K}$. Calcule $T_i$ en K.
reponse: 1000
= $T_i = \dfrac{-400\,000 + 460\,000}{-100 + 160} = 1000\ \text{K}$.
```

## Ce qui tombe à l'examen

> [!prof] Annales reçues : l'examen de Chimie minérale 1 de la filière BCG (1 h 30 : partie A sur un composé ionique, partie B sur un diagramme d'Ellingham) et un contrôle corrigé de cristallochimie de 2015-2016 (liaisons, carbone, cobalt HC). Deux sujets seulement : les fréquences ci-dessous restent indicatives. La partie B de l'examen BCG est un diagramme d'Ellingham d'un métal à trois oxydes : écrire les équilibres pour 1 mol de O₂, trouver la température où un oxyde intermédiaire se dismute, et combiner des réactions.

```etapes
Équilibrer :: toujours pour **1 mol de O₂**, c'est la convention du diagramme
Droite :: $\Delta G° = \Delta H° - T\Delta S°$, pente $-\Delta S°$
Intersection :: $T_i = (\Delta H°_1 - \Delta H°_2)/(\Delta S°_1 - \Delta S°_2)$
Stabilité :: un oxyde intermédiaire n'est stable que du côté où sa droite permet les deux équilibres, sinon il se dismute
```

> [!astuce] Pour combiner, écris la réaction cherchée comme somme pondérée des réactions connues **avant** de toucher aux $\Delta G°$ : les mêmes coefficients s'appliquent ensuite aux $\Delta H°$, $\Delta S°$ et $\Delta G°$.

> [!attention] Ce qui coûte des points : des $\Delta S°$ en J/K mélangés à des $\Delta H°$ en kJ, une réaction écrite pour 1 mol de métal au lieu de 1 mol de O₂, et le sens de la dismutation inversé.

## S'exercer

```exercice Application
? Équilibre $4M + 3O_2 \to 2M_2O_3$ pour 1 mol de O₂ ?
= On divise par 3 : $\frac43M + O_2 \to \frac23M_2O_3$.

? Réaction 1 : ΔH = −500 kJ, ΔS = −0,1 kJ/K. Réaction 2 : ΔH = −600 kJ, ΔS = −0,2 kJ/K. Ti ?
= $T_i = \frac{-500 - (-600)}{-0{,}1 - (-0{,}2)} = \frac{100}{0{,}1} = 1000$ K.
reponse: 1000
```

## Flashcards

```cartes
Approximation d'Ellingham :: ΔH° et ΔS° constants : ΔG°(T) est une droite.
Pente d'une droite d'oxydation :: $-\Delta_rS°$, positive (un gaz disparaît).
Qui réduit qui ? :: Le métal de la droite du bas réduit l'oxyde de la droite du haut.
Convention :: Toujours 1 mol de O₂.
```

## QCM du chapitre

```qcm
? Les réactions d'Ellingham sont écrites pour :
+ 1 mol de O₂
- 1 mol de métal
- 1 mol d'oxyde
= Pour pouvoir comparer.

? La pente d'une droite d'oxydation est généralement :
+ positive
- négative
- nulle
= ΔS° < 0.

? L'oxyde le plus stable a la droite :
+ la plus basse
- la plus haute
- la plus pentue
= ΔG° le plus négatif.

? L'aluminium peut réduire Cu₂O car :
+ sa droite est en dessous
- sa droite est au-dessus
- il est plus lourd
= Aluminothermie.

? Ti s'obtient en égalant :
+ deux ΔG°(T)
- deux ΔH°
- deux ΔS°
= Intersection des droites.

? Une dismutation transforme :
+ un oxyde intermédiaire en un oxyde supérieur et un inférieur
- un métal en son oxyde le plus oxydé
- un oxyde en métal seul, avec dégagement de O₂
= Ex. 4MO → M + M₃O₄.

? Changement de pente sur une droite d'Ellingham :
+ changement d'état (fusion, ébullition)
- erreur de tracé
- changement de catalyseur
= ΔS° change.

? $\Delta_rG°_4 = \frac34\Delta_rG°_1 + \frac14\Delta_rG°_2$ découle de :
+ la loi de Hess
- la loi de Bragg
- la règle des phases
= Combinaison linéaire.

? ΔG° < 0 signifie que la réaction est :
+ favorisée dans le sens direct
- impossible dans le sens direct
- à l'équilibre, sans évolution possible
= K > 1.

? Le carbone réduit beaucoup d'oxydes à haute T car sa droite C/CO :
+ descend quand T augmente
- monte très vite
- est horizontale
= 2C + O₂ → 2CO : un gaz se forme, ΔS° > 0.

? $T_i$ entre deux droites d'Ellingham vaut
+ $\dfrac{\Delta H°_1 - \Delta H°_2}{\Delta S°_1 - \Delta S°_2}$
- $\dfrac{\Delta S°_1 - \Delta S°_2}{\Delta H°_1 - \Delta H°_2}$
- $\dfrac{\Delta H°_1 + \Delta H°_2}{\Delta S°_1 + \Delta S°_2}$
- $\Delta H°_1 \cdot \Delta S°_2$
= Égalité des deux droites.

? MO se dismute quand
- la droite de (1) passe sous celle de (2)
+ la droite de (2) passe sous celle de (1)
- les droites (1) et (2) sont parallèles
- la température dépasse 1000 K
= $\Delta G° = \Delta G°_2 - \Delta G°_1 < 0$.

? La réaction de dismutation de MO s'écrit
- $2MO \to 2M + O_2$
- $3MO \to M_3O_4$
+ $4MO \to M + M_3O_4$
- $MO + M \to M_2O$
= (2) − (1), simplifiée.

? Avec $\Delta H°$ en kJ et $\Delta S°$ en J/K, il faut
- les utiliser tels quels
- diviser T par 1000 à la fin, toujours
- prendre la valeur absolue
+ convertir l'un des deux avant de calculer T
= Sinon un facteur 1000 d'erreur.

? La droite d'Ellingham de $2C + O_2 \to 2CO$ est
+ descendante
- montante
- horizontale
- verticale
= $\Delta S° > 0$ : 2 mol de gaz pour 1.

? Le réducteur d'un couple situé en dessous
- oxyde le métal du couple au-dessus
+ réduit l'oxyde d'un couple situé au-dessus
- est sans effet
- réduit l'oxyde d'un couple situé en dessous
= Plus bas = oxyde plus stable.

? Pour $2M + O_2 \to 2MO$ (solides purs), $\Delta G° =$
- $-RT\ln(p_{O_2,\text{éq}}/p°)$
- $RT\,p_{O_2,\text{éq}}$
+ $RT\ln(p_{O_2,\text{éq}}/p°)$
- $\ln(RT)$
= $K° = p°/p_{O_2}$.

? Un métal s'oxyde à l'air si
- $p_{O_2}$ de l'air est inférieure à $p_{O_2,\text{éq}}$
- $\Delta G°$ est positif
- la droite est horizontale
+ $p_{O_2}$ de l'air dépasse $p_{O_2,\text{éq}}$
= Comparaison de Q et K.

? À la fusion du métal, la droite d'Ellingham
+ change de pente
- s'arrête
- devient verticale
- garde la même pente
= $\Delta S°$ change.
```

## Pour viser 18+

```exercice Température d'inversion
? $\Delta H° = -700$ kJ/mol et $\Delta S° = -200$ J/(mol·K). À quelle température $\Delta G°$ s'annule-t-il, en K ?
reponse: 3500
= $T = \Delta H° / \Delta S° = 700\,000 / 200 = 3500$ K. En dessous, $\Delta G° < 0$ et l'oxyde est stable.
```

```exercice Intersection de deux droites
? Droite 1 : $\Delta H° = -1000$ kJ, $\Delta S° = -300$ J/K. Droite 2 : $\Delta H° = -800$ kJ, $\Delta S° = -150$ J/K. Température d'intersection, en K (arrondie à l'unité) ?
reponse: 1333 ~1
= $T_i = \dfrac{-1\,000\,000 + 800\,000}{-300 + 150} = \dfrac{-200\,000}{-150} \approx 1333$ K. Convertis tout en J avant de diviser.
```
