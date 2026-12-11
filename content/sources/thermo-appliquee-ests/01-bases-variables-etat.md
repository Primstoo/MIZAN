---
id: bases-variables-etat
titre: Outils mathématiques, système et variables d'état
seance: Introduction et chapitre I (début)
importance: 4
---

## Avant de commencer

Il te faut une seule chose : savoir dériver une fonction d'une variable, par exemple $f(x) = 3x^2$ donne $f'(x) = 6x$.

```exercice Vérifie ton prérequis
? Dérive $g(x) = 5x^3 + 2x$.
indice: La dérivée de $x^n$ est $n x^{n-1}$.
= $g'(x) = 15x^2 + 2$. Si c'est bon, tu sais déjà faire une dérivée partielle : c'est la même chose, avec les autres variables gelées.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « photo » et « film ».** Une variable d'état (P, V, T, U) décrit une photo du système à un instant. Le travail et la chaleur décrivent le film entre deux photos.

> [!piege] Presque tout le monde oublie de convertir les degrés Celsius en kelvins. Dans $PV = nRT$, $T$ est **toujours** en kelvins : 20 °C = 293,15 K.

À la fin, tu sais classer un système, dire si une grandeur est intensive ou extensive, nommer une transformation et appliquer la convention de signe du cours.

## Idée 1 · La dérivée partielle : dériver en gelant les autres variables

Une grandeur thermodynamique dépend souvent de deux variables, par exemple $P(V, T)$. La dérivée partielle par rapport à $x$, notée $\left(\frac{\partial f}{\partial x}\right)_y$, se calcule comme une dérivée ordinaire en traitant $y$ comme une constante.

**Exemple.** $f(x, y) = x^2 y + 3y$.

- $\left(\frac{\partial f}{\partial x}\right)_y = 2xy$ ($y$ est une constante).
- $\left(\frac{\partial f}{\partial y}\right)_x = x^2 + 3$ ($x$ est une constante).

La **différentielle totale** rassemble les deux effets :

$$df = \left(\frac{\partial f}{\partial x}\right)_y dx + \left(\frac{\partial f}{\partial y}\right)_x dy$$

Elle est **exacte** si les dérivées croisées sont égales (théorème de Schwarz) :

$$\frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right) = \frac{\partial}{\partial x}\left(\frac{\partial f}{\partial y}\right)$$

```etapes Tester si une forme est une différentielle exacte
Écrire la forme :: $\omega = A\,dx + B\,dy$, ici $\omega = 2xy\,dx + (x^2 + 3)\,dy$.
Dériver A par rapport à y :: $\partial A / \partial y = 2x$.
Dériver B par rapport à x :: $\partial B / \partial x = 2x$.
Comparer :: Égales, donc $\omega$ est la différentielle exacte d'une fonction (ici $x^2 y + 3y$).
```

> [!retenir] Une **fonction d'état** (U, H, S) a une différentielle exacte : sa variation ne dépend que des états initial et final. Le travail et la chaleur n'en ont pas : on les note $\delta W$ et $\delta Q$.

## Idée 2 · Le système et sa frontière

```html
<svg viewBox="0 0 360 130" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Trois systèmes : isolé sans échange, fermé avec échange d'énergie, ouvert avec échange d'énergie et de matière">
<g font-family="sans-serif" font-size="12" fill="currentColor" text-anchor="middle">
<rect x="15" y="25" width="90" height="70" rx="8" fill="none" stroke="currentColor" stroke-width="4"/><text x="60" y="64">isolé</text><text x="60" y="118">rien ne passe</text>
<rect x="135" y="25" width="90" height="70" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="180" y="64">fermé</text><text x="180" y="118">énergie seule</text>
<path d="M180 5 v18" stroke="#D9824F" stroke-width="3"/><text x="200" y="16" fill="#D9824F">Q, W</text>
<rect x="255" y="25" width="90" height="70" rx="8" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/><text x="300" y="64">ouvert</text><text x="300" y="118">énergie + matière</text>
<path d="M300 5 v18" stroke="#D9824F" stroke-width="3"/><path d="M235 60 h18" stroke="#D9824F" stroke-width="3"/><text x="244" y="52" fill="#D9824F">m</text>
</g></svg>
```

Un **système** est la portion d'univers qu'on étudie. Ce qui l'entoure est le **milieu extérieur**.

| Système | Matière échangée | Énergie échangée | Exemple |
|---|---|---|---|
| Isolé | non | non | thermos parfait fermé |
| Fermé | non | oui | gaz dans un cylindre à piston |
| Ouvert | oui | oui | compresseur d'un frigo, moteur |

Un système à une seule phase est **monophasé** ; avec deux phases (eau + vapeur), il est **diphasé**.

## Idée 3 · Intensive ou extensive : le test de la réunion

On réunit deux systèmes identiques. Si la grandeur **double**, elle est **extensive** (masse, volume, nombre de moles, énergie interne, entropie). Si elle **reste la même**, elle est **intensive** (pression, température, masse volumique, volume molaire).

```grille Réunir deux boîtes identiques
#cols: Boîte 1, Boîte 2, Réunion
m, m, *2m
V, V, *2V
P, P, !P
T, T, !T
```

> [!piege] La température d'une maison n'est pas la somme des températures de ses pièces : T est intensive.

## Idée 4 · Température et pression : unités du cours

- $T(\text{K}) = T(°\text{C}) + 273{,}15$. Le zéro absolu (0 K = −273,15 °C) est une limite qu'on n'atteint pas.
- La température mesure l'agitation des particules : pour un gaz parfait monoatomique, $E_c = \frac{3}{2} k_B T$.
- Pression : $P = F/S$ en pascals (N/m²). $1 \text{ bar} = 10^5$ Pa ; $1 \text{ atm} = 1{,}01325 \times 10^5$ Pa $= 760$ mmHg.

**Exemple.** Une force de 500 N sur un piston de 25 cm² ($25 \times 10^{-4}$ m²) donne $P = 500 / 0{,}0025 = 2 \times 10^5$ Pa, soit 2 bar.

## Idée 5 · Transformations et convention de signe

| Transformation | Ce qui reste constant |
|---|---|
| isotherme | $T$ |
| isobare | $P$ |
| isochore | $V$ |
| adiabatique | pas d'échange de chaleur : $Q = 0$ |

Convention du cours, **le système est le banquier** :

- $W > 0$ : le milieu extérieur fournit du travail au système (compression) ;
- $W < 0$ : le système fournit du travail (détente) ;
- $Q > 0$ : le système reçoit de la chaleur ; $Q < 0$ : il en cède.

> [!retenir] Tout ce qui **entre** dans le système est **positif**.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours du Pr Ramadan : le format ci-dessous est déduit des exercices du cours (environ 30 % de cours, 70 % d'exercices, 1 h 30 supposée). Le correcteur attend la transformation nommée, la formule écrite, les températures en kelvins et le signe de chaque échange justifié. Questions types : distinguer variables intensives et extensives, appliquer l'équation d'état du gaz parfait, et calculer une différentielle.

```etapes
Système :: dire s'il est ouvert, fermé ou isolé
Variables :: intensives ($P$, $T$) ou extensives ($V$, $n$, $U$)
Gaz parfait :: $PV = nRT$, avec $P$ en Pa, $V$ en m³, $T$ en K
Convertir :: $T(\mathrm{K}) = \theta(°\mathrm{C}) + 273{,}15$ et 1 L $= 10^{-3}$ m³
```

> [!astuce] Pour savoir si une variable est extensive, coupe le système en deux par la pensée : si la variable est divisée par deux, elle est extensive ; si elle ne change pas, elle est intensive.

> [!attention] Ce qui coûte des points : une température en °C dans $PV = nRT$, et un volume laissé en litres.

## S'exercer

```exercice Exercices types
? Convertis 27 °C en kelvins (arrondi à l'unité).
reponse: 300
= $27 + 273{,}15 = 300{,}15$ K, soit 300 K.

? Une force de 300 N agit sur un piston de surface 0,002 m². Quelle est la pression, en bar ?
reponse: 1.5
= $P = 300 / 0{,}002 = 1{,}5 \times 10^5$ Pa $= 1{,}5$ bar.

? La forme $\omega = y\,dx + 2x\,dy$ est-elle une différentielle exacte ?
indice: Compare $\partial A/\partial y$ et $\partial B/\partial x$.
= $\partial A/\partial y = 1$ et $\partial B/\partial x = 2$ : différentes, donc non.
```

## Flashcards

```cartes
Système fermé :: Échange de l'énergie (Q, W) mais pas de matière.
Système isolé :: N'échange ni matière ni énergie.
Grandeur extensive :: Double quand on réunit deux systèmes identiques (m, V, n, U, S).
Grandeur intensive :: Ne dépend pas de la quantité de matière (P, T, masse volumique).
Convention de signe du cours :: Positif ce que le système reçoit : W > 0 compression, Q > 0 chaleur reçue.
1 atm en Pa :: $1{,}01325 \times 10^5$ Pa = 760 mmHg.
Différentielle exacte :: Dérivées croisées égales : c'est le cas des fonctions d'état.
```

## QCM du chapitre

```qcm
? Un gaz enfermé dans un cylindre à piston étanche est un système…
- isolé
+ fermé
- ouvert
= Il peut recevoir du travail (piston) et de la chaleur, mais pas de matière.

? Laquelle de ces grandeurs est intensive ?
- le volume
- la masse
+ la pression
- l'énergie interne
= La pression ne double pas quand on réunit deux systèmes identiques.

? 0 °C correspond à…
- 0 K
+ 273,15 K
- −273,15 K
= $T(\text{K}) = T(°\text{C}) + 273{,}15$.

? Une transformation isochore se fait à…
- température constante
- pression constante
+ volume constant
= Iso-« chore » : volume constant.

? Une transformation adiabatique est une transformation…
- à température constante
+ sans échange de chaleur
- sans échange de travail
= Adiabatique : $Q = 0$. La température peut varier.

? Selon la convention du cours, un gaz qui se détend et pousse le piston a…
- $W > 0$
+ $W < 0$
- $W = 0$
= Le système fournit du travail au milieu extérieur : $W < 0$.

? Pour $f(x, y) = x^2 y$, que vaut $(\partial f/\partial y)_x$ ?
- $2xy$
+ $x^2$
- $2x$
= On dérive par rapport à $y$ en gardant $x$ constant.

? 1 bar vaut…
- $1{,}01325 \times 10^5$ Pa
+ $10^5$ Pa
- 760 Pa
= 1 bar = $10^5$ Pa ; c'est 1 atm qui vaut $1{,}01325 \times 10^5$ Pa.

? Laquelle est une fonction d'état ?
- le travail $W$
- la chaleur $Q$
+ l'énergie interne $U$
= $U$ ne dépend que de l'état ; $W$ et $Q$ dépendent du chemin.

? La température d'un gaz est liée à…
+ l'agitation de ses particules
- la masse de ses particules
- la forme du récipient
= Plus les particules sont agitées, plus $T$ est élevée ($E_c = \frac{3}{2}k_B T$).

? Un compresseur de réfrigérateur traversé par le fluide est un système…
- isolé
- fermé
+ ouvert
= Le fluide entre et sort : il y a échange de matière.
```
