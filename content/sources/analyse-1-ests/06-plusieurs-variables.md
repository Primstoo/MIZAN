---
id: plusieurs-variables
titre: Fonctions de plusieurs variables · dérivées partielles et points critiques
seance: Chapitre 2 (polycopié) · TD 5 2024-2025 (exercices 5 et 6)
importance: 4
---

## Avant de commencer

Il faut savoir dériver une fonction d'une variable en traitant les autres lettres comme des constantes.

```exercice Vérifie ton prérequis
? Dérivée par rapport à $x$ de $3ax^2$ ($a$ constante), évaluée en $x = 1$, $a = 2$ ?
reponse: 12
= $6ax = 12$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « on gèle les autres variables ».** Pour $\frac{\partial f}{\partial x}$, $y$ est un nombre fixe : on dérive comme d'habitude.

> [!piege] Croire qu'un point critique est forcément un extremum. Il peut être un **point col** (selle de cheval) : minimum dans une direction, maximum dans l'autre.

À la fin, tu sais calculer des dérivées partielles, un gradient, trouver les points critiques et reconnaître leur nature.

## Idée 1 · Fonction de deux variables

$f : D \subset \mathbb R^2 \to \mathbb R$, $(x, y) \mapsto f(x, y)$. Son **graphe** est la surface des points $(x, y, f(x, y))$.

**Exemple du cours.** $f(x, y) = \sqrt{x^2 + y^2}$ est définie sur $\mathbb R^2$ : c'est la distance à l'origine (un cône).

## Idée 2 · Dérivées partielles et gradient

$$\frac{\partial f}{\partial x}(x_0, y_0) = \lim_{h \to 0}\frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h} \qquad \nabla f = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)$$

**Taylor-Young à l'ordre 1** : $f(x_0 + h, y_0 + k) = f(x_0, y_0) + h\frac{\partial f}{\partial x} + k\frac{\partial f}{\partial y} + o(\|(h, k)\|)$.

```etapes TD 5, ex. 5
$f = 2x - y - 4$ :: $f_x = 2$, $f_y = -1$.
$f = x^2 + y^2$ :: $f_x = 2x$, $f_y = 2y$.
$f = xy - y^2 + e^x$ :: $f_x = y + e^x$, $f_y = x - 2y$.
```

## Idée 3 · Points critiques

Un **point critique** annule le gradient : $f_x = 0$ et $f_y = 0$. Un extremum local (à l'intérieur du domaine) est forcément un point critique.

Pour la nature, on utilise (complément classique, à vérifier avec ton prof) $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$ :

| $rt - s^2$ | Nature |
|---|---|
| $> 0$ et $r > 0$ | minimum local |
| $> 0$ et $r < 0$ | maximum local |
| $< 0$ | point col (pas d'extremum) |
| $= 0$ | on ne peut pas conclure |

```html
<svg viewBox="0 0 300 110" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Trois profils : une cuvette pour un minimum, un dôme pour un maximum, une selle pour un point col">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<path d="M15 30 Q55 110 95 30" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="55" cy="70" r="4" fill="#D9824F"/><text x="30" y="100">minimum</text>
<path d="M110 85 Q150 5 190 85" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="45" r="4" fill="#D9824F"/><text x="122" y="100">maximum</text>
<path d="M205 40 Q245 90 285 40" fill="none" stroke="currentColor" stroke-width="2"/><path d="M215 85 Q245 30 275 85" fill="none" stroke="currentColor" stroke-dasharray="4 3"/><circle cx="245" cy="63" r="4" fill="#D9824F"/><text x="228" y="100">col</text>
</g></svg>
```

```etapes TD 5, ex. 6
1) $x^2 - xy + y^2 + x + y + 1$ :: $2x - y + 1 = 0$ et $-x + 2y + 1 = 0$ : point $(-1, -1)$. $r = 2$, $s = -1$, $t = 2$ : $rt - s^2 = 3 > 0$, $r > 0$ : **minimum**.
2) $x^3 + 3x^2y - 15x - 12y$ :: $f_y = 3x^2 - 12 = 0$ donne $x = \pm 2$, puis $f_x = 3x^2 + 6xy - 15 = 0$ donne $xy = \frac12$ : points $(2, \frac14)$ et $(-2, -\frac14)$. $t = 0$, $s = 6x$ : $rt - s^2 < 0$, ce sont des **cols**.
3) $x^2 + xy - y^2 + 3x - y$ :: $2x + y + 3 = 0$ et $x - 2y - 1 = 0$ : point $(-1, -1)$. $rt - s^2 = 2 \times (-2) - 1 = -5 < 0$ : **col**.
```

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Exercice type : calculer les dérivées partielles, trouver les points critiques, puis dire s'ils sont des extremums.

```etapes
Dérivées partielles :: dériver par rapport à $x$ en gardant $y$ fixe, puis l'inverse
Points critiques :: résoudre le système des deux dérivées nulles
Dérivées secondes :: $r = f''_{xx}$, $s = f''_{xy}$, $t = f''_{yy}$
Conclure :: $rt - s^2 > 0$ donne un extremum (minimum si $r > 0$), $rt - s^2 < 0$ un point col
```

> [!astuce] Note les quatre cas de $rt - s^2$ dans un coin de la copie avant de commencer : tu les appliques ensuite à chaque point critique sans hésiter.

> [!attention] Ce qui coûte des points : un point critique oublié dans la résolution du système, et conclure quand $rt - s^2 = 0$ (on ne peut rien dire avec ce test).

## S'exercer

```exercice Exercices types
? $\frac{\partial f}{\partial x}$ de $xy - y^2 + e^x$ au point $(0, 3)$ ?
reponse: 4
= $y + e^x = 3 + 1$.

? Abscisse du point critique de $x^2 - xy + y^2 + x + y + 1$ ?
reponse: -1
= Point $(-1, -1)$.

? Combien de points critiques a $x^3 + 3x^2y - 15x - 12y$ ?
reponse: 2
= $(2, \frac14)$ et $(-2, -\frac14)$.

? Valeur de $rt - s^2$ pour $x^2 + xy - y^2 + 3x - y$ ?
reponse: -5
= $r = 2$, $t = -2$, $s = 1$.
```

## Flashcards

```cartes
Dérivée partielle en x :: dériver en x, y gelé.
Gradient :: $\nabla f = (f_x, f_y)$.
Point critique :: $f_x = f_y = 0$.
Minimum local :: $rt - s^2 > 0$ et $r > 0$.
Maximum local :: $rt - s^2 > 0$ et $r < 0$.
Point col :: $rt - s^2 < 0$.
Taylor-Young ordre 1 :: $f(x_0 + h, y_0 + k) \approx f + h f_x + k f_y$.
```

## QCM du chapitre

```qcm
? Pour calculer $\frac{\partial f}{\partial y}$, on…
+ dérive en y en gelant x
- dérive en x en gelant y
- dérive en x puis en y
= Une variable à la fois.

? $\frac{\partial}{\partial x}(x^2 + y^2)$ vaut…
- $2x + 2y$
+ $2x$
- $2y$
= y est une constante.

? Un point critique annule…
- f
+ le gradient
- la dérivée seconde
= $f_x = f_y = 0$.

? Un extremum local intérieur est toujours…
+ un point critique
- un point col
- un minimum
= Condition nécessaire.

? Si $rt - s^2 < 0$, le point critique est…
- un minimum
- un maximum
+ un point col
= Pas d'extremum.

? Si $rt - s^2 > 0$ et $r > 0$, c'est…
+ un minimum local
- un maximum local
- un col
= Courbure positive dans toutes les directions.

? Le gradient de $2x - y - 4$ est…
- $(2, 1)$
+ $(2, -1)$
- $(-1, 2)$
= Dérivées constantes.

? $\frac{\partial}{\partial y}(xy - y^2 + e^x)$ vaut…
- $y + e^x$
+ $x - 2y$
- $x - 2y + e^x$
= $e^x$ ne dépend pas de y.

? Le graphe d'une fonction de deux variables est…
- une courbe du plan
+ une surface de l'espace
- un point
= Points $(x, y, f(x, y))$.

? $\sqrt{x^2 + y^2}$ représente…
+ la distance du point $(x, y)$ à l'origine
- l'aire du disque de rayon x + y
- la pente de la surface en (x, y)
= Norme euclidienne.
```
