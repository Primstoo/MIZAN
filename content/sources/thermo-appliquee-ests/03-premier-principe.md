---
id: premier-principe
titre: Premier principe, enthalpie et gaz parfait
seance: Chapitre I · premier principe
importance: 5
---

## Avant de commencer

Tu dois savoir calculer un travail et une chaleur (chapitre précédent) et utiliser $PV = nRT$.

```exercice Vérifie ton prérequis
? Combien de moles dans 5 L de gaz à $1{,}013\times10^5$ Pa et 290 K ? (R = 8,314, arrondi à 0,01)
reponse: 0.21 ~0.01
= $n = \frac{PV}{RT} = \frac{1{,}013\times10^5 \times 5\times10^{-3}}{8{,}314 \times 290} \approx 0{,}21$ mol.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « compte en banque ».** $U$ est le solde. $W$ et $Q$ sont les virements. Le premier principe dit : solde final − solde initial = somme des virements reçus.

> [!piege] On croit souvent qu'adiabatique veut dire « température constante ». Non : adiabatique veut dire $Q = 0$, et justement la température **change** puisque $\Delta U = W$.

À la fin, tu sais écrire $\Delta U = W + Q$ pour chaque transformation, utiliser l'enthalpie, la relation de Mayer et la loi de Laplace.

## Idée 1 · $\Delta U = W + Q$

```flux Le premier principe
W reçu + Q reçue -> variation de l'énergie interne ΔU = U2 − U1
```

L'énergie se conserve : elle change seulement de forme. Cas particuliers du cours :

| Situation | Conséquence |
|---|---|
| système isolé ($W = 0$, $Q = 0$) | $\Delta U = 0$ |
| cycle (retour à l'état initial) | $\Delta U = 0$, donc $W = -Q$ |
| adiabatique ($Q = 0$) | $\Delta U = W$ |
| isochore ($W = 0$) | $\Delta U = Q$ |

Équivalence chaleur-travail donnée dans le cours : 1 calorie = 4,185 J.

## Idée 2 · L'enthalpie $H = U + PV$

$H$ est une fonction d'état. Son intérêt : **à pression constante, $\Delta H = Q_p$**.

Démonstration en trois lignes : $dH = dU + P\,dV + V\,dP$. Avec $dU = \delta Q - P\,dV$ : $dH = \delta Q + V\,dP$. Si $P$ est constante, $dP = 0$ et $dH = \delta Q$.

> [!retenir] Dans tous les échangeurs (condenseur, évaporateur, chaudière) la pression est constante : **la chaleur échangée est une différence d'enthalpies**. C'est la base du chapitre sur les machines.

## Idée 3 · Lois de Joule et relation de Mayer

Pour un gaz parfait, $U$ et $H$ ne dépendent que de $T$ :

$$\Delta U = nC_v\,\Delta T \qquad \Delta H = nC_p\,\Delta T$$

Et comme $H = U + nRT$ :

$$C_p - C_v = R \qquad \gamma = \frac{C_p}{C_v} \qquad C_v = \frac{R}{\gamma - 1} \qquad C_p = \frac{\gamma R}{\gamma - 1}$$

Pour l'air (diatomique), $\gamma = 7/5 = 1{,}4$.

## Idée 4 · L'exercice du cours : chauffer à pression constante

Un gaz parfait ($C_p = \frac{7}{2}R$) de 5 L est chauffé à $P_0 = 1{,}013\times10^5$ Pa de 290 K à 350 K.

```etapes Résolution
Nombre de moles :: $n = P_0V_1/(RT_1) \approx 0{,}210$ mol.
Chaleur à P constante :: $Q = nC_p\Delta T = 0{,}210 \times 3{,}5 \times 8{,}314 \times 60 \approx 367$ J.
Travail :: $W = -P_0\Delta V = -nR\Delta T \approx -105$ J (le gaz pousse le piston).
Vérification :: $\Delta U = nC_v\Delta T \approx 262$ J, et $W + Q = -105 + 367 = 262$ J. Le premier principe est respecté.
```

## Idée 5 · Le tableau récapitulatif du gaz parfait

| Transformation | $Q$ | $W$ | $\Delta U$ | Relation |
|---|---|---|---|---|
| isotherme | $nRT\ln\frac{V_2}{V_1}$ | $-nRT\ln\frac{V_2}{V_1}$ | 0 | $P_1V_1 = P_2V_2$ |
| isochore | $nC_v\Delta T$ | 0 | $nC_v\Delta T$ | $P_1/T_1 = P_2/T_2$ |
| isobare | $nC_p\Delta T$ | $-P\Delta V$ | $nC_v\Delta T$ | $V_1/T_1 = V_2/T_2$ |
| adiabatique réversible | 0 | $nC_v\Delta T$ | $nC_v\Delta T$ | $PV^\gamma$ = cte |

**Lois de Laplace** (adiabatique réversible) : $PV^\gamma = \text{cte}$, $TV^{\gamma-1} = \text{cte}$, $T^\gamma P^{1-\gamma} = \text{cte}$.

**Exemple.** De l'air à 300 K est comprimé adiabatiquement avec un rapport volumique 8 : $T_2 = 300 \times 8^{0{,}4} \approx 689$ K. C'est pour ça qu'un moteur Diesel s'allume sans bougie.

## Idée 6 · Deux détentes célèbres

- **Joule-Gay-Lussac** : le gaz se détend dans le vide, récipients calorifugés et rigides. $W = 0$, $Q = 0$, donc **$\Delta U = 0$** (isoénergétique). Pour un gaz parfait, $T$ ne change pas.
- **Joule-Thomson** : le gaz traverse lentement un tampon poreux dans une conduite calorifugée. **$\Delta H = 0$** (isenthalpique). C'est ce qui se passe dans le détendeur d'un frigo.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours du Pr Ramadan : le format ci-dessous est déduit des exercices du cours (environ 30 % de cours, 70 % d'exercices, 1 h 30 supposée). Le correcteur attend la transformation nommée, la formule écrite, les températures en kelvins et le signe de chaque échange justifié. Exercice type : appliquer le premier principe à une transformation d'un gaz parfait et calculer $Q$, $W$, $\Delta U$ et $\Delta H$.

```etapes
Premier principe :: $\Delta U = W + Q$
Gaz parfait :: $\Delta U = n C_{v,m} \Delta T$ et $\Delta H = n C_{p,m} \Delta T$
Isobare :: $Q = \Delta H$
Adiabatique :: $Q = 0$, donc $\Delta U = W$
```

> [!astuce] Calcule toujours $\Delta U$ en premier : il ne dépend que des températures. Il te reste ensuite une seule inconnue entre $W$ et $Q$.

> [!attention] Ce qui coûte des points : confondre adiabatique et isotherme, et utiliser $C_p$ à la place de $C_v$ dans $\Delta U$.

## S'exercer

```exercice Exercices types
? De l'air ($\gamma = 1{,}4$) à 300 K est comprimé adiabatiquement et réversiblement, le volume est divisé par 8. Température finale en K (arrondi à 5 K) ?
reponse: 689 ~5
= $T_2 = T_1 (V_1/V_2)^{\gamma - 1} = 300 \times 8^{0{,}4} \approx 689$ K.

? Au cours d'un cycle, un système reçoit 500 J de chaleur. Quel travail reçoit-il, en J ?
reponse: -500
= Sur un cycle $\Delta U = 0$, donc $W = -Q = -500$ J : le système fournit 500 J de travail.

? 1 mol de gaz monoatomique passe de 300 K à 500 K à volume constant. Chaleur reçue en J (arrondi à 10 J) ?
reponse: 2494 ~10
= $Q = nC_v\Delta T = 1 \times 1{,}5 \times 8{,}314 \times 200 \approx 2494$ J.
```

## Flashcards

```cartes
Premier principe :: $\Delta U = W + Q$.
Cycle :: $\Delta U = 0$ donc $W = -Q$.
Enthalpie :: $H = U + PV$ ; à pression constante $\Delta H = Q_p$.
Relation de Mayer :: $C_p - C_v = R$.
Lois de Joule (gaz parfait) :: $\Delta U = nC_v\Delta T$ et $\Delta H = nC_p\Delta T$.
Loi de Laplace :: $PV^\gamma$ = cte (adiabatique réversible, gaz parfait).
Détente de Joule-Thomson :: Isenthalpique : $\Delta H = 0$.
Détente de Joule-Gay-Lussac :: Dans le vide, isoénergétique : $\Delta U = 0$.
```

## QCM du chapitre

```qcm
? Le premier principe s'écrit…
+ $\Delta U = W + Q$
- $\Delta U = W - Q$
- $\Delta U = Q / W$
= Convention du cours : $W$ et $Q$ reçus comptent positivement.

? Pour une transformation adiabatique, $\Delta U$ vaut…
- $Q$
+ $W$
- 0
= $Q = 0$ donc $\Delta U = W$.

? À pression constante, la chaleur échangée est égale à…
- $\Delta U$
+ $\Delta H$
- $W$
= $dH = \delta Q + V\,dP$ et $dP = 0$.

? La relation de Mayer est…
- $C_p + C_v = R$
+ $C_p - C_v = R$
- $C_p / C_v = R$
= Elle découle de $H = U + nRT$.

? Pour l'air, $\gamma$ vaut environ…
- 1,67
+ 1,4
- 1,33
= Diatomique : $\gamma = 7/5$.

? Lors d'une compression adiabatique, la température du gaz…
+ augmente
- reste constante
- diminue
= $\Delta U = W > 0$ donc $T$ monte.

? Pour un gaz parfait, l'énergie interne dépend…
- de la pression seule
+ de la température seule
- du volume seul
= Première loi de Joule.

? La détente de Joule-Thomson est…
- isochore
- isotherme
+ isenthalpique
= $\Delta H = 0$.

? Sur un cycle, un moteur qui fournit du travail ($W < 0$)…
+ reçoit globalement de la chaleur
- cède globalement de la chaleur
- n'échange pas de chaleur
= $W = -Q$ : si $W < 0$, alors $Q > 0$.

? Pour une isotherme de gaz parfait, $\Delta U$ vaut…
- $nC_v T$
+ 0
- $W$
= $T$ constante donc $\Delta U = nC_v\Delta T = 0$.

? La loi $TV^{\gamma-1}$ = cte s'applique à…
- toute transformation d'un gaz parfait
+ une adiabatique réversible d'un gaz parfait
- une isobare
= C'est une loi de Laplace.
```
