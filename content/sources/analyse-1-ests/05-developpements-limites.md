---
id: developpements-limites
titre: Développements limités et applications
seance: Chapitre 1 · 1.8 à 1.10 · TD 3 (exercices 2 à 5)
importance: 5
---

## Avant de commencer

Il faut savoir développer $(a + b + c)^2$ et dériver plusieurs fois une fonction usuelle.

```exercice Vérifie ton prérequis
? Coefficient de $x^2$ dans $(1 + x + x^2)^2$ ?
reponse: 3
= $x^2$ apparaît dans $x \cdot x$ et dans $2 \cdot 1 \cdot x^2$ : $1 + 2 = 3$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « un polynôme qui colle à la fonction près d'un point ».** Un DL d'ordre $n$ en 0, c'est la meilleure approximation de $f$ par un polynôme de degré $n$, plus une erreur $o(x^n)$ négligeable.

> [!piege] Tronquer trop tôt dans une composition ou un quotient. Si le résultat doit être d'ordre 4, **chaque morceau** doit être poussé assez loin pour ne perdre aucun terme en $x^4$.

À la fin, tu sais écrire les DL usuels, les combiner, faire un DL en un point $a \ne 0$ ou en l'infini, et en déduire une limite, une tangente ou une asymptote.

## Idée 1 · Taylor-Young et les DL usuels en 0

$$f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \dots + \frac{f^{(n)}(0)}{n!}x^n + o(x^n)$$

| Fonction | DL en 0 |
|---|---|
| $e^x$ | $1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots + \frac{x^n}{n!}$ |
| $\ln(1 + x)$ | $x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$ |
| $\frac{1}{1 - x}$ | $1 + x + x^2 + \dots + x^n$ |
| $(1 + x)^\alpha$ | $1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}x^2 + \dots$ |
| $\sin x$ | $x - \frac{x^3}{6} + \frac{x^5}{120}$ |
| $\cos x$ | $1 - \frac{x^2}{2} + \frac{x^4}{24}$ |
| $\arctan x$ | $x - \frac{x^3}{3} + \frac{x^5}{5}$ |
| $\mathrm{sh}\,x$, $\mathrm{ch}\,x$ | $x + \frac{x^3}{6}$ ; $1 + \frac{x^2}{2} + \frac{x^4}{24}$ |

## Idée 2 · Opérer sur les DL

```etapes Composer : $\ln(\mathrm{ch}\,x)$ à l'ordre 4 (TD 3, ex. 2.2)
Écrire l'intérieur sous la forme $1 + u$ :: $\mathrm{ch}\,x = 1 + u$ avec $u = \frac{x^2}{2} + \frac{x^4}{24}$, et $u \to 0$.
DL de $\ln(1 + u)$ :: $u - \frac{u^2}{2} + o(u^2)$ suffit car $u^3 = o(x^4)$.
Calculer :: $u^2 = \frac{x^4}{4} + o(x^4)$.
Résultat :: $\ln(\mathrm{ch}\,x) = \frac{x^2}{2} + \frac{x^4}{24} - \frac{x^4}{8} + o(x^4) = \frac{x^2}{2} - \frac{x^4}{12} + o(x^4)$.
```

**Résultats de l'exercice 2.**

- $\ln(1 + \cos x) = \ln 2 - \frac{x^2}{4} - \frac{x^4}{96} + o(x^4)$ (écrire $1 + \cos x = 2\left(1 - \frac{x^2}{4} + \frac{x^4}{48}\right)$) ;
- $\frac{\mathrm{sh}\,x}{\sin x} = 1 + \frac{x^2}{3} + o(x^2)$ ;
- $\sqrt{\tan x}$ en $\frac{\pi}{4}$, avec $x = \frac{\pi}{4} + h$ : $1 + h + \frac{h^2}{2} + \frac{5h^3}{6} + o(h^3)$ ;
- $\frac{x}{\sqrt{x + 1}} - \ln(x + 1) = \frac{x^3}{24} + o(x^3)$.

**Intégrer un DL (ex. 5).** $f(x) = \arctan\frac{x}{x + 1}$ : $f'(x) = \frac{1}{2x^2 + 2x + 1} = 1 - 2x + 2x^2 + o(x^2)$, et $f(0) = 0$, donc $f(x) = x - x^2 + \frac{2x^3}{3} + o(x^3)$. Tangente en 0 : $y = x$.

## Idée 3 · Lever une limite avec un DL

**TD 3, ex. 3.1.** $\frac{e^{\sin x} - e^x}{\sin x - x}$ : on factorise $e^x$ : $e^{\sin x} - e^x = e^x\left(e^{\sin x - x} - 1\right) \sim \sin x - x$. Limite : $1$.

**TD 3, ex. 3.3.** $(\sin x)^{\tan x}$ en $\frac{\pi}{2}$ : $\exp(\tan x \ln\sin x)$ ; avec $x = \frac{\pi}{2} - h$, $\tan x \ln\sin x \approx \frac{1}{h} \cdot \left(-\frac{h^2}{2}\right) \to 0$. Limite : $e^0 = 1$.

## Idée 4 · DL à l'infini et asymptotes

```etapes Méthode
Poser $X = \frac1x$ :: $X \to 0$ quand $x \to \pm\infty$.
Faire le DL en $X$ :: comme en 0.
Revenir à $x$ :: on obtient $f(x) = ax + b + \frac{c}{x} + o\left(\frac1x\right)$.
Conclure :: la droite $y = ax + b$ est asymptote ; le signe de $\frac{c}{x}$ donne la position.
```

**TD 3, ex. 4.** $f(x) = e^{-1/x}\sqrt{x(x - 1)}$. En $+\infty$ : $\sqrt{x(x-1)} = x\sqrt{1 - X}$ et $f(x) = x\left(1 - \frac{3}{2}X + o(X)\right) = x - \frac32 + o(1)$ : asymptote $y = x - \frac32$. En $-\infty$, $\sqrt{x^2} = -x$ : asymptote $y = -x + \frac32$.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Exercices types : DL en 0 à l'ordre 2 ou 3, puis tangente, position de la courbe ou asymptote déduites du DL.

```etapes
Prévoir l'ordre :: celui demandé, plus ce que fera perdre une division ou une composition
Morceaux usuels :: $e^x$, $\ln(1 + x)$, $(1 + x)^\alpha$, $\sin x$, $\cos x$
Combiner :: produit, quotient ou composition, en tronquant à l'ordre voulu
Interpréter :: les deux premiers termes donnent la tangente, le suivant non nul donne la position
```

> [!astuce] Pour un DL à l'infini, pose $X = \frac{1}{x}$, fais un DL en 0, puis reviens à $x$ : l'asymptote et la position de la courbe se lisent directement.

> [!attention] Ce qui coûte des points : un ordre trop faible dans un morceau, et la composition directe de $e^{f}$ quand $f(0) \neq 0$.

## S'exercer

```exercice Exercices types
? Coefficient de $x^4$ dans le DL de $\ln(\mathrm{ch}\,x)$, arrondi à 0,001 ?
reponse: -0.083 ~0.001
= $-\frac{1}{12}$.

? Coefficient de $x^2$ dans le DL de $\frac{\mathrm{sh}\,x}{\sin x}$, arrondi à 0,001 ?
reponse: 0.333 ~0.001
= $\frac13$.

? Coefficient de $x^3$ dans le DL de $\arctan\frac{x}{x+1}$, arrondi à 0,001 ?
reponse: 0.667 ~0.001
= $\frac23$.

? $\lim_{x \to 0} \frac{e^{\sin x} - e^x}{\sin x - x}$ ?
reponse: 1
= $e^x(e^{\sin x - x} - 1) \sim \sin x - x$.

? Ordonnée à l'origine de l'asymptote en $+\infty$ de $e^{-1/x}\sqrt{x(x-1)}$ ?
reponse: -1.5
= $y = x - \frac32$.
```

## Flashcards

```cartes
Taylor-Young :: $f(x) = \sum \frac{f^{(k)}(0)}{k!}x^k + o(x^n)$.
DL de $e^x$ :: $1 + x + \frac{x^2}{2} + \frac{x^3}{6}$.
DL de $\ln(1+x)$ :: $x - \frac{x^2}{2} + \frac{x^3}{3}$.
DL de $\cos x$ :: $1 - \frac{x^2}{2} + \frac{x^4}{24}$.
DL de $(1+x)^\alpha$ :: $1 + \alpha x + \frac{\alpha(\alpha-1)}{2}x^2$.
DL en $a$ :: poser $x = a + h$, DL en $h \to 0$.
DL en l'infini :: poser $X = \frac1x$.
Tangente en 0 :: $y = a_0 + a_1 x$ (les deux premiers termes).
```

## QCM du chapitre

```qcm
? Le DL d'ordre 2 de $e^x$ en 0 est…
+ $1 + x + \frac{x^2}{2}$
- $1 + x + x^2$
- $x + \frac{x^2}{2}$
= $\frac{x^k}{k!}$.

? Le DL d'ordre 3 de $\sin x$ en 0 est…
- $x + \frac{x^3}{6}$
+ $x - \frac{x^3}{6}$
- $1 - \frac{x^2}{2}$
= Le dernier est cos.

? Pour un DL en $a \ne 0$, on pose…
+ $x = a + h$
- $x = \frac1h$
- $x = ah$
= Puis DL en $h \to 0$.

? Pour un DL en $+\infty$, on pose…
- $X = x - 1$
+ $X = \frac1x$
- $X = x^2$
= $X \to 0^+$.

? Le DL de $\ln(\mathrm{ch}\,x)$ commence par…
+ $\frac{x^2}{2}$
- $x$
- $1$
= $\mathrm{ch}\,x - 1 \sim \frac{x^2}{2}$.

? Si $f(x) = 1 - \frac{x}{2} + \frac{x^2}{8} + o(x^2)$, la tangente en 0 est…
- $y = 1$
+ $y = 1 - \frac{x}{2}$
- $y = \frac{x^2}{8}$
= Les deux premiers termes.

? Si $f(x) = x - \frac32 + o(1)$ en $+\infty$, alors…
+ $y = x - \frac32$ est asymptote
- f a une limite finie
- $y = x$ est asymptote
= Asymptote oblique.

? Dans une composition, l'erreur la plus fréquente est de…
- trop développer
+ tronquer un morceau trop tôt
- changer de variable
= On perd des termes du bon ordre.

? Le coefficient de $x^k$ du DL vaut…
+ $\frac{f^{(k)}(0)}{k!}$
- $f^{(k)}(0)$
- $k!\,f^{(k)}(0)$
= Taylor-Young.

? Le DL d'ordre 2 de $\frac{1}{1 - x}$ en 0 est…
- $1 - x + x^2$
+ $1 + x + x^2$
- $1 + x$
= Série géométrique.
```
