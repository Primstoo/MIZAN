---
id: suites
titre: Suites · monotonie, limites, suites adjacentes, suites récurrentes et point fixe
seance: Diapos « Suites (partie 1) » · examens 2022-2023 et 2023-2024
importance: 5
---

## Avant de commencer

Il faut savoir que $\frac1n \to 0$ et que $q^n \to 0$ si $|q| < 1$.

```exercice Vérifie ton prérequis
? Limite de $\left(\frac12\right)^n$ quand $n \to +\infty$ ?
reponse: 0
= $|q| < 1$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « l'écart est divisé à chaque pas ».** Pour une suite $u_{n+1} = f(u_n)$, on ne cherche pas $u_n$ : on montre que la distance au point fixe $|u_n - \alpha|$ est multipliée par $k < 1$ à chaque étape.

> [!piege] Oublier de montrer que $u_n$ **reste dans l'intervalle** $I$ où $|f'| \le k$. Sans cette étape (souvent la question (a)), l'inégalité ne s'applique pas.

À la fin, tu sais étudier la monotonie, prouver que deux suites sont adjacentes et traiter le schéma « point fixe » des examens.

## Idée 1 · Monotonie et bornes

- $(u_n)$ **croissante** si $u_{n+1} - u_n \ge 0$ ; pour une suite positive on peut comparer $\frac{u_{n+1}}{u_n}$ à 1.
- **Théorème** : une suite croissante et majorée converge ; décroissante et minorée converge.

## Idée 2 · Suites adjacentes

$(a_n)$ croissante, $(b_n)$ décroissante et $b_n - a_n \to 0$ : elles convergent vers **la même limite**.

```etapes CC 2024-2025, ex. 2 : $a_n = \sum_{k=1}^{n}\frac{1}{k^2}$, $b_n = a_n + \frac1n$
$a_n$ croissante :: $a_{n+1} - a_n = \frac{1}{(n+1)^2} > 0$.
$b_n$ décroissante :: $b_{n+1} - b_n = \frac{1}{(n+1)^2} + \frac{1}{n+1} - \frac1n = \frac{-1}{n(n+1)^2} < 0$.
Écart :: $b_n - a_n = \frac1n \to 0$.
Conclusion :: $(a_n)$ et $(b_n)$ sont adjacentes et ont la même limite (c'est $\frac{\pi^2}{6}$, hors programme).
```

## Idée 3 · Télescopage et critère de Cauchy

$\frac{1}{p(p+1)} = \frac1p - \frac{1}{p+1}$, donc $u_n = \sum_{p=1}^{n}\frac{1}{p(p+1)} = 1 - \frac{1}{n+1} \to 1$ (examen 2022-2023, ex. 3).

Pour $v_n = \sum_{p=1}^{n}\frac{\sin(p\theta)}{p(p+1)}$ : $|v_m - v_n| \le \sum_{p=n+1}^{m}\frac{1}{p(p+1)} = u_m - u_n$. Comme $(u_n)$ converge, elle est de Cauchy, donc $(v_n)$ aussi : $(v_n)$ converge.

## Idée 4 · Suite récurrente $u_{n+1} = f(u_n)$

```flux Schéma des examens 2022-2023 et 2023-2024
f(α) = α a une unique solution (TVI) -> uₙ ∈ I pour tout n (récurrence) -> |f'| ≤ k sur I -> |uₙ₊₁ − α| ≤ k|uₙ − α| -> |uₙ − α| ≤ kⁿ|u₀ − α| → 0
```

```etapes Examen 2022-2023 : $f(x) = 1 + \frac1x$, $u_0 = \frac32$, $I = [\frac32, 2]$
Point fixe :: $1 + \frac1x = x \iff x^2 - x - 1 = 0$ : $\alpha = \frac{1 + \sqrt5}{2} \approx 1{,}618 \in I$.
Stabilité :: $f$ décroît, $f(\frac32) = \frac53$ et $f(2) = \frac32$ : $f(I) \subset I$, donc par récurrence $u_n \in I$.
Contraction :: $|f'(x)| = \frac{1}{x^2} \le \frac49$ sur $I$, donc $|u_{n+1} - \alpha| = |f(u_n) - f(\alpha)| \le \frac49|u_n - \alpha|$.
Conclure :: $|u_n - \alpha| \le \left(\frac49\right)^n|u_0 - \alpha| \to 0$, donc $u_n \to \alpha$.
```

```html
<svg viewBox="0 0 240 170" style="width:100%;max-width:300px;display:block;margin:10px auto" role="img" aria-label="Escalier en toile d'araignée : les termes de la suite tournent autour du point fixe à l'intersection de la courbe et de la droite y = x">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<line x1="20" y1="150" x2="230" y2="150" stroke="currentColor"/><line x1="20" y1="160" x2="20" y2="10" stroke="currentColor"/>
<line x1="20" y1="150" x2="170" y2="0" stroke="currentColor" stroke-dasharray="4 3"/><text x="160" y="14">y = x</text>
<path d="M40 30 C 80 70, 140 100, 225 120" stroke="currentColor" stroke-width="2" fill="none"/>
<path d="M60 150 L60 48 L102 48 L102 86 L84 86 L84 66 L92 66" stroke="#D9824F" stroke-width="2" fill="none"/>
<circle cx="90" cy="72" r="4" fill="#D9824F"/><text x="96" y="74">α</text>
</g></svg>
```

> [!retenir] Les trois questions (a), (b), (c) sont toujours : $u_n \in I$ ; $|u_{n+1} - \alpha| \le k|u_n - \alpha|$ ; donc $u_n \to \alpha$.

## Ce qui tombe à l'examen

> [!prof] Les cinq sujets fournis (CC et examens 2022-2023 à 2024-2025, 1 h 30, documents interdits) suivent un schéma stable : une étude de fonction avec $f(x) = x$ et le TVI, une suite récurrente contrôlée par l'inégalité des accroissements finis, un développement limité utilisé pour une limite ou une dérivée en 0, et une fonction réciproque ou hyperbolique. Exercice type : $u_{n+1} = f(u_n)$, montrer que $|u_{n+1} - \alpha| \le k|u_n - \alpha|$, puis $|u_n - \alpha| \le k^n|u_0 - \alpha|$, et conclure.

```etapes
Stabilité :: montrer par récurrence que $u_n$ reste dans $I$
Majorer f' :: $|f'(x)| \le k < 1$ sur $I$
IAF :: $|f(u_n) - f(\alpha)| \le k|u_n - \alpha|$, avec $f(\alpha) = \alpha$
Itérer :: $|u_n - \alpha| \le k^n|u_0 - \alpha| \to 0$, donc $u_n \to \alpha$
```

> [!astuce] Les questions s'enchaînent : chaque résultat sert à la suivante. Même si tu bloques sur une étape, admets-la et continue, la fin de l'exercice reste notée.

> [!attention] Ce qui coûte des points : oublier de montrer que $u_n$ reste dans $I$, et écrire $|u_n - \alpha| \le k^n$ sans le facteur $|u_0 - \alpha|$.

## S'exercer

```exercice Exercices types
? $u_n = \sum_{p=1}^{n}\frac{1}{p(p+1)}$ : valeur de $u_9$ ?
reponse: 0.9
= $1 - \frac{1}{10}$.

? Point fixe positif de $f(x) = 1 + \frac1x$ (à 0,001 près) ?
reponse: 1.618 ~0.001
= $\frac{1 + \sqrt5}{2}$.

? $|u_0 - \alpha| = 1$ et $k = \frac12$. Majorant de $|u_3 - \alpha|$ ?
reponse: 0.125
= $\left(\frac12\right)^3$.

? $b_n = a_n + \frac1n$ : que vaut $b_n - a_n$ pour $n = 4$ ?
reponse: 0.25
= $\frac14$.
```

## Flashcards

```cartes
Suite croissante majorée :: converge.
Suites adjacentes :: une croissante, une décroissante, différence → 0 ; même limite.
Télescopage :: $\frac{1}{p(p+1)} = \frac1p - \frac1{p+1}$.
Schéma point fixe :: $u_n \in I$, $|f'| \le k < 1$, $|u_{n+1} - \alpha| \le k|u_n - \alpha|$.
$|u_n - \alpha| \le k^n|u_0 - \alpha|$ :: tend vers 0 si $k < 1$.
Suite de Cauchy (réelle) :: converge.
```

## QCM du chapitre

```qcm
? Une suite décroissante et minorée…
+ converge
- diverge
- est constante
= Théorème de la limite monotone.

? $a_n$ croissante, $b_n$ décroissante, $b_n - a_n \to 0$ :
- elles divergent
+ elles ont la même limite
- $a_n = b_n$
= Définition des suites adjacentes.

? $\frac{1}{p(p+1)}$ vaut…
+ $\frac1p - \frac1{p+1}$
- $\frac1p + \frac1{p+1}$
- $\frac{1}{p^2}$
= Décomposition qui télescope.

? Si $|u_{n+1} - \alpha| \le k|u_n - \alpha|$ avec $k < 1$…
- $u_n$ diverge
+ $u_n \to \alpha$
- $u_n = \alpha$
= $k^n \to 0$.

? La question « montrer que $u_n \in I$ » se fait par…
- calcul direct
+ récurrence
- l'absurde
= On utilise $f(I) \subset I$.

? Dans l'examen 2022-2023, $k$ vaut…
- $1$
+ $\frac49$
- $2$
= $\max \frac1{x^2}$ sur $[\frac32, 2]$.

? $\left|\sum \frac{\sin(p\theta)}{p(p+1)}\right|$ se majore grâce à…
+ $|\sin| \le 1$
- $\sin \ge 0$
- $\sin(p\theta) = p\sin\theta$
= Puis télescopage.

? Le nombre d'or $\frac{1 + \sqrt5}2$ est la solution de…
- $x^2 + x - 1 = 0$
+ $x^2 - x - 1 = 0$
- $x^2 = 2$
= $1 + \frac1x = x$.

? $b_{n+1} - b_n = \frac{-1}{n(n+1)^2}$ prouve que $(b_n)$ est…
- croissante
+ décroissante
- constante
= Différence négative.

? Pour montrer que l'équation $f(x) = x$ a une unique solution, on étudie…
+ $g(x) = f(x) - x$ (TVI + monotonie)
- les zéros de $f'$ (points critiques)
- les solutions de $f(x) = 0$
= On se ramène à $g(x) = 0$.
```
