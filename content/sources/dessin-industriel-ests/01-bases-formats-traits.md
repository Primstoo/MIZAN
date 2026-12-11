---
id: bases-formats-traits
titre: Le dessin technique · types de dessins, formats, traits, échelles
seance: Diapos d'introduction · cycle de vie, formats, cartouche, traits, échelles
importance: 4
---

## Avant de commencer

Il faut savoir ce qu'est un rapport : 1 pour 2 veut dire « deux fois plus petit ».

```exercice Vérifie ton prérequis
? Une pièce de 80 mm dessinée à l'échelle 1:2 mesure combien de mm sur le dessin ?
reponse: 40
= 80 / 2 = 40 mm.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une langue avec sa grammaire ».** Le dessin technique est le langage universel entre le bureau d'études, les méthodes et l'atelier. Chaque trait, chaque format, chaque échelle a une règle : on ne dessine pas « joli », on dessine **normalisé**.

> [!piege] Lire l'échelle 2:1 comme une réduction. Le **premier** nombre est le dessin : 2:1 veut dire 2 mm sur le dessin pour 1 mm réel, c'est un **agrandissement**.

À la fin, tu connais les types de dessins, les formats A, le cartouche, les cinq traits et les échelles normalisées.

## Idée 1 · À quoi sert le dessin technique

Il intervient dans tout le cycle de vie d'un produit (besoin, cahier des charges, conception au bureau d'études, méthodes, fabrication, vente, maintenance). Il permet la **fabrication**, le **montage**, le **contrôle** et l'**entretien**, la **conception**, et la **réduction des coûts**.

| Type | Rôle |
|---|---|
| dessin d'ensemble | forme et disposition des pièces d'un mécanisme : comprendre son fonctionnement |
| dessin de définition | définit **entièrement une seule pièce** : cotes, tolérances, états de surface |
| vue éclatée | montage et maintenance |
| schéma cinématique | mouvements du système, de façon simplifiée |
| maquette numérique (DAO, CAO) | modèle 3D : vues, modifications, simulations, calculs |

## Idée 2 · Formats, cadre, cartouche, nomenclature

```grille Formats de la série A (chaque format est la moitié du précédent)
#cols: A0 A1 A2 A3 *A4
#rows: mm
1189×841 841×594 594×420 420×297 *297×210
```

- A0 a une surface de **1 m²** ; on choisit le **plus petit format lisible** ;
- le **cadre** est à 10 mm du bord ;
- le **cartouche** (carte d'identité du dessin : titre, échelle, auteur, date, format, numéro) se place **en bas à droite** ; il n'est pas normalisé (modèle propre à chaque école ou entreprise) ;
- la **nomenclature** liste toutes les pièces (repère, nombre, désignation, matière, observation), au-dessus du cartouche ; elle est reliée au dessin par les **repères**.

## Idée 3 · Les traits

| Trait | Usage |
|---|---|
| continu fort (0,5 ou 0,7 mm) | contours et arêtes **visibles** |
| interrompu fin | contours et arêtes **cachés** |
| continu fin (0,25 ou 0,35 mm) | hachures, lignes de cote |
| mixte fin | axes de symétrie et de révolution |
| continu fin à main levée | limite d'une vue interrompue ou partielle |

```html
<svg viewBox="0 0 300 120" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Les quatre traits principaux : continu fort, interrompu fin, mixte fin, continu fin">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<line x1="10" y1="20" x2="130" y2="20" stroke="currentColor" stroke-width="3"/><text x="140" y="24">continu fort : visible</text>
<line x1="10" y1="48" x2="130" y2="48" stroke="currentColor" stroke-width="1" stroke-dasharray="8 4"/><text x="140" y="52">interrompu fin : caché</text>
<line x1="10" y1="76" x2="130" y2="76" stroke="#D9824F" stroke-width="1.2" stroke-dasharray="16 4 2 4"/><text x="140" y="80">mixte fin : axe</text>
<line x1="10" y1="104" x2="130" y2="104" stroke="currentColor" stroke-width="1"/><text x="140" y="108">continu fin : cotes, hachures</text>
</g></svg>
```

> [!retenir] Si plusieurs traits se superposent, priorité : **continu fort, puis interrompu fin, puis mixte fin, puis continu fin**.

## Idée 4 · Les échelles

Échelle = dimension sur le dessin : dimension réelle. On l'écrit « 1 : 5 » (on dit « 1 pour 5 »).

| Type | Valeurs normalisées |
|---|---|
| vraie grandeur | 1:1 |
| réduction | 1:2, 1:5, 1:10, 1:20, 1:50 |
| agrandissement | 2:1, 5:1, 10:1, 20:1, 50:1 |

**Exemple.** Un trou de 4 mm dessiné à 5:1 mesure 20 mm sur la feuille.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours d'A. Zine : ce qui suit s'appuie sur les diapos. En dessin, l'épreuve se fait au crayon et à la règle : un trait de mauvaise épaisseur ou une vue mal placée coûte autant qu'une erreur de calcul. Questions de cours probables : reconnaître un type de trait et son usage, lire une échelle, nommer les formats et le cartouche.

```etapes
Trait continu fort :: arêtes et contours vus
Trait interrompu fin :: arêtes et contours cachés
Trait mixte fin :: axes et plans de symétrie
Trait continu fin :: cotes, lignes d'attache et hachures
```

> [!astuce] Pour une échelle, lis toujours « dessin : réel ». 2:1 est un agrandissement, 1:2 une réduction, et les cotes inscrites restent toujours les cotes réelles.

> [!attention] Ce qui coûte des points : des axes oubliés sur les pièces de révolution, et des cotes multipliées par l'échelle.

## S'exercer

```exercice Exercices types
? Longueur sur le dessin (mm) d'une pièce de 250 mm à l'échelle 1:5 ?
reponse: 50
= 250 / 5.

? Longueur sur le dessin (mm) d'un détail de 3 mm à l'échelle 10:1 ?
reponse: 30
= 3 × 10.

? Largeur (mm) d'un format A4 en portrait ?
reponse: 210
= 297 × 210.

? Distance (mm) entre le cadre et le bord de la feuille ?
reponse: 10
= Règle du cours.
```

## Flashcards

```cartes
Dessin de définition :: définit entièrement une seule pièce.
Dessin d'ensemble :: forme et disposition de toutes les pièces d'un mécanisme.
Format A0 :: 1 m², 1189 × 841 mm.
Format A4 :: 297 × 210 mm.
Cartouche :: carte d'identité du dessin, en bas à droite.
Nomenclature :: liste des pièces, reliée au dessin par les repères.
Contour caché :: trait interrompu fin.
Axe :: trait mixte fin.
Échelle 2:1 :: agrandissement.
```

## QCM du chapitre

```qcm
? Le dessin qui définit entièrement une seule pièce est…
+ le dessin de définition
- le dessin d'ensemble
- la vue éclatée
= Cotes, tolérances, états de surface.

? Un contour caché se dessine en…
- continu fort
+ interrompu fin
- mixte fin
= Pointillés fins.

? Un axe de révolution se dessine en…
- continu fin
- interrompu fin
+ mixte fin
= Trait d'axe.

? L'échelle 1:2 est…
+ une réduction
- un agrandissement
- la vraie grandeur
= 1 mm dessiné pour 2 mm réels.

? Le format A3 mesure…
- 297 × 210 mm
+ 420 × 297 mm
- 594 × 420 mm
= Double de l'A4.

? Le cartouche se place…
- en haut à gauche
+ en bas à droite
- au centre de la feuille
= Sur tous les formats.

? La nomenclature est reliée au dessin par…
+ les repères des pièces
- l'échelle
- le format
= Un repère par pièce.

? Si un contour visible et un axe se superposent, on dessine…
+ le contour visible (continu fort)
- l'axe (mixte fin)
- l'axe en continu fin par-dessus
= Ordre de priorité.

? La surface d'un format A0 est…
- 0,5 m²
+ 1 m²
- 2 m²
= Base de la série A.

? Les hachures se dessinent en…
- continu fort
+ continu fin
- interrompu fin
= Trait fin.
```
