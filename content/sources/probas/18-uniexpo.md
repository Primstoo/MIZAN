---
id: uniexpo
titre: Uniforme et exponentielle (et taux de hasard)
seance: E · Lois usuelles continues
importance: 3
---

```html
<p class="small muted">Source : Examens 2016-17 ord. (7 pts), U[0,1] dans 2 sujets</p>
<div class="tablewrap"><table class="t"><tr><th>Loi</th><th>Densité</th><th>$F(x)$</th><th>$E$</th><th>$V$</th></tr>
<tr><td>$\mathcal U[a,b]$</td><td>$\frac1{b-a}$ sur $[a,b]$</td><td>$\frac{x-a}{b-a}$ sur $[a,b]$</td><td>$\frac{a+b}2$</td><td>$\frac{(b-a)^2}{12}$</td></tr>
<tr><td>$\mathcal E(\theta)$</td><td>$\theta e^{-\theta x}$, $x>0$</td><td>$1-e^{-\theta x}$, $x>0$</td><td>$\frac1\theta$</td><td>$\frac1{\theta^2}$</td></tr></table></div>
<p>L'exponentielle modélise une durée de vie. C'est aussi $\gamma(1,\theta)$ : voir la notion Gamma.</p>
<h3>Exercice d'examen : le taux de hasard</h3>
<p>$X\ge0$ de densité $f$ et répartition $F$ ; $g(x)=\dfrac{f(x)}{1-F(x)}$.</p>
<ol class="steps">
<li>$\dfrac{f}{1-F}=-\big(\ln(1-F)\big)'$. On intègre de 0 à $x$ avec $F(0)=0$ : $G(x)=\int_0^xg(u)du=-\ln(1-F(x))$.</li>
<li>Donc $1-F(x)=e^{-G(x)}$, soit $F(x)=1-e^{-G(x)}$.</li>
<li>Exponentielle : $g(x)=\dfrac{\lambda e^{-\lambda x}}{e^{-\lambda x}}=\lambda$ (taux constant : pas de vieillissement).</li>
<li>$f(x)=\alpha\lambda x^{\alpha-1}e^{-\lambda x^\alpha}$ (loi de Weibull) : $F(x)=1-e^{-\lambda x^\alpha}$, donc $g(x)=\alpha\lambda x^{\alpha-1}$.</li></ol>
```

## Niveau examen · exponentielle, durée de vie et taux de hasard

**Exemple.** La durée de vie $T$ (en heures) d'un composant suit $\mathcal E(\lambda)$ avec $E(T)=1000$, donc $\lambda=\frac1{1000}$.
1. $P(T>500)=e^{-0{,}5}\approx0{,}607$.
2. *Médiane* : $1-e^{-\lambda m}=\frac12$ donne $m=\frac{\ln2}\lambda\approx693$ h. La médiane est **plus petite** que la moyenne : beaucoup de composants meurent tôt, quelques-uns durent très longtemps.
3. *Sans mémoire* : $P(T>1500\mid T>1000)=P(T>500)\approx0{,}607$. Un composant qui a déjà tenu 1000 h n'est pas « usé ».

**Le taux de hasard (2016-17, 7 points).** $g(x)=\frac{f(x)}{1-F(x)}$ est la probabilité instantanée de panne sachant qu'on a survécu jusqu'à $x$.
- Exponentielle : $g(x)=\frac{\lambda e^{-\lambda x}}{e^{-\lambda x}}=\lambda$, **constant** : pas de vieillissement.
- Réciproquement, si $g$ est constant égal à $\lambda$, $-\ln(1-F(x))=\lambda x$ et $F(x)=1-e^{-\lambda x}$ : l'exponentielle est la **seule** loi continue sans vieillissement.
- Weibull $F(x)=1-e^{-\lambda x^\alpha}$ : $g(x)=\alpha\lambda x^{\alpha-1}$, croissant si $\alpha>1$ (usure), décroissant si $\alpha<1$ (défauts de jeunesse).

> [!piege] Confondre $\lambda$ et $\frac1\lambda$ : dans $\mathcal E(\lambda)$ du cours, la moyenne est $\frac1\lambda$. Une durée moyenne de 1000 h donne $\lambda=0{,}001$, pas 1000.

> [!retenir] Uniforme $\mathcal U[a,b]$ : $E=\frac{a+b}2$, $V=\frac{(b-a)^2}{12}$. Exponentielle $\mathcal E(\lambda)$ : $E=\frac1\lambda$, $V=\frac1{\lambda^2}$, $F(x)=1-e^{-\lambda x}$ pour $x\ge0$.

```exercice Entraînement niveau examen
? {uniexpo} $T\sim\mathcal E(\frac1{1000})$. Calcule la médiane de $T$ en heures (1 décimale).
reponse: 693.1 ~0.2
= $\frac{\ln2}\lambda=1000\ln2$.
? {uniexpo} Même loi : calcule $P(T>1500\mid T>1000)$ (4 chiffres).
reponse: 0.6065 ~0.0005
= Absence de mémoire : $e^{-0{,}5}$.
```

## Ce qui tombe à l'examen

> [!prof] L'uniforme sert de question courte (2019-20, 2022-23 : $P(x_1\le X\le x_2)$ avec discussion). Le taux de hasard est tombé en 2016-17 ord. (7 points) : montrer $F(x)=1-e^{-G(x)}$, puis calculer le taux pour l'exponentielle et pour la loi de Weibull.

```etapes
Taux de hasard :: $g(x)=\frac{f(x)}{1-F(x)}=-\frac d{dx}\ln(1-F(x))$
Intégrer :: $G(x)=-\ln(1-F(x))$ car $F(0)=0$, donc $F=1-e^{-G}$
Exponentielle :: $g(x)=\lambda$, taux constant
Weibull :: $F(x)=1-e^{-\lambda x^\alpha}$, donc $g(x)=\alpha\lambda x^{\alpha-1}$
```

> [!astuce] « Sans mémoire » se démontre en une ligne : $P(X>s+t\mid X>s)=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}$. C'est la traduction du taux constant.

## Flashcards

```cartes
{uniexpo@45} $\mathcal U[a,b]$ : $E$ et $V$ :: $\frac{a+b}2$ et $\frac{(b-a)^2}{12}$
{uniexpo@46} $\mathcal E(\theta)$ : $F$, $E$, $V$ :: $1-e^{-\theta x}$, $\frac1\theta$, $\frac1{\theta^2}$
{uniexpo@47} Taux de hasard et $F$ :: $F=1-e^{-G}$, $G=\int_0^xg$
```

## Réponses courtes

```exercice
? {uniexpo} $X\sim\mathcal U[2,8]$. $V(X)$ ?
reponse: 3 ~0.001
= $36/12$.
? {uniexpo} $X\sim\mathcal E(0{,}5)$. $E(X)$ ?
reponse: 2 ~0
= $1/\theta$.
? {uniexpo} $X\sim\mathcal E(0{,}5)$. $P(X>2)$ à 3 décimales ?
reponse: 0.36787944117144233 ~0.002
= $e^{-1}\approx0{,}368$.
```

## QCM du chapitre

```qcm
? {uniexpo} Taux de hasard de $\mathcal E(\lambda)$ :
- $\lambda x$
+ $\lambda$
- $1/\lambda$
= Constant.

? {uniexpo} Durée moyenne de 1000 h, loi exponentielle. Que vaut $\lambda$ ?
+ $0{,}001$
- $1000$
- $\ln2\times1000$
- $\frac1{\ln 2}$
= $E(T)=\frac1\lambda$.

? {uniexpo} Même loi : médiane de $T$ ?
- 1000 h
+ environ 693 h
- 500 h
- environ 1443 h
= $\frac{\ln2}\lambda$.

? {uniexpo} Même loi : $P(T>1500\mid T>1000)$ ?
- $e^{-1{,}5}$
- $e^{-1}$
+ $e^{-0{,}5}$
- $\frac23$
= Absence de mémoire : $P(T>500)$.

? {uniexpo} Taux de hasard de $\mathcal E(\lambda)$ ?
- $\lambda x$, croissant
- $\frac1\lambda$
- $e^{-\lambda x}$, décroissant
+ $\lambda$, constant
= $\frac{\lambda e^{-\lambda x}}{e^{-\lambda x}}$.

? {uniexpo} Weibull de paramètre $\alpha>1$ : le taux de hasard est :
+ croissant (usure)
- constant
- décroissant
- nul
= $g(x)=\alpha\lambda x^{\alpha-1}$.

? {uniexpo} $X\sim\mathcal U[0,6]$. $V(X)$ ?
- $6$
+ $3$
- $12$
- $\frac12$
= $\frac{(b-a)^2}{12}=\frac{36}{12}$.
```
