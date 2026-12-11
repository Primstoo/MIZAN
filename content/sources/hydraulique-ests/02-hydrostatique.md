---
id: hydrostatique
titre: Loi fondamentale de l'hydrostatique
seance: Chapitre I · II et III
importance: 5
---

## Avant de commencer

Il faut la masse volumique de l'eau ($\rho = 1000$ kg/m³) et la notion de densité : $d = \rho/\rho_{eau}$.

```exercice Vérifie ton prérequis
? Masse volumique du mercure (densité 13,57) en kg/m³ ?
reponse: 13570
= $\rho = d \times 1000 = 13\,570$ kg/m³.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « on descend, ça monte ».** Dans un liquide au repos, chaque fois que tu descends de $h$, la pression augmente de $\rho g h$. Chaque fois que tu montes, elle diminue d'autant.

> [!piege] Prendre $h$ depuis le fond du récipient. $h$ est la **profondeur** sous la surface libre (ou la différence d'altitude entre deux points).

À la fin, tu sais écrire $P_B = P_A + \rho g h_{AB}$, la hauteur de charge, et la forme de la surface d'un liquide en rotation.

## Idée 1 · L'équation fondamentale

En isolant un petit cube de liquide au repos, le cours obtient :

$$\rho\vec F - \overrightarrow{\text{grad}}\,P = \vec 0 \quad\Longleftrightarrow\quad dP = \rho\,\vec F \cdot \overrightarrow{dOM}$$

où $\vec F$ est la force massique (par unité de masse).

## Idée 2 · Fluide soumis à son seul poids

$\vec F = \vec g = -g\vec k$, donc $dP = -\rho g\,dz$, et $P = -\rho g z + \text{cte}$.

```html
<svg viewBox="0 0 300 170" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Réservoir : surface libre à la pression P0, point M à la profondeur h, la pression augmente avec la profondeur">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<path d="M40 30 V150 H220 V30" stroke="currentColor" stroke-width="3" fill="none"/>
<rect x="42" y="45" width="176" height="103" fill="#5F8FD0" opacity="0.18"/>
<line x1="42" y1="45" x2="218" y2="45" stroke="currentColor" stroke-width="2"/><text x="120" y="38">P0</text>
<circle cx="140" cy="110" r="4" fill="#D9824F"/><text x="148" y="114" fill="#D9824F">M : P0 + ρgh</text>
<line x1="90" y1="47" x2="90" y2="108" stroke="currentColor" stroke-dasharray="4 3"/><text x="72" y="82">h</text>
<path d="M240 50 L280 50 L240 145 Z" fill="#D9824F" opacity="0.3"/><text x="244" y="164">P(h)</text>
</g></svg>
```

$$P_M = P_0 + \rho g h \qquad P_B = P_A + \rho g\,(z_A - z_B)$$

- Les surfaces **isobares** sont des plans **horizontaux**.
- La pression varie **linéairement** avec la profondeur ; la pente est le poids volumique $\rho g$.
- Deux liquides non miscibles : leur surface de séparation est horizontale.
- **Hauteur de charge** (piézométrique) : $\dfrac{P}{\rho g} + z = H$ = cte dans tout le liquide.

**Exemple.** À 10 m sous la surface de la mer ($\rho \approx 1025$ kg/m³) : $p = 1025 \times 9{,}81 \times 10 \approx 1{,}0\times10^5$ Pa, soit environ 1 bar de plus que la surface.

## Idée 3 · Liquide en rotation uniforme

Un récipient tourne à $\omega$ autour d'un axe vertical. Dans le repère tournant, on ajoute la force d'inertie $\omega^2\vec r$ :

$$P = \frac{\rho\omega^2 r^2}{2} - \rho g z + \text{cte}$$

Les surfaces isobares (et la surface libre) sont des **paraboloïdes de révolution** : $z = \dfrac{\omega^2 r^2}{2g} + \text{cte}$.

**Exemple.** À $\omega = 10$ rad/s, à 0,1 m de l'axe, la surface est plus haute qu'au centre de $\frac{100 \times 0{,}01}{2 \times 9{,}81} \approx 5{,}1$ cm.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur les séries de TD 1 et 2. L'examen est fait de problèmes chiffrés. Le correcteur regarde la loi posée, les conversions d'unités et le résultat avec son unité : une valeur juste sans unité perd des points. Question type : calculer la pression en un point d'un liquide au repos, ou la différence de pression entre deux points.

```etapes
Repérer :: la surface libre et la pression qui s'y exerce (souvent $p_{atm}$)
Appliquer :: $p_B - p_A = \rho g (z_A - z_B)$ entre deux points du même liquide
Plusieurs liquides :: avancer interface par interface, un liquide à la fois
Conclure :: préciser si la pression est absolue ou effective
```

> [!astuce] En descendant de $h$ dans un liquide, la pression augmente de $\rho g h$ ; en montant, elle diminue. Dis-le à voix basse à chaque interface et le signe ne te trompera plus.

> [!attention] Ce qui coûte des points : prendre $h$ depuis le fond du récipient, et utiliser la masse volumique du mauvais liquide.

## S'exercer

```exercice Exercices types
? Pression effective (Pa) au fond d'une cuve d'eau de 3 m ($g = 9{,}81$) ?
reponse: 29430
= $p = \rho g h = 1000 \times 9{,}81 \times 3 = 29\,430$ Pa.

? Le point A est à 2 m sous la surface d'une huile ($d = 0{,}8$). Pression effective en Pa ($g = 10$) ?
reponse: 16000
= $p = 800 \times 10 \times 2 = 16\,000$ Pa.

? Liquide en rotation à 5 rad/s : à 0,2 m de l'axe, de combien (en cm) la surface est-elle plus haute qu'au centre ? ($g = 10$)
reponse: 5
= $\frac{\omega^2 r^2}{2g} = \frac{25 \times 0{,}04}{20} = 0{,}05$ m = 5 cm.
```

## Flashcards

```cartes
Loi fondamentale :: $\rho\vec F - \overrightarrow{\text{grad}}P = \vec 0$.
Pression en profondeur :: $P = P_0 + \rho g h$.
Entre deux points :: $P_B = P_A + \rho g(z_A - z_B)$.
Surfaces isobares (poids seul) :: Plans horizontaux.
Hauteur de charge :: $P/(\rho g) + z$ = cte.
Liquide en rotation :: Surface libre parabolique : $z = \omega^2 r^2/(2g)$ + cte.
```

## QCM du chapitre

```qcm
? Dans un liquide au repos soumis à son poids, les surfaces isobares sont…
+ des plans horizontaux
- des plans verticaux
- des paraboloïdes
= $dP = 0 \Rightarrow dz = 0$.

? La pression à 5 m sous la surface de l'eau (effective, $g = 10$) vaut…
- 5 000 Pa
+ 50 000 Pa
- 500 Pa
= $1000 \times 10 \times 5$.

? Entre deux points d'un même liquide, la différence de pression dépend…
- de la forme du récipient
+ de leur différence de profondeur
- de la distance horizontale
= $\Delta P = \rho g \Delta z$.

? La pente de la droite $P(h)$ est…
+ le poids volumique $\rho g$
- la masse volumique $\rho$
- la pression atmosphérique
= Variation linéaire avec la profondeur.

? Pour un liquide en rotation, la surface libre est…
- un plan horizontal
+ un paraboloïde de révolution
- une portion de sphère
= $z = \omega^2 r^2/(2g)$ + cte.

? La hauteur de charge est…
+ $P/(\rho g) + z$
- $P + z$
- $\rho g z$
= Constante dans un liquide au repos.

? Deux liquides non miscibles au repos ont une interface…
- inclinée
+ horizontale
- courbe
= C'est une surface isobare.

? Si l'on double la profondeur, la pression effective…
+ double
- quadruple
- reste la même
= Linéaire en $h$.

? Dans $P = P_0 + \rho g h$, $h$ est…
- la hauteur du récipient
+ la profondeur sous la surface libre
- la distance au fond
= Mesurée vers le bas depuis la surface.

? Plus on s'éloigne de l'axe d'un liquide en rotation, plus la surface est…
+ haute
- basse
- plate
= Le terme $\omega^2 r^2/(2g)$ croît avec $r$.
```
