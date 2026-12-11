---
id: energie
titre: Énergétique · travail, puissance, énergies et équilibre
seance: Chapitre 3 · Énergétique du point matériel
importance: 4
---

## Avant de commencer

Il faut savoir faire un produit scalaire : $\vec F \cdot \vec u = F u \cos\alpha$.

```exercice Vérifie ton prérequis
? Une force de 10 N fait un angle de 60° avec le déplacement de 2 m. Travail en J ?
reponse: 10
= $W = F\,d\cos 60° = 10 \times 2 \times 0{,}5 = 10$ J.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « avant / après ».** Les théorèmes énergétiques relient deux instants sans passer par le temps. Si on te demande une vitesse à une hauteur donnée, c'est un exercice d'énergie.

> [!piege] Appliquer la conservation de l'énergie mécanique alors qu'il y a des frottements. Elle ne vaut que si les forces non conservatives ne travaillent pas.

À la fin, tu sais utiliser le théorème de l'énergie cinétique, reconnaître une force conservative et étudier un équilibre.

## Idée 1 · Travail et puissance

$\delta W = \vec F \cdot d\vec{OM}$ et $\mathcal P = \vec F \cdot \vec v$. Le travail (J) et la puissance (W) dépendent du référentiel.

## Idée 2 · Théorème de l'énergie cinétique

$E_c = \frac{1}{2}mv^2$ et, dans un référentiel galiléen :

$$\Delta E_c = \sum W(\vec F) \qquad \frac{dE_c}{dt} = \sum \mathcal P(\vec F)$$

## Idée 3 · Forces conservatives et énergie potentielle

Une force est **conservative** si son travail ne dépend pas du chemin : $\vec F = -\overrightarrow{\text{grad}}\,E_p$.

| Force | Énergie potentielle |
|---|---|
| poids (axe $z$ vers le haut) | $E_p = mgz$ |
| ressort (allongement $x$) | $E_p = \frac{1}{2}kx^2$ |

$E_m = E_c + E_p$. Si seules des forces conservatives travaillent, **$E_m$ se conserve**. Sinon $\Delta E_m = W_{\text{non conservatives}}$.

**Exemple.** Un objet lâché de 5 m sans frottement : $\frac{1}{2}mv^2 = mgh$, donc $v = \sqrt{2gh} \approx 9{,}9$ m/s.

## Idée 4 · Équilibre et stabilité

```html
<svg viewBox="0 0 300 130" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Courbe d'énergie potentielle : un minimum (équilibre stable) et un maximum (équilibre instable)">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<path d="M20 115 H290 M20 115 V10" stroke="currentColor" stroke-width="2"/><text x="4" y="16">Ep</text><text x="280" y="128">x</text>
<path d="M30 30 Q80 120 120 90 Q170 20 210 60 Q240 90 285 40" stroke="#D9824F" stroke-width="3" fill="none"/>
<circle cx="93" cy="96" r="5"/><text x="70" y="113">stable</text>
<circle cx="172" cy="40" r="5"/><text x="150" y="30">instable</text>
</g></svg>
```

Équilibre en $x_0$ : $\frac{dE_p}{dx}(x_0) = 0$. **Stable** si $E_p$ y est minimale ($\frac{d^2E_p}{dx^2} > 0$), **instable** si elle est maximale.

Si $E_m$ est inférieure aux maxima voisins, la particule reste piégée : **état lié** ; sinon elle peut partir à l'infini : **état de diffusion**.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur le TD 1 GInd 2026. L'examen est fait de problèmes de cinématique et de dynamique à rédiger. Le correcteur attend les repères définis, la base de projection annoncée et chaque dérivée de vecteur justifiée. Exercice type : utiliser le théorème de l'énergie cinétique ou la conservation de l'énergie mécanique pour trouver une vitesse, puis étudier une position d'équilibre.

```etapes
Énergie cinétique :: $E_c = \frac12 m v^2$
Travail des forces :: $\Delta E_c = \sum W$ entre deux positions
Énergie mécanique :: conservée si les forces non conservatives ne travaillent pas
Équilibre :: $\frac{dE_p}{dx} = 0$, stable si $E_p$ y est minimale
```

> [!astuce] Quand on te demande une vitesse et pas une durée, pense énergie avant le PFD : une seule équation suffit, sans intégration.

> [!attention] Ce qui coûte des points : conserver l'énergie mécanique malgré des frottements, et oublier qu'une réaction normale sans frottement ne travaille pas.

## S'exercer

```exercice Exercices types
? Un objet est lâché sans vitesse de 5 m de haut, sans frottement ($g = 9{,}81$). Vitesse au sol en m/s (arrondi à 0,1) ?
reponse: 9.9 ~0.1
= $v = \sqrt{2gh} = \sqrt{98{,}1} \approx 9{,}9$ m/s.

? Énergie potentielle (J) d'un ressort de raideur 200 N/m allongé de 0,1 m ?
reponse: 1
= $E_p = \frac{1}{2} \times 200 \times 0{,}01 = 1$ J.
```

## Flashcards

```cartes
Théorème de l'énergie cinétique :: $\Delta E_c = \sum W$.
Puissance d'une force :: $\mathcal P = \vec F \cdot \vec v$.
Force conservative :: Travail indépendant du chemin ; $\vec F = -\overrightarrow{\text{grad}}E_p$.
Énergie potentielle de pesanteur :: $mgz$ ($z$ vers le haut).
Énergie potentielle élastique :: $\frac{1}{2}kx^2$.
Équilibre stable :: Minimum de $E_p$.
Conservation de $E_m$ :: Si seules des forces conservatives travaillent.
```

## QCM du chapitre

```qcm
? Le travail d'une force perpendiculaire au déplacement est…
+ nul
- maximal
- négatif
= $\cos 90° = 0$.

? Le théorème de l'énergie cinétique s'écrit…
- $\Delta E_p = \sum W$
+ $\Delta E_c = \sum W$
- $E_c = \sum \mathcal P$
= Variation d'énergie cinétique = somme des travaux.

? Le poids est une force…
+ conservative
- non conservative
- de frottement
= $E_p = mgz$.

? Un frottement fait que l'énergie mécanique…
- augmente
+ diminue
- reste constante
= $\Delta E_m = W_{\text{frottement}} < 0$.

? Un équilibre stable correspond à…
+ un minimum de $E_p$
- un maximum de $E_p$
- un point d'inflexion de $E_p$
= La particule y revient si on l'écarte.

? L'énergie potentielle élastique d'un ressort vaut…
- $kx$
+ $\frac{1}{2}kx^2$
- $\frac{1}{2}kx$
= $x$ est l'allongement.

? L'unité de la puissance est…
- le joule
+ le watt
- le newton
= 1 W = 1 J/s.

? La vitesse au bas d'une chute libre de hauteur $h$ vaut…
+ $\sqrt{2gh}$
- $2gh$
- $gh/2$
= Conservation de $E_m$.

? Un état lié signifie que…
+ la particule reste piégée entre deux barrières
- la particule peut partir à l'infini
- l'énergie mécanique est forcément nulle
= $E_m$ inférieure aux maxima voisins de $E_p$.

? Si la tension d'un fil est toujours perpendiculaire à la vitesse, sa puissance est…
- positive
+ nulle
- négative
= $\vec T \cdot \vec v = 0$.
```
