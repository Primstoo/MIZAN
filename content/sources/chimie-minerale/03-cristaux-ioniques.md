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

## Niveau examen · rapport des rayons, contact et masse volumique d'un cristal ionique

**1. D'où viennent les limites 0,732 ; 0,414 ; 0,225.** Le cation doit toucher les anions (sinon il « flotte ») et les anions ne doivent pas s'interpénétrer. La limite est le cas où les anions se touchent aussi.

```etapes Retrouver la limite de CsCl
Contact cation-anion :: grande diagonale : $a\sqrt3 = 2(r^+ + r^-)$
Anions sans chevauchement :: le long de l'arête : $a \ge 2r^-$
Combinaison :: $\dfrac{2(r^+ + r^-)}{\sqrt3} \ge 2r^-$, soit $\dfrac{r^+}{r^-} \ge \sqrt3 - 1 \approx 0{,}732$
```

Même raisonnement pour NaCl (contact sur l'arête $a = 2(r^+ + r^-)$, anions sur la diagonale d'une face $a\sqrt2 \ge 4r^-$) : $r^+/r^- \ge \sqrt2 - 1 \approx 0{,}414$. Pour ZnS : $\ge 0{,}225$.

| Structure | Coordinence | Contact | $Z$ (motifs) |
|---|---|---|---|
| CsCl | 8-8 | $a\sqrt3/2 = r^+ + r^-$ | 1 |
| NaCl | 6-6 | $a/2 = r^+ + r^-$ | 4 |
| ZnS blende | 4-4 | $a\sqrt3/4 = r^+ + r^-$ | 4 |
| CaF₂ fluorine | 8-4 | $a\sqrt3/4 = r^+ + r^-$ | 4 |

> [!attention] Le rapport des rayons est un **modèle**, pas une loi. Exemple : KCl a $r^+/r^- = 138/181 \approx 0{,}76$, le modèle prédit CsCl, mais KCl cristallise en NaCl. Sur ta copie, si les données (Z, a) contredisent le rapport des rayons, ce sont les données expérimentales qui l'emportent : dis-le.

**2. Masse volumique : le motif, pas l'ion.** $M$ est la masse molaire **du motif** (NaCl = 58,44 g/mol) et $Z$ le nombre de motifs par maille.

| Cristal | $Z$ | $a$ (pm) | $\rho$ calculée (g/cm³) |
|---|---|---|---|
| NaCl | 4 | 564 | 2,16 |
| CsCl | 1 | 412,3 | 3,99 |

**3. Compacité de NaCl** ($r_{\text{Na}^+} = 102$ pm, $r_{\text{Cl}^-} = 181$ pm) : $C = \dfrac{4 \cdot \tfrac43\pi(r^{+3} + r^{-3})}{a^3} \approx 0{,}65$. Moins que 0,74 : les gros anions ne sont pas en contact entre eux.

> [!piege] Écrire le contact NaCl sur la diagonale d'une face. Dans NaCl, cation et anion alternent **le long de l'arête** : $a = 2(r^+ + r^-)$. Sur la diagonale d'une face, ce sont deux anions qui se suivent.

```exercice Trouver Z
? Un composé AB (M = 74,55 g/mol) est cubique, $a = 629\ \text{pm}$, $\rho = 1{,}98\ \text{g/cm}^3$. Calcule $Z$.
reponse: 4 ~0.1
= $Z = \dfrac{\rho\,N_A\,a^3}{M} = \dfrac{1{,}98 \times 6{,}022\times10^{23} \times (6{,}29\times10^{-8})^3}{74{,}55} \approx 4$ : structure de type NaCl (c'est KCl).
```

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

? La limite basse de $r^+/r^-$ pour la coordinence 8 vaut
+ $\sqrt3 - 1 \approx 0{,}732$
- $\sqrt2 - 1 \approx 0{,}414$
- $\sqrt{3/2} - 1 \approx 0{,}225$
- 1
= Anions en contact sur l'arête.

? Dans NaCl, cation et anion se touchent le long de
- la grande diagonale
+ l'arête du cube
- la diagonale d'une face
- la hauteur de la maille
= $a = 2(r^+ + r^-)$.

? Dans CsCl, la relation de contact est
- $a/2 = r^+ + r^-$
- $a\sqrt2/2 = r^+ + r^-$
+ $a\sqrt3/2 = r^+ + r^-$
- $a\sqrt3/4 = r^+ + r^-$
= Le cation est au centre du cube.

? Nombre de motifs NaCl par maille :
- 1
- 8
- 2
+ 4
= 4 Na⁺ et 4 Cl⁻.

? Dans la blende ZnS, la coordinence est
+ 4-4
- 6-6
- 8-8
- 8-4
= Zn²⁺ dans la moitié des sites tétraédriques.

? KCl ($r^+/r^- \approx 0{,}76$) cristallise en
- type CsCl
+ type NaCl
- type ZnS
- type fluorine
= Le modèle prédit CsCl, mais KCl est de type NaCl : le rapport des rayons n'est qu'un modèle.

? Dans $\rho = ZM/(N_A a^3)$ pour un cristal ionique, $M$ est la masse molaire
- du cation seul
- de l'anion seul
+ du motif
- de tous les ions de la maille
= Z compte les motifs.

? La compacité de NaCl est inférieure à 0,74 parce que
- les cations sont plus gros que les anions
- la maille n'est pas cubique
- Z vaut 1
+ les anions ne se touchent pas entre eux
= Le cation écarte les anions.

? Dans la fluorine CaF₂, les ions F⁻ occupent
+ tous les sites tétraédriques
- la moitié des sites tétraédriques
- tous les sites octaédriques
- les sommets du cube
= Les sites tétraédriques du réseau CFC de Ca²⁺ ; d'où la coordinence 8-4 et Z = 4 CaF₂.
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
