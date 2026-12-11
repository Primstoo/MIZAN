---
id: domaine-limites
titre: Domaine de définition, trigonométrie et limites
seance: Chapitre 1 · 1.1 et 1.2.1 · cours de trigonométrie · TD 1 (exercice 1)
importance: 4
---

## Avant de commencer

Il faut connaître les valeurs remarquables de $\sin$ et $\cos$ et la règle « conjugué » pour les racines.

```exercice Vérifie ton prérequis
? Combien vaut $(\sqrt a - \sqrt b)(\sqrt a + \sqrt b)$ pour $a = 9$, $b = 4$ ?
reponse: 5
= $a - b = 5$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « d'abord où ça existe ».** Avant toute étude, on écrit $D_f$. Ensuite, devant une limite, on remplace : si on obtient une **forme indéterminée**, on transforme l'expression.

> [!piege] Croire que $\infty - \infty = 0$ ou que $\frac{0}{0} = 1$. Ce sont des formes indéterminées : la réponse dépend de la fonction.

À la fin, tu sais trouver un domaine, reconnaître une forme indéterminée et la lever (conjugué, factorisation, limites usuelles).

## Idée 1 · Le domaine de définition

| Expression | Contrainte |
|---|---|
| $\frac{A}{B}$ | $B \ne 0$ |
| $\sqrt{A}$ | $A \ge 0$ |
| $\ln A$ | $A > 0$ |
| $\tan x$ | $x \ne \frac{\pi}{2} + k\pi$ |
| $\arcsin A$, $\arccos A$ | $-1 \le A \le 1$ |

**Parité.** Si $D_f$ est symétrique : $f$ paire si $f(-x) = f(x)$, impaire si $f(-x) = -f(x)$.

## Idée 2 · Rappels de trigonométrie

```html
<svg viewBox="0 0 220 200" style="width:100%;max-width:280px;display:block;margin:10px auto" role="img" aria-label="Cercle trigonométrique de rayon 1 : le point P d'angle alpha a pour coordonnées cos alpha et sin alpha">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<circle cx="100" cy="100" r="80" fill="none" stroke="currentColor"/>
<line x1="10" y1="100" x2="200" y2="100" stroke="currentColor"/><line x1="100" y1="190" x2="100" y2="10" stroke="currentColor"/>
<line x1="100" y1="100" x2="157" y2="44" stroke="#D9824F" stroke-width="3"/><circle cx="157" cy="44" r="4" fill="#D9824F"/>
<line x1="157" y1="44" x2="157" y2="100" stroke="currentColor" stroke-dasharray="4 3"/><line x1="157" y1="44" x2="100" y2="44" stroke="currentColor" stroke-dasharray="4 3"/>
<text x="140" y="116">cos α</text><text x="52" y="48">sin α</text><text x="162" y="40" fill="#D9824F">P</text><text x="118" y="92">α</text>
</g></svg>
```

- $\cos^2 x + \sin^2 x = 1$ ; $\pi$ rad $= 180°$ ;
- angles complémentaires : $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ ;
- équations : $\cos x = \cos a \iff x = \pm a + 2k\pi$ ; $\sin x = \sin a \iff x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$.

## Idée 3 · Lever une forme indéterminée

```etapes Les outils
Conjugué :: pour $\sqrt{A} - \sqrt{B}$, multiplier et diviser par $\sqrt A + \sqrt B$.
Factoriser le terme dominant :: en $\pm\infty$, mettre en facteur la plus grande puissance.
Limites usuelles :: $\frac{\sin x}{x} \to 1$, $\frac{\ln(1+x)}{x} \to 1$, $\frac{e^x - 1}{x} \to 1$ en 0.
Croissances comparées :: $\frac{\ln x}{x} \to 0$ en $+\infty$, $x\ln x \to 0$ en $0^+$.
```

**Exemple (TD 1, ex. 1.4).** $\sqrt{x^2 + 4x + 3} - (x + 2) = \frac{(x^2 + 4x + 3) - (x + 2)^2}{\sqrt{x^2 + 4x + 3} + x + 2} = \frac{-1}{\sqrt{\dots} + x + 2} \to 0$.

## Idée 4 · TD 1, exercice 1 corrigé

| Limite | Résultat | Outil |
|---|---|---|
| $x\left(\sqrt{x^2 - 1} - \sqrt{x^2 + 1}\right)$, $+\infty$ | $-1$ | conjugué : $\frac{-2x}{\sqrt{x^2-1} + \sqrt{x^2+1}}$ |
| $\frac{1}{(x-1)^2} - \frac{4x}{(x^2 - 1)^2}$, $1$ | $\frac14$ | tout vaut $\frac{1}{(x+1)^2}$ |
| $\frac{\sqrt{x+5} - \sqrt{3x+5}}{\sqrt{x+4} - 2}$, $0$ | $-\frac{4\sqrt5}{5}$ | double conjugué |
| $\sqrt{x^2 + 4x + 3} - (x + 2)$, $+\infty$ | $0$ | conjugué |
| $\frac{\sin 5x}{3x}$, $0$ | $\frac53$ | $\frac{\sin u}{u} \to 1$ |
| $\frac{\ln(3x + 1)}{2x}$, $0^+$ | $\frac32$ | $\frac{\ln(1+u)}{u} \to 1$ |
| $\frac{x + 2}{x^2 \ln x}$, $0^+$ | $-\infty$ | $\frac{2}{0^-}$ |
| $\frac{x^3 - 2x^2 + 3}{x\ln x}$, $+\infty$ | $+\infty$ | $\frac{x^2}{\ln x} \to +\infty$ |

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Questions types : donner le domaine d'une fonction, puis lever une forme indéterminée.

```etapes
Domaine :: dénominateur non nul, argument d'un logarithme strictement positif, sous une racine positif ou nul
Limite directe :: remplacer, et repérer la forme indéterminée s'il y en a une
Lever l'indétermination :: factoriser par le terme dominant, multiplier par la quantité conjuguée, ou utiliser une limite usuelle
Conclure :: écrire la limite avec la notation complète
```

> [!astuce] Devant une racine dans une différence (forme $\infty - \infty$), multiplie par la quantité conjuguée : c'est la méthode attendue presque à chaque fois.

> [!attention] Ce qui coûte des points : un domaine oublié en début d'exercice, et une forme indéterminée « levée » sans calcul.

## S'exercer

```exercice Exercices types
? $\lim_{x \to 0} \frac{\sin 5x}{3x}$, arrondie à 0,01 ?
reponse: 1.67 ~0.01
= $\frac53$.

? $\lim_{x \to 0^+} \frac{\ln(3x+1)}{2x}$ ?
reponse: 1.5
= $\frac{3x}{2x} = \frac32$.

? $\lim_{x \to 1} \left(\frac{1}{(x-1)^2} - \frac{4x}{(x^2-1)^2}\right)$ ?
reponse: 0.25
= L'expression vaut $\frac{1}{(x+1)^2}$.

? $\lim_{x \to +\infty} x\left(\sqrt{x^2 - 1} - \sqrt{x^2 + 1}\right)$ ?
reponse: -1
= $\frac{-2x}{2x} \to -1$.
```

## Flashcards

```cartes
Domaine de $\ln A$ :: $A > 0$.
Domaine de $\arcsin A$ :: $-1 \le A \le 1$.
Formes indéterminées :: $\infty - \infty$, $0 \times \infty$, $\frac{0}{0}$, $\frac{\infty}{\infty}$, $1^\infty$.
$\lim_{x\to0} \frac{\sin x}{x}$ :: 1.
$\lim_{x\to0} \frac{\ln(1+x)}{x}$ :: 1.
$\lim_{x\to0} \frac{e^x - 1}{x}$ :: 1.
Conjugué :: $(\sqrt A - \sqrt B)(\sqrt A + \sqrt B) = A - B$.
```

## QCM du chapitre

```qcm
? Le domaine de $\sqrt{x - 2}$ est…
+ $[2, +\infty[$
- $]2, +\infty[$
- $\mathbb R$
= $x - 2 \ge 0$.

? Le domaine de $\ln(x + 1)$ est…
- $[-1, +\infty[$
+ $]-1, +\infty[$
- $]0, +\infty[$
= $x + 1 > 0$.

? $\infty - \infty$ est…
- égal à 0
+ une forme indéterminée
- égal à $\infty$
= Il faut transformer.

? $\lim_{x \to 0} \frac{\sin x}{x}$ vaut…
+ 1
- 0
- $+\infty$
= Limite usuelle.

? $f(x) = x^3$ est…
- paire
+ impaire
- paire et impaire à la fois
= $(-x)^3 = -x^3$.

? Pour $\sqrt{x^2 + 1} - x$ en $+\infty$, on utilise…
- la règle de l'Hôpital
+ le conjugué
- la parité
= Forme $\infty - \infty$ avec racine.

? $\lim_{x \to 0^+} x\ln x$ vaut…
+ 0
- $-\infty$
- 1
= Croissances comparées.

? $\cos\left(\frac{\pi}{2} - x\right)$ vaut…
- $\cos x$
+ $\sin x$
- $-\sin x$
= Angles complémentaires.

? $180°$ correspond à…
- $2\pi$ rad
+ $\pi$ rad
- $\frac{\pi}{2}$ rad
= Demi-tour.

? $\lim_{x \to 0^+} \frac{x + 2}{x^2\ln x}$ vaut…
- $+\infty$
+ $-\infty$
- 0
= $x^2\ln x \to 0^-$.
```
