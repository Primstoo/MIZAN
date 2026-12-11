---
id: filetages-perspectives
titre: Filetages, taraudages et perspectives
seance: Représentation des filetages et taraudages · perspectives cavalière et isométrique
importance: 4
---

## Avant de commencer

Il faut savoir dessiner une vue de face et une vue de droite d'un cylindre.

```exercice Vérifie ton prérequis
? Quel trait représente un contour visible ? (1 = continu fort, 2 = continu fin)
reponse: 1
= Continu fort.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « ce qu'on touche est fort ».** Sur une vis, le cylindre extérieur (qu'on touche) est en **trait fort**, le fond du filet en **trait fin**. Dans un trou taraudé, c'est l'inverse : le perçage (qu'on voit) est **fort**, le diamètre nominal est **fin**.

> [!piege] Dessiner les filets un par un en hélice. On ne dessine **jamais** la représentation réelle : on utilise la représentation **normalisée** avec deux traits.

À la fin, tu sais lire une désignation M, calculer un déplacement de vis, représenter filetage et taraudage, et choisir une perspective.

## Idée 1 · Vocabulaire et caractéristiques

- une **vis** est **filetée** (filetage) ; un **écrou** est **taraudé** (taraudage) ;
- profil **métrique ISO**, symbole **M** : « M10 » = diamètre nominal 10 mm ;
- le **pas** est la distance entre deux sommets consécutifs d'un même filet, mesurée parallèlement à l'axe ;
- sens de l'hélice : à droite (le plus courant) ou à gauche.

> [!retenir] Déplacement de la vis (mm) = pas (mm) × nombre de tours.

**Exemple.** Une vis de pas 1,5 mm qui fait 8 tours avance de 12 mm.

## Idée 2 · Représentation normalisée

| Élément | Vis (filetage) | Trou (taraudage) |
|---|---|---|
| diamètre nominal (d ou D) | trait **fort** | trait **fin** |
| fond de filet / perçage (≈ 0,8 d) | trait **fin** | trait **fort** |
| vue en bout | cercle fort + 3/4 de cercle fin | 3/4 de cercle fin + cercle fort |
| fin de filetage | trait fort | trait fort |

- taraudage **borgne** : on dessine aussi l'empreinte du foret à **120°** ;
- filetage ou taraudage **caché** : en pointillés (interrompu fin).

```html
<svg viewBox="0 0 280 100" style="width:100%;max-width:360px;display:block;margin:10px auto" role="img" aria-label="Vis en représentation normalisée : diamètre nominal en trait fort, fond de filet en trait fin, fin de filetage en trait fort">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<line x1="20" y1="30" x2="200" y2="30" stroke="currentColor" stroke-width="3"/><line x1="20" y1="70" x2="200" y2="70" stroke="currentColor" stroke-width="3"/>
<line x1="20" y1="35" x2="150" y2="35" stroke="#D9824F" stroke-width="1"/><line x1="20" y1="65" x2="150" y2="65" stroke="#D9824F" stroke-width="1"/>
<line x1="150" y1="30" x2="150" y2="70" stroke="currentColor" stroke-width="3"/>
<line x1="10" y1="50" x2="210" y2="50" stroke="currentColor" stroke-dasharray="14 3 2 3"/>
<text x="205" y="28">d (fort)</text><text x="160" y="90" fill="#D9824F">fond ≈ 0,8 d (fin)</text>
</g></svg>
```

## Idée 3 · Les perspectives

| Perspective | Caractéristiques |
|---|---|
| cavalière | facile et rapide ; face avant en vraie grandeur ; fuyantes à **45°** réduites de **k = 0,5** ; déforme l'objet |
| isométrique | axes à **120°** les uns des autres, réduction **k = 0,82** sur les trois axes ; revues techniques, catalogues |
| dimétrique | met une face en valeur |
| trimétrique | longue à construire, très claire |

**Exemple.** Un cube de 40 mm en cavalière : la face avant fait 40 × 40 mm, les arêtes fuyantes mesurent 40 × 0,5 = **20 mm** à 45°.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours d'A. Zine : ce qui suit s'appuie sur les diapos. En dessin, l'épreuve se fait au crayon et à la règle : un trait de mauvaise épaisseur ou une vue mal placée coûte autant qu'une erreur de calcul. Questions types : représenter une tige filetée et un trou taraudé, et dessiner une perspective cavalière ou isométrique.

```etapes
Tige filetée :: diamètre extérieur en trait fort, fond de filet en trait fin
Trou taraudé :: diamètre nominal en trait fin, perçage en trait fort, fond de perçage à 120°
Vue de bout :: trois quarts de cercle en trait fin pour le fond de filet
Perspective :: tracer d'abord la boîte englobante, puis creuser les détails
```

> [!astuce] Pour ne pas te tromper de trait, pense à ce que tu touches : sur une vis, tu touches le sommet des filets (trait fort) ; dans un trou taraudé, tu touches aussi le sommet des filets, qui est cette fois le petit diamètre (trait fort).

> [!attention] Ce qui coûte des points : des filets dessinés un par un, et le cercle complet en trait fin sur la vue de bout.

## S'exercer

```exercice Exercices types
? Avance (mm) d'une vis de pas 1,25 mm après 8 tours ?
reponse: 10
= 1,25 × 8.

? Longueur dessinée (mm) d'une arête fuyante de 60 mm en perspective cavalière (k = 0,5) ?
reponse: 30
= 60 × 0,5.

? Diamètre approximatif (mm) du fond de filet d'une vis M10 (≈ 0,8 d) ?
reponse: 8
= 0,8 × 10.

? Angle (degrés) de l'empreinte du foret au fond d'un trou borgne ?
reponse: 120
= Pointe de foret normalisée.
```

## Flashcards

```cartes
Vis :: filetée (filetage).
Écrou :: taraudé (taraudage).
M10 :: profil métrique ISO, diamètre nominal 10 mm.
Pas :: distance entre deux sommets consécutifs d'un même filet.
Déplacement d'une vis :: pas × nombre de tours.
Filetage : diamètre nominal :: trait fort.
Taraudage : diamètre nominal :: trait fin.
Cavalière :: fuyantes à 45°, k = 0,5.
Isométrique :: axes à 120°, k = 0,82.
```

## QCM du chapitre

```qcm
? Un écrou est…
- fileté
+ taraudé
- alésé
= Taraudage = filet intérieur.

? Le symbole du profil métrique ISO est…
+ M
- ISO
- P
= Ex. M10.

? Sur une vis, le diamètre nominal se dessine en…
+ trait fort
- trait fin
- trait mixte
= On le touche.

? Dans un trou taraudé, le diamètre nominal se dessine en…
- trait fort
+ trait fin
- pointillés
= Inverse de la vis.

? Une vis de pas 2 mm qui fait 5 tours avance de…
- 2,5 mm
+ 10 mm
- 7 mm
= Pas × tours.

? Le fond de filet vaut environ…
+ 0,8 d
- 0,5 d
- 1,2 d
= Convention du cours.

? En perspective cavalière, le rapport de réduction des fuyantes est…
- 0,82
+ 0,5
- 1
= Angle de fuite 45°.

? En perspective isométrique, les axes font entre eux…
- 90°
- 45°
+ 120°
= k = 0,82 sur les trois axes.

? Un filetage caché se représente…
- en trait fort
+ en pointillés
- en trait mixte
= Comme tout contour caché.

? La perspective la plus rapide à construire est…
+ la cavalière
- la trimétrique
- la dimétrique
= Mais elle déforme l'objet.
```
