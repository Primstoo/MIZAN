---
id: machines-thermiques
titre: Machines thermiques, Carnot et moteur à essence
seance: Chapitre II · cycles et machines
importance: 5
---

## Avant de commencer

Il faut le premier principe sur un cycle : $\Delta U = 0$, donc $W + Q = 0$.

```exercice Vérifie ton prérequis
? Sur un cycle, un système reçoit $Q_c = 1000$ J et cède 600 J ($Q_F = -600$ J). Quel travail $W$ reçoit-il, en J ?
reponse: -400
= $W = -(Q_c + Q_F) = -(1000 - 600) = -400$ J : il fournit 400 J. C'est un moteur.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « flèches ».** Dessine toujours la machine au centre, la source chaude en haut, la source froide en bas, et les trois flèches $Q_c$, $Q_F$, $W$. Le sens des flèches donne les signes.

> [!piege] Dans $1 - T_F/T_c$, les températures sont **en kelvins**. Avec des °C, 1 − 20/300 donnerait un rendement faux.

À la fin, tu sais calculer un rendement, un COP de réfrigérateur ou de pompe à chaleur, et comparer à la limite de Carnot.

## Idée 1 · Une seule source ne suffit pas

**Cycle monotherme** : avec une seule source à $T_0$, le cours montre $Q_0 \le 0$ et $W \ge 0$. Une machine monotherme **ne peut pas fournir de travail** : elle ne peut qu'en recevoir et le transformer en chaleur (une résistance électrique).

**Cycle ditherme** : source chaude $T_c$, source froide $T_F$.

$$W + Q_c + Q_F = 0 \qquad \frac{Q_c}{T_c} + \frac{Q_F}{T_F} \le 0$$

L'égalité correspond au cycle réversible.

## Idée 2 · Trois machines, trois sens des flèches

```html
<svg viewBox="0 0 360 170" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Moteur : chaleur de la source chaude vers la machine, travail sortant, chaleur vers la source froide. Récepteur : sens inverse">
<g font-family="sans-serif" font-size="12" fill="currentColor" text-anchor="middle">
<rect x="40" y="5" width="100" height="26" rx="4" fill="none" stroke="currentColor"/><text x="90" y="22">source chaude Tc</text>
<circle cx="90" cy="85" r="22" fill="none" stroke="#D9824F" stroke-width="3"/><text x="90" y="89">moteur</text>
<rect x="40" y="139" width="100" height="26" rx="4" fill="none" stroke="currentColor"/><text x="90" y="156">source froide TF</text>
<path d="M90 33 v28" stroke="#D9824F" stroke-width="2"/><text x="110" y="52">Qc &gt; 0</text>
<path d="M90 108 v28" stroke="#D9824F" stroke-width="2"/><text x="112" y="126">QF &lt; 0</text>
<path d="M114 85 h40" stroke="#D9824F" stroke-width="2"/><text x="150" y="78">W &lt; 0</text>
<rect x="220" y="5" width="100" height="26" rx="4" fill="none" stroke="currentColor"/><text x="270" y="22">source chaude Tc</text>
<circle cx="270" cy="85" r="22" fill="none" stroke="currentColor" stroke-width="3"/><text x="270" y="89">frigo</text>
<rect x="220" y="139" width="100" height="26" rx="4" fill="none" stroke="currentColor"/><text x="270" y="156">source froide TF</text>
<text x="294" y="52">Qc &lt; 0</text><text x="294" y="126">QF &gt; 0</text><text x="220" y="78">W &gt; 0</text>
<path d="M270 33 v28 M270 108 v28 M206 85 h40" stroke="currentColor" stroke-width="2"/>
</g></svg>
```

| Machine | Signes | Ce qu'on veut | Efficacité |
|---|---|---|---|
| Moteur | $W < 0$, $Q_c > 0$ | du travail | $\eta = \frac{-W}{Q_c} = 1 + \frac{Q_F}{Q_c}$ |
| Réfrigérateur | $W > 0$, $Q_F > 0$ | prendre $Q_F$ au froid | $COP_R = \frac{Q_F}{W}$ |
| Pompe à chaleur | $W > 0$, $Q_c < 0$ | donner $Q_c$ au chaud | $COP_H = \frac{-Q_c}{W}$ |

Si $W = 0$, la chaleur va toujours du chaud vers le froid.

## Idée 3 · Le théorème et le cycle de Carnot

**Théorème de Carnot** : une machine irréversible a un rendement inférieur à celui d'une machine réversible entre les mêmes sources. Toutes les machines réversibles entre $T_c$ et $T_F$ ont le **même** rendement.

Le **cycle de Carnot** : deux isothermes réversibles et deux adiabatiques réversibles. Dans le diagramme $T$–$S$, c'est un rectangle.

$$\eta_{Carnot} = 1 - \frac{T_F}{T_c} \qquad COP_{R,rév} = \frac{T_F}{T_c - T_F} \qquad COP_{H,rév} = \frac{T_c}{T_c - T_F}$$

**Exemple.** Un moteur entre 600 K et 300 K : $\eta_{max} = 1 - 300/600 = 0{,}5$, soit 50 %. Un frigo entre −5 °C (268 K) et 35 °C (308 K) : $COP_{R,max} = 268/40 = 6{,}7$.

> [!retenir] Un COP peut dépasser 1 (on déplace plus de chaleur qu'on ne paie de travail). Un rendement de moteur, jamais.

## Idée 4 · Le moteur à essence (cycle de Beau de Rochas)

```etapes Les quatre temps du moteur à essence
Admission :: Le piston descend, le mélange air-essence entre.
Compression :: Soupapes fermées, compression adiabatique du mélange (rapport volumétrique $a = V_{max}/V_{min}$).
Combustion et détente :: L'étincelle enflamme le mélange (apport de chaleur à volume constant), puis détente adiabatique : c'est le temps moteur.
Échappement :: Ouverture de la soupape, rejet de chaleur à volume constant, puis les gaz sont chassés.
```

Le cycle modèle (deux adiabatiques, deux isochores) a pour rendement :

$$\eta = 1 - \frac{1}{a^{\gamma - 1}}$$

**Exemple.** $a = 8$, $\gamma = 1{,}4$ : $\eta = 1 - 8^{-0{,}4} \approx 0{,}56$. Les moteurs réels font bien moins (frottements, combustion non instantanée).

> [!attention] La formule $\eta = 1 - a^{1-\gamma}$ est le résultat classique du cycle modèle ; les diapositives du cours présentent ce cycle sous forme d'images que nous n'avons pas pu lire en entier.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours du Pr Ramadan : le format ci-dessous est déduit des exercices du cours (environ 30 % de cours, 70 % d'exercices, 1 h 30 supposée). Le correcteur attend la transformation nommée, la formule écrite, les températures en kelvins et le signe de chaque échange justifié. Exercice type : calculer le rendement d'un moteur ou l'efficacité d'une machine frigorifique, et le comparer à la limite de Carnot.

```etapes
Bilan sur un cycle :: $W + Q_c + Q_F = 0$
Rendement d'un moteur :: $\eta = \frac{-W}{Q_c}$
Limite de Carnot :: $\eta_{Carnot} = 1 - \frac{T_F}{T_c}$
Frigorifique :: $COP = \frac{Q_F}{W}$, au plus $\frac{T_F}{T_c - T_F}$
```

> [!astuce] Vérifie qu'un rendement réel reste inférieur à celui de Carnot. S'il le dépasse, une température est en °C ou un signe est faux.

> [!attention] Ce qui coûte des points : des températures en °C dans Carnot, et un rendement supérieur à 1.

## S'exercer

```exercice Exercices types
? Rendement maximal (en %) d'un moteur entre 873 K et 293 K ? (arrondi à l'unité)
reponse: 66 ~1
= $\eta = 1 - 293/873 \approx 0{,}66$, soit 66 %.

? Une pompe à chaleur réversible chauffe une maison à 20 °C en puisant dans l'air extérieur à 0 °C. Son COP ? (arrondi à 0,1)
reponse: 14.7 ~0.1
= $COP_H = \frac{T_c}{T_c - T_F} = \frac{293}{20} \approx 14{,}7$. Une vraie pompe à chaleur fait 3 à 4.

? Un moteur reçoit 2000 J de la source chaude et fournit 500 J de travail par cycle. Son rendement ? (nombre décimal)
reponse: 0.25
= $\eta = 500/2000 = 0{,}25$.
```

## Flashcards

```cartes
Rendement d'un moteur :: $\eta = -W/Q_c = 1 + Q_F/Q_c$.
COP d'un réfrigérateur :: $Q_F/W$.
COP d'une pompe à chaleur :: $-Q_c/W$.
Rendement de Carnot :: $1 - T_F/T_c$, températures en kelvins.
Cycle de Carnot :: 2 isothermes + 2 adiabatiques réversibles.
Théorème de Carnot :: Aucune machine ne fait mieux que la machine réversible entre les mêmes sources.
Rendement du cycle Beau de Rochas :: $1 - a^{1-\gamma}$, $a$ = rapport volumétrique.
Machine monotherme :: Ne peut pas fournir de travail.
```

## QCM du chapitre

```qcm
? Pour un moteur thermique, selon la convention du cours…
+ $W < 0$ et $Q_c > 0$
- $W > 0$ et $Q_c > 0$
- $W < 0$ et $Q_c < 0$
= Il reçoit de la chaleur du chaud et fournit du travail.

? Le rendement de Carnot entre 400 K et 300 K vaut…
- 75 %
+ 25 %
- 33 %
= $1 - 300/400 = 0{,}25$.

? Le cycle de Carnot est formé de…
- deux isobares et deux isochores
+ deux isothermes et deux adiabatiques
- deux isochores et deux adiabatiques
= Réversibles, entre deux sources.

? Le COP d'un réfrigérateur est…
+ $Q_F / W$
- $-Q_c / W$
- $-W / Q_c$
= On veut retirer $Q_F$ à la source froide en payant $W$.

? Une machine qui n'échange de la chaleur qu'avec une source…
- peut fournir du travail
+ ne peut pas fournir de travail
- a un rendement de 100 %
= Cycle monotherme : $W \ge 0$.

? Pourquoi un COP de pompe à chaleur peut-il valoir 4 ?
- c'est une erreur de calcul
+ elle déplace de la chaleur au lieu de la produire
- le second principe ne s'applique pas
= On paie $W$ pour transporter une chaleur plus grande.

? Quelle machine a le plus grand rendement entre deux sources données ?
- la machine la plus puissante
+ la machine réversible
- la machine la plus rapide
= Théorème de Carnot.

? Dans le moteur à essence, le temps moteur est…
- l'admission
- la compression
+ la détente après combustion
= C'est la détente des gaz brûlés qui pousse le piston.

? Augmenter le rapport volumétrique $a$ d'un moteur à essence…
+ augmente le rendement théorique
- diminue le rendement théorique
- ne change pas le rendement
= $\eta = 1 - a^{1-\gamma}$ croît avec $a$.

? Un étudiant calcule $1 - 20/300$ pour un frigo entre 20 °C et 300 K. Son erreur ?
- il fallait diviser 300 par 20
+ il a mélangé °C et kelvins
- il fallait additionner
= Les formules de Carnot exigent des kelvins : 20 °C = 293 K.

? Sur un cycle réversible ditherme…
- $Q_c/T_c + Q_F/T_F > 0$
+ $Q_c/T_c + Q_F/T_F = 0$
- $Q_c + Q_F = 0$
= Égalité de Clausius pour le cycle réversible.
```
