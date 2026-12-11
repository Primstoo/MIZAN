---
id: developpements-limites
titre: Développements limités · Taylor-Young, opérations, limites, tangente
seance: Diapos « Développements limités » parties 1 et 2 · Devoir, exercices 10 à 12
importance: 5
---

## Avant de commencer

Il faut savoir que $n! = 1\times2\times\dots\times n$ et dériver plusieurs fois une fonction simple.

```exercice Vérifie ton prérequis
? Combien vaut $4!$ ?
reponse: 24
= $1\times2\times3\times4$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « remplacer la fonction par un polynôme ».** Près de 0, $\sin x$ « ressemble » à $x - \frac{x^3}{6}$. Une limite difficile devient une division de polynômes.

> [!piege] S'arrêter à un ordre trop faible. Si le dénominateur est $x^4$, il faut développer le numérateur **jusqu'à l'ordre 4** ; sinon tout s'annule et on ne voit rien.

À la fin, tu connais les DL usuels, tu sais les combiner et t'en servir pour une limite ou une dérivée en 0.

## Idée 1 · Taylor-Young

Si $f$ est $C^n$ près de 0 :

$$f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \dots + \frac{f^{(n)}(0)}{n!}x^n + o(x^n).$$

> [!retenir] Lecture à l'envers : le coefficient de $x^n$ vaut $\frac{f^{(n)}(0)}{n!}$, donc $f^{(n)}(0) = n! \times$ coefficient.

| DL en 0 | Formule |
|---|---|
| $e^x$ | $1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots + \frac{x^n}{n!}$ |
| $\frac{1}{1 - x}$ | $1 + x + x^2 + \dots + x^n$ |
| $\frac{1}{1 + x}$ | $1 - x + x^2 - \dots + (-1)^nx^n$ |
| $\ln(1 + x)$ | $x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$ |
| $\sin x$ | $x - \frac{x^3}{6} + \frac{x^5}{120}$ |
| $\cos x$ | $1 - \frac{x^2}{2} + \frac{x^4}{24}$ |
| $(1 + x)^\alpha$ | $1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}x^2$ |
| $\arctan x$ | $x - \frac{x^3}{3} + \frac{x^5}{5}$ |

## Idée 2 · Opérations

- **Somme, produit** : on ajoute ou multiplie les polynômes et on **tronque** à l'ordre voulu.
- **Composition** $f(u(x))$ avec $u(0) = 0$ : on remplace $x$ par $u$ dans le DL de $f$.
- **Intégration** : on intègre terme à terme (ex. $\arctan$ à partir de $\frac{1}{1 + x^2}$).
- **En un point $a \ne 0$** : on pose $x = a + h$ et on développe en $h$.

```etapes Examen 2022-2023 : $f(x) = \cos(\arctan x)$ à l'ordre 4
Simplifier :: $\cos(\arctan x) = \frac{1}{\sqrt{1 + x^2}} = (1 + x^2)^{-1/2}$.
Composer :: $(1 + u)^{-1/2} = 1 - \frac u2 + \frac38u^2$ avec $u = x^2$.
Résultat :: $f(x) = 1 - \frac12x^2 + \frac38x^4 + o(x^4)$.
Dérivée :: $f^{(4)}(0) = 4!\times\frac38 = 9$.
Limite :: $\frac{2f(x) + x^2 - 2}{x^4(x^2 + 2)} = \frac{\frac34x^4 + o(x^4)}{2x^4 + o(x^4)} \to \frac38$.
```

```etapes Examen 2023-2024 : $f(x) = \frac{1}{1+x} - e^{-x}$ à l'ordre 3
DL :: $(1 - x + x^2 - x^3) - (1 - x + \frac{x^2}{2} - \frac{x^3}{6}) = \frac12x^2 - \frac56x^3 + o(x^3)$.
Parité :: un terme pair et un terme impair : $f$ n'est ni paire ni impaire.
Dérivée :: $f^{(3)}(0) = 3!\times(-\frac56) = -5$.
Limite :: $\frac{2f(x) - x^2}{x^3} \to 2\times(-\frac56) = -\frac53$.
```

## Idée 3 · Limites et position par rapport à la tangente

Le DL à l'ordre 2 en $a$ : $f(a + h) = f(a) + f'(a)h + ch^2 + o(h^2)$. La tangente est $y = f(a) + f'(a)h$ ; le signe de $c$ dit si la courbe est **au-dessus** ($c > 0$) ou **en dessous** ($c < 0$).

Devoir, ex. 10 : $\cos 4x = 1 - 8x^2 + \frac{32}{3}x^4 + o(x^4)$, donc $\lim_{x\to0}\frac{\cos 4x - 1 + 8x^2}{x^4} = \frac{32}{3}$.

Devoir, ex. 11 : $\sqrt x = 2 + \frac{x - 4}{4} - \frac{(x-4)^2}{64} + \frac{(x - 4)^3}{512} + o((x-4)^3)$ en 4.

## Ce qui tombe à l'examen

> [!prof] Les cinq sujets fournis (CC et examens 2022-2023 à 2024-2025, 1 h 30, documents interdits) suivent un schéma stable : une étude de fonction avec $f(x) = x$ et le TVI, une suite récurrente contrôlée par l'inégalité des accroissements finis, un développement limité utilisé pour une limite ou une dérivée en 0, et une fonction réciproque ou hyperbolique. Question type : établir un DL en 0, puis s'en servir pour une limite, la position par rapport à la tangente ou une dérivée $f^{(n)}(0)$.

```etapes
Ordre :: choisir l'ordre d'après le dénominateur ou la question
Développer :: avec les DL usuels, en tronquant à chaque étape
Utiliser :: limite (premier terme non nul), tangente (termes d'ordre 0 et 1), position (signe du terme suivant)
Dérivée :: $f^{(n)}(0) = n! \times a_n$, coefficient de $x^n$
```

> [!astuce] Si le sujet donne le DL (« montrer que $f(x) = \dots + o(x^3)$ »), les questions suivantes se font à partir de cette formule, même si tu n'as pas réussi à la démontrer.

> [!attention] Ce qui coûte des points : un DL tronqué trop tôt (tout s'annule et la limite reste indéterminée), et oublier le $n!$ dans $f^{(n)}(0)$.

## S'exercer

```exercice Exercices types
? $\lim_{x\to0}\frac{\mathrm{sh}(2x) - \arctan(2x)}{x^3}$ ?
reponse: 4
= $\mathrm{sh}\,u - \arctan u = \frac{u^3}{6} + \frac{u^3}{3} = \frac{u^3}{2}$ avec $u = 2x$ : $\frac{8}{2} = 4$.

? $f(x) = 1 - \frac12x^2 + \frac38x^4 + o(x^4)$ : valeur de $f''(0)$ ?
reponse: -1
= $2!\times(-\frac12)$.

? $\lim_{x\to0}\frac{\cos 4x - 1 + 8x^2}{x^4}$ (à 0,01 près) ?
reponse: 10.67 ~0.01
= $\frac{32}{3}$.

? $\lim_{x\to0}\frac{\mathrm{ch}(2x) - e^{x^2}}{x^2}$ ?
reponse: 1
= $(1 + 2x^2) - (1 + x^2) = x^2$.
```

## Flashcards

```cartes
Taylor-Young en 0 :: $\sum_{k=0}^{n}\frac{f^{(k)}(0)}{k!}x^k + o(x^n)$.
$f^{(n)}(0)$ à partir du DL :: $n! \times$ coefficient de $x^n$.
DL de $e^x$ :: $1 + x + \frac{x^2}{2} + \frac{x^3}{6} + o(x^3)$.
DL de $\cos x$ :: $1 - \frac{x^2}2 + \frac{x^4}{24} + o(x^4)$.
DL de $\frac{1}{1+x}$ :: $1 - x + x^2 - x^3 + o(x^3)$.
DL de $(1 + x)^\alpha$ :: $1 + \alpha x + \frac{\alpha(\alpha-1)}{2}x^2 + o(x^2)$.
Position par rapport à la tangente :: signe du coefficient de $h^2$.
```

## QCM du chapitre

```qcm
? Le DL de $\sin x$ à l'ordre 3 en 0 est…
+ $x - \frac{x^3}{6}$
- $x + \frac{x^3}{6}$
- $1 - \frac{x^2}{2}$
= Formule usuelle.

? Si $f(x) = 2 + 3x - 5x^2 + o(x^2)$, alors $f''(0)$ vaut…
- $-5$
+ $-10$
- $-\frac52$
= $2!\times(-5)$.

? Pour $\lim\frac{N(x)}{x^4}$, on développe $N$…
- à l'ordre 2
+ à l'ordre 4
- à l'ordre 1
= Même ordre que le dénominateur.

? $\cos(\arctan x)$ vaut…
+ $\frac{1}{\sqrt{1+x^2}}$
- $\frac{x}{\sqrt{1+x^2}}$
- $1 + x^2$
= Triangle rectangle de côtés 1 et $x$.

? Le DL de $\frac1{1+x} - e^{-x}$ à l'ordre 3 est…
- $x^2 - x^3$
+ $\frac12x^2 - \frac56x^3$
- $-\frac12x^2$
= Examen 2023-2024.

? Une fonction paire a un DL en 0…
+ sans termes de degré impair
- sans termes de degré pair
- nul
= Les coefficients impairs s'annulent.

? Pour un DL en $a = 4$, on pose…
- $x = 4h$
+ $x = 4 + h$
- $x = h - 4$
= On se ramène en 0.

? $(1 + x)^{-1/2}$ à l'ordre 1 vaut…
+ $1 - \frac x2$
- $1 + \frac x2$
- $1 - 2x$
= $\alpha = -\frac12$.

? Le DL de $\arctan$ s'obtient en…
- dérivant celui de $\tan$
+ intégrant celui de $\frac{1}{1+x^2}$
- composant $\sin$ et $\cos$
= $\arctan' = \frac{1}{1+x^2}$.

? Courbe au-dessus de sa tangente en $a$ si le coefficient de $h^2$ est…
+ positif
- négatif
- nul
= $f(a+h) - $ tangente $\approx ch^2$.
```
