---
id: miroirs
titre: Miroirs plans et sphériques
seance: Chapitre III · Série 2, exercice 1
importance: 5
---

## Avant de commencer

Il faut manipuler des distances **algébriques** : $\overline{SA}$ est positive si on va de S à A dans le sens de la lumière, négative sinon.

```exercice Vérifie ton prérequis
? La lumière va vers la droite. A est 4 cm à gauche de S. Que vaut $\overline{SA}$ ?
= $\overline{SA} = -4$ cm.
reponse: -4
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une formule, des signes ».** Toute la difficulté est dans les signes. Pose les valeurs algébriques avant de remplacer.

> [!piege] Pour un miroir concave éclairé par la gauche, le centre C est du côté de la lumière : $\overline{SC} < 0$. Beaucoup prennent R positif et tout le reste devient faux.

À la fin, tu sais trouver l'image donnée par un miroir sphérique et son grandissement.

## Idée 1 · Le miroir plan

L'image est symétrique de l'objet par rapport au miroir, de même taille, virtuelle pour un objet réel.

## Idée 2 · Le miroir sphérique

```html
<svg viewBox="0 0 320 130" role="img" aria-label="Miroir concave, axe optique, centre C et foyer F au milieu de SC" style="max-width:380px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M10 65h300"/><path d="M270 10q-30 55 0 110" stroke="#D9824F" stroke-width="3"/></g>
<g fill="currentColor" font-size="11"><circle cx="110" cy="65" r="3"/><circle cx="185" cy="65" r="3"/><circle cx="258" cy="65" r="3"/><text x="105" y="82">C</text><text x="180" y="82">F</text><text x="262" y="82">S</text><text x="20" y="55">lumière →</text></g>
</svg>
```

```grille Formules (origine au sommet S)
#cols: Grandeur, Formule
*Conjugaison, 1/SA' + 1/SA = 2/SC
*Foyer, SF = SF' = SC/2
*Grandissement, γ = −SA'/SA
```

```etapes Trouver une image
1. Écris $\overline{SA}$ et $\overline{SC}$ avec leurs signes.
2. Conjugaison : $\frac{1}{\overline{SA'}} = \frac{2}{\overline{SC}} - \frac{1}{\overline{SA}}$.
3. Grandissement : $\gamma = -\overline{SA'}/\overline{SA}$ ; γ < 0 : image renversée.
4. Image réelle si elle est du côté de la lumière ($\overline{SA'} < 0$ pour un miroir éclairé par la gauche).
```

## Ce qui tombe à l'examen

> [!prof] Les examens 2021 du Pr Satif (1 h 30, BCG section B) comptent trois exercices : un système de dioptres ou de lentilles (avec Gullstrand), un instrument ou l'œil, et un exercice de radioactivité appliquée (dosage par dilution). Le rattrapage reprend les mêmes familles : œil myope, dioptre suivi d'un dioptre plan, miroir suivi d'une lame. Le miroir sphérique revient surtout dans les systèmes composés : la partie B du sujet 2021 (face métallisée) se ramène à un miroir équivalent, et le rattrapage associe un miroir et une lame.

```etapes
Signes d'abord :: écrire $\overline{SA}$ et $\overline{SC}$ avec leurs signes avant tout calcul (concave éclairé par la gauche : $\overline{SC} < 0$)
Conjugaison :: $\frac{1}{\overline{SA'}} + \frac{1}{\overline{SA}} = \frac{2}{\overline{SC}}$
Grandissement :: $\gamma = -\frac{\overline{SA'}}{\overline{SA}}$
Nature :: réelle si l'image est du côté où arrive la lumière, renversée si γ < 0
Construction :: deux rayons (par C non dévié, parallèle qui repasse par F) pour confirmer
```

> [!astuce] Pour un miroir, tout ce qui est devant (côté lumière) est réel. C'est l'inverse d'une lentille, où l'image réelle est derrière. Une figure rapide évite les erreurs de nature.

> [!attention] Ce qui coûte des points : oublier le signe moins du grandissement d'un miroir, et donner une distance sans signe ni unité.

## S'exercer

```exercice Série 2, exercice 1
? Image réelle, renversée, 3 fois plus grande, $\overline{AA_1} = -8$ cm. Position de l'objet ?
= γ = −3 donne $\overline{SA_1} = 3\overline{SA}$. Alors $\overline{AA_1} = \overline{SA_1} - \overline{SA} = 2\overline{SA} = -8$, d'où **$\overline{SA} = -4$ cm** et $\overline{SA_1} = -12$ cm.
reponse: -4

? Rayon de courbure et foyer ?
= $\frac{2}{\overline{SC}} = \frac{1}{-12} + \frac{1}{-4} = -\frac{1}{3}$, donc **$\overline{SC} = -6$ cm** et $\overline{SF} = -3$ cm.
reponse: -6
```

## Flashcards

```cartes
Conjugaison du miroir sphérique :: $\frac{1}{\overline{SA'}} + \frac{1}{\overline{SA}} = \frac{2}{\overline{SC}}$.
Foyer du miroir :: Au milieu de [SC].
Grandissement :: $\gamma = -\overline{SA'}/\overline{SA}$.
Miroir plan :: Image symétrique, même taille.
```

## QCM du chapitre

```qcm
? Le foyer d'un miroir sphérique est :
+ au milieu de SC
- en C
- en S
= $\overline{SF} = \overline{SC}/2$.

? Un miroir concave éclairé par la gauche a :
+ $\overline{SC} < 0$
- $\overline{SC} > 0$
- $\overline{SC} = 0$
= C est du côté de la lumière.

? γ = −2 signifie :
+ image renversée, deux fois plus grande
- image droite, deux fois plus petite
- image virtuelle
= Signe : sens ; valeur : taille.

? L'image d'un objet réel dans un miroir plan est :
- réelle
+ virtuelle
- renversée
= Derrière le miroir.

? Objet au centre C d'un miroir concave : l'image est
+ en C, renversée
- à l'infini, droite
- en F, renversée
= γ = −1.

? Objet au foyer F : l'image est
- en S
+ à l'infini
- en C
= Les rayons ressortent parallèles.

? Le miroir convexe donne d'un objet réel une image :
+ virtuelle, droite, plus petite
- réelle, renversée
- réelle, plus grande
= Rétroviseurs.

? Avec $\overline{SA} = -4$ et $\overline{SC} = -6$, $\overline{SA'}$ vaut :
+ −12 cm
- −2,4 cm
- 12 cm
= $2/(-6) - 1/(-4) = -1/12$.

? La distance focale d'un miroir de rayon 20 cm :
- 20 cm
+ 10 cm
- 40 cm
= R/2.

? Les distances algébriques sont orientées :
+ dans le sens de la lumière
- toujours vers la droite
- vers le haut
= Convention du cours.
```

## Pour viser 18+

```exercice Miroir concave
? Miroir concave, $\overline{SC} = -20$ cm, objet réel en $\overline{SA} = -30$ cm. Position $\overline{SA'}$ de l'image, en cm ?
reponse: -15 ~0.05
= $\frac{1}{\overline{SA'}} = \frac{2}{-20} - \frac{1}{-30} = -\frac{1}{15}$, donc $\overline{SA'} = -15$ cm : image réelle, entre F et C.
```

```exercice Son grandissement
? Grandissement γ de cette image ?
reponse: -0.5 ~0.01
= $\gamma = -\frac{-15}{-30} = -0{,}5$ : image renversée, deux fois plus petite. Cohérent : objet au-delà de C, image plus petite.
```

```exercice Miroir convexe
? Miroir convexe, $\overline{SC} = +20$ cm, objet en $\overline{SA} = -20$ cm. Position $\overline{SA'}$, en cm ?
reponse: 6.67 ~0.05
= $\frac{1}{\overline{SA'}} = \frac{2}{20} + \frac{1}{20} = 0{,}15$, donc $\overline{SA'} \approx 6{,}67$ cm : image virtuelle, droite ($\gamma \approx 0{,}33$), comme dans un rétroviseur.
```
