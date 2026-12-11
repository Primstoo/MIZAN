---
id: coupes-sections
titre: Coupes et sections
seance: Coupes simples, hachures, demi-coupe, coupes brisées, coupe partielle, sections
importance: 5
---

## Avant de commencer

Il faut savoir placer les vues en projection européenne (chapitre précédent).

```exercice Vérifie ton prérequis
? En trait interrompu fin, on dessine les contours… (1 = visibles, 2 = cachés) ?
reponse: 2
= Contours cachés.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « je scie la pièce et je regarde dedans ».** Une coupe remplace les pointillés illisibles de l'intérieur par des contours nets et des **hachures** là où la scie a touché la matière.

> [!piege] Hachurer une vis, un axe ou une clavette coupés dans leur longueur. Les **pièces pleines** (arbres, vis, goupilles, clavettes) **ne se coupent pas** dans leur longueur : la coupe n'apporterait rien.

À la fin, tu sais réaliser et désigner une coupe, choisir le bon type de coupe et distinguer coupe et section.

## Idée 1 · La coupe simple en quatre étapes

```etapes Principe
1. Plan de coupe :: choisir un plan P qui passe par les formes intérieures.
2. Couper :: couper la pièce suivant P.
3. Enlever :: supprimer la partie située entre l'observateur et P.
4. Projeter :: dessiner la partie restante ; la matière coupée est hachurée.
```

**Représentation normalisée.** Sur une vue existante : plan de coupe en **trait mixte fin** avec deux **traits forts** aux extrémités, deux **flèches** (sens d'observation) vers la partie conservée, deux **lettres majuscules** (A). Sur la vue coupée : la désignation **A-A**.

## Idée 2 · Les hachures

```html
<svg viewBox="0 0 260 110" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Pièce coupée : matière hachurée à 45 degrés de part et d'autre d'un trou laissé blanc">
<defs><pattern id="h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#D9824F" stroke-width="1.2"/></pattern></defs>
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="30" y="20" width="75" height="70" fill="url(#h)" stroke="currentColor" stroke-width="3"/>
<rect x="155" y="20" width="75" height="70" fill="url(#h)" stroke="currentColor" stroke-width="3"/>
<line x1="105" y1="20" x2="155" y2="20" stroke="currentColor" stroke-width="3"/><line x1="105" y1="90" x2="155" y2="90" stroke="currentColor" stroke-width="3"/>
<line x1="130" y1="10" x2="130" y2="100" stroke="currentColor" stroke-dasharray="14 3 2 3"/>
<text x="112" y="60">trou</text>
</g></svg>
```

- elles montrent la **matière coupée**, en **trait continu fin oblique** (30°, 45°, 60°…) ;
- elles **ne traversent jamais un trait fort** et **ne s'arrêtent jamais sur un trait interrompu fin** ;
- un motif de hachures peut indiquer la famille de matériau ;
- pièce **mince** (tôle, profilé) : on **noircit** l'épaisseur au lieu de hachurer.

## Idée 3 · Les types de coupes

| Coupe | Quand | Particularité |
|---|---|---|
| demi-coupe | pièce **symétrique** | moitié en coupe, moitié en vue extérieure |
| coupe brisée à plans parallèles | formes intérieures décalées | plusieurs plans parallèles |
| coupe brisée à plans sécants | formes réparties angulairement | les tronçons sont ramenés dans un même plan |
| coupe partielle | un seul détail intérieur | zone limitée par un trait fin à main levée |

> [!retenir] Condition obligatoire de la demi-coupe : la pièce doit avoir un **plan de symétrie**.

## Idée 4 · Section ou coupe ?

- **section** : on dessine **seulement** la surface coupée (là où la scie passe) ;
- **coupe** : la surface coupée **plus** tout ce qu'on voit derrière le plan.

| Section | Où on la dessine |
|---|---|
| sortie | à côté de la vue, ou dans le prolongement du plan de coupe (trait d'axe) |
| rabattue | directement sur la vue, en **trait continu fin** |

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours d'A. Zine : ce qui suit s'appuie sur les diapos. En dessin, l'épreuve se fait au crayon et à la règle : un trait de mauvaise épaisseur ou une vue mal placée coûte autant qu'une erreur de calcul. Exercice type : choisir un plan de coupe, l'indiquer sur une vue, puis dessiner la vue coupée avec ses hachures.

```etapes
Indiquer le plan :: trait mixte fin, renforcé aux extrémités, avec flèches et lettres (A-A)
Dessiner la vue coupée :: ce qui est derrière le plan, vu dans le sens des flèches
Hachurer :: seulement la matière coupée, traits fins à 45°, même sens pour une même pièce
Exceptions :: ne pas couper dans leur longueur les pièces pleines (vis, axes, clavettes, nervures)
```

> [!astuce] Avant de hachurer, pose-toi une question pour chaque zone : le plan traverse-t-il de la matière ici ? Si non, pas de hachures. Cela évite de hachurer un trou.

> [!attention] Ce qui coûte des points : des hachures qui traversent un trait fort, et une coupe sans sa désignation.

## S'exercer

```exercice Exercices types
? Combien de lettres majuscules désignent un plan de coupe simple (une à chaque extrémité) ?
reponse: 2
= Par exemple A et A, d'où « A-A ».

? Combien d'étapes compte le principe de la coupe simple dans le cours ?
reponse: 4
= Choisir, couper, enlever, projeter.

? Angle le plus courant des hachures, en degrés ?
reponse: 45
= Aussi 30° ou 60°.
```

## Flashcards

```cartes
Plan de coupe :: trait mixte fin, traits forts aux extrémités, flèches, lettres.
Hachures :: matière coupée, trait continu fin oblique.
Hachures et trait fort :: elles ne le traversent jamais.
Pièces pleines (vis, axe, clavette) :: pas coupées dans leur longueur.
Pièce mince :: épaisseur noircie.
Demi-coupe :: exige un plan de symétrie.
Section :: seulement la surface coupée.
Section rabattue :: sur la vue, en trait continu fin.
```

## QCM du chapitre

```qcm
? Une coupe sert à montrer…
+ les formes intérieures d'une pièce
- les dimensions d'une pièce
- la couleur de la matière
= Sans pointillés illisibles.

? Les flèches du plan de coupe indiquent…
- la partie supprimée
+ le sens d'observation
- la matière
= Elles pointent vers la vue à obtenir.

? Les hachures…
- traversent les traits forts
+ ne traversent jamais un trait fort
- se dessinent en trait fort
= Règle du cours.

? Un axe plein coupé dans sa longueur est…
- hachuré
+ laissé non coupé
- noirci
= Pas d'information supplémentaire.

? Une tôle mince coupée est…
- hachurée finement
+ noircie
- laissée blanche
= Épaisseur trop faible pour des hachures.

? La demi-coupe exige que la pièce…
+ ait un plan de symétrie
- soit de révolution
- soit mince
= Condition obligatoire.

? Dans une section, on dessine…
- la surface coupée et ce qui est derrière
+ uniquement la surface coupée
- uniquement les contours cachés
= Différence avec la coupe.

? Une section rabattue se dessine…
- à côté de la vue
+ sur la vue, en trait continu fin
- en trait fort sur une autre feuille
= Sur l'emplacement du plan de coupe.

? Pour des formes intérieures réparties sur plusieurs plans parallèles, on choisit…
- une demi-coupe
+ une coupe brisée à plans parallèles
- une section rabattue
= Plusieurs plans classiques parallèles.

? Une coupe partielle est limitée par…
- un trait mixte fin
+ un trait continu fin à main levée
- un trait fort
= Elle ne montre qu'un détail.
```
