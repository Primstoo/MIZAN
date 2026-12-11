---
id: equations-geometrie
titre: Équations dans C et applications géométriques
seance: Chapitre 1 · 1.5.2 et 1.5.3 · TD 1 (exercices 6 et 7)
importance: 5
---

## Avant de commencer

Il faut savoir résoudre $ax^2 + bx + c = 0$ dans $\mathbb R$ avec le discriminant.

```exercice Vérifie ton prérequis
? Discriminant de $z^2 + z + 1 = 0$ ?
reponse: -3
= $\Delta = 1 - 4 = -3$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « même formule qu'au lycée ».** Dans $\mathbb C$, toute équation du second degré a deux solutions : $z = \frac{-b \pm \delta}{2a}$, où $\delta$ est **une racine carrée** de $\Delta$.

> [!piege] Écrire $\sqrt{\Delta}$ quand $\Delta$ est complexe. Le symbole $\sqrt{\ }$ est réservé aux réels positifs : on cherche un $\delta$ tel que $\delta^2 = \Delta$.

À la fin, tu sais trouver une racine carrée complexe, résoudre une équation du second degré à coefficients complexes et traduire une rotation en calcul.

## Idée 1 · Racine carrée d'un complexe

On cherche $\delta = x + iy$ tel que $\delta^2 = \Delta = A + iB$.

```etapes Méthode des trois équations
Partie réelle :: $x^2 - y^2 = A$.
Module :: $x^2 + y^2 = |\Delta|$.
Partie imaginaire :: $2xy = B$ (donne le signe relatif de $x$ et $y$).
Résoudre :: additionner les deux premières donne $x^2$, les soustraire donne $y^2$.
```

**Exemple.** $\Delta = 3 + 4i$ : $x^2 - y^2 = 3$, $x^2 + y^2 = 5$, donc $x^2 = 4$, $y^2 = 1$, et $2xy = 4 > 0$ : $\delta = 2 + i$.

## Idée 2 · Équation du second degré

$az^2 + bz + c = 0$ ($a \ne 0$) : $\Delta = b^2 - 4ac$, puis $z_{1,2} = \frac{-b \pm \delta}{2a}$.

- si $\Delta$ est un réel négatif : $\delta = i\sqrt{-\Delta}$ ;
- **somme** et **produit** : $z_1 + z_2 = -\frac{b}{a}$, $z_1 z_2 = \frac{c}{a}$ (pratique pour vérifier).

```etapes TD 1, exercice 6
1) $z^2 + z + 1 = 0$ :: $\Delta = -3$, $\delta = i\sqrt3$ : $z = \frac{-1 \pm i\sqrt3}{2}$.
2) $z^2 - \sqrt3 z - i = 0$ :: $\Delta = 3 + 4i$, $\delta = 2 + i$ : $z = \frac{\sqrt3 + 2}{2} + \frac{i}{2}$ ou $\frac{\sqrt3 - 2}{2} - \frac{i}{2}$.
3) $z^2 - (3+4i)z - 1 + 5i = 0$ :: $\Delta = -3 + 4i$, $\delta = 1 + 2i$ : $z = 2 + 3i$ ou $1 + i$.
4) $(1+2i)z^2 + (9+3i)z + 10 - 5i = 0$ :: $\Delta = -8 - 6i$, $\delta = 1 - 3i$ : $z = -2 + i$ ou $-1 + 2i$.
```

## Idée 3 · Une racine évidente, puis on factorise

TD 1, exercice 7 : $(E) : z^3 + 2z^2 - 16 = 0$.

```etapes Corrigé
Racine évidente :: $8 + 8 - 16 = 0$, donc $2$ est solution.
Factoriser :: $z^3 + 2z^2 - 16 = (z - 2)(z^2 + 4z + 8)$ ($a = 1$, $b = 4$, $c = 8$).
Second degré :: $\Delta = 16 - 32 = -16$, $\delta = 4i$ : $z = -2 \pm 2i$.
Forme exponentielle :: $2$, $2\sqrt2\,e^{i\frac{3\pi}{4}}$ et $2\sqrt2\,e^{-i\frac{3\pi}{4}}$.
```

## Idée 4 · Géométrie avec les affixes

| Transformation | Écriture complexe |
|---|---|
| translation de vecteur $\vec u$ (affixe $b$) | $z' = z + b$ |
| rotation de centre $\Omega(\omega)$, angle $\theta$ | $z' - \omega = e^{i\theta}(z - \omega)$ |
| $ABCD$ parallélogramme | $z_C = z_B + z_D - z_A$ |
| $\frac{z_C - z_A}{z_B - z_A} = i$ | triangle $ABC$ **rectangle isocèle** en $A$ |

```html
<svg viewBox="0 0 260 150" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Rotation de centre oméga et d'angle thêta : le point M va en M prime à la même distance">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<circle cx="80" cy="110" r="4"/><text x="60" y="130">Ω</text>
<line x1="80" y1="110" x2="200" y2="110" stroke="currentColor" stroke-width="2"/><circle cx="200" cy="110" r="4"/><text x="205" y="115">M</text>
<line x1="80" y1="110" x2="165" y2="25" stroke="#D9824F" stroke-width="2"/><circle cx="165" cy="25" r="4" fill="#D9824F"/><text x="170" y="22" fill="#D9824F">M'</text>
<path d="M200 110 A120 120 0 0 0 165 25" fill="none" stroke="#D9824F" stroke-dasharray="4 3"/><text x="115" y="100">θ</text>
</g></svg>
```

**Suite de l'exercice 7.** $A(-2-2i)$, $B(2)$, $D(-2+2i)$ : $z_C = 2 + (-2+2i) - (-2-2i) = 2 + 4i$. Rotation de centre $B$, angle $-\frac{\pi}{2}$ : $z_E = 2 - i(2 + 4i - 2) = 6$. Rotation de centre $D$, angle $\frac{\pi}{2}$ : $z_F = -2 + 2i + i(4 + 2i) = -4 + 6i$. Alors $\frac{z_F - z_A}{z_E - z_A} = \frac{-2 + 8i}{8 + 2i} = i$ : $AEF$ est rectangle isocèle en $A$.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD : chaque type d'exercice ci-dessous y figure. L'examen est fait d'exercices à rédiger. Le correcteur note la méthode ligne par ligne, un résultat juste sans justification rapporte peu. Exercice type : résoudre une équation du second degré dans $\mathbb C$, souvent après avoir trouvé une racine évidente d'un polynôme de degré 3.

```etapes
Discriminant :: $\Delta = b^2 - 4ac$
Racine de $\Delta$ :: chercher $\delta = x + iy$ avec $x^2 - y^2 = \mathrm{Re}\,\Delta$, $2xy = \mathrm{Im}\,\Delta$ et $x^2 + y^2 = |\Delta|$
Solutions :: $z = \frac{-b \pm \delta}{2a}$
Vérifier :: la somme des racines vaut $-\frac{b}{a}$ et leur produit $\frac{c}{a}$
```

> [!astuce] L'équation $x^2 + y^2 = |\Delta|$ est celle que l'on oublie. Avec elle, $x^2$ et $y^2$ sortent par simple addition et soustraction, sans résoudre de système du quatrième degré.

> [!attention] Ce qui coûte des points : écrire $\sqrt{\Delta}$ pour un $\Delta$ complexe, et oublier de vérifier la racine évidente avant de factoriser.

## S'exercer

```exercice Exercices types
? Partie réelle positive d'une racine carrée de $3 + 4i$ ?
reponse: 2
= $\delta = 2 + i$.

? Somme des solutions de $z^2 - (3+4i)z - 1 + 5i = 0$ : partie imaginaire ?
reponse: 4
= $z_1 + z_2 = 3 + 4i$.

? Module de $-2 + 2i$, arrondi à 0,01 ?
reponse: 2.83 ~0.01
= $2\sqrt2$.

? Partie imaginaire de $z_C$ quand $ABCD$ est un parallélogramme ($z_A = -2-2i$, $z_B = 2$, $z_D = -2+2i$) ?
reponse: 4
= $z_C = 2 + 4i$.
```

## Flashcards

```cartes
Racine carrée de $A + iB$ :: $x^2 - y^2 = A$, $x^2 + y^2 = |\Delta|$, $2xy = B$.
Solutions du second degré :: $z = \frac{-b \pm \delta}{2a}$ avec $\delta^2 = \Delta$.
Somme et produit des racines :: $-\frac{b}{a}$ et $\frac{c}{a}$.
Rotation :: $z' - \omega = e^{i\theta}(z - \omega)$.
Parallélogramme $ABCD$ :: $z_C = z_B + z_D - z_A$.
Quotient égal à $i$ :: triangle rectangle isocèle.
```

## QCM du chapitre

```qcm
? Dans $\mathbb C$, une équation du second degré a…
- 0, 1 ou 2 solutions selon le signe de Δ
+ 2 solutions, éventuellement confondues
- 2 solutions réelles dans tous les cas
= Théorème fondamental.

? Une racine carrée de $-9$ est…
- $-3$
+ $3i$
- $9i$
= $(3i)^2 = -9$.

? Une racine carrée de $3 + 4i$ est…
+ $2 + i$
- $2 - i$
- $1 + 2i$
= $(2 + i)^2 = 3 + 4i$.

? Le produit des solutions de $az^2 + bz + c = 0$ vaut…
- $-\frac{b}{a}$
+ $\frac{c}{a}$
- $\frac{b}{c}$
= Relation coefficients-racines.

? Les solutions de $z^2 + z + 1 = 0$ ont pour module…
+ $1$
- $\frac12$
- $\sqrt3$
= $\left|\frac{-1 \pm i\sqrt3}{2}\right| = 1$.

? La rotation de centre O et d'angle $\frac{\pi}{2}$ s'écrit…
- $z' = z + i$
+ $z' = iz$
- $z' = -z$
= $e^{i\pi/2} = i$.

? Si $\frac{z_C - z_A}{z_B - z_A} = i$, le triangle $ABC$ est…
- équilatéral
+ rectangle isocèle en A
- quelconque
= Même longueur, angle droit.

? $2$ est racine de $z^3 + 2z^2 - 16$ ; l'autre facteur est…
+ $z^2 + 4z + 8$
- $z^2 - 4z + 8$
- $z^2 + 2z - 8$
= Division par $z - 2$.

? Les solutions de $z^2 + 4z + 8 = 0$ sont…
- $2 \pm 2i$
+ $-2 \pm 2i$
- $-4 \pm 4i$
= $\Delta = -16$, $\delta = 4i$.

? On note $\sqrt{\Delta}$ seulement si $\Delta$ est…
- complexe
+ un réel positif
- un imaginaire pur
= Sinon on cherche $\delta$ tel que $\delta^2 = \Delta$.
```
