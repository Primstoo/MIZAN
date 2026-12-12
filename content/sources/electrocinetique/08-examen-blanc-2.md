---
id: examen-blanc-2
titre: Examen blanc n°2 corrigé
seance: Révision · deuxième sujet complet (format supposé)
importance: 4
---

## Avant de commencer

Ce sujet couvre **les quatre parties du programme** dans les proportions de l'examen supposé : valeurs initiales et finales, RC, RL, puis RLC. Fais d'abord l'examen blanc du chapitre « Révision ».

```exercice Vérifie ton prérequis
? Un condensateur déchargé est branché à $t = 0$. Que vaut $u_C(0^+)$ ?
reponse: 0
= $u_C$ est continu : il vaut encore $0$ juste après la fermeture.
```

## Comment aborder ce chapitre

> [!astuce] Chronomètre 1 h 30, sans calculatrice programmable. Commence par l'exercice I (valeurs en $0^+$ et à l'infini) : c'est le plus rapide et il sert de vérification pour les trois autres.

> [!piege] Le piège de ce sujet est la dernière question de l'exercice IV : l'énergie perdue dans la résistance d'un RLC soumis à un échelon. Beaucoup cherchent une intégrale compliquée, alors qu'un bilan d'énergie la donne en une ligne.

À la fin, tu sais traiter un sujet complet et tu sais où partent les points.

> [!attention] Le barème est **supposé** (aucune annale ni barème reçus) : il suit la répartition 15 / 30 / 20 / 35 % du module, ramenée sur 20.

## Le sujet

**Exercice I · Valeurs initiales et finales (3 points)**

Un générateur $E = 20\ \text{V}$ alimente, à travers $R_1 = 5\ \text{k}\Omega$, deux branches en parallèle : un condensateur $C = 2\ \mu\text{F}$, et une branche $R_2 = 5\ \text{k}\Omega$ en série avec une bobine idéale $L = 1\ \text{H}$. À $t = 0$, on ferme l'interrupteur ; tout est au repos.

1. Donne $u_C(0^+)$, $i_L(0^+)$ et le courant $i$ débité par le générateur en $0^+$.
2. Donne $u_C$, $i_L$ et $i$ en régime permanent.
3. Calcule $\dfrac{du_C}{dt}(0^+)$.

**Exercice II · Circuit RC (6 points)**

$E = 9\ \text{V}$, $R = 20\ \text{k}\Omega$, $C = 50\ \mu\text{F}$, condensateur déchargé, interrupteur fermé à $t = 0$.

1. Établis l'équation différentielle vérifiée par $u_C$.
2. Résous-la et donne $\tau$.
3. À quel instant $u_C = 6\ \text{V}$ ?
4. Fais le bilan d'énergie de la charge complète.
5. Une fois chargé, on décharge le condensateur dans $R' = 10\ \text{k}\Omega$ seule. Donne la nouvelle constante de temps et le courant en $0^+$.

**Exercice III · Bobine réelle (4 points)**

Une bobine réelle ($L = 0{,}2\ \text{H}$, $r = 5\ \Omega$) est en série avec $R = 15\ \Omega$ et $E = 10\ \text{V}$. Interrupteur fermé à $t = 0$, courant nul avant.

1. Donne $I_\infty$ et $\tau$.
2. Que mesure un voltmètre aux bornes de la bobine en $0^+$, puis en régime permanent ?
3. À quel instant $i = 0{,}4\ \text{A}$ ?

**Exercice IV · RLC série (7 points)**

$L = 50\ \text{mH}$, $C = 2\ \mu\text{F}$, $R = 100\ \Omega$, échelon $E = 12\ \text{V}$ à $t = 0$, condensateur déchargé, courant nul.

1. Écris l'équation de $u_C$ sous forme canonique ; calcule $\omega_0$, $\lambda$, $Q$ et $R_c$.
2. Quel est le régime ? Calcule $\Omega$ et la pseudo-période $T$.
3. Donne $u_C(t)$ en justifiant les deux constantes.
4. Calcule la valeur et l'instant du premier maximum de $u_C$.
5. Quelle énergie la résistance a-t-elle dissipée une fois le régime permanent atteint ?

## Corrigé · Exercice I

```etapes En 0⁺ (1 point)
Continuité :: $u_C(0^+) = 0$ et $i_L(0^+) = 0$
Conséquence :: le condensateur se comporte comme un fil, la branche de la bobine ne prend aucun courant
Courant débité :: $i(0^+) = E/R_1 = 20/5000 = 4\ \text{mA}$, qui va entièrement dans $C$
```

```etapes Régime permanent (1 point)
Modèles :: condensateur = interrupteur ouvert, bobine = fil
Circuit restant :: $E$, $R_1$ et $R_2$ en série : $i = E/(R_1 + R_2) = 2\ \text{mA}$
Valeurs :: $i_L = 2\ \text{mA}$, $u_C = R_2\,i = 10\ \text{V}$
```

**Question 3 (1 point).** $C\,\dfrac{du_C}{dt} = i_C$, et en $0^+$ tout le courant passe dans $C$ : $\dfrac{du_C}{dt}(0^+) = \dfrac{4\times10^{-3}}{2\times10^{-6}} = 2000\ \text{V/s}$.

> [!retenir] En $0^+$, remplace chaque condensateur par une source de tension égale à sa tension initiale, et chaque bobine par une source de courant égale à son courant initial. Ici, les deux valent 0 : fil pour $C$, coupure pour $L$.

Toutes ces valeurs ont été confirmées par une résolution numérique du circuit.

## Corrigé · Exercice II

**1. Équation (1 point).** Loi des mailles $E = R i + u_C$ avec $i = C\,\dfrac{du_C}{dt}$ :

$$\tau\,\frac{du_C}{dt} + u_C = E, \qquad \tau = RC = 1\ \text{s}.$$

**2. Solution (1,5 point).** Régime libre $A\,e^{-t/\tau}$ plus régime permanent $E$, puis $u_C(0) = 0$ donne $A = -E$ : $u_C(t) = 9\,(1 - e^{-t})$ en volts, $t$ en secondes.

**3. Instant (1 point).** $9(1 - e^{-t}) = 6$ donne $e^{-t} = 1/3$, soit $t = \tau\ln 3 \approx 1{,}099\ \text{s}$.

**4. Bilan (1,5 point).**

| | Formule | Valeur |
|---|---|---|
| fournie par le générateur | $C E^2$ | $4{,}05\ \text{mJ}$ |
| stockée dans $C$ | $\tfrac12 C E^2$ | $2{,}025\ \text{mJ}$ |
| dissipée dans $R$ | $\tfrac12 C E^2$ | $2{,}025\ \text{mJ}$ |

L'énergie dissipée a été vérifiée en intégrant $R i^2$ numériquement : la moitié exacte, quelle que soit $R$.

**5. Décharge (1 point).** $\tau' = R'C = 0{,}5\ \text{s}$. En $0^+$, $u_C = 9\ \text{V}$ (continuité) et $i = -9/10\,000 = -0{,}9\ \text{mA}$ (signe moins : le courant circule dans l'autre sens que pendant la charge).

## Corrigé · Exercice III

**1 (1,5 point).** Résistance totale de la maille $R + r = 20\ \Omega$ : $I_\infty = 10/20 = 0{,}5\ \text{A}$ et $\tau = \dfrac{L}{R + r} = 10\ \text{ms}$.

> [!piege] Oublier $r$ dans la constante de temps. Elle compte pour $\tau$ **et** pour $I_\infty$.

**2 (1,5 point).** Le voltmètre mesure $u = L\dfrac{di}{dt} + r\,i$.
- En $0^+$ : $i = 0$, donc $u = E - R\cdot 0 = 10\ \text{V}$ ; toute la tension est sur la bobine.
- En régime permanent : $\dfrac{di}{dt} = 0$, donc $u = r\,I_\infty = 2{,}5\ \text{V}$, et non 0 comme pour une bobine idéale.

**3 (1 point).** $0{,}5(1 - e^{-t/\tau}) = 0{,}4$ donne $e^{-t/\tau} = 0{,}2$, soit $t = \tau\ln 5 \approx 16{,}09\ \text{ms}$ (vérifié numériquement).

## Corrigé · Exercice IV

**1 (2 points).** $LC\,\ddot u_C + RC\,\dot u_C + u_C = E$, soit

$$\ddot u_C + 2\lambda\,\dot u_C + \omega_0^2\,u_C = \omega_0^2 E.$$

| Paramètre | Calcul | Valeur |
|---|---|---|
| $\omega_0$ | $1/\sqrt{5\times10^{-2}\times2\times10^{-6}} = 1/\sqrt{10^{-7}}$ | $3162{,}3\ \text{rad/s}$ |
| $\lambda$ | $R/2L$ | $1000\ \text{s}^{-1}$ |
| $Q$ | $L\omega_0/R$ | $1{,}58$ |
| $R_c$ | $2\sqrt{L/C} = 2\sqrt{25\,000}$ | $316{,}2\ \Omega$ |

**2 (1 point).** $R < R_c$ (ou $Q > \tfrac12$) : régime **pseudo-périodique**. $\Omega = \sqrt{10^7 - 10^6} = 3000\ \text{rad/s}$ et $T = 2\pi/\Omega \approx 2{,}094\ \text{ms}$.

> [!astuce] Les données sont choisies pour que $\omega_0^2 - \lambda^2 = 9\times10^6$ tombe juste. Si ton $\Omega$ n'est pas un nombre rond dans un sujet d'examen, revérifie $\lambda$.

**3 (1,5 point).** $u_C = E + e^{-\lambda t}(A\cos\Omega t + B\sin\Omega t)$. $u_C(0) = 0$ donne $A = -E$. $i(0) = C\dot u_C(0) = 0$ donne $-\lambda A + \Omega B = 0$, soit $B = -\dfrac{\lambda}{\Omega}E = -4\ \text{V}$ :

$$u_C(t) = 12 - e^{-1000t}\left(12\cos 3000t + 4\sin 3000t\right).$$

**4 (1,5 point).** Premier maximum quand $i = 0$ pour la première fois, à $t = \pi/\Omega \approx 1{,}047\ \text{ms}$ :

$$u_{max} = E\left(1 + e^{-\lambda\pi/\Omega}\right) = 12\left(1 + e^{-\pi/3}\right) \approx 16{,}21\ \text{V}.$$

**5 (1 point).** Bilan d'énergie entre $t = 0$ et l'infini. La charge finale est $q = CE$ : le générateur a fourni $qE = CE^2 = 0{,}288\ \text{mJ}$. À la fin, $i = 0$ (bobine vide) et $C$ stocke $\tfrac12 CE^2 = 0{,}144\ \text{mJ}$. La résistance a donc dissipé $0{,}144\ \text{mJ}$, la moitié, exactement comme dans un RC.

> [!retenir] La moitié de l'énergie fournie part toujours en chaleur quand on charge un condensateur à travers une résistance, que la bobine soit là ou non, et quelle que soit la valeur de $R$. Vérifié ici par intégration numérique de $R i^2$.

## Ce qui tombe à l'examen

- **Les valeurs en $0^+$ et à l'infini** ouvrent presque tous les sujets : c'est la partie la plus rentable, fais-la en premier.
- **La justification par la continuité** est notée à part : écris « $u_C$ est continu car l'énergie $\tfrac12 C u_C^2$ ne peut pas varier instantanément ».
- **Les deux conditions initiales** d'un second ordre : sans $i(0) = 0$ traduit en $\dot u_C(0) = 0$, la constante $B$ est fausse et toute la suite aussi.

## S'auto-corriger

```exercice Exercice I
? Que vaut $u_C$ (en V) en régime permanent ?
reponse: 10
= Condensateur ouvert, bobine = fil : $u_C = R_2 \cdot E/(R_1 + R_2) = 10\ \text{V}$.
```

```exercice Exercice II
? À quel instant (en s) $u_C$ atteint-il 6 V ?
reponse: 1.099 ~0.01
= $t = \tau\ln 3$ avec $\tau = 1\ \text{s}$.
```

```exercice Exercice III
? Que lit le voltmètre (en V) aux bornes de la bobine réelle en régime permanent ?
reponse: 2.5
= $u = r\,I_\infty = 5 \times 0{,}5$.
```

```exercice Exercice IV
? Valeur (en V) du premier maximum de $u_C$ ?
reponse: 16.21 ~0.05
= $u_{max} = 12\,(1 + e^{-\pi/3})$.
```

## Flashcards

```cartes
Grandeurs continues :: $u_C$ et $i_L$, jamais $i_C$ ni $u_L$
En 0⁺ :: condensateur déchargé = fil, bobine sans courant = coupure
Régime permanent continu :: condensateur = interrupteur ouvert, bobine idéale = fil
Bobine réelle en régime permanent :: tension $r\,I$, pas zéro
Charge d'un condensateur à travers R :: la moitié de l'énergie fournie est dissipée
Premier maximum d'un RLC à un échelon :: $t = \pi/\Omega$, $u_{max} = E(1 + e^{-\lambda\pi/\Omega})$
```

## QCM du chapitre

```qcm
? Dans l'exercice I, juste après la fermeture, le courant dans la branche de la bobine vaut
+ 0
- $E/(R_1 + R_2)$
- $E/R_1$
- $E/R_2$
= $i_L$ est continu et valait 0.

? Dans l'exercice I, en $0^+$, le condensateur déchargé se comporte comme
- un interrupteur ouvert
+ un fil
- une source de courant
- une résistance infinie
= $u_C(0^+) = 0$.

? Dans l'exercice I, en régime permanent, $u_C$ vaut
- $20\ \text{V}$
- $0$
+ $10\ \text{V}$
- $5\ \text{V}$
= Diviseur de tension entre R1 et R2.

? $R = 20\ \text{k}\Omega$ et $C = 50\ \mu\text{F}$ donnent
- $\tau = 0{,}1\ \text{s}$
- $\tau = 10\ \text{s}$
- $\tau = 1\ \text{ms}$
+ $\tau = 1\ \text{s}$
= $2\times10^4 \times 5\times10^{-5}$.

? Le temps pour qu'un condensateur se charge aux deux tiers de $E$ :
+ $\tau\ln 3$
- $\tau\ln 2$
- $\tfrac23\tau$
- $3\tau$
= $e^{-t/\tau} = 1/3$.

? Énergie fournie par le générateur pendant la charge complète d'un RC :
- $\tfrac12 CE^2$
+ $CE^2$
- $2CE^2$
- $RCE^2$
= $q E$ avec $q = CE$.

? Quand on diminue $R$ dans un RC, l'énergie dissipée pendant la charge complète
- diminue
- augmente
+ ne change pas
- devient nulle
= Elle vaut toujours la moitié de CE².

? Au début de la décharge d'un condensateur, le courant
- reste nul pendant un instant
- garde le sens qu'il avait à la charge
- devient infini un court instant
+ change de sens d'un coup
= $u_C$ continu, $i$ ne l'est pas.

? Bobine réelle ($r = 5\ \Omega$) en série avec $R = 15\ \Omega$, $L = 0{,}2\ \text{H}$ : $\tau$ vaut
+ $10\ \text{ms}$
- $13{,}3\ \text{ms}$
- $40\ \text{ms}$
- $1\ \text{ms}$
= $L/(R + r)$.

? En régime permanent, la tension aux bornes d'une bobine réelle vaut
- 0
+ $r\,I$
- E
- $L\,I$
= $L\,di/dt = 0$ mais $r\,i$ reste.

? En $0^+$, aux bornes d'une bobine (même réelle) parcourue par aucun courant, on lit
- 0
- $rE/R$
+ $E$
- $E/2$
= Aucune chute de tension dans les résistances.

? Le temps pour que $i$ atteigne 80 % de $I_\infty$ dans un RL :
- $0{,}8\,\tau$
- $\tau\ln 4$
- $5\tau$
+ $\tau\ln 5$
= $e^{-t/\tau} = 0{,}2$.

? $L = 50\ \text{mH}$, $C = 2\ \mu\text{F}$ : la résistance critique vaut environ
+ $316\ \Omega$
- $158\ \Omega$
- $100\ \Omega$
- $632\ \Omega$
= $2\sqrt{L/C} = 2\sqrt{25\,000}$.

? $\omega_0 = \sqrt{10^7}$ et $\lambda = 1000$ : la pseudo-pulsation vaut
- $3162\ \text{rad/s}$
+ $3000\ \text{rad/s}$
- $2162\ \text{rad/s}$
- $1000\ \text{rad/s}$
= $\sqrt{10^7 - 10^6}$.

? Dans un RLC soumis à un échelon depuis le repos, la condition $i(0) = 0$ se traduit par
- $u_C(0) = 0$
- $\ddot u_C(0) = 0$
+ $\dot u_C(0) = 0$
- $u_C(0) = E$
= $i = C\,\dot u_C$.

? Le premier maximum de $u_C$ est atteint quand
- la tension atteint la valeur E
- le courant atteint son maximum
- une pseudo-période entière est passée
+ le courant s'annule pour la 1re fois
= $\dot u_C = 0$.

? Avec $\lambda\pi/\Omega = \pi/3$ et $E = 12\ \text{V}$, le premier maximum vaut environ
+ $16{,}2\ \text{V}$
- $24\ \text{V}$
- $12\ \text{V}$
- $13{,}4\ \text{V}$
= $12(1 + e^{-\pi/3})$.

? Énergie dissipée dans $R$ quand un RLC série chargé par un échelon atteint son régime permanent :
- $CE^2$
+ $\tfrac12 CE^2$
- 0
- $\tfrac12 LI^2$
= Même bilan que le RC, la bobine finit vide.

? Si on remplace $R = 100\ \Omega$ par $R = 400\ \Omega$ dans l'exercice IV, le régime devient
- pseudo-périodique
- critique
+ apériodique
- périodique
= $R > R_c \approx 316\ \Omega$.

? La pseudo-période d'un RLC est
- plus courte que la période propre
- égale à la période propre
- indépendante de R
+ plus longue que la période propre
= $\Omega < \omega_0$.
```
