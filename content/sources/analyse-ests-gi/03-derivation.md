---
id: derivation
titre: Dérivation · Rolle, accroissements finis, variations, dérivées successives
seance: Diapos « Dérivation (partie 2) » · Devoir, exercices 1 à 4 et 8 à 10
importance: 5
---

## Avant de commencer

Il faut connaître $(uv)' = u'v + uv'$ et $(u \circ v)' = v' \times u' \circ v$.

```exercice Vérifie ton prérequis
? Dérivée de $e^{-x}$ en $x = 0$ ?
reponse: -1
= $(e^{-x})' = -e^{-x}$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « la pente moyenne est atteinte ».** Le théorème des accroissements finis dit qu'entre $a$ et $b$, il existe un point où la tangente est parallèle à la corde. C'est l'outil des inégalités et des suites récurrentes.

> [!piege] Conclure qu'une fonction est dérivable en un point de raccord sans vérifier **d'abord la continuité** en ce point.

À la fin, tu sais étudier la dérivabilité en un point, utiliser Rolle et les accroissements finis, et calculer des dérivées successives.

## Idée 1 · Dérivabilité en un point

$f$ est dérivable en $a$ si $\frac{f(x) - f(a)}{x - a}$ a une limite finie quand $x \to a$. À un point de raccord, on compare la dérivée à gauche et à droite.

```etapes Devoir, ex. 1 : $f(x) = \sqrt x$ sur $[0, 4]$, $ax^2 + bx + 3$ pour $x > 4$
Continuité en 4 :: $16a + 4b + 3 = \sqrt4 = 2$.
Dérivées égales :: à gauche $\frac{1}{2\sqrt4} = \frac14$ ; à droite $8a + b$. Donc $8a + b = \frac14$.
Résoudre :: $b = \frac14 - 8a$ dans la 1re équation : $16a + 1 - 32a + 3 = 2$, donc $a = \frac18$ et $b = -\frac34$.
```

## Idée 2 · Rolle et accroissements finis

- **Rolle** : $f$ continue sur $[a, b]$, dérivable sur $]a, b[$, $f(a) = f(b)$ ⇒ il existe $c \in ]a, b[$ avec $f'(c) = 0$.
- **TAF** : mêmes hypothèses sans $f(a) = f(b)$ ⇒ il existe $c \in ]a, b[$ avec $f(b) - f(a) = f'(c)(b - a)$.
- **Inégalité des AF** : si $|f'| \le k$ sur $I$, alors $|f(x) - f(y)| \le k|x - y|$.

```html
<svg viewBox="0 0 260 150" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Accroissements finis : la tangente en c est parallèle à la corde entre A et B">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<path d="M30 120 C 80 20, 170 20, 230 70" stroke="currentColor" stroke-width="2" fill="none"/>
<line x1="30" y1="120" x2="230" y2="70" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="60" y1="70" x2="220" y2="30" stroke="#D9824F" stroke-width="2.5"/>
<circle cx="138" cy="47" r="4" fill="#D9824F"/><text x="132" y="40" fill="#D9824F">c</text>
<text x="20" y="135">A</text><text x="232" y="85">B</text>
</g></svg>
```

```etapes CC 2024-2025, ex. 1 : $f(x) = e^{1/x}$
TAF sur $[x, x+1]$ :: il existe $c \in ]x, x+1[$ tel que $f(x+1) - f(x) = f'(c) = -\frac{1}{c^2}e^{1/c}$.
Encadrer :: $x < c < x + 1$, donc $x^2(f(x+1) - f(x)) = -\frac{x^2}{c^2}e^{1/c}$.
Limite :: $\frac{x^2}{c^2} \to 1$ et $e^{1/c} \to 1$, donc la limite vaut $-1$.
```

> [!prof] Sujet 2022-2023 : avec le TAF appliqué à $\ln$ sur $[x, x+1]$, on obtient $\frac{1}{x+1} < \ln(x+1) - \ln x < \frac1x$.

## Idée 3 · Dérivée et variations

$f' > 0$ sur un intervalle ⇒ $f$ strictement croissante. Pour le **signe de $f'$**, on étudie souvent $f''$.

```etapes CC 2023-2024 : $f(x) = x + 1 + xe^{-x}$ sur $[0, +\infty[$
$f'$ :: $1 + e^{-x} - xe^{-x} = 1 + (1 - x)e^{-x}$.
$f''$ :: $-e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}$ : $f'$ décroît sur $[0, 2]$, croît ensuite.
Minimum de $f'$ :: $f'(2) = 1 - e^{-2} > 0$, donc $f' > 0$ : $f$ est strictement croissante.
Limite :: $xe^{-x} \to 0$, donc $f(x) \to +\infty$.
```

## Idée 4 · Dérivées successives

$f^{(n)}$ est la dérivée $n$-ième ; $f$ est de classe $C^n$ si $f^{(n)}$ existe et est continue.

Devoir, ex. 10 : $f(x) = \cos 4x$ donne $f' = -4\sin4x$, $f'' = -16\cos 4x$, $f^{(3)} = 64\sin4x$, $f^{(4)} = 256\cos 4x$.

> [!attention] Devoir, ex. 3 : $g(x) = x^2\cos\frac1x$ prolongée par $g(0) = 0$ est **dérivable** sur $\mathbb R$ ($g'(0) = 0$) mais $g'(x) = 2x\cos\frac1x + \sin\frac1x$ n'a pas de limite en 0 : $g$ n'est pas $C^1$.

## Ce qui tombe à l'examen

> [!prof] Les cinq sujets fournis (CC et examens 2022-2023 à 2024-2025, 1 h 30, documents interdits) suivent un schéma stable : une étude de fonction avec $f(x) = x$ et le TVI, une suite récurrente contrôlée par l'inégalité des accroissements finis, un développement limité utilisé pour une limite ou une dérivée en 0, et une fonction réciproque ou hyperbolique. Le TAF tombe à chaque sujet, souvent pour encadrer : $\frac{1}{x+1} < \ln(x+1) - \ln x < \frac1x$ (sujet 2022-2023).

```etapes
Fonction et intervalle :: choisir $f$ et $[a, b]$
Hypothèses :: continue sur $[a, b]$, dérivable sur $]a, b[$
TAF :: $f(b) - f(a) = f'(c)(b - a)$ avec $a < c < b$
Encadrer :: borner $f'(c)$ grâce à $a < c < b$
```

> [!astuce] Pour un point de raccord, regarde d'abord la continuité : si $f$ n'est pas continue, elle n'est pas dérivable, et la question est réglée en une ligne.

> [!attention] Ce qui coûte des points : oublier les hypothèses du TAF, et confondre point critique et extremum.

## S'exercer

```exercice Exercices types
? Devoir ex. 1 : valeur de $a$ (à 0,001 près) ?
reponse: 0.125 ~0.001
= $a = \frac18$.

? Limite de $x^2\big(e^{1/(x+1)} - e^{1/x}\big)$ en $+\infty$ ?
reponse: -1
= Par le TAF.

? $f(x) = \cos 4x$ : valeur de $f^{(4)}(0)$ ?
reponse: 256
= $4^4\cos 0$.

? $f(x) = x + 1 + xe^{-x}$ : en quel $x$ la dérivée $f'$ est-elle minimale ?
reponse: 2
= $f''(x) = (x - 2)e^{-x}$ change de signe en 2.
```

## Flashcards

```cartes
Rolle :: $f(a) = f(b)$ ⇒ $\exists c \in ]a,b[$, $f'(c) = 0$.
TAF :: $f(b) - f(a) = f'(c)(b - a)$, $c \in ]a, b[$.
Inégalité des AF :: $|f'| \le k$ ⇒ $|f(x) - f(y)| \le k|x - y|$.
Dérivable en un raccord :: continuité + dérivées à gauche et à droite égales.
Classe $C^n$ :: $f^{(n)}$ existe et est continue.
Signe de $f'$ difficile :: étudier $f''$ et le minimum de $f'$.
```

## QCM du chapitre

```qcm
? Le TAF exige que $f$ soit…
+ continue sur $[a,b]$ et dérivable sur $]a,b[$
- dérivable sur $[a,b]$ et nulle aux bornes
- continue et croissante sur $[a,b]$
= Hypothèses du théorème.

? Rolle donne un point où…
- $f(c) = 0$
+ $f'(c) = 0$
- $f''(c) = 0$
= Tangente horizontale.

? $|f'(x)| \le \frac12$ sur $I$ donne…
+ $|f(x) - f(y)| \le \frac12|x - y|$
- $|f(x)| \le \frac12$
- $f$ décroissante
= Inégalité des accroissements finis.

? Avant d'étudier la dérivabilité en un raccord, on vérifie…
- la parité
+ la continuité
- la périodicité
= Dérivable ⇒ continue.

? $(x - 2)e^{-x}$ est négatif pour…
+ $x < 2$
- $x > 2$
- tout $x$
= $e^{-x} > 0$.

? $g(x) = x^2\cos\frac1x$, $g(0)=0$ est…
- non dérivable en 0
+ dérivable en 0 mais pas $C^1$
- de classe $C^1$
= $g'$ n'a pas de limite en 0.

? $f' > 0$ sur un intervalle implique…
+ $f$ strictement croissante
- $f$ positive
- $f$ convexe
= Lien dérivée-variations.

? Dérivée de $\cos 4x$…
- $4\sin 4x$
+ $-4\sin 4x$
- $-\sin 4x$
= Composée : $4 \times (-\sin 4x)$.

? Si $f'(c) = 0$, alors $c$ est…
- un extremum, dès que $f$ est dérivable
+ un point critique, pas toujours un extremum
- un point d'inflexion de la courbe
= Exemple : $x^3$ en 0.

? Le TAF sur $\ln$ entre $x$ et $x+1$ donne…
+ $\frac{1}{x+1} < \ln(x+1) - \ln x < \frac1x$
- $\ln(x+1) - \ln x = \frac1x$ exactement
- $\frac1x < \ln(x+1) - \ln x < \frac{1}{x+1}$
= $\ln'(c) = \frac1c$ avec $x < c < x+1$.
```
