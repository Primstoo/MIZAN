---
id: changement-phase-frigo
titre: Changement de phase, machine frigorifique et TP R134a
seance: Chapitre II · corps pur et machines à vapeur · TP
importance: 5
---

## Avant de commencer

Il faut savoir qu'à pression constante la chaleur échangée est une différence d'enthalpies : $Q_p = \Delta H$ (chapitre 3).

```exercice Vérifie ton prérequis
? Un fluide entre dans un échangeur avec $h = 400$ kJ/kg et en sort avec $h = 250$ kJ/kg, à pression constante. Chaleur reçue par kilogramme, en kJ/kg ?
reponse: -150
= $q = h_{sortie} - h_{entrée} = 250 - 400 = -150$ kJ/kg : le fluide cède 150 kJ/kg (c'est un condenseur).
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tour du circuit ».** Une machine à vapeur ou un frigo, c'est un fluide qui fait le tour de quatre appareils. À chaque appareil, une seule question : la pression change-t-elle, et l'enthalpie ?

> [!piege] Le détendeur ne refroidit pas « parce qu'il retire de la chaleur » : il est **isenthalpique** ($h_4 = h_3$). C'est la chute de pression qui fait chuter la température.

À la fin, tu sais lire une table de saturation, calculer un titre en vapeur et faire le bilan d'une machine frigorifique à compression.

## Idée 1 · Le palier de changement d'état

Dans les diagrammes $(P, V)$ et $(P, T)$ du cours, un corps pur peut être solide, liquide, gaz, ou en **équilibre de deux phases**. Sous la courbe en cloche du diagramme de Clapeyron, liquide et vapeur coexistent : la pression et la température y sont liées (pression de saturation).

**Titre en vapeur** $x$ = masse de vapeur / masse totale ($0 \le x \le 1$). Le volume massique du mélange vaut :

$$v = (1 - x)\,v_L + x\,v_G \quad\Longrightarrow\quad x = \frac{v - v_L}{v_G - v_L}$$

C'est la **règle du levier** : $x$ se lit comme le rapport des longueurs $LA/LG$ sur le palier.

**Exemple (table du TP).** R134a à 20 °C : $v_L = 0{,}0008$ m³/kg, $v_G = 0{,}0360$ m³/kg. Un mélange de volume massique 0,0100 m³/kg a $x = (0{,}0100 - 0{,}0008)/(0{,}0360 - 0{,}0008) \approx 0{,}26$ : 26 % de vapeur.

## Idée 2 · La relation de Clapeyron

$$l_v = T\,(v_G - v_L)\,\frac{dP}{dT}$$

Si on néglige $v_L$ et qu'on traite la vapeur en gaz parfait ($r = R/M$), on intègre :

$$\ln\frac{P_{eq}}{P_{ref}} = \frac{l_v}{r}\left(\frac{1}{T_{ref}} - \frac{1}{T_{eq}}\right)$$

**Exemple.** L'eau bout à 100 °C sous 1,013 bar ($l_v = 2257$ kJ/kg, $r = 462$ J·kg⁻¹·K⁻¹). À 90 °C : $P \approx 0{,}71$ bar. C'est pourquoi l'eau bout à plus basse température en montagne.

## Idée 3 · La machine frigorifique à compression (TP)

```html
<svg viewBox="0 0 360 200" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Circuit frigorifique : compresseur de 1 à 2, condenseur de 2 à 3, détendeur de 3 à 4, évaporateur de 4 à 1">
<g font-family="sans-serif" font-size="12" fill="currentColor" text-anchor="middle">
<rect x="250" y="70" width="80" height="34" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="290" y="91">condenseur</text>
<rect x="30" y="70" width="80" height="34" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><text x="70" y="91">évaporateur</text>
<circle cx="180" cy="170" r="20" fill="none" stroke="#D9824F" stroke-width="3"/><text x="180" y="198">compresseur</text>
<path d="M165 12 l30 16 v-16 l-30 16 z" fill="none" stroke="currentColor" stroke-width="2"/><text x="180" y="46">détendeur</text>
<path d="M70 104 V170 H160 M200 170 H290 V104 M290 70 V20 H197 M163 20 H70 V70" stroke="currentColor" stroke-width="2" fill="none"/>
<text x="115" y="162" fill="#D9824F">1</text><text x="245" y="162" fill="#D9824F">2</text><text x="245" y="14" fill="#D9824F">3</text><text x="115" y="14" fill="#D9824F">4</text>
<text x="20" y="140">reçoit QF</text><text x="335" y="140">cède Qc</text><text x="180" y="140">reçoit W</text>
</g></svg>
```

Repérage du tableau du TP : 1 sortie de l'évaporateur ($T_1$, $P_1$), 2 sortie du compresseur ($T_2$, $P_2$), 3 sortie du condenseur ($T_3$, $P_2$), 4 sortie du détendeur ($T_4$, $P_1$). Les inégalités notées en TP : $P_2 > P_1$, $T_2 > T_1$, $T_2 > T_3$, $T_4 < T_3$, $T_1 > T_4$.

```etapes Le tour du fluide
1 → 2, compresseur :: Compression supposée adiabatique : $w = h_2 - h_1 > 0$. Pression et température montent.
2 → 3, condenseur :: À pression haute constante, la vapeur se condense et cède $q_c = h_3 - h_2 < 0$ à l'air de la pièce.
3 → 4, détendeur :: Détente isenthalpique : $h_4 = h_3$. La pression chute, le fluide devient un mélange froid.
4 → 1, évaporateur :: À pression basse constante, le mélange s'évapore en prenant $q_F = h_1 - h_4 > 0$ à l'intérieur du frigo.
```

$$COP = \frac{q_F}{w} = \frac{h_1 - h_4}{h_2 - h_1}$$

> [!prof] Les diapositives numérotent les états autrement ($Q_c = H_4 - H_3$, $Q_F = H_7 - H_6$, $W = H_3 - H_7$, $H_4 = H_6$). La méthode est la même : chaleur dans un échangeur = différence d'enthalpies, travail du compresseur = différence d'enthalpies.

## Idée 4 · Exemple chiffré avec la table du R134a

Le fluide se condense à 40 °C. La table du TP donne à 40 °C : $P = 1017{,}6$ kPa, $h_L = 256{,}6$ kJ/kg, $h_G = 419{,}8$ kJ/kg. On sort du condenseur en liquide saturé : $h_3 = 256{,}6$ kJ/kg, donc $h_4 = 256{,}6$ kJ/kg. On prend (valeurs d'énoncé) $h_1 = 395$ kJ/kg et $h_2 = 425$ kJ/kg.

- $q_F = 395 - 256{,}6 = 138{,}4$ kJ/kg ;
- $w = 425 - 395 = 30$ kJ/kg ;
- $q_c = 256{,}6 - 425 = -168{,}4$ kJ/kg, et on vérifie $w + q_F + q_c = 0$ ;
- $COP = 138{,}4 / 30 \approx 4{,}6$.

> [!attention] Les valeurs $h_1$ et $h_2$ sont choisies pour l'exemple : seules les valeurs à 40 °C viennent de la table photographiée en TP (page « HFC-134a Saturation Properties, Temperature Table »).

## Idée 5 · Machines à vapeur : cycles de Rankine et de Hirn

Le **cycle de Rankine** est le frigo « à l'envers » : une pompe comprime l'eau liquide, la chaudière la vaporise à pression constante, la turbine détend la vapeur (travail fourni), le condenseur la reliquéfie. Le **cycle de Hirn** ajoute une **surchauffe** de la vapeur avant la turbine : meilleur rendement et vapeur moins humide en sortie de turbine.

$$\eta = \frac{-(w_{turbine} + w_{pompe})}{q_{chaudière}}$$

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours du Pr Ramadan : le format ci-dessous est déduit des exercices du cours (environ 30 % de cours, 70 % d'exercices, 1 h 30 supposée). Le correcteur attend la transformation nommée, la formule écrite, les températures en kelvins et le signe de chaque échange justifié. Exercice type (TP R134a) : faire le bilan d'une machine frigorifique à partir des enthalpies lues aux différents états.

```etapes
Évaporateur :: le fluide reçoit $Q_F$, égal à la différence d'enthalpies à la sortie et à l'entrée
Compresseur :: le fluide reçoit $W$, différence d'enthalpies entre la sortie et l'entrée
Condenseur :: le fluide cède $Q_c$
Détendeur :: isenthalpique, l'enthalpie de sortie est égale à celle d'entrée
```

> [!astuce] Repère d'abord le détendeur : deux états ont la même enthalpie, ce qui te donne une valeur gratuite. Le reste du bilan s'enchaîne ensuite.

> [!attention] Ce qui coûte des points : se tromper de numérotation des états (les diapos en utilisent une autre), et un COP calculé avec $Q_c$ au lieu de $Q_F$.

## S'exercer

```exercice Exercices types
? Avec $h_1 = 390$, $h_2 = 420$, $h_3 = h_4 = 240$ kJ/kg, calcule le COP de la machine frigorifique.
reponse: 5
= $COP = (390 - 240)/(420 - 390) = 150/30 = 5$.

? R134a à 20 °C : $v_L = 0{,}0008$ et $v_G = 0{,}0360$ m³/kg. Titre d'un mélange de volume massique 0,0184 m³/kg ?
reponse: 0.5 ~0.01
= $x = (0{,}0184 - 0{,}0008)/(0{,}0352) = 0{,}5$.

? Dans le même cycle ($h_1 = 390$, $h_2 = 420$, $h_3 = 240$), chaleur échangée au condenseur en kJ/kg ?
reponse: -180
= $q_c = h_3 - h_2 = 240 - 420 = -180$ kJ/kg.
```

## Flashcards

```cartes
Titre en vapeur :: $x = m_{vapeur}/m_{totale} = (v - v_L)/(v_G - v_L)$.
Relation de Clapeyron :: $l_v = T(v_G - v_L)\,dP/dT$.
Détendeur :: Isenthalpique : $h_4 = h_3$.
Compresseur adiabatique :: $w = h_2 - h_1$.
COP du frigo à compression :: $(h_1 - h_4)/(h_2 - h_1)$.
Évaporateur :: Le fluide s'évapore à basse pression en prenant la chaleur du froid.
Condenseur :: Le fluide se condense à haute pression en cédant la chaleur.
Cycle de Hirn :: Rankine + surchauffe de la vapeur avant la turbine.
```

## QCM du chapitre

```qcm
? Dans l'évaporateur d'un frigo, le fluide…
+ reçoit de la chaleur et s'évapore
- cède de la chaleur et se condense
- reçoit du travail
= Il prend la chaleur à l'intérieur du frigo.

? La détente dans le détendeur est…
- isotherme
- isobare
+ isenthalpique
= Détente de Joule-Thomson : $h_4 = h_3$.

? Le titre en vapeur d'un liquide saturé vaut…
+ 0
- 0,5
- 1
= Aucune vapeur.

? Où la pression est-elle la plus haute dans le circuit ?
- dans l'évaporateur
+ dans le condenseur
- à la sortie du détendeur
= $P_2 > P_1$ : condenseur entre le compresseur et le détendeur.

? Le travail massique du compresseur adiabatique vaut…
- $h_1 - h_4$
+ $h_2 - h_1$
- $h_3 - h_2$
= Premier principe pour un système ouvert sans chaleur.

? Avec $q_F = 150$ kJ/kg et $w = 50$ kJ/kg, le COP vaut…
- 0,33
+ 3
- 200
= $COP = q_F/w = 3$.

? D'après la relation de Clapeyron, quand la pression baisse, la température d'ébullition…
+ baisse
- monte
- ne change pas
= D'où l'ébullition à moins de 100 °C en altitude.

? Sur le palier liquide-vapeur, à pression fixée, la température…
- monte avec le titre
+ reste constante
- baisse avec le titre
= Le changement d'état se fait à $T$ constante.

? Le cycle de Hirn diffère du cycle de Rankine par…
- l'absence de condenseur
+ la surchauffe de la vapeur
- une détente isenthalpique
= La vapeur est surchauffée avant la turbine.

? Pourquoi $T_4 < T_3$ dans le circuit du TP ?
- parce que le détendeur retire de la chaleur
+ parce que la pression chute dans le détendeur
- parce que le compresseur refroidit le fluide
= La détente isenthalpique fait passer le fluide à basse pression, donc à basse température de saturation.

? Dans la table du R134a, la colonne « LATENT $h_{fg}$ » donne…
- l'enthalpie du liquide saturé
+ la chaleur latente $h_G - h_L$
- l'entropie de la vapeur saturée
= À 40 °C : 419,8 − 256,6 ≈ 163 kJ/kg.
```
