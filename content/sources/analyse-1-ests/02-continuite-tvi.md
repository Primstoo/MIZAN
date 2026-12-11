---
id: continuite-tvi
titre: Continuité, prolongement, valeurs intermédiaires et bijection
seance: Chapitre 1 · 1.2.2 et 1.3 · TD 1 (exercices 2 à 5 et 11)
importance: 5
---

## Avant de commencer

Il faut savoir calculer une limite à gauche et à droite (chapitre 1).

```exercice Vérifie ton prérequis
? $\lim_{x \to 1} \frac{x^4 + x^2 + 2}{x^2 + 1}$ ?
reponse: 2
= $\frac{4}{2} = 2$, pas d'indétermination.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « sans lever le crayon ».** Une fonction est continue en $c$ si la courbe arrive en $c$ exactement au point $f(c)$, des deux côtés.

> [!piege] Étudier la continuité en un point **hors du domaine**. On ne peut parler de continuité en $c$ que si $f(c)$ existe ; sinon, on parle de **prolongement par continuité**.

À la fin, tu sais étudier une fonction par morceaux, prolonger par continuité, appliquer le théorème des valeurs intermédiaires et montrer qu'une fonction est bijective.

## Idée 1 · La définition

$f$ est continue en $c \in D_f$ si $\lim_{x \to c} f(x) = f(c)$.

```etapes Fonction par morceaux, au point de raccord $c$
Valeur :: calculer $f(c)$ avec la formule qui contient $c$.
Limite à gauche :: $\lim_{x \to c^-} f(x)$ avec la formule de gauche.
Limite à droite :: $\lim_{x \to c^+} f(x)$ avec la formule de droite.
Conclure :: continue si les trois sont égales.
```

**TD 1, ex. 2.2.** $f(x) = \frac{x^4 + x^2 + 2}{x^2 + 1}$ si $x \le 1$, $f(x) = 2x + \sqrt{x - 1}$ si $x > 1$. $f(1) = 2$, limite à droite $2 + 0 = 2$ : $f$ est continue en 1, donc sur $\mathbb R$.

## Idée 2 · Prolongement par continuité

Si $c \notin D_f$ mais $\lim_{x \to c} f(x) = L$ **finie**, on définit $\tilde f(c) = L$ : c'est le prolongement par continuité.

**TD 1, ex. 3.** $f(x) = \frac{\sqrt{1 + x^2} - \sqrt{1 - x^2}}{x} = \frac{2x}{\sqrt{1+x^2} + \sqrt{1-x^2}} \to 0$ : on prolonge avec $f(0) = 0$.

**TD 1, ex. 4.** $\frac{(\ln x)^2}{x - 1} = \ln x \cdot \frac{\ln x}{x - 1} \to 0 \times 1 = 0$ en 1. L'autre morceau tend aussi vers 0 : on prolonge avec $f(1) = 0$.

## Idée 3 · Théorème des valeurs intermédiaires (TVI)

> [!retenir] Si $f$ est **continue** sur $[a, b]$ et si $f(a)$ et $f(b)$ sont de signes contraires, l'équation $f(x) = 0$ a **au moins une** solution dans $]a, b[$. Si en plus $f$ est **strictement monotone**, la solution est **unique**.

```html
<svg viewBox="0 0 260 150" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Courbe continue qui passe de f(a) négatif à f(b) positif et coupe l'axe en c">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<line x1="10" y1="80" x2="250" y2="80" stroke="currentColor"/>
<path d="M40 125 C90 120, 110 60, 140 80 S200 30, 220 25" fill="none" stroke="#D9824F" stroke-width="3"/>
<circle cx="140" cy="80" r="4"/><text x="134" y="98">c</text>
<text x="20" y="130">f(a) &lt; 0</text><text x="200" y="18">f(b) &gt; 0</text>
</g></svg>
```

**TD 1, ex. 5.1.** $g(x) = 3x^3 + 2x^2 + 5x - 2$ : $g(0) = -2 < 0$, $g(1) = 8 > 0$, $g$ continue : une solution dans $]0, 1[$ (et une seule car $g' = 9x^2 + 4x + 5 > 0$).

**TD 1, ex. 5.2.** $f(x) = 2 - x + \ln x$ : $f(e^{-2}) = -e^{-2} < 0$, $f(1) = 1 > 0$, $f(e^2) = 4 - e^2 < 0$. Donc une racine $\alpha \in ]e^{-2}, 1[$ et une racine $\beta \in ]1, e^2[$ (l'énoncé « $f(\alpha) = f(\beta)$ » se lit $f(\alpha) = f(\beta) = 0$). Unicité : $f'(x) = \frac{1 - x}{x}$, $f$ croît sur $]0, 1]$ et décroît sur $[1, +\infty[$.

## Idée 4 · Bijection et réciproque (Contrôle 2023-2024, ex. 11)

Une fonction **continue et strictement monotone** sur un intervalle $I$ est une bijection de $I$ sur $f(I)$.

```etapes $f(x) = \frac{2x}{1 - x^2}$
Domaine :: $D_f = \mathbb R \setminus \{-1, 1\}$ ; $f$ est continue sur $]-1, 1[$ (quotient de polynômes).
Monotonie :: $f'(x) = \frac{2(1 + x^2)}{(1 - x^2)^2} > 0$ : strictement croissante.
Image :: limites $-\infty$ en $-1^+$ et $+\infty$ en $1^-$ : $f$ est une bijection de $]-1, 1[$ sur $\mathbb R$.
Réciproque :: $y(1 - x^2) = 2x \iff yx^2 + 2x - y = 0$ ; on garde la racine dans $]-1, 1[$ : $f^{-1}(y) = \frac{\sqrt{1 + y^2} - 1}{y}$ si $y \ne 0$, $f^{-1}(0) = 0$.
Prolongement en $\pm 1$ :: impossible, les limites sont infinies.
```

> [!attention] L'énoncé dit « $f^{-1}$ définie de $]-1, 1[$ vers $J$ ». En réalité $f^{-1}$ va de $\mathbb R$ vers $]-1, 1[$.

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Exercice type : montrer qu'une fonction est continue, la prolonger en un point, puis prouver qu'elle réalise une bijection et étudier sa réciproque.

```etapes
Continuité :: opérations sur des fonctions continues, puis étude séparée des points de raccord
Prolongement :: calculer la limite au point exclu ; si elle est finie, poser $f(c)$ égal à cette limite
Bijection :: $f$ continue et strictement monotone sur $I$ réalise une bijection de $I$ sur $f(I)$
Réciproque :: même sens de variation que $f$, et courbe symétrique par rapport à la droite $y = x$
```

> [!astuce] Pour montrer qu'une équation $f(x) = 0$ a une unique solution, cite les trois hypothèses dans l'ordre : continuité, stricte monotonie, changement de signe. C'est la rédaction qui rapporte tous les points.

> [!attention] Ce qui coûte des points : oublier « strictement » dans la monotonie, et parler de continuité en un point où $f$ n'est pas définie.

## S'exercer

```exercice Exercices types
? Valeur du prolongement en 0 de $\frac{\sqrt{1+x^2} - \sqrt{1-x^2}}{x}$ ?
reponse: 0
= La limite vaut 0.

? $g(1)$ pour $g(x) = 3x^3 + 2x^2 + 5x - 2$ ?
reponse: 8
= $3 + 2 + 5 - 2 = 8$.

? $f^{-1}(0)$ pour $f(x) = \frac{2x}{1 - x^2}$ ?
reponse: 0
= $f(0) = 0$.

? $f^{-1}\left(\frac43\right)$ pour cette même fonction ?
reponse: 0.5
= $\frac{\sqrt{1 + 16/9} - 1}{4/3} = \frac{5/3 - 1}{4/3} = \frac12$ ; en effet $f\left(\frac12\right) = \frac{1}{3/4} = \frac43$.
```

## Flashcards

```cartes
Continuité en c :: $\lim_{x \to c} f(x) = f(c)$.
Prolongement par continuité :: si $c \notin D_f$ et limite finie L, poser $f(c) = L$.
TVI :: f continue sur [a, b], $f(a) f(b) < 0$ ⟹ au moins une racine dans ]a, b[.
Unicité de la racine :: ajouter la stricte monotonie.
Théorème de la bijection :: continue + strictement monotone sur I ⟹ bijection de I sur f(I).
Point de raccord :: comparer limite à gauche, limite à droite et valeur.
```

## QCM du chapitre

```qcm
? f est continue en c si…
+ $\lim_{x \to c} f(x) = f(c)$
- f est dérivable en c
- $f(c) = 0$
= Définition.

? On peut prolonger f par continuité en c si…
- f(c) existe
+ la limite en c existe et est finie
- la limite en c est infinie
= On pose alors f(c) = L.

? Le TVI exige que f soit…
- dérivable
+ continue sur [a, b]
- croissante
= La continuité suffit pour l'existence.

? Pour que la racine donnée par le TVI soit unique, il faut en plus…
+ la stricte monotonie
- la parité
- la dérivabilité
= Une fonction strictement monotone ne repasse pas par 0.

? $g(x) = 3x^3 + 2x^2 + 5x - 2$ a une racine dans…
- $]-1, 0[$
+ $]0, 1[$
- $]1, 2[$
= $g(0) < 0 < g(1)$.

? Une fonction continue strictement croissante sur I est…
+ une bijection de I sur f(I)
- bornée sur I
- positive sur I
= Théorème de la bijection.

? $f(x) = \frac{2x}{1 - x^2}$ réalise une bijection de $]-1, 1[$ sur…
- $]-1, 1[$
+ $\mathbb R$
- $]0, +\infty[$
= Limites $\pm\infty$ aux bornes.

? Au point de raccord d'une fonction par morceaux, on compare…
- f(c) et la limite à droite
+ limite à gauche, limite à droite et f(c)
- les coefficients des formules
= Les trois doivent être égales.

? $\lim_{x \to 1} \frac{(\ln x)^2}{x - 1}$ vaut…
+ 0
- 1
- $+\infty$
= $\ln x \cdot \frac{\ln x}{x - 1} \to 0 \times 1$.

? $f(x) = 2 - x + \ln x$ est croissante sur…
- $[1, +\infty[$
+ $]0, 1]$
- $]0, +\infty[$
= $f'(x) = \frac{1 - x}{x}$.
```
