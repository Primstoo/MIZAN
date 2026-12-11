---
id: derivabilite-rolle-taf
titre: Dérivabilité, Rolle, accroissements finis et règle de l'Hôpital
seance: Chapitre 1 · 1.6 · fiche de révision · TD 1 (exercices 6 à 10)
importance: 5
---

## Avant de commencer

Il faut connaître les dérivées usuelles et la dérivée d'une composée $(u \circ v)' = v' \cdot u' \circ v$.

```exercice Vérifie ton prérequis
? Dérivée de $\ln(1 + x)$ en $x = 1$ ?
reponse: 0.5
= $\frac{1}{1 + x}$ vaut $\frac12$ en 1.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « vérifier les hypothèses dans l'ordre ».** Rolle et les accroissements finis donnent des points 1 si tu écris les hypothèses une par une : continue sur $[a, b]$, dérivable sur $]a, b[$, et pour Rolle $f(a) = f(b)$.

> [!piege] Croire que continue entraîne dérivable. C'est l'inverse : **dérivable ⟹ continue**, mais $|x|$ est continue en 0 sans y être dérivable.

À la fin, tu sais étudier la dérivabilité en un point, appliquer Rolle et le T.A.F., démontrer une inégalité et utiliser la règle de l'Hôpital.

## Idée 1 · Dérivabilité en un point

$$f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} \quad \text{(si la limite existe et est finie)}$$

Pour une fonction par morceaux, on compare **dérivée à gauche** et **dérivée à droite**.

```etapes TD 1, ex. 6
6.1 :: $f(x) = x^2 - 1$ si $x < 0$, $x - 1$ si $x \ge 0$ : continue en 0 ($f(0) = -1$) ; dérivée à gauche $0$, à droite $1$ : **non dérivable** en 0 (point anguleux).
6.2 :: $f(x) = x^2\cos\frac1x$, $f(0) = 0$ : $\left|\frac{f(h) - f(0)}{h}\right| = \left|h\cos\frac1h\right| \le |h| \to 0$, donc **dérivable** en 0 avec $f'(0) = 0$.
```

## Idée 2 · Rolle et accroissements finis

```html
<svg viewBox="0 0 260 140" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Accroissements finis : la tangente en c est parallèle à la corde qui relie A et B">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<path d="M30 110 C80 20, 170 20, 230 60" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="30" y1="110" x2="230" y2="60" stroke="currentColor" stroke-dasharray="5 4"/>
<line x1="60" y1="64" x2="200" y2="29" stroke="#D9824F" stroke-width="3"/><circle cx="125" cy="47" r="4" fill="#D9824F"/>
<text x="20" y="128">A</text><text x="234" y="56">B</text><text x="120" y="40" fill="#D9824F">c</text>
</g></svg>
```

| Théorème | Hypothèses | Conclusion |
|---|---|---|
| Rolle | continue sur $[a, b]$, dérivable sur $]a, b[$, $f(a) = f(b)$ | $\exists c \in ]a, b[$, $f'(c) = 0$ |
| T.A.F. | continue sur $[a, b]$, dérivable sur $]a, b[$ | $\exists c \in ]a, b[$, $f(b) - f(a) = (b - a) f'(c)$ |

**Inégalité par le T.A.F. (TD 1, ex. 8.1).** Pour $x > 0$, on applique le T.A.F. à $\ln(1 + t)$ sur $[0, x]$ : $\ln(1 + x) = \frac{x}{1 + c}$ avec $0 < c < x$. Comme $1 < 1 + c < 1 + x$ : $\frac{x}{1 + x} < \ln(1 + x) < x$.

Même méthode pour $\frac{x}{1 + x^2} < \arctan x < x$ (dérivée $\frac{1}{1 + t^2}$) et pour $\tan b - \tan a$ (dérivée $\frac{1}{\cos^2 t}$, croissante sur $]0, \frac{\pi}{2}[$).

## Idée 3 · La règle de l'Hôpital

> [!retenir] Si $f(a) = g(a) = 0$ et si $\frac{f'(x)}{g'(x)}$ a une limite $L$ en $a$, alors $\frac{f(x)}{g(x)} \to L$. On peut la réappliquer tant que la forme reste $\frac00$.

| Limite (TD 1, ex. 7) | Résultat |
|---|---|
| $\frac{\ln(1+x) - \sin x}{x}$ en 0 | $0$ |
| $\frac{\sqrt{2x+1} - 3}{\sqrt{x-2} - \sqrt2}$ en 4 | $\frac{2\sqrt2}{3}$ |
| $\frac{e^x - 1 - \sin x}{\cos x - 1}$ en 0 | $-1$ |
| $\frac{\ln(1+x) - x}{x^2}$ en 0 | $-\frac12$ |
| $\frac{\sin x - x}{x^3}$ en 0 | $-\frac16$ |

**Exemple.** $\frac{\sin x - x}{x^3}$ : trois fois l'Hôpital : $\frac{\cos x - 1}{3x^2} \to \frac{-\sin x}{6x} \to \frac{-\cos x}{6} \to -\frac16$.

## Idée 4 · Une équation $f(x) = x$ (TD 1, ex. 10)

$f(x) = \frac{x}{\sqrt[3]{x^3 - 1}}$, $D_f = \mathbb R \setminus \{1\}$. Sur $]1, +\infty[$, $f(x) = x \iff \sqrt[3]{x^3 - 1} = 1 \iff x^3 = 2$ : l'unique solution est $c = \sqrt[3]{2}$. Et $f$ est sa propre réciproque : $y = f(x) \iff x = \frac{y}{\sqrt[3]{y^3 - 1}}$.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Exercice type : démontrer une inégalité avec les accroissements finis, ou une limite avec la règle de l'Hôpital.

```etapes
Choisir la fonction :: celle dont la dérivée apparaît dans l'inégalité
Hypothèses :: $f$ continue sur $[a, b]$ et dérivable sur $]a, b[$
Appliquer :: il existe $c$ dans $]a, b[$ tel que $f(b) - f(a) = (b - a) f'(c)$
Encadrer :: encadrer $f'(c)$ grâce à $a < c < b$, puis multiplier par $b - a > 0$
```

> [!astuce] Les inégalités du type $\frac{x}{1 + x^2} < \arctan x < x$ ou $\frac{x}{1 + x} < \ln(1 + x) < x$ se démontrent toutes ainsi. Reconnais la forme et la fonction s'impose.

> [!attention] Ce qui coûte des points : les hypothèses non citées, et l'oubli du signe de $b - a$ avant de multiplier l'encadrement.

## S'exercer

```exercice Exercices types
? $\lim_{x \to 0} \frac{\sin x - x}{x^3}$, arrondie à 0,001 ?
reponse: -0.167 ~0.001
= $-\frac16$.

? $\lim_{x \to 0} \frac{\ln(1+x) - x}{x^2}$ ?
reponse: -0.5
= $-\frac12$.

? Dérivée à droite en 0 de $f(x) = x - 1$ ?
reponse: 1
= Pente de la droite.

? Solution de $f(x) = x$ sur $]1, +\infty[$ pour $f(x) = \frac{x}{\sqrt[3]{x^3-1}}$, arrondie à 0,01 ?
reponse: 1.26 ~0.01
= $\sqrt[3]{2} \approx 1{,}26$.
```

## Flashcards

```cartes
Dérivable ⟹ ? :: continue (la réciproque est fausse).
Rolle :: continue sur [a, b], dérivable sur ]a, b[, f(a) = f(b) ⟹ f'(c) = 0.
T.A.F. :: $f(b) - f(a) = (b - a) f'(c)$, $c \in ]a, b[$.
Encadrement par le T.A.F. :: encadrer $f'(c)$ entre ses valeurs extrêmes sur ]a, b[.
L'Hôpital :: forme $\frac00$ : limite de $\frac{f'}{g'}$.
$\frac{x}{1+x} < \ln(1+x) < x$ :: pour $x > 0$, par le T.A.F.
```

## QCM du chapitre

```qcm
? Si f est dérivable en a, alors f est…
+ continue en a
- croissante en a
- nulle en a
= Dérivable ⟹ continue.

? $|x|$ en 0 est…
- dérivable
+ continue mais non dérivable
- non continue
= Dérivées à gauche −1 et à droite 1.

? Rolle exige en plus du T.A.F. que…
- f soit croissante
+ $f(a) = f(b)$
- $f'(a) = 0$
= Le T.A.F. n'a pas besoin de f(a) = f(b).

? La conclusion du T.A.F. est…
- $f'(c) = 0$ pour un c de ]a, b[
+ $f(b) - f(a) = (b - a) f'(c)$
- $f(c) = 0$ pour un c de ]a, b[
= Tangente parallèle à la corde.

? L'Hôpital s'applique à une forme…
+ $\frac{0}{0}$ ou $\frac{\infty}{\infty}$
- $\frac{1}{0}$ ou $\frac{2}{0}$
- $0 \times 1$ ou $1 \times 1$
= Formes indéterminées de quotient.

? $\lim_{x \to 0} \frac{\sin x - x}{x^3}$ vaut…
- $\frac16$
+ $-\frac16$
- 0
= Trois applications de l'Hôpital.

? Pour $x > 0$ on a…
+ $\frac{x}{1+x} < \ln(1 + x) < x$
- $\ln(1 + x) > x$
- $\ln(1 + x) < \frac{x}{1+x}$
= T.A.F. sur [0, x].

? $x^2\cos\frac1x$ (prolongée par 0) a pour dérivée en 0…
- 1
+ 0
- elle n'est pas dérivable
= Taux d'accroissement borné par |h|.

? Une dérivée à gauche différente de la dérivée à droite donne…
- un maximum
+ un point anguleux
- une asymptote
= Non dérivable.

? $f(x) = \frac{x}{\sqrt[3]{x^3 - 1}}$ vérifie…
+ $f \circ f = \mathrm{id}$
- $f(x) = x$ pour tout x
- $f' = 0$
= f est sa propre réciproque.
```
