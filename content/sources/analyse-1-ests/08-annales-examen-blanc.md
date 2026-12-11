---
id: annales-examen-blanc
titre: Sujets 2023-2024 corrigés et examen blanc
seance: Exercices « Contrôle », « Normal » et « Rattrapage » des séries 1 et 3
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 5.

```exercice Vérifie ton prérequis
? Coefficient de $x^2$ dans le DL de $\ln(1 + x)$ en 0 ?
reponse: -0.5
= $x - \frac{x^2}{2} + \dots$
```

## Comment aborder ce chapitre

> [!astuce] **Pense « DL d'abord, conséquences ensuite ».** Dans les sujets du prof, la question « donner le DL » est suivie de « en déduire la tangente, $g'(0)$, l'asymptote ». Tout se lit sur les premiers coefficients.

> [!piege] Pour $g = e^{f}$ avec $f(0) \ne 0$, ne pas composer directement : écrire $e^{f} = e^{f(0)} \cdot e^{f - f(0)}$, puis développer $e^u$ avec $u \to 0$.

À la fin, tu as fait tous les exercices des sujets 2023-2024 repris dans les séries d'Analyse I.

## Idée 1 · Normal 2023-2024 (TD 3, ex. 6)

$f(x) = \ln(1 + \sin x)$ et $g(x) = (1 + \sin x)^{1/x}$, $g(0) = e$.

```etapes Corrigé
DL de f à l'ordre 3 :: $u = \sin x = x - \frac{x^3}{6}$ ; $\ln(1 + u) = u - \frac{u^2}{2} + \frac{u^3}{3}$ : $f(x) = x - \frac{x^2}{2} + \frac{x^3}{6} + o(x^3)$.
DL de g à l'ordre 2 :: $g = e^{f(x)/x} = e^{1 - \frac{x}{2} + \frac{x^2}{6}} = e \cdot e^{-\frac{x}{2} + \frac{x^2}{6}} = e\left(1 - \frac{x}{2} + \frac{x^2}{6} + \frac{x^2}{8}\right)$, soit $g(x) = e - \frac{e}{2}x + \frac{7e}{24}x^2 + o(x^2)$.
Conséquences :: $g'(0) = -\frac{e}{2}$ ; tangente en 0 : $y = e - \frac{e}{2}x$.
Asymptote de $h(x) = x(1 + \sin\frac1x)^x$ :: avec $X = \frac1x$, $h = \frac{g(X)}{X} = \frac{e}{X} - \frac{e}{2} + o(1)$ : asymptote $y = ex - \frac{e}{2}$.
```

## Idée 2 · Rattrapage 2023-2024 (TD 3, ex. 7)

$f(x) = \frac{\ln(\cos x)}{\tan x}$ ($f(0) = 0$) et $g = e^{f}$ sur $[0, \frac{\pi}{2}[$.

```etapes Corrigé
DL de f :: $\ln\cos x = -\frac{x^2}{2} - \frac{x^4}{12}$ et $\frac{1}{\tan x} = \frac1x - \frac{x}{3} + \dots$ : $f(x) = -\frac{x}{2} + o(x^2)$ (le terme en $x^2$ est nul).
DL de g :: $e^{u}$ avec $u = -\frac{x}{2}$ : $g(x) = 1 - \frac{x}{2} + \frac{x^2}{8} + o(x^2)$.
Tangente :: $y = 1 - \frac{x}{2}$.
```

## Idée 3 · Sujets de la série 1 (fonctions)

- **Contrôle, ex. 11** : $f(x) = \frac{2x}{1 - x^2}$ est une bijection de $]-1, 1[$ sur $\mathbb R$, $f^{-1}(y) = \frac{\sqrt{1 + y^2} - 1}{y}$ ($f^{-1}(0) = 0$) ; pas de prolongement en $\pm 1$ (détail au chapitre 2).
- **Rattrapage, ex. 12** : $\arcsin\frac{1 - x}{1 + x} + 2\arctan\sqrt x = \frac{\pi}{2}$ sur $[0, +\infty[$ (détail au chapitre 4).

## Idée 4 · Examen blanc (1 h 30)

```etapes Énoncé
Exercice 1 (5 pts) :: Donner le DL à l'ordre 3 en 0 de $e^x\ln(1 + x)$.
Exercice 2 (4 pts) :: Calculer $\lim_{x \to 0}\frac{\cos x - 1 + \frac{x^2}{2}}{x^4}$.
Exercice 3 (5 pts) :: Montrer que $\arctan x + \arctan\frac1x = \frac{\pi}{2}$ pour tout $x > 0$.
Exercice 4 (6 pts) :: Montrer avec le T.A.F. que $|\sin b - \sin a| \le |b - a|$ pour tous réels $a, b$. Donner ensuite le DL à l'ordre 2 en 0 de $\sqrt{1 + 2x}\cos x$ et la tangente en 0.
```

```etapes Corrigé
Exercice 1 :: $\left(1 + x + \frac{x^2}{2}\right)\left(x - \frac{x^2}{2} + \frac{x^3}{3}\right) = x + \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$.
Exercice 2 :: $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)$ : le numérateur vaut $\frac{x^4}{24}$, la limite est $\frac{1}{24}$.
Exercice 3 :: $f'(x) = \frac{1}{1 + x^2} - \frac{1}{x^2}\cdot\frac{1}{1 + 1/x^2} = 0$ sur $]0, +\infty[$ (intervalle), et $f(1) = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$.
Exercice 4 :: sin est continue et dérivable : $\sin b - \sin a = (b - a)\cos c$ et $|\cos c| \le 1$. DL : $(1 + x - \frac{x^2}{2})(1 - \frac{x^2}{2}) = 1 + x - x^2 + o(x^2)$ ; tangente $y = 1 + x$.
```

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Fais l'examen blanc sans document, en temps limité, puis compare ta copie au corrigé ligne par ligne.

```etapes
Lire :: tout le sujet, et repérer les blocs (continuité et bijection, dérivées, DL)
Commencer :: par le DL, souvent le plus rentable si la méthode est sûre
Rédiger :: hypothèses citées, calcul, conclusion encadrée
Vérifier :: une limite par un ordre de grandeur, une dérivée en un point simple
```

> [!astuce] Le DL et l'inégalité par les accroissements finis reviennent dans les sujets 2023-2024 : ce sont les deux méthodes à savoir faire sans hésiter.

> [!attention] Ce qui coûte des points : un domaine oublié avant de dériver, et une conclusion qui ne répond pas exactement à la question posée.

## S'exercer

```exercice Refais les sujets
? Normal : $g'(0)$ arrondi à 0,01 ($g = (1 + \sin x)^{1/x}$) ?
reponse: -1.36 ~0.01
= $-\frac{e}{2} \approx -1{,}36$.

? Normal : coefficient de $x^2$ de g, arrondi à 0,01 ?
reponse: 0.79 ~0.01
= $\frac{7e}{24} \approx 0{,}79$.

? Rattrapage : coefficient de $x^2$ dans le DL de $g = e^f$ ?
reponse: 0.125
= $\frac18$.

? Examen blanc, exercice 2 : limite arrondie à 0,001 ?
reponse: 0.042 ~0.001
= $\frac{1}{24} \approx 0{,}042$.

? Examen blanc, exercice 4 : coefficient de $x^2$ dans le DL de $\sqrt{1+2x}\cos x$ ?
reponse: -1
= $-\frac12 - \frac12 = -1$.
```

## Flashcards

```cartes
$e^{f}$ avec $f(0) = a$ :: $e^a \cdot e^{f - a}$, puis DL de $e^u$.
$(1 + u)^{1/x}$ :: $\exp\left(\frac{\ln(1 + u)}{x}\right)$.
$\frac{1}{\tan x}$ au voisinage de 0 :: $\frac1x - \frac{x}{3} + o(x)$.
$\arctan x + \arctan\frac1x$ :: $\frac{\pi}{2}$ si $x > 0$, $-\frac{\pi}{2}$ si $x < 0$.
$|\sin b - \sin a|$ :: $\le |b - a|$ (T.A.F.).
```

## QCM du chapitre

```qcm
? Pour développer $(1 + \sin x)^{1/x}$, on écrit d'abord…
+ $\exp\left(\frac{\ln(1 + \sin x)}{x}\right)$
- $1 + \frac{\sin x}{x} + \frac{\sin^2 x}{x^2}$
- $(1 + x)^{1/x}$ avec $x = \sin x$
= Puissance variable : passer par l'exponentielle.

? Si $g(x) = e - \frac{e}{2}x + \dots$, la tangente en 0 est…
- $y = e$
+ $y = e - \frac{e}{2}x$
- $y = -\frac{e}{2}x$
= Deux premiers termes.

? $g'(0)$ se lit sur le DL comme…
+ le coefficient de x
- le terme constant
- le coefficient de $x^2$
= Taylor-Young.

? $\lim_{x\to0}\frac{\cos x - 1 + x^2/2}{x^4}$ vaut…
- 0
+ $\frac{1}{24}$
- $\frac12$
= Terme en $x^4$ de cos.

? $\arctan x + \arctan\frac1x$ pour $x > 0$ vaut…
+ $\frac{\pi}{2}$
- $\pi$
- 0
= Dérivée nulle, valeur en 1.

? Le DL de $e^x\ln(1+x)$ à l'ordre 2 est…
- $x + x^2$
+ $x + \frac{x^2}{2}$
- $1 + x$
= $x \cdot x - \frac{x^2}{2}$.

? Une asymptote se lit sur un DL de la forme…
+ $ax + b + o(1)$ en l'infini
- $a + bx$ en 0
- $o(x^n)$ en 0
= Droite $y = ax + b$.

? Pour $f(x) = \frac{\ln\cos x}{\tan x}$, le DL commence par…
- $-\frac{x^2}{2}$
+ $-\frac{x}{2}$
- $1$
= $\frac{-x^2/2}{x}$.

? L'inégalité $|\sin b - \sin a| \le |b - a|$ vient…
- de Rolle sur [a, b]
+ du T.A.F. avec $|\cos c| \le 1$
- de l'Hôpital en a
= Accroissements finis.

? Pour composer $\ln(1 + u)$ avec $u = \sin x$ à l'ordre 3, il faut garder…
+ $u$, $u^2$ et $u^3$
- le terme $u$
- les termes $u$ et $u^2$
= $u^3 \sim x^3$ compte encore.
```
