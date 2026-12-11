---
id: fonctions-usuelles
titre: Fonctions usuelles · ln, exp, puissances, trigonométriques, réciproques, hyperboliques
seance: Diapos « Fonctions usuelles » · Devoir, exercices 5 à 8
importance: 4
---

## Avant de commencer

Il faut connaître $\ln(ab) = \ln a + \ln b$ et $e^{a+b} = e^ae^b$.

```exercice Vérifie ton prérequis
? Combien vaut $\ln(e^3)$ ?
reponse: 3
= $\ln$ et $\exp$ sont réciproques.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « fonction et sa réciproque ».** $\ln$ défait $\exp$, $\arcsin$ défait $\sin$ (sur $[-\frac\pi2, \frac\pi2]$), $\arctan$ défait $\tan$. Pour résoudre une équation, on applique la réciproque des deux côtés.

> [!piege] Écrire $\arcsin(\sin x) = x$ pour tout $x$. C'est vrai seulement si $x \in [-\frac\pi2, \frac\pi2]$.

À la fin, tu connais les dérivées, les domaines et les formules des fonctions des sujets.

## Idée 1 · Logarithme, exponentielle, puissances

| Fonction | Domaine | Dérivée | À retenir |
|---|---|---|---|
| $\ln x$ | $]0, +\infty[$ | $\frac1x$ | $\ln(ab) = \ln a + \ln b$ |
| $e^x$ | $\mathbb R$ | $e^x$ | $e^x > 0$ |
| $x^\alpha = e^{\alpha\ln x}$ | $]0, +\infty[$ | $\alpha x^{\alpha - 1}$ | $a^b = e^{b\ln a}$ |
| $\log_b x$ | $]0, +\infty[$ | $\frac{1}{x\ln b}$ | $\log_2$ : logarithme binaire |

```etapes Devoir, ex. 6 : résoudre
$\ln(x^2 - 1) - \ln(x - 1) - \ln 4 = 0$ :: domaine $x > 1$ ; $\ln\frac{x^2-1}{x-1} = \ln(x+1) = \ln 4$, donc $x = 3$.
$e^{2x} - 5e^x + 6 = 0$ :: on pose $X = e^x > 0$ : $X^2 - 5X + 6 = 0$, $X = 2$ ou $3$, donc $x = \ln 2$ ou $x = \ln 3$.
```

## Idée 2 · Trigonométrie et réciproques

$\tan' = 1 + \tan^2 = \frac{1}{\cos^2}$.

| Réciproque | Définie sur | Valeurs dans | Dérivée |
|---|---|---|---|
| $\arcsin$ | $[-1, 1]$ | $[-\frac\pi2, \frac\pi2]$ | $\frac{1}{\sqrt{1 - x^2}}$ sur $]-1, 1[$ |
| $\arccos$ | $[-1, 1]$ | $[0, \pi]$ | $\frac{-1}{\sqrt{1 - x^2}}$ sur $]-1, 1[$ |
| $\arctan$ | $\mathbb R$ | $]-\frac\pi2, \frac\pi2[$ | $\frac{1}{1 + x^2}$ |

```html
<svg viewBox="0 0 260 160" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Courbe de arctan : croissante, comprise entre deux asymptotes horizontales -pi/2 et pi/2">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<line x1="10" y1="80" x2="250" y2="80" stroke="currentColor"/><line x1="130" y1="150" x2="130" y2="10" stroke="currentColor"/>
<line x1="10" y1="30" x2="250" y2="30" stroke="currentColor" stroke-dasharray="4 3"/><text x="200" y="25">π/2</text>
<line x1="10" y1="130" x2="250" y2="130" stroke="currentColor" stroke-dasharray="4 3"/><text x="20" y="146">−π/2</text>
<path d="M10 126 C 90 120, 110 110, 130 80 S 170 40, 250 34" stroke="#D9824F" stroke-width="3" fill="none"/>
<text x="150" y="70" fill="#D9824F">arctan</text>
</g></svg>
```

> [!retenir] Pour simplifier $\arcsin(u(x))$ ou $\arctan(u(x))$ : on **dérive**, on reconnaît une dérivée connue, puis on fixe la constante avec une valeur particulière.

## Idée 3 · Fonctions hyperboliques

$\mathrm{ch}\,x = \frac{e^x + e^{-x}}{2}$ (paire), $\mathrm{sh}\,x = \frac{e^x - e^{-x}}{2}$ (impaire), $\mathrm{th} = \frac{\mathrm{sh}}{\mathrm{ch}}$.

- $\mathrm{ch}^2 x - \mathrm{sh}^2 x = 1$ ;
- $\mathrm{ch}' = \mathrm{sh}$, $\mathrm{sh}' = \mathrm{ch}$ ;
- $\mathrm{ch}(x + y) = \mathrm{ch}\,x\,\mathrm{ch}\,y + \mathrm{sh}\,x\,\mathrm{sh}\,y$, $\mathrm{sh}(x + y) = \mathrm{sh}\,x\,\mathrm{ch}\,y + \mathrm{ch}\,x\,\mathrm{sh}\,y$.

> [!astuce] Règle de passage (feuille « fsinus ») : une formule de trigonométrie devient hyperbolique en remplaçant $\cos$ par $\mathrm{ch}$ et $\sin$ par $i\,\mathrm{sh}$ ; d'où le changement de signe devant $\mathrm{sh}^2$.

```etapes Devoir ex. 7 et CC 2024-2025 ex. 3 : résoudre $\mathrm{ch}\,x = 2$
Poser $X = e^x$ :: $\frac{X + X^{-1}}{2} = 2$ donne $X^2 - 4X + 1 = 0$.
Racines :: $X = 2 \pm \sqrt3$, toutes deux positives.
Solutions :: $x = \ln(2 + \sqrt3)$ ou $x = \ln(2 - \sqrt3) = -\ln(2 + \sqrt3)$ (logique : $\mathrm{ch}$ est paire).
```

## Ce qui tombe à l'examen

> [!prof] Les cinq sujets fournis (CC et examens 2022-2023 à 2024-2025, 1 h 30, documents interdits) suivent un schéma stable : une étude de fonction avec $f(x) = x$ et le TVI, une suite récurrente contrôlée par l'inégalité des accroissements finis, un développement limité utilisé pour une limite ou une dérivée en 0, et une fonction réciproque ou hyperbolique. Les fonctions réciproques et hyperboliques arrivent en fin de sujet : simplifier $\arcsin\frac{2x}{1+x^2}$, ou résoudre $\mathrm{ch}(x) = 2$.

```etapes
Domaine :: écrire où l'expression est définie et dérivable
Dériver :: calculer la dérivée et la simplifier
Reconnaître :: une dérivée connue (par exemple $\frac{2}{1+x^2}$, celle de $2\arctan x$)
Constante :: la fixer en évaluant en un point simple, souvent $x = 0$
```

> [!astuce] Pour $\mathrm{ch}(x) = a$, pose $X = e^x$ : l'équation devient $X^2 - 2aX + 1 = 0$, un simple second degré. Tu trouves $x = \pm\ln(a + \sqrt{a^2 - 1})$.

> [!attention] Ce qui coûte des points : écrire $\arcsin(\sin x) = x$ hors de $[-\frac\pi2, \frac\pi2]$, et dériver $\arcsin(u)$ sans vérifier que $|u| < 1$.

## S'exercer

```exercice Exercices types
? $\arctan(1)$ vaut $\frac{\pi}{k}$. Que vaut $k$ ?
reponse: 4
= $\tan\frac\pi4 = 1$.

? Solution positive de $\mathrm{ch}\,x = 2$ (à 0,01 près) ?
reponse: 1.32 ~0.01
= $\ln(2 + \sqrt3) \approx 1{,}317$.

? $\mathrm{ch}^2(5) - \mathrm{sh}^2(5)$ ?
reponse: 1
= Identité fondamentale.

? Solution de $\ln(x+1) = \ln 4$ ?
reponse: 3
= $x + 1 = 4$.
```

## Flashcards

```cartes
$\arcsin'(x)$ :: $\frac{1}{\sqrt{1-x^2}}$ sur $]-1, 1[$.
$\arctan'(x)$ :: $\frac{1}{1+x^2}$.
Valeurs de $\arccos$ :: dans $[0, \pi]$.
$\mathrm{ch}\,x$ :: $\frac{e^x + e^{-x}}{2}$, paire.
$\mathrm{ch}^2 - \mathrm{sh}^2$ :: $1$.
$a^b$ :: $e^{b\ln a}$ ($a > 0$).
$\mathrm{ch}(x+y)$ :: $\mathrm{ch}x\,\mathrm{ch}y + \mathrm{sh}x\,\mathrm{sh}y$.
```

## QCM du chapitre

```qcm
? $\arcsin(\sin x) = x$ est vrai…
- pour tout réel $x$
+ pour $x \in [-\frac\pi2, \frac\pi2]$
- pour $x \in [0, \pi]$
= C'est l'intervalle des valeurs de $\arcsin$.

? La dérivée de $\arctan$ est…
+ $\frac{1}{1+x^2}$
- $1 + x^2$
- $\frac{1}{\sqrt{1-x^2}}$
= Formule du cours.

? $\mathrm{sh}$ est…
- paire
+ impaire
- ni paire ni impaire
= $\mathrm{sh}(-x) = -\mathrm{sh}\,x$.

? $\mathrm{ch}^2x - \mathrm{sh}^2x$ vaut…
- $\mathrm{ch}(2x)$
+ $1$
- $0$
= Identité fondamentale.

? $(\mathrm{ch})'$ vaut…
+ $\mathrm{sh}$
- $-\mathrm{sh}$
- $\mathrm{ch}$
= Pas de signe moins, contrairement au cosinus.

? Domaine de $\ln(x - 1)$ ?
- $\mathbb R$
+ $]1, +\infty[$
- $[1, +\infty[$
= $x - 1 > 0$.

? $e^{2x} - 5e^x + 6 = 0$ a pour solutions…
- $2$ et $3$
+ $\ln 2$ et $\ln 3$
- $e^2$ et $e^3$
= $e^x = 2$ ou $3$.

? $\arccos$ prend ses valeurs dans…
- $[-\frac\pi2, \frac\pi2]$
+ $[0, \pi]$
- $\mathbb R$
= Intervalle où $\cos$ est bijective.

? $2^x$ s'écrit…
+ $e^{x\ln 2}$
- $e^{2\ln x}$
- $x^2$
= $a^b = e^{b \ln a}$.

? Pour simplifier $\arcsin\frac{2x}{1+x^2}$, la méthode des sujets est…
- de remplacer $x$ par 0 puis de généraliser
+ de dériver puis de reconnaître une dérivée connue
- de développer en série entière autour de 0
= Puis on fixe la constante.
```
