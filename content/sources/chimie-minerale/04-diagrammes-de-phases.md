---
id: diagrammes-de-phases
titre: Diagrammes de phases binaires
seance: Chapitre 2 · Diagrammes de phases
importance: 4
---

## Avant de commencer

Il faut savoir lire une composition en fraction massique ou molaire : $x_B = \frac{n_B}{n_A + n_B}$.

```exercice Vérifie ton prérequis
? 3 mol de A et 1 mol de B : fraction molaire de B ?
= 1/4 = 0,25.
reponse: 0.25
```

## Comment aborder ce chapitre

> [!astuce] **Pense « verticale et horizontale ».** Un refroidissement se lit sur une verticale (composition fixe). Dans un domaine à deux phases, une horizontale (isotherme) donne la composition de chaque phase.

> [!piege] Lire la proportion des phases à l'envers. Avec la règle des moments (des leviers), la quantité d'une phase est proportionnelle au segment **opposé**.

À la fin, tu sais lire un diagramme à eutectique et tracer une courbe de refroidissement.

## Idée 1 · La règle des phases

Variance $v = c + 2 - \varphi$ ; à pression fixée, $v = c + 1 - \varphi$. Pour un binaire (c = 2) à P fixée : un point eutectique (3 phases) a v = 0, d'où le palier de température.

## Idée 2 · Le diagramme à eutectique

```html
<svg viewBox="0 0 320 150" role="img" aria-label="Diagramme binaire à eutectique : liquidus en V, palier eutectique horizontal" style="max-width:380px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M30 10v120h260V10"/><path d="M30 30Q120 60 170 100Q220 60 290 20" stroke="#D9824F"/><path d="M30 100h260"/><path d="M110 15v115" stroke-dasharray="4 4"/></g>
<g fill="currentColor" font-size="10"><text x="120" y="45">liquide</text><text x="40" y="90">L + A</text><text x="230" y="90">L + B</text><text x="140" y="118">A + B solides</text><text x="160" y="96">E</text><text x="24" y="145">A</text><text x="286" y="145">B</text></g>
</svg>
```

```grille Les lignes
#cols: Ligne, Sens
*Liquidus, au-dessus : tout est liquide
*Solidus (palier eutectique), en dessous : tout est solide
*Point eutectique E, liquide → solide A + solide B à température constante
```

## Idée 3 · Règle des moments

Sur l'isotherme, pour un mélange de composition $x_0$ entre une phase de composition $x_1$ et une autre $x_2$ :

$$\frac{m_1}{m_2} = \frac{x_2 - x_0}{x_0 - x_1}$$

```etapes Lire un refroidissement
1. Pars du liquide sur la verticale de ta composition.
2. Au liquidus : premier cristal (rupture de pente sur la courbe de refroidissement).
3. Entre liquidus et palier : cristallisation d'un solide pur, le liquide s'enrichit vers E.
4. Au palier eutectique : le liquide restant cristallise en A + B à T constante (palier horizontal).
```

## Niveau examen · règle des moments chiffrée et courbes de refroidissement

**1. Un exemple complet.** Binaire A-B à eutectique. On refroidit $100\ \text{g}$ d'un mélange à $x_B = 0{,}40$ (fraction massique). À la température $T_1$, l'horizontale coupe le liquidus en $x_L = 0{,}60$ ; à gauche, c'est le solide A pur ($x = 0$).

```etapes Règle des moments
Placer :: A pur à 0, point global à 0,40, liquide à 0,60
Fraction de liquide :: segment **opposé** au liquide sur la longueur totale : $\dfrac{0{,}40 - 0}{0{,}60 - 0} = 0{,}667$
Masses :: liquide $\approx 66{,}7\ \text{g}$, solide A $\approx 33{,}3\ \text{g}$
Contrôle :: 0,40 est à 0,20 du liquide et à 0,40 du solide : le liquide, plus proche, doit être le plus abondant, c'est bien le cas
```

> [!astuce] Vérifie la masse de B : dans le liquide, $66{,}7 \times 0{,}60 = 40\ \text{g}$, dans le solide A, 0 g. Total 40 g, c'est bien $0{,}40 \times 100$. Ce contrôle de 10 secondes rattrape une inversion de segments.

**2. Lire et dessiner les courbes de refroidissement.**

| Composition | Ce qu'on voit sur $T(t)$ |
|---|---|
| corps pur | une droite, **un palier** à la fusion, une droite |
| composition eutectique | un seul **palier** à $T_E$, sans rupture de pente avant |
| composition quelconque | **rupture de pente** au liquidus, puis **palier** à $T_E$ |

**3. La longueur du palier eutectique** est proportionnelle à la quantité de liquide qui reste quand on arrive à $T_E$. Elle est **maximale à la composition eutectique** et nulle pour les corps purs. C'est la méthode de Tammann pour trouver $x_E$ expérimentalement.

**4. La variance sur chaque morceau** (pression fixée, $v = c + 1 - \varphi$) : liquide seul $v = 2$ ; liquide + un solide $v = 1$ (la température varie, le liquide suit le liquidus) ; palier eutectique, trois phases, $v = 0$.

> [!piege] Croire que la composition du liquide reste égale à $x_0$ pendant la cristallisation. Le liquide **change de composition** et descend le long du liquidus jusqu'à $x_E$ : c'est pour ça qu'on finit toujours à l'eutectique.

```exercice Moments
? 200 g d'un mélange à $x_B = 0{,}30$. À $T_1$, liquide à $x_L = 0{,}50$ en équilibre avec A pur. Masse de liquide en g ?
reponse: 120
= $m_L = 200 \times \dfrac{0{,}30 - 0}{0{,}50 - 0} = 120\ \text{g}$.
```

## Ce qui tombe à l'examen

> [!prof] Annales reçues : l'examen de Chimie minérale 1 de la filière BCG (1 h 30 : partie A sur un composé ionique, partie B sur un diagramme d'Ellingham) et un contrôle corrigé de cristallochimie de 2015-2016 (liaisons, carbone, cobalt HC). Deux sujets seulement : les fréquences ci-dessous restent indicatives. Aucun des deux sujets reçus ne porte sur les diagrammes binaires : le chapitre reste au programme, mais il pèse moins que la cristallochimie et Ellingham. Quand il tombe, on attend la lecture d'un diagramme à eutectique, la variance et la règle des moments.

```etapes
Lire :: repérer liquidus, solidus, palier eutectique et domaines (liquide, solide + liquide, deux solides)
Variance :: $v = c + 1 - \varphi$ à pression fixée
Moments :: sur l'horizontale, fraction d'une phase = longueur du segment **opposé** sur longueur totale
Refroidissement :: décrire la courbe : pente, rupture de pente au liquidus, palier à l'eutectique
```

> [!astuce] Pour la règle des moments, vérifie toujours que la phase la plus abondante est celle dont la composition est la **plus proche** du point global. Si c'est l'inverse, tu as pris le mauvais segment.

## S'exercer

```exercice Application
? Variance au point eutectique d'un binaire à P fixée ?
= $v = 2 + 1 - 3 = 0$ : la température est imposée, d'où le palier.
reponse: 0

? Mélange $x_0 = 0{,}3$ entre un solide pur A ($x_1 = 0$) et un liquide $x_2 = 0{,}5$. Fraction de solide ?
= $\frac{m_{solide}}{m_{total}} = \frac{0{,}5 - 0{,}3}{0{,}5 - 0} = 0{,}4$.
reponse: 0.4
```

## Flashcards

```cartes
Liquidus :: Courbe au-dessus de laquelle tout est liquide.
Eutectique :: Liquide qui cristallise en deux solides à T constante.
Variance (binaire, P fixée) :: $v = 3 - \varphi$.
Règle des moments :: Chaque phase est proportionnelle au segment opposé.
```

## QCM du chapitre

```qcm
? Au point eutectique, la variance vaut :
+ 0
- 1
- 2
= Trois phases.

? Sous le palier eutectique, on a :
+ deux solides
- un liquide
- un gaz
= Tout est solide.

? Sur une courbe de refroidissement, l'eutectique donne :
+ un palier horizontal
- une rupture de pente
- une droite verticale
= T constante.

? Le liquidus marque :
+ l'apparition du premier cristal
- la fin de la solidification
- l'ébullition
= En refroidissant.

? La règle des moments donne :
+ les proportions des phases
- la température de fusion
- la variance
= Bras de levier.

? Au-dessus du liquidus :
+ une seule phase liquide
- deux phases
- trois phases
= Domaine liquide.

? Un mélange de composition eutectique :
+ fond à température constante, comme un corps pur
- ne fond jamais à pression atmosphérique
- fond sur un intervalle de température, comme tout mélange
= Palier unique.

? Pour un binaire à P fixée, la variance maximale est :
+ 2
- 3
- 1
= Une seule phase.

? Pendant la cristallisation de A, le liquide :
+ s'enrichit en B
- s'enrichit en A
- garde sa composition
= A le quitte.

? Une isotherme dans un domaine biphasé relie :
+ les compositions des deux phases
- deux températures
- deux pressions
= Conode.

? À pression fixée, un binaire avec trois phases en équilibre a une variance
+ 0
- 1
- 2
- 3
= $v = 2 + 1 - 3$.

? Sur la courbe de refroidissement d'un mélange quelconque, l'arrivée au liquidus donne
- un palier
+ une rupture de pente
- une remontée de température
- aucun changement visible
= La cristallisation libère de la chaleur et ralentit le refroidissement.

? La courbe de refroidissement de la composition eutectique montre
- une rupture de pente puis un palier
- deux paliers
+ un seul palier
- aucun palier
= Tout cristallise à T_E.

? Le palier eutectique est le plus long pour
- les corps purs
- x = 0,5 toujours
- les compositions proches de A
+ la composition eutectique
= Tout le liquide est encore là à T_E.

? Pendant la cristallisation de A, le liquide
+ s'enrichit en B
- garde la composition initiale
- s'enrichit en A
- devient du B pur
= A part dans le solide.

? 100 g à $x_0 = 0{,}40$, liquide à 0,60, solide A pur : la masse de liquide est d'environ
- 40 g
+ 67 g
- 60 g
- 33 g
= 0,40 / 0,60.

? Dans la règle des moments, la fraction d'une phase se lit sur
- le segment du côté de cette phase
- la verticale du point
+ le segment opposé à cette phase
- le liquidus seulement
= Comme un levier.

? Dans le domaine liquide + solide A d'un binaire, à P fixée, la variance vaut
- 0
- 2
- 3
+ 1
= $v = 2 + 1 - 2$.

? La méthode de Tammann sert à
+ trouver la composition eutectique
- mesurer une masse volumique
- indexer un diffractogramme
- calculer une enthalpie de fusion
= Longueur du palier en fonction de x.
```

## Pour viser 18+

```exercice Fraction de liquide
? Un mélange global $x_0 = 0{,}30$ est partagé entre du solide A pur ($x = 0$) et un liquide $x = 0{,}40$. Fraction de liquide ?
reponse: 0.75 ~0.01
= Segment opposé au liquide sur segment total : $(0{,}30 - 0)/(0{,}40 - 0) = 0{,}75$. Le liquide domine car sa composition est la plus proche de $x_0$.
```
