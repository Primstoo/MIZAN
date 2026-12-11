---
id: forme-trigo-exponentielle
titre: Argument, forme trigonométrique et forme exponentielle
seance: Chapitre 1 · 1.3.2 à 1.5.1 · TD 1 (exercices 2 à 5)
importance: 5
---

## Avant de commencer

Il faut connaître les valeurs de $\cos$ et $\sin$ en $\frac{\pi}{6}$, $\frac{\pi}{4}$ et $\frac{\pi}{3}$.

```exercice Vérifie ton prérequis
? Combien vaut $\cos\frac{\pi}{3}$ ?
reponse: 0.5
= $\cos\frac{\pi}{3} = \frac12$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « longueur et direction ».** Un complexe, c'est une flèche : sa longueur est le module, son angle avec l'axe réel est l'argument. Pour multiplier, on **multiplie les longueurs** et on **additionne les angles**.

> [!piege] Prendre $\arctan\frac{b}{a}$ sans regarder le quadrant. Pour $-\frac12 - \frac12 i$, l'argument est $-\frac{3\pi}{4}$, pas $\frac{\pi}{4}$. Fais toujours un petit dessin.

À la fin, tu sais passer d'une forme à l'autre, calculer une grande puissance et en déduire des valeurs comme $\cos\frac{\pi}{12}$.

## Idée 1 · Module et argument

Si $z = a + ib \ne 0$ et $r = |z|$, un argument $\theta$ vérifie :

$$\cos\theta = \frac{a}{r} \qquad \sin\theta = \frac{b}{r}$$

L'argument est défini à $2\pi$ près : $\arg z \equiv \theta \ [2\pi]$.

```html
<svg viewBox="0 0 260 160" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Cercle trigonométrique : le complexe z de module r fait l'angle thêta avec l'axe réel">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<line x1="20" y1="110" x2="250" y2="110" stroke="currentColor"/><line x1="90" y1="155" x2="90" y2="10" stroke="currentColor"/>
<line x1="90" y1="110" x2="190" y2="40" stroke="#D9824F" stroke-width="3"/><circle cx="190" cy="40" r="4" fill="#D9824F"/>
<text x="195" y="38">z = r e^{iθ}</text><text x="130" y="65" fill="#D9824F">r</text>
<path d="M125 110 A35 35 0 0 0 118 90" fill="none" stroke="currentColor" stroke-width="2"/><text x="130" y="102">θ</text>
</g></svg>
```

## Idée 2 · Les trois écritures

$$z = a + ib = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}$$

| Opération | Résultat |
|---|---|
| produit | $r e^{i\theta} \cdot r' e^{i\theta'} = r r'\,e^{i(\theta + \theta')}$ |
| quotient | $\frac{r e^{i\theta}}{r' e^{i\theta'}} = \frac{r}{r'}\,e^{i(\theta - \theta')}$ |
| puissance (Moivre) | $(r e^{i\theta})^n = r^n e^{in\theta}$ |
| conjugué | $\overline{r e^{i\theta}} = r e^{-i\theta}$ |

**Formules d'Euler** : $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$, $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$. Elles servent à **linéariser** ($\cos^2\theta = \frac{1 + \cos 2\theta}{2}$).

**Astuce de l'angle moitié** (TD 1, ex. 5) : $e^{i\alpha} + e^{i\beta} = 2\cos\frac{\alpha - \beta}{2}\,e^{i\frac{\alpha + \beta}{2}}$.

## Idée 3 · TD 1, exercices 2 et 3 corrigés

```etapes Exercice 2
$z_1 = \sqrt6 - i\sqrt2$ :: $|z_1| = \sqrt8 = 2\sqrt2$ ; $\cos\theta = \frac{\sqrt3}{2}$, $\sin\theta = -\frac12$ : $\theta = -\frac{\pi}{6}$.
$z_2 = -\frac12 - \frac12 i$ :: $|z_2| = \frac{\sqrt2}{2}$, $\theta = -\frac{3\pi}{4}$ (troisième quadrant).
$z_3 = -\frac12 + i\frac{\sqrt3}{2}$ :: $|z_3| = 1$, $\theta = \frac{2\pi}{3}$.
Produit et quotient :: $z_1 z_2 = 2\,e^{-i\frac{11\pi}{12}}$ ; $\frac{z_1}{z_2} = 4\,e^{i\frac{7\pi}{12}}$.
Carré :: $z_2^2 = \frac12 e^{-i\frac{3\pi}{2}} = \frac12 e^{i\frac{\pi}{2}} = \frac{i}{2}$.
```

```etapes Exercice 3
Formes trigonométriques :: $1 - i\sqrt3 = 2e^{-i\frac{\pi}{3}}$ et $1 - i = \sqrt2\,e^{-i\frac{\pi}{4}}$.
Quotient :: $\frac{1 - i\sqrt3}{1 - i} = \sqrt2\,e^{-i\frac{\pi}{12}}$.
Puissance 30 :: $(\sqrt2)^{30} e^{-i\frac{30\pi}{12}} = 2^{15} e^{-i\frac{5\pi}{2}} = 32768\,e^{-i\frac{\pi}{2}} = -32768\,i$.
```

## Idée 4 · Trouver $\cos\frac{\pi}{12}$ (TD 1, ex. 4 et 8)

On écrit le même nombre sous deux formes et on identifie.

```etapes Méthode du sujet de contrôle 2023-2024
Formes exponentielles :: $u = \frac{\sqrt6 - i\sqrt2}{2} = \sqrt2\,e^{-i\frac{\pi}{6}}$ et $v = 1 - i = \sqrt2\,e^{-i\frac{\pi}{4}}$.
Quotient exponentiel :: $w = \frac{u}{v} = e^{i(-\frac{\pi}{6} + \frac{\pi}{4})} = e^{i\frac{\pi}{12}}$.
Quotient algébrique :: $w = \frac{(\sqrt6 - i\sqrt2)(1 + i)}{4} = \frac{\sqrt6 + \sqrt2}{4} + i\,\frac{\sqrt6 - \sqrt2}{4}$.
Identifier :: $\cos\frac{\pi}{12} = \frac{\sqrt6 + \sqrt2}{4} \approx 0{,}966$ et $\sin\frac{\pi}{12} = \frac{\sqrt6 - \sqrt2}{4} \approx 0{,}259$.
```

L'exercice 4 donne la même chose autrement : $z = \sqrt{2+\sqrt3} + i\sqrt{2-\sqrt3}$ vérifie $z^2 = 2\sqrt3 + 2i = 4e^{i\frac{\pi}{6}}$, donc $z = 2e^{i\frac{\pi}{12}}$ et $\cos\frac{\pi}{12} = \frac{\sqrt{2+\sqrt3}}{2}$.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD : chaque type d'exercice ci-dessous y figure. L'examen est fait d'exercices à rédiger. Le correcteur note la méthode ligne par ligne, un résultat juste sans justification rapporte peu. Questions types : forme exponentielle d'un complexe, puissance avec Moivre, et la valeur exacte de $\cos\frac{\pi}{12}$ par un quotient de deux complexes.

```etapes
Module :: calculer $r = |z|$
Argument :: $\cos\theta = \frac{a}{r}$ et $\sin\theta = \frac{b}{r}$, puis placer $z$ dans son quadrant
Forme exponentielle :: $z = r e^{i\theta}$
Puissance :: $z^n = r^n e^{in\theta}$, puis revenir à la forme algébrique si on te la demande
```

> [!astuce] Pour $\cos\frac{\pi}{12}$, écris $\frac{\pi}{12} = \frac{\pi}{3} - \frac{\pi}{4}$, calcule le quotient des deux complexes sous les deux formes, et identifie les parties réelles. Tu obtiens $\frac{\sqrt6 + \sqrt2}{4}$.

> [!attention] Ce qui coûte des points : un argument pris avec arctan sans vérifier le quadrant, et un argument donné sans « à $2\pi$ près ».

## S'exercer

```exercice Exercices types
? Module de $\sqrt6 - i\sqrt2$, arrondi à 0,01 ?
reponse: 2.83 ~0.01
= $2\sqrt2 \approx 2{,}83$.

? Module de $(1+i)^{10}$ ?
reponse: 32
= $(\sqrt2)^{10} = 2^5 = 32$.

? Partie imaginaire de $\left(\frac{1 - i\sqrt3}{1 - i}\right)^{30}$ ?
reponse: -32768
= Le résultat vaut $-32768\,i$.

? $\cos\frac{\pi}{12}$ arrondi à 0,001 ?
reponse: 0.966 ~0.001
= $\frac{\sqrt6 + \sqrt2}{4}$.
```

## Flashcards

```cartes
Forme exponentielle :: $z = r e^{i\theta}$, $r = |z|$, $\theta = \arg z$.
Produit :: on multiplie les modules, on additionne les arguments.
Moivre :: $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.
Euler (cos) :: $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$.
Euler (sin) :: $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$.
Angle moitié :: $e^{i\alpha} + e^{i\beta} = 2\cos\frac{\alpha-\beta}{2}\,e^{i\frac{\alpha+\beta}{2}}$.
$\cos\frac{\pi}{12}$ :: $\frac{\sqrt6 + \sqrt2}{4}$.
```

## QCM du chapitre

```qcm
? Un argument de $i$ est…
- $0$
+ $\frac{\pi}{2}$
- $\pi$
= $i$ est sur l'axe imaginaire, vers le haut.

? Un argument de $-1 - i$ est…
- $\frac{\pi}{4}$
- $-\frac{\pi}{4}$
+ $-\frac{3\pi}{4}$
= Troisième quadrant.

? $e^{i\pi}$ vaut…
+ $-1$
- $1$
- $i$
= $\cos\pi + i\sin\pi$.

? Pour multiplier deux complexes sous forme exponentielle, on…
- additionne les modules
+ additionne les arguments
- multiplie les arguments
= $e^{i\theta}e^{i\theta'} = e^{i(\theta + \theta')}$.

? $\left(e^{i\frac{\pi}{6}}\right)^6$ vaut…
- $1$
+ $-1$
- $i$
= $e^{i\pi} = -1$.

? Le module de $2e^{i\frac{\pi}{5}}$ est…
+ $2$
- $\frac{\pi}{5}$
- $2\cos\frac{\pi}{5}$
= $r = 2$.

? $\overline{3e^{i\theta}}$ vaut…
- $-3e^{i\theta}$
+ $3e^{-i\theta}$
- $3e^{i\theta}$
= Le conjugué change le signe de l'argument.

? $\cos\theta$ s'écrit avec Euler…
+ $\frac{e^{i\theta} + e^{-i\theta}}{2}$
- $\frac{e^{i\theta} - e^{-i\theta}}{2}$
- $\frac{e^{i\theta} - e^{-i\theta}}{2i}$
= La troisième est $\sin\theta$.

? $1 - i\sqrt3$ s'écrit…
- $2e^{i\frac{\pi}{3}}$
+ $2e^{-i\frac{\pi}{3}}$
- $2e^{-i\frac{\pi}{6}}$
= $\cos\theta = \frac12$, $\sin\theta = -\frac{\sqrt3}{2}$.

? L'argument est défini…
- de façon unique
+ à $2\pi$ près
- à $\pi$ près
= $\theta$ et $\theta + 2k\pi$ donnent le même point.
```
