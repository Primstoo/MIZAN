---
id: metaux-empilements
titre: Métaux · empilements compacts et sites
seance: Chapitre 1 · Structures métalliques (CFC, HC, CC)
importance: 5
---

## Avant de commencer

Il faut connaître le volume d'une sphère : $\frac43\pi r^3$.

```exercice Vérifie ton prérequis
? Volume (en Å³) d'un atome de rayon 1 Å, à 0,1 près ?
= $\frac43\pi \approx 4{,}2$ Å³.
reponse: 4.2
```

## Comment aborder ce chapitre

> [!astuce] **Pense « où les sphères se touchent ».** Toute relation entre a et r vient de la direction où les atomes sont tangents : la diagonale d'une face en CFC, la grande diagonale en CC, l'arête en HC.

> [!piege] Écrire a = 2r en CFC. Les atomes ne se touchent pas le long de l'arête, mais le long de la diagonale d'une face : $a\sqrt2 = 4r$.

À la fin, tu sais calculer coordinence, compacité, masse volumique et taille des sites.

## Idée 1 · Les trois structures

```grille Comparaison
#cols: Structure, Contact, Z, Coordinence, Compacité
*CFC, a√2 = 4r, 4, 12, 0,74
*HC, a = 2r et c/a = √(8/3) ≈ 1,633, 2 (6 pour la maille triple), 12, 0,74
*CC, a√3 = 4r, 2, 8, 0,68
```

```html
<svg viewBox="0 0 320 120" role="img" aria-label="Empilements ABAB pour HC et ABCABC pour CFC" style="max-width:360px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><g stroke="#D9824F"><circle cx="40" cy="95" r="12"/><circle cx="64" cy="95" r="12"/><circle cx="52" cy="73" r="12" stroke="currentColor"/><circle cx="40" cy="51" r="12"/><circle cx="64" cy="51" r="12"/></g>
<g><circle cx="200" cy="95" r="12" stroke="#D9824F"/><circle cx="224" cy="95" r="12" stroke="#D9824F"/><circle cx="212" cy="73" r="12"/><circle cx="224" cy="51" r="12" stroke-dasharray="3 3"/></g></g>
<g fill="currentColor" font-size="11"><text x="90" y="75">HC : A B A B</text><text x="245" y="75">CFC : A B C</text></g>
</svg>
```

## Idée 2 · Masse volumique et compacité

$$\rho = \frac{Z\,M}{N_A\,V_{\text{maille}}} \qquad C = \frac{Z\cdot\frac43\pi r^3}{V_{\text{maille}}}$$

```etapes Calcul type (cobalt HC, examen corrigé)
1. Tangence selon l'arête : a = 2r = 2,5 Å.
2. c = a√(8/3) = 4,08 Å.
3. Maille triple (prisme hexagonal) : V = 3a²c·sin 120°, Z = 6.
4. ρ = 6 × 58,93 / (6,02·10²³ × V) ≈ 8,86 g/cm³, la même que la variété CFC : même compacité.
```

## Idée 3 · Les sites interstitiels

```grille Sites du CFC
#cols: Site, Nombre par maille, Position, Rayon max du site
*Octaédrique [6], 4, centre + milieux des arêtes, 0,414 r
*Tétraédrique [4], 8, centres des 8 petits cubes, 0,225 r
```

## Niveau examen · masse volumique, compacité et taille des sites

**1. La masse volumique, sans erreur d'unité.**

$$\rho = \frac{Z\,M}{N_A\,a^3}, \qquad a \text{ en cm} \;(1\ \text{pm} = 10^{-10}\ \text{cm}).$$

| Métal | Réseau | $Z$ | $a$ (pm) | $\rho$ calculée (g/cm³) |
|---|---|---|---|---|
| Fer α | CC | 2 | 286,6 | 7,88 |
| Cuivre | CFC | 4 | 361,5 | 8,93 |

> [!piege] Laisser $a$ en pm donne $10^{30}$ fois trop peu. Fais toujours le contrôle d'ordre de grandeur : un métal a une masse volumique entre 0,5 et 23 g/cm³.

**2. La relation de contact selon le réseau.** C'est la ligne qui rapporte le plus de points, et la plus souvent fausse.

| Réseau | Contact le long de | Relation | Compacité |
|---|---|---|---|
| cubique simple | l'arête | $a = 2r$ | $\pi/6 \approx 0{,}524$ |
| CC | la grande diagonale | $a\sqrt3 = 4r$ | $\pi\sqrt3/8 \approx 0{,}680$ |
| CFC | la diagonale d'une face | $a\sqrt2 = 4r$ | $\pi/(3\sqrt2) \approx 0{,}740$ |
| HC | l'arête de la base | $a = 2r$, $c = a\sqrt{8/3}$ | $\approx 0{,}740$ |

**3. Les sites interstitiels et le carbone dans le fer.** Rayon maximal $r_s$ d'un atome logé sans écarter les voisins de rayon $r$ :

| Réseau | Site | Nombre par maille | $r_s/r$ |
|---|---|---|---|
| CFC | octaédrique | 4 | $\sqrt2 - 1 \approx 0{,}414$ |
| CFC | tétraédrique | 8 | $\sqrt{3/2} - 1 \approx 0{,}225$ |
| CC | octaédrique | 6 | $2/\sqrt3 - 1 \approx 0{,}155$ |
| CC | tétraédrique | 12 | $\sqrt{5/3} - 1 \approx 0{,}291$ |

```etapes Pourquoi l'acier se trempe
Fer γ (CFC, a ≈ 365 pm) :: $r = a\sqrt2/4 \approx 129$ pm, site octaédrique $\approx 53$ pm
Fer α (CC, a = 286,6 pm) :: $r = a\sqrt3/4 \approx 124$ pm, plus grand site (tétraédrique) $\approx 36$ pm
Conséquence :: le carbone (rayon ≈ 77 pm) se loge bien mieux dans le fer γ : solubilité ≈ 2 % en masse contre ≈ 0,02 % dans le fer α
```

> [!astuce] Paradoxe à retenir : le CC est **moins compact** que le CFC, mais ses sites sont **plus petits**. Il a plus de vide, réparti en un plus grand nombre de petits trous. C'est une question de réflexion idéale pour départager les copies.

```exercice Masse volumique
? L'aluminium est CFC, $a = 404{,}9\ \text{pm}$, $M = 26{,}98\ \text{g/mol}$. Calcule $\rho$ en g/cm³.
reponse: 2.70 ~0.02
= $\rho = \dfrac{4 \times 26{,}98}{6{,}022\times10^{23} \times (4{,}049\times10^{-8})^3} \approx 2{,}70\ \text{g/cm}^3$.
```

## Ce qui tombe à l'examen

> [!prof] Annales reçues : l'examen de Chimie minérale 1 de la filière BCG (1 h 30 : partie A sur un composé ionique, partie B sur un diagramme d'Ellingham) et un contrôle corrigé de cristallochimie de 2015-2016 (liaisons, carbone, cobalt HC). Deux sujets seulement : les fréquences ci-dessous restent indicatives. Le contrôle corrigé demande exactement ce chapitre sur le cobalt HC : paramètres $a$ et $c$, nombre d'atomes par maille, masse volumique, et la comparaison avec la variété CFC (même compacité 0,74).

```etapes
Contact :: écrire la condition de contact (CFC : $a\sqrt2 = 4r$ ; CC : $a\sqrt3 = 4r$ ; HC : $a = 2r$)
Motifs :: $Z$ = 4 (CFC), 2 (CC), 2 par maille hexagonale élémentaire ou 6 par prisme
Masse volumique :: $\rho = Z M / (N_A V)$, avec $V$ en cm³
Sites :: octaédrique $r_o = 0{,}414\,r$ et tétraédrique $r_t = 0{,}225\,r$ en CFC
```

> [!astuce] Contrôle express : un métal usuel a une masse volumique entre 2 et 22 g/cm³. Si tu trouves 0,008 ou 8 000, c'est une conversion d'Å en cm ratée ($1$ Å $= 10^{-8}$ cm, donc $a^3$ prend $10^{-24}$).

> [!attention] Ce qui coûte des points : la condition de contact du CC écrite sur l'arête au lieu de la grande diagonale, et le nombre de sites octaédriques du CFC (4, pas 8) confondu avec les tétraédriques (8).

## S'exercer

```exercice Application
? Cuivre CFC, r = 1,28 Å. Paramètre a ?
= $a = 4r/\sqrt2 = 2\sqrt2\,r \approx 3{,}62$ Å.
reponse: 3.62

? Compacité du CC ?
= Z = 2, $a\sqrt3 = 4r$ : $C = \frac{2\cdot\frac43\pi r^3}{(4r/\sqrt3)^3} = \frac{\pi\sqrt3}{8} \approx 0{,}68$.
reponse: 0.68
```

## Flashcards

```cartes
Contact en CFC :: Diagonale d'une face : $a\sqrt2 = 4r$.
Contact en CC :: Grande diagonale : $a\sqrt3 = 4r$.
Compacité CFC et HC :: 0,74 (empilements compacts).
Sites du CFC :: 4 octaédriques, 8 tétraédriques.
```

## QCM du chapitre

```qcm
? Coordinence dans un empilement compact :
- 8
+ 12
- 6
= CFC et HC.

? Compacité du CC :
+ 0,68
- 0,74
- 0,52
= Moins compact.

? Le CFC correspond à l'empilement :
- ABAB
+ ABCABC
- AAAA
= HC = ABAB.

? En CFC, Z vaut :
+ 4
- 2
- 6
= 8 × 1/8 + 6 × 1/2.

? Rapport c/a idéal en HC :
+ 1,633
- 1,414
- 2
= √(8/3).

? Nombre de sites octaédriques par maille CFC :
+ 4
- 8
- 12
= Autant que d'atomes.

? Nombre de sites tétraédriques par maille CFC :
- 4
+ 8
- 6
= Deux fois plus que d'atomes.

? En CFC, a vaut :
+ $2\sqrt2\,r$
- $2r$
- $4r/\sqrt3$
= Contact sur la diagonale de face.

? Le cobalt HC et le cobalt CFC ont :
+ la même masse volumique
- des masses volumiques très différentes
- des coordinences différentes
= Même compacité 0,74.

? La coordinence en CC vaut :
+ 8
- 12
- 4
= 8 voisins aux sommets.

? Dans un CC, les atomes se touchent le long de
+ la grande diagonale du cube
- l'arête
- la diagonale d'une face
- la hauteur du cube
= $a\sqrt3 = 4r$.

? Dans un CFC, la relation de contact est
- $a\sqrt3 = 4r$
+ $a\sqrt2 = 4r$
- $a = 2r$
- $a = 4r$
= Diagonale d'une face.

? La compacité d'un CC vaut environ
- 0,74
- 0,52
+ 0,68
- 0,34
= $\pi\sqrt3/8$.

? Pour calculer $\rho$ en g/cm³, $a$ doit être exprimé en
- pm
- Å
- m
+ cm
= Sinon un facteur 10³⁰ apparaît.

? Nombre de sites octaédriques dans une maille CFC :
+ 4
- 8
- 6
- 12
= Centre du cube et milieux des 12 arêtes (×1/4).

? Le rapport $r_s/r$ d'un site octaédrique de CFC vaut
- $\sqrt3 - 1$
+ $\sqrt2 - 1$
- $\sqrt{3/2} - 1$
- $2/\sqrt3 - 1$
= Environ 0,414.

? Le carbone est plus soluble dans le fer γ que dans le fer α parce que
- le fer γ est moins compact
- le carbone est plus petit à haute température
+ les sites du fer γ (CFC) sont plus grands
- le fer α n'a aucun site interstitiel
= Le CFC a moins de sites, mais plus grands.

? Dans une maille HC idéale, $c/a$ vaut
- $\sqrt3 \approx 1{,}732$
- $\sqrt2 \approx 1{,}414$
- 2
+ $\sqrt{8/3} \approx 1{,}633$
= Empilement ABAB de sphères en contact.

? Le CFC et l'HC ont
+ la même compacité, 0,74
- la même maille
- le même nombre d'atomes par maille conventionnelle
- le même premier pic de diffraction
= Deux empilements compacts : ABC et AB.
```

## Pour viser 18+

```exercice Fer α
? Le fer α est CC avec $a = 2{,}87$ Å et $M = 55{,}85$ g/mol. Masse volumique, en g/cm³ (deux décimales) ?
reponse: 7.85 ~0.02
= $Z = 2$ : $\rho = \dfrac{2 \times 55{,}85}{6{,}022\cdot10^{23} \times (2{,}87\cdot10^{-8})^3} \approx 7{,}85$ g/cm³.
```

```exercice Site octaédrique
? Dans un CFC d'atomes de rayon $r$, quel est le rapport $r_o / r$ maximal d'un atome inséré dans un site octaédrique (trois décimales) ?
reponse: 0.414 ~0.001
= Sur l'arête : $2r + 2r_o = a = 2\sqrt2\,r$, donc $r_o = (\sqrt2 - 1)\,r \approx 0{,}414\,r$.
```

```exercice Compacité du CFC
? Compacité d'un empilement CFC (deux décimales) ?
reponse: 0.74 ~0.005
= $C = \dfrac{4 \times \tfrac43\pi r^3}{a^3}$ avec $a = 2\sqrt2\,r$ : $C = \pi/(3\sqrt2) \approx 0{,}74$, la même que le HC.
```
