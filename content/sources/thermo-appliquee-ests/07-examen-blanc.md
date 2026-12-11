---
id: examen-blanc
titre: Révision et examen blanc
seance: Révision finale
importance: 4
---

## Avant de commencer

Ce chapitre suppose que tu as fait les six précédents. Une seule question pour vérifier que les signes sont en place.

```exercice Vérifie ton prérequis
? Un gaz cède 200 J de chaleur et reçoit 500 J de travail. $\Delta U$ en J ?
reponse: 300
= $\Delta U = W + Q = 500 - 200 = 300$ J.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tableau ».** Pour chaque étape d'un problème, remplis une ligne : transformation, $W$, $Q$, $\Delta U$. Vérifie que $\Delta U = W + Q$ à chaque ligne et que la somme des $\Delta U$ est nulle sur un cycle.

> [!piege] Recopier une formule du tableau récapitulatif sans vérifier que c'est la bonne transformation. Écris d'abord le nom de la transformation.

À la fin, tu as traité un sujet complet en conditions d'examen.

> [!attention] Aucun sujet de l'EST Salé n'a été fourni. Cet examen blanc reprend le style des exercices du cours (Clapeyron, trois chemins, machines). Mets à jour ce chapitre dès qu'un vrai sujet circule.

## Idée 1 · Méthode en cinq gestes

```etapes Résoudre un problème de thermodynamique
Dessiner :: Le chemin dans le diagramme $P$–$V$, avec les états numérotés.
Compléter les états :: $P$, $V$, $T$ de chaque état avec $PV = nRT$ et la loi de la transformation.
Calculer W et Q :: Avec la formule propre à chaque transformation.
Vérifier :: $\Delta U = nC_v\Delta T = W + Q$ à chaque étape.
Conclure :: Signe de chaque échange (reçu ou cédé), rendement ou COP si demandé.
```

## Idée 2 · Examen blanc (1 h 30, sans document)

**Exercice 1 (cours, 4 pts).** Définis : système fermé, grandeur intensive, transformation adiabatique, entropie créée.

**Exercice 2 (8 pts).** 0,5 mol de gaz parfait monoatomique ($C_v = \frac{3}{2}R$) est à l'état A : $T_A = 300$ K, $P_A = 2$ bar.

1. Détente isotherme réversible jusqu'à $P_B = 1$ bar. Calcule $W_{AB}$ et $Q_{AB}$.
2. Puis chauffage isochore jusqu'à $P_C = 2$ bar. Calcule $T_C$ et $Q_{BC}$.
3. Calcule $\Delta S_{AB}$.

**Exercice 3 (8 pts).** Un réfrigérateur fonctionne entre 280 K (intérieur) et 380 K (condenseur). Le fluide a $h_1 = 390$, $h_2 = 425$, $h_3 = h_4 = 250$ kJ/kg.

1. Calcule $q_F$, $w$ et le COP réel.
2. Calcule le COP de Carnot et compare.

```exercice Corrigé de l'examen blanc
? {examen-blanc} Exercice 2.1 : travail $W_{AB}$ en J (arrondi à 5 J).
reponse: -864 ~5
= Isotherme, $V$ double car $P$ est divisée par 2 : $W_{AB} = -nRT\ln 2 = -0{,}5 \times 8{,}314 \times 300 \times 0{,}693 \approx -864$ J. $Q_{AB} = +864$ J.

? {examen-blanc} Exercice 2.2 : température $T_C$ en K.
reponse: 600
= Isochore : $P_B/T_B = P_C/T_C$, avec $T_B = 300$ K. $T_C = 300 \times 2/1 = 600$ K. Puis $Q_{BC} = nC_v\Delta T = 0{,}5 \times 1{,}5 \times 8{,}314 \times 300 \approx 1871$ J.

? {examen-blanc} Exercice 2.3 : $\Delta S_{AB}$ en J/K (arrondi à 0,01).
reponse: 2.88 ~0.01
= $\Delta S = nR\ln 2 = 0{,}5 \times 8{,}314 \times 0{,}693 \approx 2{,}88$ J/K (ou $Q_{AB}/T = 864/300$).

? {examen-blanc} Exercice 3.1 : COP réel (arrondi à 0,1).
reponse: 4 ~0.1
= $q_F = 390 - 250 = 140$ kJ/kg, $w = 425 - 390 = 35$ kJ/kg, $COP = 140/35 = 4$.

? {examen-blanc} Exercice 3.2 : COP de Carnot (arrondi à 0,1).
reponse: 2.8 ~0.1
= $COP_{Carnot} = 280/(380 - 280) = 2{,}8$. Le COP réel (4) dépasse la limite de Carnot : l'énoncé est **incohérent**. Repère ce genre de contradiction : un COP réel est toujours inférieur au COP de Carnot entre les mêmes températures. (Sujet piège volontaire.)
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours du Pr Ramadan : le format ci-dessous est déduit des exercices du cours (environ 30 % de cours, 70 % d'exercices, 1 h 30 supposée). Le correcteur attend la transformation nommée, la formule écrite, les températures en kelvins et le signe de chaque échange justifié. Fais l'examen blanc en 1 h 30, sans document, puis compare ta copie au corrigé.

```etapes
Lire :: tout le sujet et nommer chaque transformation
Convertir :: températures en kelvins, volumes en m³, pressions en Pa
Rédiger :: formule, application numérique, unité, phrase de conclusion
Vérifier :: les signes de $W$ et $Q$ avec le sens physique
```

> [!astuce] Note dans la marge le nom de la transformation avant chaque calcul. La moitié des erreurs viennent d'une formule d'isotherme appliquée à une adiabatique.

> [!attention] Ce qui coûte des points : un résultat sans unité, et une conclusion qui ne dit pas si le gaz reçoit ou fournit l'énergie.

## Flashcards

```cartes
Ordre des gestes d'un problème :: Dessiner, compléter les états, calculer W et Q, vérifier ΔU, conclure.
Vérification d'un cycle :: La somme des ΔU des étapes est nulle.
COP réel et COP de Carnot :: Le COP réel est toujours inférieur au COP de Carnot.
```

## QCM du chapitre

```qcm
? Sur un cycle de trois étapes, $\Delta U_1 = 200$ J et $\Delta U_2 = -50$ J. $\Delta U_3$ vaut…
- 150 J
+ −150 J
- 250 J
= La somme sur un cycle est nulle.

? Un gaz parfait passe de 300 K à 600 K à volume constant. Sa pression…
+ double
- est divisée par deux
- ne change pas
= $P/T$ = cte à volume constant.

? Un moteur réel annonce 70 % de rendement entre 600 K et 300 K. C'est…
- possible
+ impossible
- le rendement de Carnot exact
= Carnot donne 50 % au maximum.

? Pour une détente isotherme d'un gaz parfait, $Q$ et $W$ sont…
- de même signe
+ opposés
- nuls
= $\Delta U = 0$ donc $Q = -W$.

? Pour calculer la chaleur d'un échangeur à pression constante, on utilise…
- $\Delta U$
+ $\Delta H$
- $W$
= $Q_p = \Delta H$.

? L'unité de $C_v$ molaire est…
- J/kg
+ J·mol⁻¹·K⁻¹
- J/K²
= Capacité molaire : par mole et par kelvin.

? Lors d'une compression adiabatique réversible de l'air, $\Delta S$ vaut…
+ 0
- $nR\ln(V_2/V_1)$
- $Q/T$ avec $Q \ne 0$
= Adiabatique réversible = isentropique.

? 1 atm vaut environ…
- 1 bar exactement
+ 1,013 bar
- 10 bar
= $1{,}01325\times10^5$ Pa.

? Dans la table du R134a, la pression de saturation…
+ augmente avec la température
- diminue avec la température
- ne dépend pas de la température
= 572 kPa à 20 °C, 1018 kPa à 40 °C.

? Un système reçoit $Q = 0$ et $W = 0$. Il est…
- forcément à l'équilibre
+ d'énergie interne constante
- à température nulle
= $\Delta U = 0$ (cas du système isolé).
```
