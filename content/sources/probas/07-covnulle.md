---
id: covnulle
titre: Covariance nulle et indépendance
seance: B · Variables aléatoires discrètes
importance: 4
---

## Avant de commencer

Il te faut savoir calculer une covariance sur un tableau et savoir qu'une intégrale d'une fonction impaire sur un intervalle symétrique est nulle.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut $\int_{-1}^{1}x^3\,dx$, et pourquoi sans calcul ?</summary><p>0, car $x\mapsto x^3$ est impaire et l'intervalle est symétrique. C'est l'argument qui montre $E(Z^3)=0$ pour $Z\sim\mathcal N(0,1)$.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « sens de la flèche » : indépendance ⇒ covariance nulle, toujours. Covariance nulle ⇒ indépendance, seulement pour deux Bernoulli. Avant chaque question, demande-toi dans quel sens on te fait aller.

> [!piege] Conclure à l'indépendance parce que $\text{Cov}=0$. Le contre-exemple $Z$ et $Z^2$ est fait pour te piéger.

À la fin, tu sais prouver le sens direct, donner le contre-exemple et traiter le cas Bernoulli, comme dans les sujets de rattrapage.

## Le cours


```html
<p class="small muted">Source : Examens 2020-21 ratt., 2021-22 ratt. (5 à 8 pts)</p>
$$\text{Cov}(X,Y)=E\big[(X-E X)(Y-E Y)\big]=E(XY)-E(X)E(Y)$$
<div class="box"><b>Le résultat central.</b> Indépendantes $\Rightarrow$ $\text{Cov}=0$. <b>La réciproque est fausse en général</b>, sauf pour deux variables de Bernoulli.</div>
<h3>1) Indépendantes ⇒ Cov = 0</h3>
<p>Cas continu (examen 2021-22) : <b>CNS d'indépendance</b> : $f(x,y)=f_X(x)\,f_Y(y)$ pour tout $(x,y)$ (ou $F(x,y)=F_X(x)F_Y(y)$). Alors
$$E(XY)=\iint xy\,f_X(x)f_Y(y)\,dx\,dy=\int x f_X(x)dx\int yf_Y(y)dy=E(X)E(Y),$$ donc $\text{Cov}(X,Y)=0$.</p>
<h3>2) Contre-exemple : $Z\sim\mathcal N(0,1)$ et $T=Z^2$</h3>
<ol class="steps"><li>$E(Z^3)=\int_{-\infty}^{+\infty}\frac{x^3}{\sqrt{2\pi}}e^{-x^2/2}dx=0$ : la fonction est <b>impaire</b> et l'intégrale converge, sur un intervalle symétrique.</li>
<li>$\text{Cov}(Z,T)=E(Z\cdot Z^2)-E(Z)E(Z^2)=E(Z^3)-0\times1=0$.</li>
<li><b>Conclusion</b> : $\text{Cov}(Z,T)=0$ alors que $T=Z^2$ dépend totalement de $Z$. Une covariance nulle n'implique pas l'indépendance.</li></ol>
<h3>3) Le cas Bernoulli où la réciproque est vraie</h3>
<p>Tableau donné (avec $0\le p<1$) :</p>
<div class="tablewrap"><table class="t"><tr><th>$X\backslash Y$</th><th>0</th><th>1</th><th>$P(X=i)$</th></tr>
<tr><th>0</th><td>$p$</td><td>$1-p-p_1$</td><td>$1-p_1$</td></tr>
<tr><th>1</th><td>$1-p-p_2$</td><td>$p_1+p_2+p-1$</td><td>$p_1$</td></tr>
<tr><th>$P(Y=j)$</th><td>$1-p_2$</td><td>$p_2$</td><td>1</td></tr></table></div>
<ol class="steps">
<li>$XY$ vaut 1 seulement si $X=Y=1$ : $E(XY)=P(X=1,Y=1)=p_1+p_2+p-1$.</li>
<li>$E(X)=p_1$, $E(Y)=p_2$, donc $\text{Cov}(X,Y)=p_1+p_2+p-1-p_1p_2$.</li>
<li><b>CNS d'indépendance</b> : $P(X=i,Y=j)=P(X=i)P(Y=j)$ pour les 4 cases.</li>
<li><b>Si Cov = 0</b> : $P(1,1)=p_1p_2$. Puis on déduit les trois autres cases :
$P(1,0)=p_1-p_1p_2=p_1(1-p_2)$ ; $P(0,1)=p_2-p_1p_2=(1-p_1)p_2$ ; $P(0,0)=1-p_1-p_2+p_1p_2=(1-p_1)(1-p_2)$. Les 4 cases sont des produits : $X$ et $Y$ sont indépendantes.</li></ol>
<div class="box prof">Le prof a aussi donné en TD un tableau ($X\in\{0,1\}$, $Y\in\{0,1,2\}$, cases 1/20, 1/4, 0 / 17/60, 1/4, 1/6) où $\text{Cov}=0$ mais $P(X=0,Y=2)=0\neq\frac3{10}\cdot\frac16$ : non indépendantes. Même message.</div>
```

## Niveau examen · le contre-exemple et le cas Bernoulli rédigés

**Covariance nulle sans indépendance.** $X$ uniforme sur $\{-1,0,1\}$ et $Y=X^2$.

- $E(X)=0$ et $E(XY)=E(X^3)=\frac{-1+0+1}3=0$, donc $\text{Cov}(X,Y)=0-0\cdot E(Y)=0$.
- $P(X=0,Y=0)=P(X=0)=\frac13$, mais $P(X=0)P(Y=0)=\frac13\cdot\frac13=\frac19$ : **pas indépendantes**.
- Intuition : $Y$ est une fonction de $X$ (dépendance totale), mais la relation n'est pas **linéaire** ; la covariance ne mesure que la partie linéaire.

**Le théorème du cas Bernoulli** (2021-22 ratt.) : si $X$ et $Y$ ne prennent que les valeurs 0 et 1, alors $\text{Cov}(X,Y)=0\iff X$ et $Y$ indépendantes.

```etapes Preuve en quatre cases
Case (1,1) :: $E(XY)=P(X=1,Y=1)$ et $E(X)=P(X=1)$, $E(Y)=P(Y=1)$. Donc $\text{Cov}=0$ donne $P(X=1,Y=1)=P(X=1)P(Y=1)$.
Case (1,0) :: $P(X=1,Y=0)=P(X=1)-P(X=1,Y=1)=P(X=1)\big(1-P(Y=1)\big)=P(X=1)P(Y=0)$.
Case (0,1) :: même calcul en échangeant les rôles de $X$ et $Y$.
Case (0,0) :: $P(X=0,Y=0)=P(Y=0)-P(X=1,Y=0)=P(Y=0)\big(1-P(X=1)\big)=P(X=0)P(Y=0)$.
```

La réciproque (indépendance ⇒ covariance nulle) est vraie pour toutes les variables ; l'énoncé demande en général « montrer l'équivalence » : il faut les **deux sens**.

> [!piege] S'arrêter après la case (1,1). Les quatre cases doivent être établies, sinon la preuve d'indépendance est incomplète.

```exercice Entraînement niveau examen
? {covnulle} $X$ uniforme sur $\{-2,-1,1,2\}$ et $Y=X^2$. Calcule $\text{Cov}(X,Y)$.
reponse: 0 ~0.001
= $E(X)=0$ et $E(X^3)=\frac{-8-1+1+8}4=0$.
? {covnulle} Même exemple. Calcule $P(X=1,Y=1)-P(X=1)P(Y=1)$ (montre la dépendance).
reponse: 0.125 ~0.001
= $P(X=1,Y=1)=\frac14$, $P(X=1)P(Y=1)=\frac14\cdot\frac12=\frac18$.
```

## Ce qui tombe à l'examen

> [!prof] Tombé en 2020-21 ratt. (5 points, Bernoulli) et en 2021-22 ratt. (8 points, les trois parties). C'est un exercice de **démonstration** : la rédaction compte plus que les calculs.

```etapes
Sens direct :: CNS d'indépendance $f(x,y)=f_X(x)f_Y(y)$, séparer l'intégrale double, conclure $\text{Cov}=0$
Contre-exemple :: $Z\sim\mathcal N(0,1)$, $T=Z^2$, $E(Z^3)=0$ par imparité (dire que l'intégrale converge)
Cas Bernoulli :: $E(XY)=P(X=1,Y=1)$, puis déduire les quatre cases à partir de $\text{Cov}=0$
Conclusion :: une phrase qui dit ce qui a été montré, dans quel sens
```

> [!astuce] Pour réfuter une indépendance, cherche une case nulle du tableau dont les marges ne sont pas nulles : $0\ne P(X=i)P(Y=j)$ se voit tout de suite.

> [!attention] Ce qui coûte des points : dans le cas Bernoulli, ne vérifier que la case $(1,1)$. Il faut écrire les quatre cases comme des produits.

## Flashcards

```cartes
{covnulle@15} Indépendantes $\Rightarrow$ Cov = 0. Et la réciproque ? :: Fausse en général (contre-exemple $Z$, $Z^2$). Vraie pour deux Bernoulli.
{covnulle@16} $E(Z^3)$ pour $Z\sim\mathcal N(0,1)$ :: 0 (fonction impaire)
{covnulle@17} Tableau Bernoulli : $E(XY)$ :: $P(X=1,Y=1)=p_1+p_2+p-1$
{covnulle@18} CNS d'indépendance, cas continu :: $f(x,y)=f_X(x)f_Y(y)$ pour tout $(x,y)$
```

## Réponses courtes

```exercice
? {covnulle} $Z\sim\mathcal N(0,1)$. Combien vaut $E(Z^3)$ ?
reponse: 0 ~0
= Intégrande impaire sur $\mathbb R$ : 0.
? {covnulle} Tableau Bernoulli avec $p=0{,}2$, $p_1=0{,}5$, $p_2=0{,}6$. Calcule $\text{Cov}(X,Y)$.
reponse: 0 ~0.001
= $0{,}5+0{,}6+0{,}2-1-0{,}3=0$ : ici elles sont indépendantes.
? {covnulle} Même tableau avec $p=0{,}3$, $p_1=0{,}5$, $p_2=0{,}6$. $\text{Cov}(X,Y)$ ?
reponse: 0.1 ~0.001
= $0{,}4-0{,}3=0{,}1$.
```

## QCM du chapitre

```qcm
? {covnulle} $\text{Cov}(X,Y)=0$. Peut-on conclure que $X$ et $Y$ sont indépendantes ?
- Oui, c'est la définition de l'indépendance
+ Non en général ; oui pour deux Bernoulli
- Oui, si les deux variables sont continues
= Contre-exemple $Z$ et $Z^2$. Exception : variables de Bernoulli.

? {covnulle} $X$ uniforme sur $\{-1,0,1\}$, $Y=X^2$. $\text{Cov}(X,Y)$ ?
+ $0$
- $\frac23$
- $\frac13$
- $-\frac13$
= $E(X)=0$ et $E(X^3)=0$.

? {covnulle} Ces deux variables sont-elles indépendantes ?
- Oui, car leur covariance est nulle
+ Non : $P(X=0,Y=0)=\frac13\neq\frac19$
- Oui, car $E(X)=0$
- On ne peut pas conclure
= Covariance nulle n'implique pas l'indépendance.

? {covnulle} Pour deux variables de Bernoulli, $\text{Cov}(X,Y)=0$ équivaut à :
- $P(X=1)=P(Y=1)$
- $E(XY)=0$
+ l'indépendance de $X$ et $Y$
- $X=Y$
= C'est le théorème du cas Bernoulli : 4 cases à établir.

? {covnulle} Dans la preuve du cas Bernoulli, quelle case découle directement de $\text{Cov}=0$ ?
- La case $(0,0)$
- La case $(1,0)$
- La case $(0,1)$
+ La case $(1,1)$
= Car $E(XY)=P(X=1,Y=1)$.

? {covnulle} Que mesure la covariance ?
+ La partie linéaire du lien entre $X$ et $Y$
- Tout le lien entre $X$ et $Y$
- La différence des espérances
- La somme des variances
= $Y=X^2$ dépend entièrement de $X$ et pourtant $\text{Cov}=0$.
```

## Pour viser 18+

```exercice
? {covnulle} Tableau du TD : $P(0,0)=\frac1{20}$, $P(0,1)=\frac14$, $P(0,2)=0$, $P(1,0)=\frac{17}{60}$, $P(1,1)=\frac14$, $P(1,2)=\frac16$. Calcule $P(X=0)\,P(Y=2)$.
reponse: 0.05 ~0.001
= $P(X=0)=\frac1{20}+\frac14=\frac3{10}$ et $P(Y=2)=\frac16$, produit $\frac1{20}=0{,}05$. Or $P(X=0,Y=2)=0$ : pas indépendantes, alors que $\text{Cov}=0$ ($E(XY)=\frac7{12}=E(X)E(Y)=\frac7{10}\cdot\frac56$).
? {covnulle} $X$, $Y$ de Bernoulli avec $p_1=P(X=1)=0{,}5$, $p_2=P(Y=1)=0{,}4$ et $P(X=1,Y=1)=0{,}3$. Calcule $\text{Cov}(X,Y)$.
reponse: 0.1 ~0.001
= $E(XY)=P(X=1,Y=1)=0{,}3$, donc $\text{Cov}=0{,}3-0{,}5\times0{,}4=0{,}1$.
? {covnulle} Tableau Bernoulli du cours avec $p_1=0{,}5$, $p_2=0{,}4$ : quelle valeur de $p=P(X=0,Y=0)$ rend $X$ et $Y$ indépendantes ?
reponse: 0.3 ~0.001
= $\text{Cov}=p_1+p_2+p-1-p_1p_2=p-0{,}3$. Pour deux Bernoulli, $\text{Cov}=0$ équivaut à l'indépendance : $p=0{,}3=(1-p_1)(1-p_2)$.
? {covnulle} $Z\sim\mathcal N(0,1)$ (on admet $E(Z^4)=3$). Calcule $\text{Cov}(Z,Z^3)$.
reponse: 3 ~0.001
= $\text{Cov}(Z,Z^3)=E(Z^4)-E(Z)E(Z^3)=3-0=3$. Ici la dépendance se voit sur la covariance ; avec $Z^2$ elle se cache.
```
