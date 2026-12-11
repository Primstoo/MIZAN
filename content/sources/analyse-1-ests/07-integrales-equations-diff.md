---
id: integrales-equations-diff
titre: Intégrales et équations différentielles (série 2024-2025)
seance: TD 5 2024-2025 (exercices 7 à 9) · pas de cours fourni
importance: 3
---

## Avant de commencer

Il faut connaître les primitives usuelles ($\int e^x$, $\int \frac1x$, $\int \frac{1}{1+x^2}$).

```exercice Vérifie ton prérequis
? $\int_0^1 2x\,dx$ ?
reponse: 1
= $[x^2]_0^1 = 1$.
```

## Comment aborder ce chapitre

> [!prof] Cette partie vient uniquement de la série de TD 2024-2025 : aucun polycopié n'a été fourni pour elle. Vérifie avec ton prof si elle est au programme de cette année.

> [!astuce] **Pense « solution générale = homogène + particulière ».** Pour toute équation différentielle linéaire, on résout d'abord sans second membre, puis on cherche **une** solution particulière qui ressemble au second membre.

> [!piege] Intégrer par parties dans le mauvais sens : on **dérive** le facteur qui se simplifie ($x$, $\ln x$, $\arctan x$) et on **intègre** l'autre.

À la fin, tu sais calculer une intégrale par parties ou par changement de variable, et résoudre une équation différentielle linéaire d'ordre 1 ou 2.

## Idée 1 · Intégrales (TD 5, ex. 7)

```etapes Corrigés
$\int_0^1 x e^{-x}\,dx$ :: par parties ($u = x$, $v' = e^{-x}$) : $[-xe^{-x}]_0^1 + \int_0^1 e^{-x}dx = -e^{-1} + 1 - e^{-1} = 1 - \frac{2}{e} \approx 0{,}264$.
$\int_0^1 x\arctan x\,dx$ :: par parties ($u = \arctan x$, $v' = x$) : $\frac{\pi}{8} - \frac12\int_0^1 \frac{x^2}{1+x^2}dx = \frac{\pi}{8} - \frac12\left(1 - \frac{\pi}{4}\right) = \frac{\pi}{4} - \frac12$.
$\int_0^1 \frac{dt}{3 + e^{-t}}$ :: multiplier par $e^t$ : $\int_0^1 \frac{e^t}{3e^t + 1}dt = \frac13\ln\frac{3e + 1}{4} \approx 0{,}276$.
$\int_2^4 \frac{dx}{x^2 + x}$ :: $\frac{1}{x(x+1)} = \frac1x - \frac{1}{x+1}$ : $\left[\ln\frac{x}{x+1}\right]_2^4 = \ln\frac45 - \ln\frac23 = \ln\frac65$.
```

> [!attention] L'exercice 7.4 demande $\int_1^e \frac{dt}{t\ln t}$. Une primitive est $\ln(\ln t)$, qui tend vers $-\infty$ quand $t \to 1$ : **l'intégrale diverge**. L'énoncé contient sûrement une coquille (par exemple $\int_e^{e^2}$, qui vaut $\ln 2$).

## Idée 2 · Équations linéaires d'ordre 1

$y' + a(x)y = b(x)$ : solution homogène $y_h = Ce^{-A(x)}$ ($A$ primitive de $a$), puis variation de la constante ou solution particulière évidente.

```etapes TD 5, ex. 8
$y' - xy = x$ :: $y_h = Ce^{x^2/2}$ ; $y_p = -1$ est évidente : $y = Ce^{x^2/2} - 1$.
$y' - \frac{y}{x} = \frac{x}{x - 1}$ sur $]1, +\infty[$ :: $y_h = Cx$ ; variation de la constante : $C'x = \frac{x}{x-1}$, $C = \ln(x - 1)$ : $y = x(C + \ln(x - 1))$.
$y' + 2y = 4e^x + \sin x + \cos x$ :: $y_h = Ce^{-2x}$ ; $y_p = \frac43 e^x + \frac35\sin x + \frac15\cos x$.
```

## Idée 3 · Équations linéaires d'ordre 2 à coefficients constants

$ay'' + by' + cy = g(x)$. **Équation caractéristique** $ar^2 + br + c = 0$ :

| Racines | Solution homogène |
|---|---|
| deux réelles $r_1 \ne r_2$ | $C_1 e^{r_1 x} + C_2 e^{r_2 x}$ |
| double $r$ | $(C_1 + C_2 x)e^{rx}$ |
| complexes $\alpha \pm i\beta$ | $e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)$ |

Solution particulière : même forme que $g$ ; si l'exposant de $g$ est racine caractéristique, multiplier par $x$ (ou $x^2$ si racine double).

```etapes TD 5, ex. 9
a) $y'' - 5y' + 6y = x^2 + 1$ :: $r = 2, 3$ ; $y = C_1e^{2x} + C_2e^{3x} + \frac{x^2}{6} + \frac{5x}{18} + \frac{37}{108}$.
b) $y'' - 2y' - 3y = -3xe^{-x}$ :: $r = 3, -1$ ; $-1$ est racine, donc $y_p = (ax^2 + bx)e^{-x}$ : $y = C_1e^{3x} + \left(C_2 + \frac{3x^2}{8} + \frac{3x}{16}\right)e^{-x}$.
c) $y'' + 9y = e^{-x}\cos x$ :: $r = \pm 3i$ ; $y = C_1\cos 3x + C_2\sin 3x + \frac{e^{-x}(9\cos x - 2\sin x)}{85}$.
2) $y'' + 2y' + y = 9e^x$ :: $r = -1$ double ; $y = (C_1 + C_2x)e^{-x} + \frac94 e^x$. Avec $y(0) = 1$, $y'(0) = 0$ : $y = -\left(\frac54 + \frac{7x}{2}\right)e^{-x} + \frac94 e^x$.
```

## Ce qui tombe à l'examen

> [!prof] Les sujets « Contrôle », « Normal » et « Rattrapage » 2023-2024 du Pr Benslimane sont repris dans les séries de TD. L'examen est fait d'exercices à rédiger : le correcteur attend chaque hypothèse citée (continuité, dérivabilité, intervalle), pas seulement le résultat. Questions possibles, si cette partie est à ton programme : une intégration par parties, puis une équation différentielle linéaire d'ordre 1.

```etapes
Par parties :: dériver le facteur qui se simplifie, intégrer l'autre
Équation homogène :: $y' + a(x) y = 0$ donne $y = C e^{-A(x)}$ avec $A$ une primitive de $a$
Solution particulière :: variation de la constante ou forme évidente
Solution générale :: somme des deux, puis la condition initiale fixe $C$
```

> [!astuce] Vérifie toujours ta solution particulière en la remplaçant dans l'équation : une erreur de signe se voit en une ligne.

> [!attention] Ce qui coûte des points : oublier la constante, et appliquer la condition initiale avant d'avoir ajouté la solution particulière.

## S'exercer

```exercice Exercices types
? $\int_0^1 xe^{-x}dx$ arrondie à 0,001 ?
reponse: 0.264 ~0.001
= $1 - \frac2e$.

? $\int_2^4 \frac{dx}{x^2 + x}$ arrondie à 0,001 ?
reponse: 0.182 ~0.001
= $\ln\frac65 \approx 0{,}182$.

? Coefficient de $e^x$ dans la solution particulière de $y'' + 2y' + y = 9e^x$ ?
reponse: 2.25
= $a(1 + 2 + 1) = 9$, $a = \frac94$.
```

## Flashcards

```cartes
Intégration par parties :: $\int u v' = [uv] - \int u' v$.
Solution d'une équation linéaire :: homogène + particulière.
Ordre 1 homogène :: $y' + ay = 0$ ⟹ $y = Ce^{-ax}$.
Racine double r :: $(C_1 + C_2 x)e^{rx}$.
Racines $\alpha \pm i\beta$ :: $e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)$.
Second membre résonant :: multiplier la forme cherchée par x.
```

## QCM du chapitre

```qcm
? Dans $\int x e^{-x}dx$ par parties, on dérive…
+ $x$
- $e^{-x}$
- $x$ et $e^{-x}$
= x se simplifie en 1.

? L'équation caractéristique de $y'' - 5y' + 6y = 0$ a pour racines…
- $-2$ et $-3$
+ $2$ et $3$
- $1$ et $6$
= $r^2 - 5r + 6 = 0$.

? Pour $y'' + 9y = 0$, la solution est…
+ $C_1\cos 3x + C_2\sin 3x$
- $C_1e^{3x} + C_2e^{-3x}$
- $(C_1 + C_2x)e^{3x}$
= Racines $\pm 3i$.

? Pour une racine double $r = -1$, la solution homogène est…
- $C_1e^{-x} + C_2e^{x}$
+ $(C_1 + C_2x)e^{-x}$
- $C_1e^{-x}$
= Facteur $x$ pour la seconde.

? Si le second membre est $e^{-x}$ et que $-1$ est racine simple, on cherche $y_p$ sous la forme…
- $ae^{-x}$
+ $axe^{-x}$
- $ae^{x}$
= Résonance.

? $\int_1^e \frac{dt}{t\ln t}$…
- vaut 1
+ diverge
- vaut $\ln 2$
= $\ln(\ln t) \to -\infty$ en 1.

? La solution de $y' - xy = 0$ est…
+ $Ce^{x^2/2}$
- $Ce^{-x^2/2}$
- $Ce^{x}$
= $y'/y = x$.

? Une solution particulière évidente de $y' - xy = x$ est…
- $y = x$
+ $y = -1$
- $y = 1$
= $0 - x(-1) = x$.

? $\int \frac{dx}{x(x+1)}$ vaut…
+ $\ln\left|\frac{x}{x+1}\right|$
- $\ln|x(x+1)|$
- $\frac{1}{x+1} - \frac{1}{x}$
= $\frac1x - \frac{1}{x+1}$.

? Les conditions initiales servent à…
- trouver l'équation caractéristique
+ fixer les constantes $C_1$ et $C_2$
- trouver la solution particulière
= Deux conditions pour deux constantes.
```
