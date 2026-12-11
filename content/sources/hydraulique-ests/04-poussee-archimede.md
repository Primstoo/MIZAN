---
id: poussee-archimede
titre: Poussée hydrostatique sur les parois et poussée d'Archimède
seance: Chapitre I · V et VI · TD 2 (exercices 2 et 3)
importance: 5
---

## Avant de commencer

Il faut savoir trouver le centre de gravité d'une surface simple : au milieu d'un rectangle, aux 2/3 de la hauteur depuis le sommet pour un triangle.

```exercice Vérifie ton prérequis
? Un triangle de hauteur 1,8 m a son sommet en haut. À quelle distance du sommet (en m) se trouve son centre de gravité ?
reponse: 1.2
= $\frac{2}{3} \times 1{,}8 = 1{,}2$ m.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « pression au centre de gravité ».** La poussée totale sur une paroi plane, c'est la pression au centre de gravité $G$ multipliée par l'aire : $F = p_G\,S$.

> [!piege] Croire que la force s'applique en $G$. Elle s'applique au **centre de poussée** $C$, toujours **plus bas** que $G$, car la pression augmente avec la profondeur.

À la fin, tu sais calculer la poussée sur une paroi plane, son point d'application, les composantes sur une surface courbe et la poussée d'Archimède.

## Idée 1 · Poussée sur une surface plane

```html
<svg viewBox="0 0 300 170" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Paroi plane inclinée immergée : G centre de gravité, C centre de poussée plus bas, force F normale à la paroi">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<line x1="10" y1="25" x2="290" y2="25" stroke="currentColor" stroke-width="2"/><text x="250" y="18">surface libre</text>
<line x1="90" y1="25" x2="200" y2="150" stroke="currentColor" stroke-width="3"/>
<circle cx="145" cy="88" r="4"/><text x="118" y="86">G</text>
<circle cx="155" cy="99" r="4" fill="#D9824F"/><text x="160" y="110" fill="#D9824F">C</text>
<line x1="155" y1="99" x2="205" y2="55" stroke="#D9824F" stroke-width="3"/><text x="208" y="54" fill="#D9824F">F</text>
<line x1="60" y1="25" x2="60" y2="88" stroke="currentColor" stroke-dasharray="4 3"/><line x1="60" y1="88" x2="141" y2="88" stroke="currentColor" stroke-dasharray="2 3"/><text x="34" y="62">h_G</text>
</g></svg>
```

$$F = (P_0 + \rho g h_G)\,S \qquad \text{et en pression effective : } F = \rho g h_G S$$

Position du centre de poussée (distances $z$ mesurées **le long de la paroi** depuis la surface libre, $P_0 = 0$) :

$$z_C = z_G + \frac{I_{G}}{S\,z_G}$$

$I_G$ est le moment quadratique de la surface par rapport à l'axe horizontal passant par $G$. Théorème de Huygens : $I_{Ox} = I_G + S d^2$.

| Surface | $I_G$ (axe horizontal par G) |
|---|---|
| Rectangle $b \times h$ | $bh^3/12$ |
| Disque de rayon $R$ | $\pi R^4/4$ |
| Triangle base $b$, hauteur $h$ | $bh^3/36$ |

Remarques du cours : $C$ est sous $G$ ; plus la surface est profonde, plus $C$ se rapproche de $G$.

## Idée 2 · TD 2, exercice 3 : la plaque triangulaire inclinée à 45°

Sommet A à 1 m de profondeur, hauteur AH = 1,8 m, base BC = 1,2 m en bas, $g = 10$.

```etapes Corrigé
Aire :: $S = \frac{1}{2} \times 1{,}2 \times 1{,}8 = 1{,}08$ m².
Profondeur de G :: G est à 1,2 m de A le long de la plaque : $h_G = 1 + 1{,}2\sin 45° \approx 1{,}85$ m.
Force :: $F = \rho g h_G S = 1000 \times 10 \times 1{,}85 \times 1{,}08 \approx 19{,}96$ kN.
Distance le long de la paroi :: $z_G = h_G/\sin 45° \approx 2{,}614$ m ; $I_G = 1{,}2 \times 1{,}8^3/36 = 0{,}1944$ m⁴.
Centre de poussée :: $z_C = 2{,}614 + \frac{0{,}1944}{1{,}08 \times 2{,}614} \approx 2{,}683$ m, soit une profondeur de $2{,}683\sin 45° \approx 1{,}90$ m, juste sous G.
```

## Idée 3 · Surface gauche (courbe)

On calcule trois composantes :

- **horizontales** : $F_x = \rho g h_{G_x} S_x$, où $S_x$ est la projection de la surface sur un plan perpendiculaire à $x$ ;
- **verticale** : $F_z = \rho g V$, poids du liquide au-dessus de la surface (jusqu'à la surface libre).

Puis $F = \sqrt{F_x^2 + F_y^2 + F_z^2}$. Exemple du cours : sur une demi-sphère, $F_z = \rho g V_{1/2\,sphère}$.

## Idée 4 · La poussée d'Archimède

> [!retenir] « Un corps immergé subit une poussée verticale vers le haut égale au poids du liquide déplacé » : $F_A = \rho_{liquide}\,g\,V_{immergé}$, appliquée au centre de gravité du liquide déplacé.

- poids > $F_A$ : le corps coule ;
- poids < $F_A$ : il remonte et flotte ;
- poids = $F_A$ : équilibre.

**Exemple.** Un cube de bois de 10 cm de côté (ρ = 600 kg/m³) : poids $= 600 \times 0{,}001 \times 9{,}81 \approx 5{,}9$ N ; totalement immergé, $F_A = 9{,}81$ N : il remonte et flotte avec 60 % de son volume sous l'eau.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur les séries de TD 1 et 2. L'examen est fait de problèmes chiffrés. Le correcteur regarde la loi posée, les conversions d'unités et le résultat avec son unité : une valeur juste sans unité perd des points. Exercice type : calculer la poussée sur une paroi plane (verticale ou inclinée) et la position de son centre de poussée, ou une poussée d'Archimède.

```etapes
Poussée :: $F = \rho g h_G S$, avec $h_G$ la profondeur du centre de gravité de la paroi
Centre de poussée :: $y_C = y_G + \frac{I_G}{y_G S}$, distances comptées le long de la paroi depuis la surface libre
Rectangle :: $I_G = \frac{b h^3}{12}$ avec $h$ le côté dans le sens de la pente
Archimède :: $F_A = \rho_{fluide}\, g\, V_{immergé}$, verticale vers le haut
```

> [!astuce] Contrôle ton résultat : le centre de poussée est toujours sous $G$. Pour un rectangle vertical qui affleure la surface, il est aux deux tiers de la hauteur.

> [!attention] Ce qui coûte des points : prendre la profondeur du bas de la paroi au lieu de celle de $G$, et utiliser la masse volumique du corps dans Archimède.

## S'exercer

```exercice Exercices types
? TD 2, ex. 3 : force résultante sur la plaque triangulaire, en kN (arrondi à 0,1) ?
reponse: 20.0 ~0.1
= $F \approx 19{,}96$ kN, soit 20,0 kN.

? Vanne rectangulaire verticale de 2 m de large et 3 m de haut, bord supérieur à la surface. Force en kN ($g = 10$) ?
reponse: 90
= $h_G = 1{,}5$ m, $S = 6$ m² : $F = 1000 \times 10 \times 1{,}5 \times 6 = 90$ kN.

? Même vanne : profondeur du centre de poussée en m ?
reponse: 2
= $z_C = 1{,}5 + \frac{2 \times 27/12}{6 \times 1{,}5} = 1{,}5 + 0{,}5 = 2$ m (les 2/3 de la hauteur).

? Poussée d'Archimède (N) sur une pierre de 2 L totalement immergée dans l'eau ($g = 9{,}81$) ?
reponse: 19.62 ~0.01
= $F_A = 1000 \times 9{,}81 \times 0{,}002 = 19{,}62$ N.
```

## Flashcards

```cartes
Poussée sur paroi plane :: $F = \rho g h_G S$ (pression effective).
Centre de poussée :: $z_C = z_G + I_G/(S z_G)$, toujours sous G.
$I_G$ rectangle :: $bh^3/12$.
$I_G$ triangle :: $bh^3/36$.
$I_G$ disque :: $\pi R^4/4$.
Composante verticale sur surface courbe :: $F_z = \rho g V$ (poids du liquide au-dessus).
Archimède :: $F_A = \rho g V_{immergé}$, vers le haut.
```

## QCM du chapitre

```qcm
? La poussée sur une paroi plane vaut…
+ $\rho g h_G S$
- $\rho g h_{max} S$
- $\rho g S$
= Pression au centre de gravité × aire.

? Le centre de poussée est…
- au centre de gravité
+ sous le centre de gravité
- au-dessus du centre de gravité
= $z_C - z_G = I_G/(S z_G) > 0$.

? Plus une paroi est profonde, plus C…
+ se rapproche de G
- s'éloigne de G
- remonte vers la surface
= Le terme $I_G/(S z_G)$ diminue.

? Le moment quadratique d'un rectangle par rapport à son axe central horizontal est…
- $bh^3/36$
+ $bh^3/12$
- $bh^2/2$
= $bh^3/36$ est pour le triangle.

? La poussée d'Archimède est égale…
+ au poids du liquide déplacé
- au poids du corps
- à la masse du corps
= Principe d'Archimède.

? Un corps dont le poids est inférieur à la poussée d'Archimède totale…
- coule
+ remonte et flotte
- reste au fond
= Il émerge jusqu'à l'équilibre.

? La composante verticale de la poussée sur une surface courbe est…
+ le poids du liquide situé au-dessus
- toujours nulle
- égale à la composante horizontale
= $F_z = \rho g V$.

? Pour une vanne verticale affleurant la surface, le centre de poussée est…
- à mi-hauteur
+ aux 2/3 de la hauteur
- en bas
= Répartition triangulaire de la pression.

? Le théorème de Huygens s'écrit…
+ $I_{Ox} = I_G + S d^2$
- $I_{Ox} = I_G - S d^2$
- $I_{Ox} = S d$
= Transport du moment quadratique.

? La poussée d'Archimède s'applique…
- au centre de gravité du corps
+ au centre de gravité du liquide déplacé
- à la surface libre
= Centre de carène.
```
