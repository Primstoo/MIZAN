---
id: travail-chaleur
titre: Travail des forces de pression et chaleur
seance: Chapitre I · énergie échangée
importance: 5
---

## Avant de commencer

Il faut savoir calculer une intégrale simple : $\int_{V_1}^{V_2} \frac{dV}{V} = \ln\frac{V_2}{V_1}$.

```exercice Vérifie ton prérequis
? Calcule $\int_{1}^{3} \frac{dV}{V}$ (arrondi à 0,01).
reponse: 1.10 ~0.01
= $\ln 3 - \ln 1 = \ln 3 \approx 1{,}10$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « aire sous la courbe ».** Sur le diagramme de Clapeyron (P en ordonnée, V en abscisse), le travail est l'aire sous le chemin suivi. Chemin différent, aire différente, travail différent.

> [!piege] Le signe moins de $\delta W = -P\,dV$ est l'erreur la plus fréquente. Une compression ($dV < 0$) donne $W > 0$ : le gaz **reçoit** du travail.

À la fin, tu sais calculer le travail pour une isochore, une isobare, une isotherme et contre une pression extérieure constante, et calculer une chaleur sensible ou latente.

## Idée 1 · D'où vient $\delta W = -P\,dV$

```html
<svg viewBox="0 0 340 120" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Cylindre et piston : la force F pousse le piston de dl, le volume diminue de S dl">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<path d="M20 25 h200 M20 95 h200 M20 25 v70" stroke="currentColor" stroke-width="3" fill="none"/>
<rect x="150" y="27" width="14" height="66" fill="#D9824F"/>
<path d="M164 60 h80" stroke="currentColor" stroke-width="2"/>
<path d="M310 60 h-60" stroke="#D9824F" stroke-width="3" marker-end="url(#fl)"/>
<defs><marker id="fl" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#D9824F"/></marker></defs>
<text x="275" y="50" fill="#D9824F">F</text><text x="60" y="65">gaz : P, V</text><text x="125" y="112">surface S, déplacement dl</text>
</g></svg>
```

La force pressante vaut $F = P\,S$. Le piston avance de $dl$, le volume change de $dV = -S\,dl$ en compression. Le travail reçu vaut :

$$\delta W = -P_{ext}\,dV \qquad W_{1 \to 2} = -\int_1^2 P_{ext}\,dV$$

Pour une transformation lente (quasi statique), $P_{ext} = P$ du gaz.

## Idée 2 · Quatre formules de travail à connaître

| Transformation | Travail reçu $W$ |
|---|---|
| isochore ($V$ = cte) | $0$ |
| isobare ($P$ = cte) | $-P(V_2 - V_1)$ |
| isotherme, gaz parfait ($PV$ = cte) | $-P_1V_1 \ln\frac{V_2}{V_1} = -nRT\ln\frac{V_2}{V_1}$ |
| irréversible contre $P_{ext}$ constante | $-P_{ext}(V_2 - V_1)$ |
| polytropique ($PV^k$ = cte) | $\frac{P_2V_2 - P_1V_1}{k - 1}$ |

```etapes Le travail isotherme, pas à pas
Écrire la définition :: $W = -\int_{V_1}^{V_2} P\,dV$.
Remplacer P :: Isotherme d'un gaz parfait : $PV = C$, donc $P = C/V$.
Intégrer :: $W = -C\int_{V_1}^{V_2} \frac{dV}{V} = -C\ln\frac{V_2}{V_1}$.
Identifier C :: $C = P_1V_1 = nRT$, donc $W = -nRT\ln\frac{V_2}{V_1}$.
```

## Idée 3 · L'exercice du cours : trois chemins, trois travaux

Du diazote passe de l'état 1 ($P_1 = 1$ bar, $V_1 = 3$ L) à l'état 2 ($P_2 = 3$ bar, $V_2 = 1$ L).

```html
<svg viewBox="0 0 300 200" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Diagramme de Clapeyron : trois chemins entre l'état 1 en bas à droite et l'état 2 en haut à gauche">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<path d="M40 180 V15 M40 180 H285" stroke="currentColor" stroke-width="2"/>
<text x="20" y="20">P</text><text x="278" y="196">V</text>
<circle cx="250" cy="160" r="4"/><text x="256" y="156">1</text>
<circle cx="90" cy="40" r="4"/><text x="72" y="36">2</text>
<path d="M250 160 V40 H90" stroke="#D9824F" stroke-width="2.5" fill="none"/><text x="230" y="30" fill="#D9824F">a</text>
<path d="M250 160 H90 V40" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" fill="none"/><text x="160" y="176">b</text>
<path d="M250 160 Q120 150 90 40" stroke="currentColor" stroke-width="2" fill="none"/><text x="140" y="120">c</text>
</g></svg>
```

$P_1V_1 = P_2V_2 = 3$ bar·L : les deux états sont à la même température.

- **Chemin a** (isochore puis isobare à 3 bar) : $W = 0 - 3\times10^5 \times (1 - 3)\times10^{-3} = +600$ J.
- **Chemin b** (isobare à 1 bar puis isochore) : $W = -10^5 \times (1 - 3)\times10^{-3} + 0 = +200$ J.
- **Chemin c** (isotherme) : $W = -300 \ln\frac{1}{3} \approx +330$ J.

> [!retenir] Même départ, même arrivée, trois travaux différents : **le travail dépend du chemin**. Comme $T_1 = T_2$, $\Delta U = 0$ et donc $Q = -W$ : $-600$, $-200$ et $-330$ J. Le gaz cède de la chaleur dans les trois cas.

## Idée 4 · La chaleur sensible : $Q = mc\,\Delta T$

Quand la température change sans changement d'état :

$$Q = m\,c\,(T_2 - T_1) = n\,C\,(T_2 - T_1)$$

- $c$ : capacité calorifique **massique** (J·kg⁻¹·K⁻¹) ; $C$ : **molaire** (J·mol⁻¹·K⁻¹) ; $C = M c$.
- À volume constant on utilise $C_v$, à pression constante $C_p$.

**Exemple.** Chauffer 1 kg d'eau ($c = 4185$ J·kg⁻¹·K⁻¹) de 20 à 80 °C : $Q = 1 \times 4185 \times 60 = 251\,100$ J ≈ 251 kJ.

Pour un gaz parfait, le cours donne les rapports :

| Gaz | $C_v/R$ | $C_p/R$ |
|---|---|---|
| monoatomique (He, Ar) | 3/2 | 5/2 |
| diatomique (N₂, O₂, air) | 5/2 | 7/2 |

## Idée 5 · La chaleur latente : changer d'état sans changer de température

$$Q = m\,L$$

$L_f$ (fusion), $L_v$ (vaporisation), $L_s$ (sublimation). Pendant le changement d'état, la température reste constante.

**Exemple.** Fondre 0,5 kg de glace ($L_f = 334$ kJ/kg) : $Q = 0{,}5 \times 334 = 167$ kJ.

**Expérience de Joule** (cours) : une résistance $R$ parcourue par $I$ pendant $t$ chauffe l'eau et le calorimètre : $(m + m_0)\,c\,(T_2 - T_1) = R I^2 t$, où $m_0$ est l'équivalent en eau du calorimètre.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours du Pr Ramadan : le format ci-dessous est déduit des exercices du cours (environ 30 % de cours, 70 % d'exercices, 1 h 30 supposée). Le correcteur attend la transformation nommée, la formule écrite, les températures en kelvins et le signe de chaque échange justifié. Exercice type : calculer le travail reçu par un gaz entre deux états, par trois chemins différents (isobare puis isochore, isotherme, etc.).

```etapes
Formule :: $\delta W = -P_{ext}\, dV$
Isochore :: $W = 0$
Isobare :: $W = -P\,(V_2 - V_1)$
Isotherme d'un gaz parfait :: $W = -nRT \ln\frac{V_2}{V_1}$
```

> [!astuce] Contrôle le signe avec le sens physique : une compression ($V$ diminue) donne $W > 0$, le gaz reçoit du travail. Si ton calcul dit l'inverse, cherche le signe moins oublié.

> [!attention] Ce qui coûte des points : le signe moins oublié, et conclure que le travail ne dépend pas du chemin (c'est $\Delta U$ qui n'en dépend pas).

## S'exercer

```exercice Exercices types
? 2 mol d'un gaz parfait sont comprimées de façon isotherme à 300 K de 20 L à 10 L. Calcule le travail reçu en joules (R = 8,314, arrondi à 10 J près).
reponse: 3458 ~10
= $W = -nRT\ln\frac{V_2}{V_1} = -2 \times 8{,}314 \times 300 \times \ln\frac{1}{2} \approx +3458$ J. Positif : compression.

? Un gaz se détend contre la pression atmosphérique constante $10^5$ Pa de 2 L à 5 L. Travail reçu en joules ?
reponse: -300
= $W = -P_{ext}(V_2 - V_1) = -10^5 \times 3\times10^{-3} = -300$ J.

? Chaleur pour faire passer 2 mol de diazote de 300 K à 400 K à pression constante ($C_p = \frac{7}{2}R$) ? Réponse en J, arrondie à 10 J.
reponse: 5820 ~10
= $Q = nC_p\Delta T = 2 \times 3{,}5 \times 8{,}314 \times 100 \approx 5820$ J.
```

## Flashcards

```cartes
Travail élémentaire :: $\delta W = -P_{ext}\,dV$ (convention : reçu positif).
Travail isobare :: $W = -P(V_2 - V_1)$.
Travail isotherme gaz parfait :: $W = -nRT\ln(V_2/V_1)$.
Travail isochore :: $W = 0$.
Chaleur sensible :: $Q = mc\Delta T = nC\Delta T$.
Chaleur latente :: $Q = mL$, à température constante.
Cv et Cp d'un gaz diatomique :: $C_v = \frac{5}{2}R$, $C_p = \frac{7}{2}R$.
Le travail est-il une fonction d'état ? :: Non : il dépend du chemin (aire sous la courbe en P-V).
```

## QCM du chapitre

```qcm
? Lors d'une compression, le travail reçu par le gaz est…
+ positif
- négatif
- nul
= $dV < 0$ donc $\delta W = -P\,dV > 0$.

? Le travail d'une transformation isochore vaut…
- $-P\,\Delta V$
+ $0$
- $nRT\ln 2$
= Le volume ne change pas : pas de déplacement du piston.

? Sur un diagramme de Clapeyron, le travail correspond…
+ à l'aire sous la courbe du chemin suivi
- à la pente de la courbe
- à la hauteur du point final
= $|W| = \int P\,dV$ : c'est une aire.

? Pour une isotherme d'un gaz parfait, $W$ vaut…
- $-P(V_2 - V_1)$
+ $-nRT\ln(V_2/V_1)$
- $nC_v(T_2 - T_1)$
= On remplace $P$ par $nRT/V$ et on intègre.

? Dans l'exercice du cours, pourquoi les trois chemins donnent-ils des travaux différents ?
- parce que $\Delta U$ change
+ parce que le travail dépend du chemin
- parce que la température finale change
= Les états 1 et 2 sont les mêmes, mais l'aire sous chaque chemin diffère.

? Un gaz se détend de 1 L à 3 L contre $P_{ext} = 2\times10^5$ Pa. $W$ vaut…
- +400 J
+ −400 J
- −4 J
= $W = -2\times10^5 \times 2\times10^{-3} = -400$ J.

? Pour un gaz diatomique, $C_p$ vaut…
- $\frac{3}{2}R$
- $\frac{5}{2}R$
+ $\frac{7}{2}R$
= Diatomique : $C_v = \frac{5}{2}R$ et $C_p = \frac{7}{2}R$.

? Pendant la fusion de la glace à 0 °C, la température…
- augmente
+ reste constante
- diminue
= La chaleur latente sert au changement d'état, pas à chauffer.

? Pour passer de la capacité massique $c$ à la capacité molaire $C$, on…
+ multiplie par la masse molaire $M$
- divise par la masse molaire $M$
- multiplie par $R$
= $C = M c$.

? La chaleur nécessaire pour vaporiser une masse $m$ vaut…
- $m c \Delta T$
+ $m L_v$
- $L_v / m$
= Chaleur latente de vaporisation.

? Dans l'expérience de Joule, $m_0$ désigne…
- la masse de la résistance
+ l'équivalent en eau du calorimètre
- la masse d'eau évaporée
= Le calorimètre absorbe aussi de la chaleur, comptée comme une masse d'eau $m_0$.
```
