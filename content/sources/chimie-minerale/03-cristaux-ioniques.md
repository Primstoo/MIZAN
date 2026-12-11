---
id: cristaux-ioniques
titre: Cristaux ioniques
seance: Chapitre 1 · Structures ioniques (TD cristaux ioniques)
importance: 5
---

## Avant de commencer

Il faut savoir que, dans un cristal ionique, un cation est entouré d'anions et réciproquement.

```exercice Vérifie ton prérequis
? Dans NaCl, combien de Cl⁻ entourent un Na⁺ ?
= 6 (coordinence octaédrique).
reponse: 6
```

## Comment aborder ce chapitre

> [!astuce] **Pense « les anions font l'empilement, les cations remplissent les trous ».** Le rapport des rayons $r^+/r^-$ dit quel trou le cation peut occuper.

> [!piege] Oublier de vérifier la neutralité. Dans la maille, le nombre de charges + doit égaler le nombre de charges −.

À la fin, tu sais identifier la structure d'un composé AB à partir de Z et du rapport des rayons.

## Idée 1 · Les quatre structures à connaître

```grille Structures types
#cols: Type, Réseau, Coordinence, Z (motifs AB), Contact anion-cation
*CsCl, cubique P, 8-8, 1, a√3/2 = r⁺ + r⁻
*NaCl, cubique F, 6-6, 4, a/2 = r⁺ + r⁻
*ZnS blende, cubique F, 4-4, 4, a√3/4 = r⁺ + r⁻
*CaF₂ fluorine, cubique F, 8-4, 4 (CaF₂), a√3/4 = r⁺ + r⁻
```

## Idée 2 · Le rapport des rayons

```html
<svg viewBox="0 0 320 70" role="img" aria-label="Échelle du rapport r+/r- : 0,225 tétraédrique, 0,414 octaédrique, 0,732 cubique" style="max-width:400px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M10 35h300"/><path d="M80 28v14M160 28v14M250 28v14" stroke="#D9824F"/></g>
<g fill="currentColor" font-size="10"><text x="70" y="22">0,225</text><text x="150" y="22">0,414</text><text x="240" y="22">0,732</text><text x="92" y="58">ZnS (4)</text><text x="180" y="58">NaCl (6)</text><text x="262" y="58">CsCl (8)</text></g>
</svg>
```

```etapes Identifier une structure AB
1. Calcule Z = ρ·a³·N_A / M.
2. Z = 1 : CsCl. Z = 4 : NaCl ou ZnS.
3. Pour départager : rapport r⁺/r⁻, ou relation de contact avec les rayons connus.
```

## Idée 3 · Masse volumique d'un cristal ionique

**Exemple (NaCl).** a = 564 pm, M = 58,44 g/mol, Z = 4 : $\rho = \frac{4\times58{,}44}{6{,}02\cdot10^{23}\times(5{,}64\cdot10^{-8})^3} \approx 2{,}16$ g/cm³.

## Ce qui tombe à l'examen

> [!prof] Annales reçues : l'examen de Chimie minérale 1 de la filière BCG (1 h 30 : partie A sur un composé ionique, partie B sur un diagramme d'Ellingham) et un contrôle corrigé de cristallochimie de 2015-2016 (liaisons, carbone, cobalt HC). Deux sujets seulement : les fréquences ci-dessous restent indicatives. La partie A de l'examen BCG est entièrement sur ce chapitre : trouver $Z$ à partir de $\rho$ et $a$, en déduire la structure (CsCl, NaCl ou ZnS), la justifier par le rapport des rayons, puis passer à la diffraction.

```etapes
Calculer Z :: $Z = \rho\,a^3 N_A / M$, arrondi à l'entier (1 → CsCl, 4 → NaCl ou ZnS)
Départager :: rapport $r^+/r^-$ : au-dessus de 0,732 coordinence 8, entre 0,414 et 0,732 coordinence 6, entre 0,225 et 0,414 coordinence 4
Contact :: CsCl sur la grande diagonale, NaCl sur l'arête, ZnS sur le quart de la grande diagonale
Conclure :: structure, coordinence et réseau de Bravais, avec une phrase de justification
```

> [!astuce] Le correcteur donne des points à la méthode même si les données sont incohérentes (c'est le cas dans l'examen BCG). Écris toujours les deux critères, $Z$ **et** le rapport des rayons, puis signale l'écart si les deux ne collent pas.

> [!attention] Ce qui coûte des points : dire que CsCl est cubique centré (c'est un cubique **P** avec deux ions différents), et oublier que $Z$ compte des **groupements** AB, pas des ions.

## S'exercer

```exercice Application
? Composé AB : a = 398 pm, ρ = 2,10 g/cm³, M = 79,9 g/mol. Z ?
= $Z = \frac{2{,}10\times(3{,}98\cdot10^{-8})^3\times6{,}02\cdot10^{23}}{79{,}9} \approx 1{,}0$ : **type CsCl**.
reponse: 1

? Rapport $r^+/r^- = 0{,}5$ : quelle coordinence attendue ?
= Entre 0,414 et 0,732 : coordinence 6, type NaCl.
reponse: 6
```

## Flashcards

```cartes
CsCl :: Cubique P, 8-8, Z = 1, contact sur la grande diagonale.
NaCl :: Cubique F, 6-6, Z = 4, contact sur l'arête : a = 2(r⁺ + r⁻).
Blende ZnS :: Cubique F, 4-4, Z = 4, Zn dans la moitié des sites tétraédriques.
Seuils de r⁺/r⁻ :: 0,225 ; 0,414 ; 0,732.
```

## QCM du chapitre

```qcm
? Coordinence dans CsCl :
+ 8-8
- 6-6
- 4-4
= Cubique simple.

? Z pour NaCl :
- 1
+ 4
- 8
= 4 Na⁺ et 4 Cl⁻.

? Dans la blende, Zn²⁺ occupe :
+ la moitié des sites tétraédriques
- tous les sites octaédriques
- les sommets
= 4 sur 8.

? Relation de contact dans NaCl :
+ a = 2(r⁺ + r⁻)
- a√3 = 2(r⁺ + r⁻)
- a = r⁺ + r⁻
= Le long de l'arête.

? r⁺/r⁻ = 0,8 favorise :
+ CsCl
- NaCl
- ZnS
= Au-dessus de 0,732.

? Dans la fluorine CaF₂, F⁻ est en coordinence :
+ 4
- 8
- 6
= Ca²⁺ en coordinence 8.

? Le réseau de NaCl est :
- cubique P
+ cubique F
- cubique I
= Deux sous-réseaux F imbriqués.

? Z = 1 avec un composé AB indique :
+ CsCl
- NaCl
- ZnS
= Seule structure à 1 motif.

? Une maille doit être :
+ électriquement neutre
- chargée positivement
- vide au centre
= Neutralité.

? CsCl n'est pas un cubique centré parce que :
+ le nœud du centre porte un ion différent
- il n'a pas d'ion au centre
- il est hexagonal
= Réseau P avec un motif de deux ions.
```

## Pour viser 18+

```exercice Masse volumique de NaCl
? NaCl : $a = 5{,}64$ Å, $M = 58{,}44$ g/mol. Masse volumique, en g/cm³ (deux décimales) ?
reponse: 2.16 ~0.02
= $Z = 4$ groupements NaCl : $\rho = \dfrac{4 \times 58{,}44}{6{,}022\cdot10^{23} \times (5{,}64\cdot10^{-8})^3} \approx 2{,}16$ g/cm³.
```

```exercice Limite de la coordinence 8
? Au-dessus de quelle valeur de $r^+/r^-$ attend-on la structure CsCl (trois décimales) ?
reponse: 0.732 ~0.001
= Contact sur la grande diagonale sans contact des anions sur l'arête : $r^+/r^- \geq \sqrt3 - 1 \approx 0{,}732$.
```
