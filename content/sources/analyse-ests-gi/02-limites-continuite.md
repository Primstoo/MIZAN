---
id: limites-continuite
titre: Limites et continuité · formes indéterminées, prolongement, valeurs intermédiaires
seance: Diapos « Limites et continuité » · Devoir, exercices 3 et 4
importance: 5
---

## Avant de commencer

Il faut savoir que $\frac1x \to 0$ quand $x \to +\infty$ et que $e^x$ l'emporte sur toute puissance.

```exercice Vérifie ton prérequis
? Limite de $\frac{3x + 1}{x}$ quand $x \to +\infty$ ?
reponse: 3
= $3 + \frac1x \to 3$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « qui domine ? ».** Devant une forme indéterminée, on factorise par le terme le plus fort ($e^x$ avant $x^n$, avant $\ln x$) ou on utilise une limite de référence.

> [!piege] Utiliser le théorème des valeurs intermédiaires pour l'**unicité**. Le TVI donne l'existence ; l'unicité vient de la **stricte monotonie**.

À la fin, tu sais lever une forme indéterminée, prolonger par continuité et prouver qu'une équation a une unique solution.

## Idée 1 · Limites et formes indéterminées

Les quatre formes indéterminées : $\infty - \infty$, $0 \times \infty$, $\frac00$, $\frac\infty\infty$ (plus $1^\infty$, $0^0$, $\infty^0$).

| Limite de référence | Valeur |
|---|---|
| $\frac{\sin x}{x}$ en 0 | 1 |
| $\frac{\ln(1 + x)}{x}$ en 0 | 1 |
| $\frac{e^x - 1}{x}$ en 0 | 1 |
| $\frac{e^x}{x^n}$ en $+\infty$ | $+\infty$ |
| $x^n\ln x$ en $0^+$ | 0 |

**Limite et inégalités** : si $|f(x) - \ell| \le g(x)$ et $g \to 0$, alors $f \to \ell$ (gendarmes).

## Idée 2 · Continuité et prolongement

$f$ est continue en $a$ si $\lim_{x\to a} f(x) = f(a)$. Si $f$ n'est pas définie en $a$ mais a une limite finie $\ell$, on la **prolonge** en posant $f(a) = \ell$.

```etapes Devoir, ex. 3 : $f(x) = x^2\cos\frac1x$
Encadrer :: $|x^2\cos\frac1x| \le x^2$.
Gendarmes :: $x^2 \to 0$, donc $f(x) \to 0$ en 0.
Prolonger :: $g(0) = 0$ et $g = f$ ailleurs : $g$ est continue sur $\mathbb R$.
```

## Idée 3 · Théorème des valeurs intermédiaires

Si $f$ est continue sur $[a, b]$ et $k$ est entre $f(a)$ et $f(b)$, il existe $c \in [a, b]$ avec $f(c) = k$. Si de plus $f$ est **strictement monotone**, ce $c$ est **unique**.

```html
<svg viewBox="0 0 260 150" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="TVI : une courbe continue croissante de f(a) à f(b) coupe la droite horizontale y = k en un unique point c">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<line x1="20" y1="130" x2="250" y2="130" stroke="currentColor"/><line x1="30" y1="140" x2="30" y2="10" stroke="currentColor"/>
<path d="M50 115 C 100 110, 150 60, 220 25" stroke="#D9824F" stroke-width="3" fill="none"/>
<line x1="30" y1="75" x2="240" y2="75" stroke="currentColor" stroke-dasharray="4 3"/><text x="10" y="79">k</text>
<line x1="138" y1="75" x2="138" y2="130" stroke="currentColor" stroke-dasharray="2 3"/><text x="134" y="145">c</text>
<text x="46" y="145">a</text><text x="216" y="145">b</text>
</g></svg>
```

```etapes CC 2023-2024 : $f(x) = 2$ a une unique solution $\alpha \in ]0, 1[$, avec $f(x) = x + 1 + xe^{-x}$
Continuité :: $f$ est continue sur $[0, +\infty[$ (somme et produit de fonctions continues).
Stricte monotonie :: $f'(x) = 1 + (1 - x)e^{-x} > 0$ (chapitre suivant).
Valeurs :: $f(0) = 1 < 2$ et $f(1) = 2 + e^{-1} > 2$.
Conclure :: par le TVI et la stricte croissance, il existe un unique $\alpha \in ]0, 1[$ tel que $f(\alpha) = 2$ ($\alpha \approx 0{,}659$).
```

> [!retenir] Phrase type : « $f$ est **continue** et **strictement croissante** sur $[a, b]$, $f(a) < k < f(b)$, donc il existe un **unique** $c$… ». Les trois éléments rapportent des points.

## Ce qui tombe à l'examen

> [!prof] Les cinq sujets fournis (CC et examens 2022-2023 à 2024-2025, 1 h 30, documents interdits) suivent un schéma stable : une étude de fonction avec $f(x) = x$ et le TVI, une suite récurrente contrôlée par l'inégalité des accroissements finis, un développement limité utilisé pour une limite ou une dérivée en 0, et une fonction réciproque ou hyperbolique. Question type : montrer que $f(x) = x$ a une unique solution $\alpha$ dans un intervalle, souvent la première question de l'étude de fonction.

```etapes
Poser :: $g(x) = f(x) - x$
Continuité :: $g$ est continue sur $[a, b]$
Signes :: $g(a)$ et $g(b)$ de signes contraires, donc existence (TVI)
Unicité :: $g$ strictement monotone sur $[a, b]$, donc solution unique
```

> [!astuce] Écris la phrase type : « $g$ est continue et strictement décroissante sur $[a, b]$, et $g(a)g(b) < 0$ : d'après le théorème de la bijection, l'équation $g(x) = 0$ a une unique solution $\alpha$. » Elle donne tous les points de la question.

> [!attention] Ce qui coûte des points : conclure à l'unicité avec le TVI seul, et traiter $\frac00$ ou $1^\infty$ comme des valeurs.

## S'exercer

```exercice Exercices types
? $\lim_{x\to0}\frac{\sin(3x)}{x}$ ?
reponse: 3
= $3\cdot\frac{\sin 3x}{3x} \to 3$.

? $\lim_{x\to0}\frac{e^{2x} - 1}{x}$ ?
reponse: 2
= $2\cdot\frac{e^{2x} - 1}{2x} \to 2$.

? Valeur du prolongement par continuité de $\frac{\ln(1+x)}{x}$ en 0 ?
reponse: 1
= Limite de référence.

? $f(x) = x^3 + x - 1$. $f(0) = -1$. Que vaut $f(1)$ ? (le TVI donne une racine entre 0 et 1)
reponse: 1
= $1 + 1 - 1 = 1$.
```

## Flashcards

```cartes
Formes indéterminées :: $\infty - \infty$, $0\times\infty$, $0/0$, $\infty/\infty$ (et $1^\infty$, $0^0$, $\infty^0$).
$\lim_{x\to0}\frac{\sin x}{x}$ :: 1.
Continuité en $a$ :: $\lim_{x\to a}f(x) = f(a)$.
Prolongement par continuité :: poser $f(a) = \lim_a f$ si cette limite est finie.
TVI :: $f$ continue sur $[a,b]$, $k$ entre $f(a)$ et $f(b)$ ⇒ $\exists c$, $f(c) = k$.
Unicité dans le TVI :: vient de la stricte monotonie.
Gendarmes :: $|f - \ell| \le g$ et $g \to 0$ ⇒ $f \to \ell$.
```

## QCM du chapitre

```qcm
? $\frac00$ est…
+ une forme indéterminée
- égal à 1, car $\frac aa = 1$
- égal à 0, car le numérateur est nul
= Il faut transformer l'expression.

? $\lim_{x\to+\infty}\frac{e^x}{x^5}$ vaut…
- 0
+ $+\infty$
- 1
= L'exponentielle domine.

? $\lim_{x\to0^+}x\ln x$ vaut…
+ 0
- $-\infty$
- 1
= Croissances comparées.

? L'unicité de la solution dans le TVI vient…
- de la continuité
+ de la stricte monotonie
- du signe de $f(a)$
= Une fonction strictement monotone ne prend qu'une fois chaque valeur.

? $x^2\cos\frac1x$ tend en 0 vers…
+ 0
- 1
- n'a pas de limite
= Gendarmes : $\le x^2$.

? $f$ continue sur $[0,1]$, $f(0) = -1$, $f(1) = 2$. Alors…
- $f$ s'annule exactement une fois
+ $f$ s'annule au moins une fois
- $f$ ne s'annule pas
= Sans monotonie, on n'a que l'existence.

? $\frac{\sin x}{x}$ se prolonge par continuité en 0 par…
- 0
+ 1
- impossible
= Limite de référence.

? $\lim_{x\to0}\frac{\ln(1+x)}{x}$ vaut…
- 0
+ 1
- $+\infty$
= Limite de référence.

? Une fonction continue sur un segment…
+ est bornée et atteint ses bornes
- est forcément monotone
- est dérivable
= Théorème des bornes atteintes.

? La forme $1^\infty$ est…
- égale à 1, car $1^n = 1$
+ indéterminée
- infinie, car l'exposant tend vers l'infini
= Exemple : $(1 + \frac1x)^x \to e$.
```
