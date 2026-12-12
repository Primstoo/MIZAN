---
id: contraintes-deformation
titre: Contraintes et déformation
seance: Introduction à la tectonique
importance: 4
---

## Avant de commencer

Il faut savoir lire le pendage d'une couche : son angle avec l'horizontale.

```exercice Vérifie ton prérequis
? Une couche horizontale a quel pendage ?
= 0°. Une couche verticale a un pendage de 90°.
reponse: 0
```

## Comment aborder ce chapitre

> [!astuce] **Pense « pâte à modeler ou biscuit ».** Selon la profondeur, la température et la vitesse, une roche se plie (ductile) ou casse (cassante).

> [!piege] Croire qu'une roche casse toujours. En profondeur, chaude et sous pression, elle se déforme lentement sans casser : elle se plisse.

À la fin, tu sais relier le type de contrainte au type de structure.

## Idée 1 · Les contraintes

Trois contraintes principales : σ1 (la plus forte), σ2, σ3 (la plus faible).

```grille Régimes tectoniques
#cols: Régime, Contrainte verticale, Structures
*Compression, σ3, failles inverses, chevauchements, plis
*Extension, σ1, failles normales, grabens, rifts
*Décrochement, σ2, failles décrochantes
```

## Idée 2 · Ductile et cassant

```html
<svg viewBox="0 0 320 110" role="img" aria-label="Comportement cassant en surface (faille) et ductile en profondeur (pli)" style="max-width:360px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M10 25h120M10 40h120M150 25h150M150 40h150"/><path d="M140 10l-20 45" stroke="#D9824F" stroke-width="3"/><path d="M10 85q40-30 80 0t80 0t80 0t60 0"/><path d="M10 100q40-30 80 0t80 0t80 0t60 0"/></g>
<g fill="currentColor" font-size="10"><text x="220" y="15">surface : cassant</text><text x="200" y="70">profondeur : ductile</text></g>
</svg>
```

## Idée 3 · Les étapes de la déformation

Élastique (réversible), plastique ou ductile (permanente sans rupture), puis rupture. La profondeur, la température, la pression de confinement, l'eau et la lenteur favorisent le ductile.

## Niveau examen · relier contraintes, angle des failles et profondeur

**1. Le modèle d'Anderson, avec les angles.** Une faille se forme environ à **30° de σ1** (angle de friction des roches) et contient σ2.

| Régime | σ verticale | Pendage typique des failles | Structures |
|---|---|---|---|
| extension | σ1 | **environ 60°** | failles normales, horsts, grabens |
| compression | σ3 | **environ 30°** | failles inverses, chevauchements, plis |
| décrochement | σ2 | **environ 90°** (verticales) | décrochements dextres ou senestres |

> [!astuce] Raccourci : faille raide (60°) = extension ; faille plate (30° ou moins) = compression ; faille verticale à stries horizontales = décrochement. Tu peux reconnaître le régime sur un schéma avant même de chercher le sens du mouvement.

**2. La contrainte due au poids des roches.** En profondeur, la contrainte verticale vaut σv = ρ × g × z. Avec ρ = 2700 kg/m³ et z = 3 km : σv = 2700 × 9,81 × 3000 ≈ **79,5 MPa**, soit environ 800 fois la pression atmosphérique. C'est cette pression de confinement qui rend les roches ductiles en profondeur.

**3. Ce qui fait passer du cassant au ductile.**

| Facteur | Favorise le ductile quand il… |
|---|---|
| profondeur, pression de confinement | augmente |
| température | augmente |
| vitesse de déformation | diminue (déformation lente) |
| eau dans les roches | est présente |
| nature de la roche | est tendre (argiles, sel, calcaires chauds) plutôt que rigide (quartzites, granites froids) |

> [!retenir] Une même roche peut casser en surface et plisser en profondeur. Dans une coupe, les failles dominent dans les niveaux superficiels et rigides ; les plis et la schistosité dans les niveaux profonds ou tendres.

**4. Déformation élastique, plastique, rupture.** Sur une courbe contrainte-déformation : d'abord une droite (élastique, réversible), puis une courbe (plastique, permanente), puis la rupture. Un séisme libère l'énergie élastique accumulée quand la faille finit par glisser.

```exercice Contrainte lithostatique
? Calcule la contrainte verticale (en MPa) à 2 km de profondeur pour une roche de masse volumique 2500 kg/m³ (g = 9,81 m/s²).
reponse: 49.0 ~0.5
= σv = 2500 × 9,81 × 2000 ≈ 49,0 MPa.
```

```exercice Vrai ou faux · contraintes
? Vrai ou faux : En extension, la contrainte verticale est σ1.
reponse: vrai
= **Vrai.** Le poids des roches est la contrainte la plus forte.

? Vrai ou faux : Les failles inverses ont un pendage typique d'environ 60°.
reponse: faux
= **Faux.** Environ 30° ; ce sont les failles normales qui ont 60°.

? Vrai ou faux : La chaleur favorise la déformation ductile.
reponse: vrai
= **Vrai.** Les minéraux se déforment sans casser.

? Vrai ou faux : Une déformation rapide favorise le comportement ductile.
reponse: faux
= **Faux.** Une déformation rapide favorise la rupture.

? Vrai ou faux : La schistosité est perpendiculaire à σ1.
reponse: vrai
= **Vrai.** Les minéraux s'aplatissent perpendiculairement au raccourcissement.
```

## Ce qui tombe à l'examen

> [!prof] Le sujet de septembre 2020 est une **synthèse** (1 h 30) : montrer comment la tectonique aide à trouver et protéger l'eau, le pétrole, les métaux et les matériaux. Ce chapitre fournit la phrase d'ouverture de chaque partie : quel régime de contraintes a produit la structure dont tu parles.

```etapes Relier une structure à ses contraintes en trois questions
Quelle contrainte est verticale ? :: σ1 verticale = extension, σ3 verticale = compression, σ2 verticale = décrochement.
Cassant ou ductile ? :: près de la surface et rapide : failles ; profond, chaud, lent : plis et schistosité.
Quelle structure attendre ? :: extension : failles normales, grabens ; compression : plis, failles inverses, chevauchements ; décrochement : failles verticales à stries horizontales.
```

> [!retenir] σ1 > σ2 > σ3 : la roche se raccourcit dans la direction de σ1 et s'allonge dans celle de σ3. Le plan de schistosité est perpendiculaire à σ1.

> [!astuce] Le régime d'Anderson se retient avec la gravité : en extension c'est le poids des roches (vertical) qui est la plus forte contrainte, donc σ1 est verticale.

> [!piege] Confondre contrainte (une force par unité de surface, la cause) et déformation (le changement de forme, l'effet). Sur ta copie, « les contraintes compressives ont **produit** des plis », jamais l'inverse.

## S'exercer

```exercice Application
? Un graben se forme dans quel régime ?
= En extension (failles normales).

? Pourquoi trouve-t-on des plis plutôt que des failles dans les roches métamorphiques profondes ?
= Haute température et forte pression rendent les roches ductiles.
```

## Flashcards

```cartes
Compression :: Failles inverses, chevauchements, plis.
Extension :: Failles normales, grabens.
Ductile :: Déformation permanente sans rupture.
σ1 :: Contrainte principale la plus forte.
```

## QCM du chapitre

```qcm
? En extension, on observe :
+ des failles normales
- des failles inverses
- des chevauchements
= Étirement.

? En compression, σ1 est :
+ horizontale
- verticale
- nulle
= Raccourcissement horizontal.

? Une roche ductile :
+ se déforme sans casser
- casse
- ne se déforme pas
= Plis.

? La déformation élastique est :
+ réversible
- permanente
- une rupture
= Retour à l'état initial.

? Un graben est :
+ un fossé d'effondrement
- un pli
- un volcan
= Entre deux failles normales.

? La profondeur favorise :
+ le comportement ductile
- le comportement cassant
- rien
= Chaleur et pression.

? Une couche verticale a un pendage de :
+ 90°
- 0°
- 45°
= Définition.

? Le décrochement :
+ fait coulisser horizontalement
- fait monter un bloc
- crée un pli
= σ2 vertical.

? La rupture survient :
+ après le domaine plastique
- avant le domaine élastique
- jamais
= Seuil de résistance.

? La tectonique étudie :
+ les déformations des terrains
- les fossiles
- les minéraux seuls
= Failles et plis.

? Une faille se forme environ à
+ 30° de σ1
- 90° de σ1
- 0° de σ1
- 60° de σ3
= Angle de friction des roches.

? Les failles normales ont un pendage typique d'environ
- 30°
+ 60°
- 10°
- 90°
= Extension, σ1 verticale.

? Une faille verticale à stries horizontales indique
- une extension
- une compression
+ un décrochement
- une discordance
= σ2 verticale.

? La contrainte verticale à 3 km (ρ = 2700 kg/m³) vaut environ
- 8 MPa
- 795 MPa
- 2,7 MPa
+ 79,5 MPa
= ρ × g × z.

? Une déformation lente favorise
+ le comportement ductile
- la rupture
- les diaclases
- les séismes
= Le temps permet aux minéraux de se réorganiser.

? Une déformation élastique est
- permanente
+ réversible
- une rupture
- ductile et permanente
= La roche reprend sa forme.

? En compression, la contrainte verticale est
- σ1
- σ2
+ σ3
- nulle
= La roche se raccourcit horizontalement.

? Les plis se forment surtout dans des conditions
- superficielles, froides, rapides
- sans aucune contrainte
- en extension pure
+ profondes, chaudes, lentes
= Comportement ductile.

? Un séisme correspond à
+ la libération brutale d'énergie élastique
- une déformation ductile lente
- la formation d'une schistosité
- un dépôt sédimentaire
= Glissement sur une faille.
```

## Pour viser 18+

```exercice
? Dans une région, la contrainte la plus faible σ3 est verticale. Quel type de faille attends-tu : N (normale), I (inverse) ou D (décrochante) ?
indice: Regarde la grille des régimes : quelle contrainte est verticale en compression ?
reponse: I
= σ3 verticale veut dire que la roche peut s'allonger vers le haut : c'est le régime compressif. Les failles qui s'y forment sont inverses (et chevauchements), avec des plis si la roche est ductile.
```
