---
id: poisson
titre: Loi de Poisson et loi conditionnelle
seance: D · Lois usuelles discrètes
importance: 3
---

```html
<p class="small muted">Source : Examen 2017-18 (8 pts) · TD 11</p>
<p>$X\sim\mathcal P(\lambda)$ compte des apparitions d'un événement pendant une durée ; $\lambda$ est la moyenne.</p>
$$P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},\ k\in\mathbb N,\qquad E(X)=V(X)=\lambda.$$
<p><b>Somme</b> : $X\sim\mathcal P(\lambda)$, $Y\sim\mathcal P(\mu)$ indépendantes $\Rightarrow S=X+Y\sim\mathcal P(\lambda+\mu)$.</p>
<h3>Exercice d'examen : loi de $X$ sachant $S=s$</h3>
<ol class="steps">
<li>Pour $0\le x\le s$ : $P(X=x\mid S=s)=\dfrac{P(X=x,\,S=s)}{P(S=s)}=\dfrac{P(X=x,\,Y=s-x)}{P(S=s)}$.</li>
<li>Indépendance : $=\dfrac{e^{-\lambda}\frac{\lambda^x}{x!}\cdot e^{-\mu}\frac{\mu^{s-x}}{(s-x)!}}{e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^s}{s!}}$.</li>
<li>Simplifier : les exponentielles s'annulent, $\frac{s!}{x!(s-x)!}=C_s^x$, donc $P(X=x\mid S=s)=C_s^x\left(\frac\lambda{\lambda+\mu}\right)^x\left(1-\frac\lambda{\lambda+\mu}\right)^{s-x}$.</li>
<li>On reconnaît : $X\mid(S=s)\sim\mathcal B\!\left(s,\frac\lambda{\lambda+\mu}\right)$.</li>
<li>Fonction de régression : $E(X\mid S=s)=s\,\frac\lambda{\lambda+\mu}$, donc $E(X\mid S)=S\frac\lambda{\lambda+\mu}$.</li>
<li>$E\big[E(X\mid S)\big]=\frac\lambda{\lambda+\mu}E(S)=\frac\lambda{\lambda+\mu}(\lambda+\mu)=\lambda=E(X)$.</li></ol>
<h4>Exemple du cours</h4>
<p>Une machine tombe en panne 2 fois par mois en moyenne : $X\sim\mathcal P(2)$. $P(X=0)=e^{-2}\approx0{,}135$ ; $P(X\ge2)=1-e^{-2}(1+2)\approx0{,}594$.</p>
```

## Niveau examen · approximation, somme et filtrage

**1. L'approximation binomiale → Poisson.** Si $n$ est grand ($n\ge30$ en pratique), $p$ petit ($p\le0{,}1$) et $np$ modéré ($np\le10$ environ), alors $\mathcal B(n,p)\approx\mathcal P(np)$.
*Exemple* : 500 pièces, 0,4 % de défauts. $X\approx\mathcal P(2)$ et $P(X\ge2)\approx1-e^{-2}(1+2)\approx0{,}594$. Le calcul exact avec la binomiale donne une valeur très proche.

**2. La somme.** $X\sim\mathcal P(\lambda)$ et $Y\sim\mathcal P(\mu)$ **indépendantes** : $X+Y\sim\mathcal P(\lambda+\mu)$. Preuve par la formule de convolution :
$$P(X+Y=n)=\sum_{k=0}^nP(X=k)P(Y=n-k)=e^{-(\lambda+\mu)}\frac1{n!}\sum_{k=0}^n\binom nk\lambda^k\mu^{n-k}=e^{-(\lambda+\mu)}\frac{(\lambda+\mu)^n}{n!}.$$
Le binôme de Newton est le pas clé.

**3. Le filtrage.** Un standard reçoit $N\sim\mathcal P(\lambda)$ appels par heure ; chaque appel, indépendamment, est une réclamation avec probabilité $p$. Le nombre de réclamations suit $\mathcal P(\lambda p)$. Avec $\lambda=10$ et $p=0{,}2$ : $\mathcal P(2)$.

**4. La loi conditionnelle.** Avec $X$ et $Y$ indépendantes de lois $\mathcal P(\lambda)$ et $\mathcal P(\mu)$, sachant $X+Y=n$, $X$ suit $\mathcal B\left(n,\frac\lambda{\lambda+\mu}\right)$.

> [!retenir] Pour la convolution, écris toujours les bornes de la somme ($k$ de 0 à $n$) et la phrase « par indépendance » au moment de séparer $P(X=k,Y=n-k)$.

```exercice Entraînement niveau examen
? {poisson} 500 pièces, 0,4 % de défauts. Avec l'approximation de Poisson, calcule $P(X\ge2)$ (4 chiffres).
reponse: 0.594 ~0.001
= $\lambda=2$, $1-e^{-2}(1+2)$.
? {poisson} $X\sim\mathcal P(1)$, $Y\sim\mathcal P(3)$ indépendantes. Sachant $X+Y=4$, espérance de $X$ ?
reponse: 1 ~0.001
= $X\sim\mathcal B(4,\frac14)$ conditionnellement, espérance 1.
```

## Ce qui tombe à l'examen

> [!prof] Tombée en 2017-18 (8 points avec la fonction génératrice) : loi de $X$ sachant $X+Y=s$ pour deux Poisson indépendantes, puis la fonction de régression $E(X\mid S=s)$. Résultat à connaître : $\mathcal B\left(s,\frac\lambda{\lambda+\mu}\right)$.

```etapes
Somme :: $S=X+Y\sim\mathcal P(\lambda+\mu)$, en citant l'indépendance
Conditionnelle :: $P(X=x\mid S=s)=\frac{P(X=x)P(Y=s-x)}{P(S=s)}$ pour $0\le x\le s$
Simplifier :: les exponentielles disparaissent, il reste $C_s^x$
Régression :: $E(X\mid S=s)=\frac{\lambda s}{\lambda+\mu}$, une droite en $s$
```

> [!astuce] Contrôle de bon sens : si $\lambda=\mu$, chaque événement de la somme vient de $X$ avec probabilité $\frac12$, donc $\mathcal B(s,\frac12)$.

## Flashcards

```cartes
{poisson@38} Poisson $\mathcal P(\lambda)$ : $P(X=k)$, $E$, $V$ :: $e^{-\lambda}\frac{\lambda^k}{k!}$, $\lambda$, $\lambda$
{poisson@39} $X\mid(X+Y=s)$ pour deux Poisson indépendantes :: $\mathcal B\left(s,\frac\lambda{\lambda+\mu}\right)$
```

## Réponses courtes

```exercice
? {poisson} $X\sim\mathcal P(2)$. $P(X\ge2)$ à 3 décimales ?
reponse: 0.5939941502901619 ~0.002
= $1-e^{-2}(1+2)\approx0{,}594$.
? {poisson} $\lambda=1$, $\mu=3$, $s=8$. $E(X\mid S=8)$ ?
reponse: 2 ~0.001
= $8\times\frac14$.
? {poisson} $X\sim\mathcal P(4)$. $V(X)$ ?
reponse: 4 ~0
= $V=\lambda$.
```

## QCM du chapitre

```qcm
? {poisson} $X\sim\mathcal P(\lambda)$, $Y\sim\mathcal P(\mu)$ indépendantes. Loi de $X$ sachant $X+Y=s$ :
- $\mathcal P(\lambda)$, comme sans condition
+ $\mathcal B(s,\frac\lambda{\lambda+\mu})$
- $\mathcal P(\lambda+\mu)$, la loi de la somme
= Calcul direct avec la définition de la probabilité conditionnelle.

? {poisson} Quand peut-on approcher $\mathcal B(n,p)$ par $\mathcal P(np)$ ?
+ $n$ grand, $p$ petit et $np$ modéré
- $n$ petit et $p$ proche de $\frac12$
- $p$ proche de 1
- Toujours
= Typiquement $n\ge30$, $p\le0{,}1$.

? {poisson} $X\sim\mathcal P(\lambda)$, $Y\sim\mathcal P(\mu)$ indépendantes. Loi de $X+Y$ ?
- $\mathcal P(\lambda\mu)$
+ $\mathcal P(\lambda+\mu)$
- $\mathcal P(\max(\lambda,\mu))$
- $\mathcal B(\lambda+\mu,\frac12)$
= Convolution et binôme de Newton.

? {poisson} Quel outil fait aboutir le calcul de convolution ?
- L'intégration par parties
- La formule de Bayes
+ Le binôme de Newton
- L'inégalité de Markov
= $\sum\binom nk\lambda^k\mu^{n-k}=(\lambda+\mu)^n$.

? {poisson} $N\sim\mathcal P(10)$ appels ; chacun est une réclamation avec probabilité $0{,}2$, indépendamment. Loi du nombre de réclamations ?
- $\mathcal P(10)$
- $\mathcal B(10;0{,}2)$
- $\mathcal P(0{,}2)$
+ $\mathcal P(2)$
= Filtrage d'une loi de Poisson : $\mathcal P(\lambda p)$.

? {poisson} Sachant $X+Y=n$, avec $X\sim\mathcal P(\lambda)$ et $Y\sim\mathcal P(\mu)$ indépendantes, $X$ suit :
+ $\mathcal B\left(n,\frac\lambda{\lambda+\mu}\right)$
- $\mathcal P(\lambda)$
- $\mathcal P\left(\frac{n\lambda}\mu\right)$
- $\mathcal B(n,\frac12)$
= Chaque « événement » vient de $X$ avec probabilité $\frac\lambda{\lambda+\mu}$.

? {poisson} $X\sim\mathcal P(2)$. $P(X\ge2)$ ?
- $1-e^{-2}$
+ $1-3e^{-2}$
- $2e^{-2}$
- $1-2e^{-2}$
= $1-P(X=0)-P(X=1)=1-e^{-2}-2e^{-2}$.
```
