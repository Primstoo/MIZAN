---
id: second-principe-entropie
titre: Second principe et entropie
seance: Chapitre I · deuxième principe
importance: 4
---

## Avant de commencer

Il faut savoir utiliser le logarithme : $\ln 2 \approx 0{,}693$ et $\ln(a/b) = \ln a - \ln b$.

```exercice Vérifie ton prérequis
? Calcule $\ln(600/300)$ (arrondi à 0,001).
reponse: 0.693 ~0.001
= $\ln 2 \approx 0{,}693$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « sens unique ».** Le premier principe dit combien d'énergie circule. Le second dit dans quel sens les choses arrivent toutes seules : le café chaud refroidit, il ne se réchauffe jamais spontanément.

> [!piege] L'entropie d'un système **peut diminuer** (un frigo refroidit son contenu). C'est l'entropie **créée** qui ne peut jamais être négative.

À la fin, tu sais faire un bilan d'entropie et calculer $\Delta S$ pour un gaz parfait ou une masse d'eau.

## Idée 1 · L'entropie, mesure du désordre

L'entropie $S$ (en J/K) mesure le désordre à l'échelle microscopique. C'est une **fonction d'état** extensive : $\Delta S$ ne dépend que des états initial et final.

## Idée 2 · Le bilan : échangée + créée

$$\Delta S = S_e + S_c \qquad S_e = \sum_i \frac{Q_i}{T_i} \qquad S_c \ge 0$$

```grille Le signe de l'entropie créée
#cols: Transformation, S créée
réversible, !0
irréversible, *> 0
impossible, ~< 0
```

- $T_i$ est la température de la **source** avec laquelle on échange $Q_i$.
- Pour un système isolé, $S_e = 0$ : son entropie **ne peut qu'augmenter**.
- Pour une transformation réversible : $dS = \delta Q_{rév}/T$.
- Adiabatique **et** réversible : $\Delta S = 0$, on dit **isentropique**.

## Idée 3 · $\Delta S$ d'un gaz parfait

Trois formes équivalentes (cours) :

$$\Delta S = nC_v\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1} = nC_p\ln\frac{T_2}{T_1} - nR\ln\frac{P_2}{P_1}$$

**Exemple.** 1 mol de gaz parfait se détend de façon isotherme, le volume double : $\Delta S = R\ln 2 \approx 5{,}76$ J/K.

Pour un liquide ou un solide de capacité $c$ : $\Delta S = mc\ln\frac{T_2}{T_1}$. Pour un changement d'état : $\Delta S = \frac{mL}{T}$.

## Idée 4 · Pourquoi le mélange chaud-froid est irréversible

On mélange 1 kg d'eau à 80 °C et 1 kg d'eau à 20 °C dans un récipient isolé. Ils finissent à 50 °C.

```etapes Bilan d'entropie
Eau chaude :: $\Delta S_1 = 4185\ln\frac{323{,}15}{353{,}15} \approx -371$ J/K. Elle perd de l'entropie.
Eau froide :: $\Delta S_2 = 4185\ln\frac{323{,}15}{293{,}15} \approx +408$ J/K.
Total :: $\Delta S = +36$ J/K. Système isolé, donc tout est créé : $S_c = 36$ J/K > 0.
Conclusion :: La transformation est irréversible : jamais l'eau à 50 °C ne se resépare toute seule.
```

## Idée 5 · Le diagramme entropique (T, S)

Dans le diagramme $T$–$S$, la chaleur réversible est l'aire sous la courbe : $Q = \int T\,dS$. Une isotherme est une droite horizontale, une isentropique une droite verticale. Le cours donne, à $P$ constante, $T = K e^{S/(mc_p)}$ : une isobare est une exponentielle.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours du Pr Ramadan : le format ci-dessous est déduit des exercices du cours (environ 30 % de cours, 70 % d'exercices, 1 h 30 supposée). Le correcteur attend la transformation nommée, la formule écrite, les températures en kelvins et le signe de chaque échange justifié. Questions types : calculer une variation d'entropie, et dire si une transformation est réversible.

```etapes
Bilan :: $\Delta S = S_{échange} + S_{créée}$
Entropie échangée :: $S_{échange} = \frac{Q}{T_{ext}}$ pour un échange avec un thermostat
Entropie créée :: $S_{créée} \geq 0$, nulle seulement si la transformation est réversible
Gaz parfait isotherme :: $\Delta S = nR \ln\frac{V_2}{V_1}$
```

> [!astuce] Pour juger de la réversibilité, calcule $S_{créée} = \Delta S - S_{échange}$. Un résultat strictement positif signe une transformation irréversible, sans autre argument.

> [!attention] Ce qui coûte des points : dire que l'entropie d'un système ne peut pas diminuer, et diviser par une température en °C.

## S'exercer

```exercice Exercices types
? Variation d'entropie de 0,5 kg de glace qui fond à 0 °C ($L_f = 334$ kJ/kg) ? Réponse en J/K, arrondie à l'unité.
reponse: 611 ~1
= $\Delta S = mL/T = 167\,000/273{,}15 \approx 611$ J/K.

? 2 mol de gaz parfait se détendent de façon isotherme de 1 L à 3 L. $\Delta S$ en J/K (arrondi à 0,1) ?
reponse: 18.3 ~0.1
= $\Delta S = nR\ln 3 = 2 \times 8{,}314 \times 1{,}0986 \approx 18{,}3$ J/K.

? 1000 J passent spontanément d'une source à 400 K vers une source à 300 K. Entropie créée en J/K (arrondi à 0,01) ?
reponse: 0.83 ~0.01
= $S_c = \frac{1000}{300} - \frac{1000}{400} \approx 0{,}83$ J/K > 0 : le sens chaud → froid est le bon.
```

## Flashcards

```cartes
Bilan d'entropie :: $\Delta S = S_e + S_c$, avec $S_e = \sum Q_i/T_i$ et $S_c \ge 0$.
Transformation isentropique :: Adiabatique et réversible : $\Delta S = 0$.
ΔS d'un gaz parfait (T, V) :: $nC_v\ln(T_2/T_1) + nR\ln(V_2/V_1)$.
ΔS d'un changement d'état :: $mL/T$.
Système isolé :: Son entropie ne peut qu'augmenter.
Unité de l'entropie :: J/K.
```

## QCM du chapitre

```qcm
? L'entropie créée d'une transformation irréversible est…
- nulle
+ strictement positive
- négative
= $S_c > 0$ pour une transformation irréversible.

? Une transformation isentropique est…
- isotherme et réversible
+ adiabatique et réversible
- isobare et irréversible
= Pas d'échange ($S_e = 0$) et pas de création ($S_c = 0$).

? L'entropie est…
+ une fonction d'état extensive
- une fonction d'état intensive
- une grandeur qui dépend du chemin
= Elle s'additionne et ne dépend que de l'état.

? L'entropie d'un système isolé…
- peut diminuer librement
+ ne peut pas diminuer
- est toujours nulle
= $S_e = 0$ et $S_c \ge 0$.

? Dans $S_e = \sum Q_i/T_i$, $T_i$ est…
- la température finale du système
+ la température de la source échangeant $Q_i$
- la moyenne des températures
= On divise par la température de la source.

? $\Delta S$ d'1 mol de gaz parfait dont le volume double à $T$ constante vaut…
- $R$
+ $R\ln 2$
- $2R$
= $nR\ln(V_2/V_1)$.

? L'entropie d'un corps qu'on refroidit…
+ diminue
- augmente
- ne change pas
= $\Delta S = mc\ln(T_2/T_1) < 0$ si $T_2 < T_1$, ce n'est pas interdit pour un système non isolé.

? Dans un diagramme T–S, une isotherme est…
+ une droite horizontale
- une droite verticale
- une exponentielle
= $T$ constante.

? Dans un diagramme T–S, l'aire sous une courbe réversible représente…
- le travail
+ la chaleur échangée
- l'énergie interne
= $Q = \int T\,dS$.

? On mélange de l'eau chaude et de l'eau froide dans un récipient isolé. L'entropie totale…
- diminue
- reste constante
+ augmente
= La transformation est irréversible : $S_c > 0$.
```
