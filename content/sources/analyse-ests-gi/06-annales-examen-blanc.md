---
id: annales-analyse-gi
titre: Contrôles et examens 2022-2025 corrigés · examen blanc
seance: CC et examens d'analyse 2022-2023, 2023-2024, CC 2024-2025
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 5.

```exercice Vérifie ton prérequis
? Dans une intégration par parties $\int_a^b u'v = [uv]_a^b - \int_a^b uv'$, si $v = \ln(1 + t^2)$, que vaut $v'(1)$ ?
reponse: 1
= $v' = \frac{2t}{1 + t^2}$, donc $v'(1) = 1$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « trois blocs qui reviennent ».** Chaque sujet mélange : une étude de fonction avec $f(x) = x$ et une suite récurrente, un DL pour une limite ou une dérivée en 0, et un exercice court (intégrale, fonctions hyperboliques, réciproque, suites adjacentes).

> [!piege] Recalculer ce que l'énoncé donne. Si on te dit « montrer que $f(x) = \frac12x^2 - \frac56x^3 + o(x^3)$ », la suite (parité, $f^{(3)}(0)$, limite) se fait **à partir de cette formule**.

À la fin, tu as fait les sujets d'analyse fournis, au format du jour J : 1 h 30.

## Idée 1 · Les sujets fournis

| Sujet | Contenu |
|---|---|
| CC 2022-2023 | $g(x) = -\frac1x + \ln\frac{1+x}{1-x}$ ; $f(x) = (x^2 - 1)\ln\frac{1+x}{1-x}$, $f' = 2xg$ |
| Examen 2022-2023 | $f(x) = 1 + \frac1x$, point fixe ; DL de $\cos(\arctan x)$ ; suites télescopique et de Cauchy |
| Autre sujet 2022-2023 | TAF : $\frac1{x+1} < \ln(x+1) - \ln x < \frac1x$ ; Rolle : $f'$ s'annule sur $]0, 1[$ |
| CC 2023-2024 | $f(x) = x + 1 + xe^{-x}$, $f(x) = 2$, $h(x) = \frac{e^x}{e^x + 1}$ |
| Examen 2023-2024 | $f(x) = \frac{e^x}{e^x + x}$, point fixe ; DL de $\frac1{1+x} - e^{-x}$ ; $\int_0^1\ln(1+t^2)\,dt$ |
| CC 2024-2025 | TAF sur $e^{1/x}$ ; suites adjacentes ; $\mathrm{ch}$, $\mathrm{sh}$, $\mathrm{th}$ ; $\arcsin\frac{2x}{1+x^2}$ |

## Idée 2 · Corrigés courts

```etapes CC 2022-2023 : $g(x) = -\frac1x + \ln\frac{1+x}{1-x}$ sur $]0, 1[$
Dérivée :: $g'(x) = \frac1{x^2} + \frac{2}{1 - x^2} = \frac{1 + x^2}{x^2(1 - x^2)} > 0$.
Limites :: $g \to -\infty$ en $0^+$ et $g \to +\infty$ en $1^-$.
Unique zéro :: $g$ continue et strictement croissante : un unique $\alpha \in ]0, 1[$ avec $g(\alpha) = 0$.
Lien avec $f$ :: $f'(x) = 2x\ln\frac{1+x}{1-x} - 2 = 2x\,g(x)$, donc $f'$ a le signe de $g$.
```

```etapes CC 2023-2024, partie B : $h(x) = \frac{e^x}{e^x + 1}$ sur $[0, 1]$
Équivalence :: $f(x) = 2 \iff x(1 + e^{-x}) = 1 \iff x = \frac{1}{1 + e^{-x}} = h(x)$.
$h'$ :: $h'(x) = \frac{e^x}{(e^x + 1)^2} > 0$ : $h$ croît de $h(0) = \frac12$ à $h(1) = \frac{e}{e+1} \approx 0{,}73$, donc $h([0,1]) \subset [0, 1]$.
$h''$ :: $h''(x) = \frac{e^x(1 - e^x)}{(e^x + 1)^3} \le 0$ : $h'$ décroît, donc $0 \le h'(x) \le h'(0) = \frac14$.
Suite :: $|u_{n+1} - \alpha| \le \frac14|u_n - \alpha|$ et $\alpha \approx 0{,}659$.
```

```etapes Examen 2023-2024, ex. 3 : $I = \int_0^1\ln(1 + t^2)\,dt$
Décomposer :: $\frac{t^2}{t^2 + 1} = 1 - \frac{1}{t^2 + 1}$ ($a = 1$, $b = -1$).
Par parties :: $u' = 1$, $v = \ln(1 + t^2)$ : $I = [t\ln(1 + t^2)]_0^1 - \int_0^1\frac{2t^2}{1 + t^2}dt$.
Calcul :: $I = \ln 2 - 2\left(1 - \frac\pi4\right) = \ln 2 - 2 + \frac\pi2 \approx 0{,}264$.
```

```etapes CC 2024-2025, ex. 4 : $f(x) = \arcsin\frac{2x}{1 + x^2}$
Domaine :: $\left|\frac{2x}{1+x^2}\right| \le 1$ toujours (car $(1 - |x|)^2 \ge 0$) : $D_f = \mathbb R$ ; $D_{f'} = \mathbb R \setminus\{-1, 1\}$.
Dérivée :: $f'(x) = \frac{2}{1 + x^2}$ si $|x| < 1$, et $-\frac{2}{1 + x^2}$ si $|x| > 1$.
Simplification :: $f(x) = 2\arctan x$ sur $[-1, 1]$ ; $\pi - 2\arctan x$ pour $x > 1$ ; $-\pi - 2\arctan x$ pour $x < -1$.
```

Examen 2023-2024, ex. 1 : $f(x) = \frac{e^x}{e^x + x}$ a pour point fixe $\alpha \approx 0{,}739$ dans $[\frac12, 1]$, et $f'(x) = \frac{e^x(x - 1)}{(e^x + x)^2} \le 0$ sur cet intervalle.

## Ce qui tombe à l'examen

> [!prof] Les cinq sujets fournis (CC et examens 2022-2023 à 2024-2025, 1 h 30, documents interdits) suivent un schéma stable : une étude de fonction avec $f(x) = x$ et le TVI, une suite récurrente contrôlée par l'inégalité des accroissements finis, un développement limité utilisé pour une limite ou une dérivée en 0, et une fonction réciproque ou hyperbolique. Refais l'examen blanc en 1 h 30, sans documents, puis compare ta rédaction aux corrigés courts.

```etapes
Lire :: repérer les quatre blocs (fonction, suite, DL, réciproque)
Ordre :: commencer par le DL, le plus mécanique
Enchaîner :: dans l'exercice de suite, admettre une question ratée pour faire les suivantes
Relire :: les hypothèses des théorèmes cités
```

> [!astuce] Les sujets se ressemblent d'une année à l'autre : refais les cinq corrigés, puis l'examen blanc. Tu reconnaîtras chaque question du vrai sujet.

> [!attention] Ce qui coûte des points : recalculer ce que l'énoncé donne au lieu de l'utiliser, et l'unicité justifiée par le TVI seul.

## S'exercer

```exercice Examen blanc (1 h 30)
? Ex. 1. Point fixe de $f(x) = \frac{e^x}{e^x+x}$ (à 0,01 près) ?
reponse: 0.74 ~0.01
= $\alpha \approx 0{,}739$.

? Ex. 1 (suite). Valeur de $h'(0)$ pour $h(x) = \frac{e^x}{e^x+1}$ ?
reponse: 0.25
= $\frac{1}{(1+1)^2}$.

? Ex. 2. $f(x) = \frac1{1+x} - e^{-x}$ : valeur de $f^{(3)}(0)$ ?
reponse: -5
= $3!\times(-\frac56)$.

? Ex. 2 (suite). $\lim_{x\to0}\frac{2f(x) - x^2}{x^3}$ (à 0,01 près) ?
reponse: -1.67 ~0.01
= $-\frac53$.

? Ex. 3. $I = \int_0^1 \ln(1+t^2)\,dt$ (à 0,01 près) ?
reponse: 0.26 ~0.01
= $\ln 2 - 2 + \frac\pi2$.

? Ex. 4. $f(x) = \arcsin\frac{2x}{1+x^2}$ : valeur de $f'(0)$ ?
reponse: 2
= $\frac{2}{1 + 0}$.
```

## Flashcards

```cartes
Schéma « fonction + suite » :: TVI pour α, $u_n \in I$, $|f'| \le k$, convergence.
$\int_0^1\ln(1+t^2)dt$ :: $\ln2 - 2 + \frac\pi2$.
$\arcsin\frac{2x}{1+x^2}$ sur $[-1,1]$ :: $2\arctan x$.
$h(x) = \frac{e^x}{e^x+1}$ :: $0 \le h' \le \frac14$ sur $[0,1]$.
Lien $f' = 2xg$ (CC 2022-2023) :: le signe de $f'$ est celui de $g$ sur $]0,1[$.
Format des sujets :: 1 h 30, 3 ou 4 exercices, sans document.
```

## QCM du chapitre

```qcm
? $g'(x) = \frac{1+x^2}{x^2(1-x^2)}$ sur $]0,1[$ est…
+ strictement positive
- négative
- nulle en $\frac12$
= Tous les facteurs sont positifs.

? $f(x) = 2 \iff x = h(x)$ : on a divisé par…
- $x$
+ $1 + e^{-x}$
- $e^x$
= $x(1 + e^{-x}) = 1$.

? $\frac{t^2}{t^2+1}$ vaut…
+ $1 - \frac{1}{t^2+1}$
- $1 + \frac{1}{t^2+1}$
- $t^2 - 1$
= $a = 1$, $b = -1$.

? Dans $\int_0^1 \ln(1+t^2)dt$ par parties, on choisit…
- $u' = \ln(1+t^2)$
+ $u' = 1$ et $v = \ln(1+t^2)$
- $u = t^2$
= On dérive le logarithme.

? $f(x) = \frac12x^2 - \frac56x^3 + o(x^3)$ : $f$ est…
- paire
- impaire
+ ni paire ni impaire
= Termes de degrés 2 et 3.

? $\arcsin\frac{2x}{1+x^2}$ est dérivable sur…
- $\mathbb R$
+ $\mathbb R\setminus\{-1, 1\}$
- $]-1, 1[$ seulement
= Aux points $\pm1$, l'argument vaut $\pm1$.

? Le TAF sur $e^{1/x}$ entre $x$ et $x+1$ fait apparaître…
+ $-\frac{1}{c^2}e^{1/c}$
- $e^{1/c}$
- $\frac1c$
= Dérivée de $e^{1/x}$.

? Dans les sujets, l'unicité de α vient…
- du TVI seul, appliqué sur $[a, b]$
+ du TVI et de la stricte monotonie
- du DL de $f$ au voisinage de α
= Phrase type.

? $f'(x) = \frac{e^x(x-1)}{(e^x+x)^2}$ sur $[\frac12, 1]$ est…
- positive
+ négative ou nulle
- de signe variable
= $x - 1 \le 0$.

? Que faire si on bloque à une question « montrer que » ?
+ admettre le résultat et continuer
- s'arrêter
- passer tout l'exercice
= Les questions suivantes utilisent le résultat donné.
```
