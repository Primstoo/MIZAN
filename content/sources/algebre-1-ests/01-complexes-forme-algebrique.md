---
id: complexes-algebrique
titre: Nombres complexes · forme algébrique, conjugué, module
seance: Chapitre 1 · 1.1 à 1.3.1 · TD 1 (exercice 1)
importance: 5
---

## Avant de commencer

Il faut savoir développer $(a+b)^2$ et $(a+b)(a-b)$.

```exercice Vérifie ton prérequis
? Combien vaut $(3+\sqrt3)(3-\sqrt3)$ ?
reponse: 6
= $9 - 3 = 6$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « un réel avec un $i$ en plus ».** On calcule avec $a + ib$ comme avec un polynôme en $i$, puis on remplace $i^2$ par $-1$.

> [!piege] Diviser par un complexe en divisant « partie par partie ». Pour $\frac{1}{z}$, on multiplie en haut et en bas par le **conjugué** $\bar z$.

À la fin, tu sais mettre n'importe quelle expression sous forme $a + ib$ et calculer un module.

## Idée 1 · La forme algébrique

Tout complexe s'écrit de façon unique $z = a + ib$ avec $a, b$ réels et $i^2 = -1$.

- $a = \mathrm{Re}(z)$, partie réelle ; $b = \mathrm{Im}(z)$, partie imaginaire ;
- $z$ est **réel** si $b = 0$, **imaginaire pur** si $a = 0$ ;
- le point $M(a, b)$ a pour **affixe** $z$.

```html
<svg viewBox="0 0 260 170" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Plan complexe : le point M d'affixe a + ib, son conjugué symétrique par rapport à l'axe réel et le module comme distance OM">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<line x1="20" y1="90" x2="250" y2="90" stroke="currentColor"/><line x1="60" y1="160" x2="60" y2="10" stroke="currentColor"/>
<text x="238" y="105">Re</text><text x="66" y="18">Im</text>
<line x1="60" y1="90" x2="180" y2="35" stroke="#D9824F" stroke-width="3"/><circle cx="180" cy="35" r="4" fill="#D9824F"/><text x="186" y="32">M (a + ib)</text>
<circle cx="180" cy="145" r="4"/><text x="186" y="150">a − ib</text>
<line x1="180" y1="35" x2="180" y2="145" stroke="currentColor" stroke-dasharray="4 3"/>
<text x="100" y="52" fill="#D9824F">|z|</text>
</g></svg>
```

**Opérations.** $(a+ib)(c+id) = (ac - bd) + i(ad + bc)$.

## Idée 2 · Le conjugué

$\bar z = a - ib$ (symétrique par rapport à l'axe réel).

| Propriété | Formule |
|---|---|
| somme, produit | $\overline{z + z'} = \bar z + \bar z'$, $\overline{z z'} = \bar z\,\bar z'$ |
| partie réelle | $z + \bar z = 2\,\mathrm{Re}(z)$ |
| partie imaginaire | $z - \bar z = 2i\,\mathrm{Im}(z)$ |
| produit par le conjugué | $z\bar z = a^2 + b^2$, un **réel positif** |

```etapes Diviser deux complexes
Écrire le quotient :: $\frac{z}{z'}$.
Multiplier en haut et en bas par $\bar z'$ :: le dénominateur devient le réel $|z'|^2$.
Développer le numérateur :: puis séparer partie réelle et partie imaginaire.
```

## Idée 3 · Le module

$|z| = \sqrt{a^2 + b^2} = \sqrt{z \bar z}$ : c'est la distance $OM$.

- $|zz'| = |z|\,|z'|$, $\left|\frac{z}{z'}\right| = \frac{|z|}{|z'|}$ ;
- $|z + z'| \le |z| + |z'|$ (inégalité triangulaire).

## Idée 4 · TD 1, exercice 1 corrigé

$z = 3 + i\sqrt3$ et $z' = -1 + 2i$.

```etapes Corrigé
$z_1 = z - z'$ :: $4 + i(\sqrt3 - 2)$.
$z_2 = z z'$ :: $-3 + 6i - i\sqrt3 + 2i^2\sqrt3 = (-3 - 2\sqrt3) + i(6 - \sqrt3)$.
$z_3 = z^2$ :: $9 + 6i\sqrt3 - 3 = 6 + 6\sqrt3\,i$.
$z_4 = \bar z'$ :: $-1 - 2i$.
$z_5 = \frac{3z}{z'}$ :: $\frac{3(3 + i\sqrt3)(-1 - 2i)}{5} = \frac{-9 + 6\sqrt3}{5} - i\,\frac{18 + 3\sqrt3}{5}$.
```

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD : chaque type d'exercice ci-dessous y figure. L'examen est fait d'exercices à rédiger. Le correcteur note la méthode ligne par ligne, un résultat juste sans justification rapporte peu. Question type : mettre un quotient sous forme algébrique $a + ib$, calculer un module, ou résoudre une petite équation en $z$ et $\bar z$.

```etapes
Quotient :: multiplier en haut et en bas par le conjugué du dénominateur
Développer :: utiliser $i^2 = -1$ et regrouper parties réelle et imaginaire
Module :: $|z| = \sqrt{a^2 + b^2}$, ou $|z_1 z_2| = |z_1|\,|z_2|$ sans développer
Équation en $z$ et $\bar z$ :: poser $z = x + iy$ et identifier parties réelle et imaginaire
```

> [!astuce] Pour un module de quotient, n'écris jamais la forme algébrique : $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ donne le résultat en une ligne.

> [!attention] Ce qui coûte des points : une forme finale laissée en fraction de complexes, et l'oubli du signe moins devant $b$ dans le conjugué.

## S'exercer

```exercice Exercices types
? Partie réelle de $(2 + 3i)(1 - i)$ ?
reponse: 5
= $(2+3i)(1-i) = 2 - 2i + 3i - 3i^2 = 5 + i$.

? Module de $3 - 4i$ ?
reponse: 5
= $\sqrt{9 + 16} = 5$.

? Partie imaginaire de $\frac{1}{1+i}$ ?
reponse: -0.5
= $\frac{1-i}{2}$ : partie imaginaire $-\frac12$.

? Partie réelle de $z^2$ pour $z = 3 + i\sqrt3$ ?
reponse: 6
= $9 - 3 = 6$.
```

## Flashcards

```cartes
Forme algébrique :: $z = a + ib$, $a = \mathrm{Re}(z)$, $b = \mathrm{Im}(z)$.
Conjugué :: $\bar z = a - ib$.
$z\bar z$ :: $a^2 + b^2 = |z|^2$.
Module :: $|z| = \sqrt{a^2 + b^2}$.
Inverse :: $\frac{1}{z} = \frac{\bar z}{|z|^2}$.
Imaginaire pur :: partie réelle nulle.
```

## QCM du chapitre

```qcm
? $i^2$ vaut…
+ $-1$
- $1$
- $i$
= Définition de $i$.

? La partie imaginaire de $4 - 7i$ est…
- $-7i$
+ $-7$
- $7$
= C'est le réel devant $i$.

? $\overline{2 + 5i}$ vaut…
- $-2 + 5i$
+ $2 - 5i$
- $-2 - 5i$
= On change le signe de la partie imaginaire.

? $z\bar z$ est toujours…
+ un réel positif ou nul
- un imaginaire pur
- égal à $z^2$
= $a^2 + b^2$.

? Pour calculer $\frac{1}{3 + i}$, on multiplie par…
- $3 + i$
+ $3 - i$
- $i$
= Le conjugué du dénominateur.

? $|1 + i|$ vaut…
- $2$
+ $\sqrt2$
- $1$
= $\sqrt{1 + 1}$.

? $z + \bar z$ vaut…
+ $2\,\mathrm{Re}(z)$
- $2\,\mathrm{Im}(z)$
- $0$
= Les parties imaginaires s'annulent.

? $(1 + i)^2$ vaut…
- $2$
+ $2i$
- $0$
= $1 + 2i + i^2 = 2i$.

? Un complexe est imaginaire pur si…
- sa partie imaginaire est nulle
+ sa partie réelle est nulle
- son module vaut 1
= $z = ib$.

? $|z z'|$ vaut…
+ $|z|\,|z'|$
- $|z| + |z'|$
- $|z| - |z'|$
= Le module est multiplicatif.
```
