---
id: circulaires-hyperboliques
titre: Fonctions circulaires réciproques et fonctions hyperboliques
seance: Chapitre 1 · 1.5 et 1.7 · TD 1 (ex. 12) · TD 3 (ex. 1)
importance: 5
---

## Avant de commencer

Il faut connaître $\sin\frac{\pi}{6} = \frac12$, $\tan\frac{\pi}{4} = 1$ et la notion de bijection réciproque (chapitre 2).

```exercice Vérifie ton prérequis
? Combien vaut $\tan\frac{\pi}{4}$ ?
reponse: 1
= $\frac{\sin(\pi/4)}{\cos(\pi/4)} = 1$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « arcsin répond à la question : quel angle a ce sinus ? ».** $\arcsin\frac12 = \frac{\pi}{6}$ parce que $\frac{\pi}{6}$ est **l'angle de $[-\frac{\pi}{2}, \frac{\pi}{2}]$** dont le sinus vaut $\frac12$.

> [!piege] Écrire $\arcsin(\sin x) = x$ pour tout $x$. C'est vrai seulement si $x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$. Par exemple $\arcsin(\sin\pi) = 0$, pas $\pi$.

À la fin, tu connais les domaines et dérivées de arcsin, arccos, arctan, ch, sh, th, et tu sais montrer qu'une somme de ces fonctions est constante.

## Idée 1 · Les trois réciproques

| Fonction | Définie sur | À valeurs dans | Dérivée |
|---|---|---|---|
| $\arcsin$ | $[-1, 1]$ | $[-\frac{\pi}{2}, \frac{\pi}{2}]$ | $\frac{1}{\sqrt{1 - x^2}}$ sur $]-1, 1[$ |
| $\arccos$ | $[-1, 1]$ | $[0, \pi]$ | $\frac{-1}{\sqrt{1 - x^2}}$ sur $]-1, 1[$ |
| $\arctan$ | $\mathbb R$ | $]-\frac{\pi}{2}, \frac{\pi}{2}[$ | $\frac{1}{1 + x^2}$ |

Relations utiles : $\arcsin x + \arccos x = \frac{\pi}{2}$ ; $\arctan x + \arctan\frac1x = \frac{\pi}{2}$ pour $x > 0$.

```html
<svg viewBox="0 0 260 150" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Courbe d'arctangente : croissante, avec deux asymptotes horizontales en moins pi sur 2 et pi sur 2">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<line x1="10" y1="75" x2="250" y2="75" stroke="currentColor"/><line x1="130" y1="140" x2="130" y2="10" stroke="currentColor"/>
<line x1="10" y1="25" x2="250" y2="25" stroke="currentColor" stroke-dasharray="4 3"/><line x1="10" y1="125" x2="250" y2="125" stroke="currentColor" stroke-dasharray="4 3"/>
<path d="M15 121 C80 118, 110 100, 130 75 S180 32, 245 29" fill="none" stroke="#D9824F" stroke-width="3"/>
<text x="200" y="20">π/2</text><text x="200" y="140">−π/2</text><text x="140" y="60" fill="#D9824F">arctan</text>
</g></svg>
```

## Idée 2 · Montrer qu'une fonction est constante

```etapes Rattrapage 2023-2024 (TD 1, ex. 12) : $f(x) = \arcsin\frac{1 - x}{1 + x} + 2\arctan\sqrt x$
Domaine :: $\sqrt x$ impose $x \ge 0$, et alors $\frac{1 - x}{1 + x} \in ]-1, 1]$ : $D_f = [0, +\infty[$ ; $f$ est dérivable sur $]0, +\infty[$.
Dérivée du premier terme :: $u = \frac{1-x}{1+x}$, $u' = \frac{-2}{(1+x)^2}$, $\sqrt{1 - u^2} = \frac{2\sqrt x}{1 + x}$, donc $(\arcsin u)' = \frac{-1}{(1 + x)\sqrt x}$.
Dérivée du second terme :: $(2\arctan\sqrt x)' = 2 \cdot \frac{1}{2\sqrt x} \cdot \frac{1}{1 + x} = \frac{1}{(1 + x)\sqrt x}$.
Conclusion :: $f' = 0$ sur $]0, +\infty[$, $f$ est constante : $f(x) = f(0) = \arcsin 1 = \frac{\pi}{2}$.
```

**TD 3, ex. 1.** $f(x) = 2\arctan\sqrt{\frac{1 - x}{x}} + \arcsin(2x - 1)$ sur $]0, 1]$ vaut aussi $\frac{\pi}{2}$. Vérification avec $x = \cos^2 t$, $t \in [0, \frac{\pi}{2}[$ : $\sqrt{\frac{1-x}{x}} = \tan t$ donne $2t$, et $\arcsin(\cos 2t) = \frac{\pi}{2} - 2t$ ; la somme vaut $\frac{\pi}{2}$.

## Idée 3 · Les fonctions hyperboliques

$$\mathrm{ch}\,x = \frac{e^x + e^{-x}}{2} \qquad \mathrm{sh}\,x = \frac{e^x - e^{-x}}{2} \qquad \mathrm{th}\,x = \frac{\mathrm{sh}\,x}{\mathrm{ch}\,x}$$

| Propriété | Formule |
|---|---|
| identité fondamentale | $\mathrm{ch}^2 x - \mathrm{sh}^2 x = 1$ |
| parité | ch paire, sh et th impaires |
| dérivées | $\mathrm{ch}' = \mathrm{sh}$, $\mathrm{sh}' = \mathrm{ch}$, $\mathrm{th}' = 1 - \mathrm{th}^2 = \frac{1}{\mathrm{ch}^2}$ |
| valeurs en 0 | $\mathrm{ch}\,0 = 1$, $\mathrm{sh}\,0 = 0$ |

> [!attention] Attention au signe : $\cos^2 + \sin^2 = 1$, mais $\mathrm{ch}^2 - \mathrm{sh}^2 = 1$, et $\mathrm{ch}' = +\mathrm{sh}$ (pas de signe moins comme pour $\cos$).

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Exercice type : montrer qu'une somme comme $\arctan x + \arctan\frac{1}{x}$ est constante, en dérivant.

```etapes
Domaine :: préciser où la fonction est définie et dérivable
Dériver :: avec $(\arcsin u)' = \frac{u'}{\sqrt{1 - u^2}}$ et $(\arctan u)' = \frac{u'}{1 + u^2}$
Conclure sur chaque intervalle :: dérivée nulle sur un intervalle, donc fonction constante sur cet intervalle
Trouver la constante :: évaluer en un point simple de chaque intervalle
```

> [!astuce] Si le domaine est fait de deux intervalles, la constante peut changer de l'un à l'autre : $\arctan x + \arctan\frac{1}{x}$ vaut $\frac{\pi}{2}$ pour $x > 0$ et $-\frac{\pi}{2}$ pour $x < 0$.

> [!attention] Ce qui coûte des points : conclure « constante » sur une réunion d'intervalles, et oublier la dérivée intérieure $u'$.

## S'exercer

```exercice Exercices types
? $\arcsin\frac12$ en degrés ?
reponse: 30
= $\frac{\pi}{6}$ rad $= 30°$.

? $\arctan 1$ arrondi à 0,001 ?
reponse: 0.785 ~0.001
= $\frac{\pi}{4} \approx 0{,}785$.

? Valeur constante de $\arcsin\frac{1-x}{1+x} + 2\arctan\sqrt x$, arrondie à 0,01 ?
reponse: 1.57 ~0.01
= $\frac{\pi}{2} \approx 1{,}57$.

? $\mathrm{ch}^2 x - \mathrm{sh}^2 x$ ?
reponse: 1
= Identité fondamentale.
```

## Flashcards

```cartes
$\arcsin$ :: $[-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$, dérivée $\frac{1}{\sqrt{1-x^2}}$.
$\arccos$ :: $[-1, 1] \to [0, \pi]$, dérivée $\frac{-1}{\sqrt{1-x^2}}$.
$\arctan$ :: $\mathbb R \to ]-\frac{\pi}{2}, \frac{\pi}{2}[$, dérivée $\frac{1}{1+x^2}$.
$\arcsin x + \arccos x$ :: $\frac{\pi}{2}$.
$\mathrm{ch}\,x$ :: $\frac{e^x + e^{-x}}{2}$.
$\mathrm{sh}\,x$ :: $\frac{e^x - e^{-x}}{2}$.
$\mathrm{th}'$ :: $1 - \mathrm{th}^2 = \frac{1}{\mathrm{ch}^2}$.
```

## QCM du chapitre

```qcm
? $\arcsin$ prend ses valeurs dans…
+ $[-\frac{\pi}{2}, \frac{\pi}{2}]$
- $[0, \pi]$
- $]-\infty, +\infty[$
= Intervalle où sin est bijective.

? $\arccos$ prend ses valeurs dans…
- $[-\frac{\pi}{2}, \frac{\pi}{2}]$
+ $[0, \pi]$
- $[-1, 1]$
= Intervalle où cos est bijective.

? La dérivée de $\arctan x$ est…
+ $\frac{1}{1 + x^2}$
- $\frac{1}{\sqrt{1 - x^2}}$
- $\frac{-1}{1 + x^2}$
= À connaître par cœur.

? $\arcsin(\sin\pi)$ vaut…
- $\pi$
+ $0$
- $\frac{\pi}{2}$
= $\sin\pi = 0$ et $\arcsin 0 = 0$.

? Pour montrer qu'une fonction est constante sur un intervalle, on montre que…
- $f(0) = 0$
+ $f' = 0$ sur l'intervalle
- f est paire
= Puis on calcule une valeur.

? $\arcsin x + \arccos x$ vaut…
+ $\frac{\pi}{2}$
- $\pi$
- 0
= Angles complémentaires.

? $\mathrm{ch}^2 x - \mathrm{sh}^2 x$ vaut…
- 0
+ 1
- $e^{2x}$
= Identité fondamentale.

? La dérivée de $\mathrm{ch}$ est…
+ $\mathrm{sh}$
- $-\mathrm{sh}$
- $\mathrm{th}$
= Pas de signe moins.

? $\mathrm{sh}$ est…
- paire
+ impaire
- périodique
= $\mathrm{sh}(-x) = -\mathrm{sh}\,x$.

? Le domaine de $\arcsin(2x - 1)$ est…
- $[-1, 1]$
+ $[0, 1]$
- $\mathbb R$
= $-1 \le 2x - 1 \le 1$.
```
