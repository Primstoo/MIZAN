---
id: examen-blanc-2
titre: Examen blanc n°2 (format FSABM, 1 h 30)
seance: Révision · Examen blanc
importance: 4
---

## Avant de commencer

Cet examen reprend les trois exercices qui tombent presque chaque année : un couple discret, une densité avec transformation et extrêmes, puis le lien Normale, Khi-deux et Gamma. Il est noté sur 20, sans documents, en 1 h 30.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Pour $X\sim\mathcal E(\lambda)$, que vaut $P(X>x)$ pour $x\ge0$ ?</summary><p>$e^{-\lambda x}$. Tu en auras besoin dans les exercices 2 et 3.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Lis les trois exercices pendant 3 minutes avant d'écrire. Commence par celui où tu reconnais le plus de questions : les points faciles d'abord, et tu reviens aux questions longues ensuite.

> [!piege] Recopier une formule du cours sans la relier à l'exercice. Le correcteur ne donne les points que si chaque résultat est justifié par une ligne de calcul ou une phrase (« par indépendance », « système complet », « $f\ge0$ et intégrale 1 »).

À la fin, tu sais traiter un sujet complet en temps limité, et tu sais où tu perds des points.

## Le sujet

> [!prof] Gestion du temps conseillée : exercice 1 en 30 minutes, exercice 2 en 30 minutes, exercice 3 en 25 minutes, 5 minutes de relecture.

**Exercice 1 (7 points).** On lance deux dés tétraédriques équilibrés et indépendants, numérotés de 1 à 4. On note $X$ le plus petit des deux résultats et $Y$ le plus grand.

1. Donner la loi du couple $(X,Y)$ sous forme de tableau. (2 pts)
2. En déduire les lois marginales de $X$ et de $Y$. (1 pt)
3. $X$ et $Y$ sont-elles indépendantes ? Justifier. (1 pt)
4. Calculer $E(X)$, $E(Y)$ et $E(XY)$, puis $\text{Cov}(X,Y)$. (2 pts)
5. Calculer $P(X=1\mid Y=4)$. (1 pt)

**Exercice 2 (7 points).** Soit $f(x)=c\,x^2$ si $x\in[0,1]$ et $f(x)=0$ sinon.

1. Déterminer $c$ pour que $f$ soit une densité. (1 pt)
2. Déterminer la fonction de répartition $F$ de $X$. (1 pt)
3. Calculer $E(X)$, $V(X)$ et la médiane de $X$. (2 pts)
4. Déterminer la loi de $Y=-\ln X$. Reconnaître une loi usuelle. (1,5 pt)
5. Soient $X_1,\dots,X_n$ indépendantes de même loi que $X$, $M_n=\max X_i$ et $m_n=\min X_i$. Donner les fonctions de répartition de $M_n$ et de $m_n$, puis calculer $P(M_2\le\frac12)$. (1,5 pt)

**Exercice 3 (6 points).** Soient $U$ et $V$ deux variables indépendantes de loi $\mathcal N(0,1)$. On donne $\Gamma(\frac12)=\sqrt\pi$.

1. Montrer que $U^2$ suit la loi $\gamma\left(\frac12,\frac12\right)$. (2,5 pts)
2. En déduire la loi de $Z=U^2+V^2$, puis reconnaître une loi exponentielle. (1,5 pt)
3. Calculer $E(Z)$, $V(Z)$, $P(Z>2)$ et $P(Z\le4)$. (2 pts)

## Corrigé détaillé

### Exercice 1

**1. Loi du couple.** Il y a 16 issues équiprobables $(a,b)$. Pour $i<j$, l'événement $\{X=i,Y=j\}$ contient deux issues, $(i,j)$ et $(j,i)$ ; pour $i=j$, une seule ; pour $i>j$, aucune.

| $X\backslash Y$ | 1 | 2 | 3 | 4 | $P(X=i)$ |
|---|---|---|---|---|---|
| 1 | 1/16 | 2/16 | 2/16 | 2/16 | 7/16 |
| 2 | 0 | 1/16 | 2/16 | 2/16 | 5/16 |
| 3 | 0 | 0 | 1/16 | 2/16 | 3/16 |
| 4 | 0 | 0 | 0 | 1/16 | 1/16 |
| $P(Y=j)$ | 1/16 | 3/16 | 5/16 | 7/16 | 1 |

**2. Marginales** : sommes des lignes et des colonnes (dernière colonne et dernière ligne du tableau).

**3. Indépendance.** $P(X=2,Y=1)=0$ alors que $P(X=2)P(Y=1)=\frac5{16}\cdot\frac1{16}\neq0$ : $X$ et $Y$ **ne sont pas indépendantes**. Une seule case suffit, écrite avec les nombres.

**4. Moments.**
$E(X)=\frac{7+10+9+4}{16}=\frac{30}{16}=\frac{15}8$ et $E(Y)=\frac{1+6+15+28}{16}=\frac{50}{16}=\frac{25}8$.
Comme $XY$ est le produit des deux résultats, $E(XY)=E(D_1D_2)=E(D_1)E(D_2)=\left(\frac52\right)^2=\frac{25}4$ par indépendance des dés.
$\text{Cov}(X,Y)=\frac{25}4-\frac{15}8\cdot\frac{25}8=\frac{400-375}{64}=\frac{25}{64}$, positive : quand le minimum est grand, le maximum l'est aussi.

**5.** $P(X=1\mid Y=4)=\frac{P(X=1,Y=4)}{P(Y=4)}=\frac{2/16}{7/16}=\frac27$.

> [!astuce] Contrôle : $E(X)+E(Y)=\frac{15}8+\frac{25}8=5=E(D_1+D_2)$, car $X+Y=D_1+D_2$. Ce contrôle prend 10 secondes et détecte la plupart des erreurs de tableau.

### Exercice 2

**1.** $f\ge0$ impose $c\ge0$, et $\int_0^1cx^2dx=\frac c3=1$, donc $c=3$.

**2.** $F(x)=0$ si $x<0$, $F(x)=x^3$ si $0\le x\le1$, $F(x)=1$ si $x>1$.

**3.** $E(X)=\int_0^13x^3dx=\frac34$ ; $E(X^2)=\int_0^13x^4dx=\frac35$ ; $V(X)=\frac35-\frac9{16}=\frac3{80}$. Médiane : $m^3=\frac12$, donc $m=2^{-1/3}\approx0{,}794$.

**4.** $Y=-\ln X$ prend ses valeurs dans $[0,+\infty[$. Pour $y\ge0$ :
$$G(y)=P(-\ln X\le y)=P(X\ge e^{-y})=1-F(e^{-y})=1-e^{-3y}.$$
Pour $y<0$, $G(y)=0$. Donc $Y\sim\mathcal E(3)$.

**5.** Par indépendance : $P(M_n\le x)=F(x)^n=x^{3n}$ et $P(m_n\le x)=1-(1-x^3)^n$ pour $x\in[0,1]$. $P(M_2\le\frac12)=\left(\frac18\right)^2=\frac1{64}$.

> [!piege] À la question 4, l'inégalité change de sens quand on passe de $-\ln X\le y$ à $X\ge e^{-y}$ (la fonction $x\mapsto-\ln x$ est décroissante). C'est l'erreur la plus fréquente de l'exercice.

### Exercice 3

**1.** Pour $y>0$ : $P(U^2\le y)=P(-\sqrt y\le U\le\sqrt y)=2\Phi(\sqrt y)-1$, et 0 pour $y\le0$. En dérivant :
$$g(y)=\frac1{\sqrt y}\varphi(\sqrt y)=\frac1{\sqrt{2\pi}}\,y^{-1/2}e^{-y/2}=\frac{(1/2)^{1/2}}{\Gamma(1/2)}\,y^{\frac12-1}e^{-\frac12y},$$
car $\sqrt{2\pi}=\sqrt2\,\Gamma(\frac12)$. On reconnaît $\gamma\left(\frac12,\frac12\right)$.

**2.** $U^2$ et $V^2$ sont indépendantes (fonctions de variables indépendantes) et de loi $\gamma(\frac12,\frac12)$. Même paramètre $\theta=\frac12$ : $Z\sim\gamma\left(1,\frac12\right)=\mathcal E\left(\frac12\right)$, c'est aussi $\chi^2(2)$.

**3.** $E(Z)=\frac1{1/2}=2$, $V(Z)=\frac1{(1/2)^2}=4$, $P(Z>2)=e^{-1}\approx0{,}368$, $P(Z\le4)=1-e^{-2}\approx0{,}865$.

## Barème et erreurs qui coûtent des points

| Question | Points | Ce qui fait perdre la moitié des points |
|---|---|---|
| Ex. 1, q. 1 | 2 | Oublier que $(i,j)$ et $(j,i)$ donnent le même couple |
| Ex. 1, q. 3 | 1 | Conclure « non » sans écrire une case chiffrée |
| Ex. 1, q. 4 | 2 | $E(XY)$ calculé avec $E(X)E(Y)$ alors que $X$ et $Y$ sont dépendantes |
| Ex. 2, q. 1 | 1 | Oublier la condition $f\ge0$ |
| Ex. 2, q. 4 | 1,5 | Ne pas changer le sens de l'inégalité ; oublier le cas $y<0$ |
| Ex. 3, q. 1 | 2,5 | S'arrêter à $\frac{e^{-y/2}}{\sqrt{2\pi y}}$ sans écrire la forme Gamma |
| Ex. 3, q. 2 | 1,5 | Ne pas citer l'indépendance ni le même $\theta$ |

## S'exercer

```exercice
? {examen2} Exercice 1 : calcule $\text{Cov}(X,Y)$ (4 chiffres).
reponse: 0.3906 ~0.0005
= $\frac{25}4-\frac{15}8\cdot\frac{25}8=\frac{25}{64}$.
? {examen2} Exercice 1 : calcule $P(X=1\mid Y=4)$ (4 chiffres).
reponse: 0.2857 ~0.0005
= $\frac{2/16}{7/16}=\frac27$.
? {examen2} Exercice 2 : calcule $V(X)$ (4 chiffres).
reponse: 0.0375 ~0.0005
= $\frac35-\frac9{16}=\frac3{80}$.
? {examen2} Exercice 2 : calcule la médiane de $X$ (3 chiffres).
reponse: 0.794 ~0.002
= $2^{-1/3}$.
? {examen2} Exercice 3 : calcule $P(Z\le4)$ (3 chiffres).
reponse: 0.865 ~0.002
= $Z\sim\mathcal E(\frac12)$, $1-e^{-2}$.
```

## Pour viser 18+

```exercice
? {examen2} Exercice 1 : calcule le coefficient de corrélation de $X$ et $Y$ sachant $V(X)=V(Y)=\frac{55}{64}$ (4 chiffres).
reponse: 0.4545 ~0.0005
= $\rho=\frac{25/64}{55/64}=\frac5{11}$.
? {examen2} Exercice 2 : calcule $P(m_2>\frac12)$, avec $m_2$ le minimum de deux copies indépendantes de $X$ (4 chiffres).
reponse: 0.7656 ~0.0005
= $\left(1-\frac18\right)^2=\frac{49}{64}$.
```

## Flashcards

```cartes
{examen2@63} Min et max de deux dés : $P(X=i,Y=j)$ pour $i<j$ ? :: $\frac2{n^2}$ (deux issues), et $\frac1{n^2}$ si $i=j$
{examen2@64} Contrôle rapide pour min et max de deux dés ? :: $E(X)+E(Y)=E(D_1+D_2)$
{examen2@65} $X$ de densité $3x^2$ sur $[0,1]$ : loi de $-\ln X$ ? :: $\mathcal E(3)$
{examen2@66} $U^2+V^2$ avec $U,V$ indépendantes $\mathcal N(0,1)$ ? :: $\chi^2(2)=\gamma(1,\frac12)=\mathcal E(\frac12)$
```

## QCM du chapitre

```qcm
? {examen2} Deux dés tétraédriques, $X$ = minimum, $Y$ = maximum. $P(X=1,Y=3)$ ?
- $\frac1{16}$
+ $\frac2{16}$
- $\frac3{16}$
= Deux issues : $(1,3)$ et $(3,1)$.
? {examen2} Même situation : loi de $X$ ?
+ $\frac7{16},\frac5{16},\frac3{16},\frac1{16}$
- $\frac1{16},\frac3{16},\frac5{16},\frac7{16}$
- $\frac14$ pour chaque valeur
= Le minimum vaut 1 dès qu'un dé donne 1 : 7 issues sur 16.
? {examen2} Même situation : $E(XY)$ ?
- $\frac{375}{64}$
- $5$
+ $\frac{25}4$
= $XY=D_1D_2$, donc $E(XY)=E(D_1)E(D_2)$ par indépendance des dés.
? {examen2} Même situation : $\text{Cov}(X,Y)$ ?
+ $\frac{25}{64}$
- $0$
- $-\frac{25}{64}$
= $\frac{25}4-\frac{375}{64}$.
? {examen2} Densité $cx^2$ sur $[0,1]$ : que vaut $c$ ?
- $\frac13$
- $2$
+ $3$
= $\int_0^1x^2dx=\frac13$.
? {examen2} Avec cette densité, loi de $Y=-\ln X$ ?
+ $\mathcal E(3)$
- $\mathcal E(\frac13)$
- $\mathcal U[0,3]$
= $G(y)=1-e^{-3y}$ pour $y\ge0$.
? {examen2} Avec cette densité, $P(M_2\le\frac12)$ ?
- $\frac18$
+ $\frac1{64}$
- $\frac14$
= $F(\frac12)^2=\left(\frac18\right)^2$.
? {examen2} $U$, $V$ indépendantes de loi $\mathcal N(0,1)$. $P(U^2+V^2>2)$ ?
- $e^{-2}$
- $1-e^{-1}$
+ $e^{-1}$
= $U^2+V^2\sim\mathcal E(\frac12)$.
```
