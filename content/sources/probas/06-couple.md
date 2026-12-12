---
id: couple
titre: Couple discret : tableau, marginales, covariance
seance: B · Variables aléatoires discrètes
importance: 5
---

## Avant de commencer

Il te faut savoir lister les issues d'une expérience simple et calculer $E(X)$ pour une loi discrète.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> On lance deux pièces. Combien d'issues équiprobables, et quelle probabilité pour chacune ?</summary><p>4 issues (FF, FP, PF, PP), chacune de probabilité $\frac14$. Avec trois pièces, 8 issues de probabilité $\frac18$.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Pense « une case = un événement ». Le tableau est le résumé de tout l'exercice : une fois qu'il est juste et qu'il somme à 1, marges, indépendance, covariance et loi de la somme se lisent dessus.

> [!piege] Oublier que la pièce du milieu compte à la fois dans $X$ et dans $Y$. C'est elle qui crée la dépendance.

À la fin, tu sais faire l'exercice des trois pièces en entier, en 20 minutes, avec la rédaction attendue.

## Le cours


```html
<p class="small muted">Source : 5 examens sur 11 (les « trois pièces »), 4 à 8 pts</p>
<p>C'est l'exercice le plus répété du module. Méthode en 6 étapes, toujours la même.</p>
<h3>L'énoncé</h3>
<p>On lance trois pièces. $X$ = nombre de faces sur les <b>deux premières</b>, $Y$ = nombre de piles sur les <b>deux dernières</b>. La pièce du milieu compte pour les deux.</p>
<h4>Étape 1 : lister les 8 résultats équiprobables (probabilité 1/8 chacun)</h4>
<div class="tablewrap"><table class="t"><tr><th>Résultat</th><th>FFF</th><th>FFP</th><th>FPF</th><th>FPP</th><th>PFF</th><th>PFP</th><th>PPF</th><th>PPP</th></tr>
<tr><td>$X$ (faces sur 1-2)</td><td>2</td><td>2</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>$Y$ (piles sur 2-3)</td><td>0</td><td>1</td><td>1</td><td>2</td><td>0</td><td>1</td><td>1</td><td>2</td></tr></table></div>
<h4>Étape 2 : le tableau de la loi du couple, avec les marges</h4>
<div class="tablewrap"><table class="t"><tr><th>$X\backslash Y$</th><th>0</th><th>1</th><th>2</th><th>$P(X=i)$</th></tr>
<tr><th>0</th><td>0</td><td>1/8</td><td>1/8</td><td>2/8</td></tr>
<tr><th>1</th><td>1/8</td><td>2/8</td><td>1/8</td><td>4/8</td></tr>
<tr><th>2</th><td>1/8</td><td>1/8</td><td>0</td><td>2/8</td></tr>
<tr><th>$P(Y=j)$</th><td>2/8</td><td>4/8</td><td>2/8</td><td>1</td></tr></table></div>
<h4>Étape 3 : lois marginales</h4>
<p>On somme les lignes (loi de $X$) et les colonnes (loi de $Y$) : $X$ et $Y$ prennent 0, 1, 2 avec probabilités $\tfrac14,\tfrac12,\tfrac14$.</p>
<h4>Étape 4 : indépendance ?</h4>
<p>Il suffit d'<b>un seul</b> contre-exemple : $P(X=0,Y=0)=0\neq P(X=0)P(Y=0)=\tfrac14\cdot\tfrac14$. Donc <b>non indépendantes</b>. (Pour prouver l'indépendance, il faudrait vérifier <i>toutes</i> les cases.)</p>
<h4>Étape 5 : covariance</h4>
$$E(X)=E(Y)=0\cdot\tfrac14+1\cdot\tfrac12+2\cdot\tfrac14=1,\qquad E(XY)=\sum_{i,j}ij\,p_{ij}=1\cdot1\cdot\tfrac28+1\cdot2\cdot\tfrac18+2\cdot1\cdot\tfrac18=\tfrac34$$
$$\text{Cov}(X,Y)=E(XY)-E(X)E(Y)=\tfrac34-1=-\tfrac14.$$
<h4>Étape 6 : loi du couple $(\min\{X,Y\},\max\{X,Y\})$</h4>
<p>Pour chaque case non nulle, on écrit le couple (min, max) puis on regroupe :</p>
<div class="tablewrap"><table class="t"><tr><th>$(X,Y)$</th><td>(0,1)</td><td>(0,2)</td><td>(1,0)</td><td>(1,1)</td><td>(1,2)</td><td>(2,0)</td><td>(2,1)</td></tr>
<tr><th>(min, max)</th><td>(0,1)</td><td>(0,2)</td><td>(0,1)</td><td>(1,1)</td><td>(1,2)</td><td>(0,2)</td><td>(1,2)</td></tr>
<tr><th>proba</th><td>1/8</td><td>1/8</td><td>1/8</td><td>2/8</td><td>1/8</td><td>1/8</td><td>1/8</td></tr></table></div>
<div class="tablewrap"><table class="t"><tr><th>$\min\backslash\max$</th><th>0</th><th>1</th><th>2</th></tr>
<tr><th>0</th><td>0</td><td>1/4</td><td>1/4</td></tr><tr><th>1</th><td>—</td><td>1/4</td><td>1/4</td></tr><tr><th>2</th><td>—</td><td>—</td><td>0</td></tr></table></div>
<div class="box prof"><b>Variante vue en TD (examen 7 pts)</b> : tableau $X\in\{1,2,3\}$, $Y\in\{1,2,3,4\}$ dont chaque case vaut le produit des marges. Là il faut écrire « $P(X=i,Y=j)=P(X=i)P(Y=j)$ pour <b>toutes</b> les cases », donc indépendance et $\text{Cov}=0$.</div>
<div class="box trap"><b>Pièges vus dans les copies.</b> Oublier que la pièce du milieu est commune ; confondre « faces » et « piles » ; ne pas vérifier que le tableau somme à 1 ; conclure à l'indépendance sans tout vérifier.</div>
<h4>Loi de la somme (cours 7.4)</h4>
<p>$P(X+Y=k)=\sum_{i}P(X=i,\,Y=k-i)$ : on additionne les cases d'une même « anti-diagonale ».</p>
```

## Niveau examen · la variante que le sujet peut proposer

Le correcteur connaît les copies apprises par cœur. Une variante suffit à les départager : **on change la définition de $Y$**. Garde la méthode, pas les nombres.

**Variante.** On lance trois pièces. $X$ = nombre de faces sur les deux premières, $Z$ = nombre de **faces** sur les deux dernières.

| Issue | FFF | FFP | FPF | FPP | PFF | PFP | PPF | PPP |
|---|---|---|---|---|---|---|---|---|
| $X$ | 2 | 2 | 1 | 1 | 1 | 1 | 0 | 0 |
| $Z$ | 2 | 1 | 1 | 0 | 2 | 1 | 1 | 0 |

| $X\backslash Z$ | 0 | 1 | 2 | $P(X=i)$ |
|---|---|---|---|---|
| 0 | 1/8 | 1/8 | 0 | 1/4 |
| 1 | 1/8 | 2/8 | 1/8 | 1/2 |
| 2 | 0 | 1/8 | 1/8 | 1/4 |
| $P(Z=j)$ | 1/4 | 1/2 | 1/4 | 1 |

- **Indépendance** : $P(X=0,Z=2)=0\neq\frac14\cdot\frac14$, donc non.
- **Covariance** : $E(XZ)=1\cdot1\cdot\frac28+1\cdot2\cdot\frac18+2\cdot1\cdot\frac18+2\cdot2\cdot\frac18=\frac{10}8=\frac54$, donc $\text{Cov}(X,Z)=\frac54-1=+\frac14$.
- **Signe** : cette fois la pièce du milieu en face augmente $X$ **et** $Z$ : covariance positive. Dans l'exercice classique (faces puis piles), elle vaut $-\frac14$.
- **Coefficient de corrélation** : $\rho=\frac{\text{Cov}}{\sigma_X\sigma_Z}=\frac{1/4}{1/2}=\frac12$ (et $-\frac12$ dans l'exercice classique).
- **Loi de $X+Z$** (anti-diagonales) : 0, 1, 2, 3, 4 avec probabilités $\frac18,\frac28,\frac28,\frac28,\frac18$ ; $V(X+Z)=\frac12+\frac12+2\cdot\frac14=\frac32$.
- **Loi conditionnelle** : $P(Z=2\mid X=2)=\frac{1/8}{2/8}=\frac12$.

> [!retenir] Pour **prouver** l'indépendance, il faut vérifier les 9 cases ; pour la **réfuter**, une seule case suffit, écrite avec les nombres. Une case nulle avec des marges non nulles réfute immédiatement.

> [!astuce] Contrôle de cohérence : la covariance a le signe que suggère l'expérience. Si une même pièce fait monter les deux variables, elle doit être positive.

```exercice Entraînement niveau examen
? {couple} Variante ($X$ = faces sur les pièces 1-2, $Z$ = faces sur les pièces 2-3). Calcule $\text{Cov}(X,Z)$.
reponse: 0.25 ~0.001
= $E(XZ)=\frac54$, $E(X)=E(Z)=1$.
? {couple} Même variante. Calcule $P(X+Z=2)$.
reponse: 0.25 ~0.001
= Cases $(1,1)$ : $\frac28$, $(0,2)$ et $(2,0)$ : 0. Total $\frac14$.
```

## Ce qui tombe à l'examen

> [!prof] L'exercice le plus répété : **5 sujets sur 11** (2016-17 ratt., 2019-20, 2020-21 ratt., 2021-22, 2023-24), entre 4 et 8 points. Les questions sont toujours dans cet ordre : tableau, marges, indépendance, covariance, parfois loi de (min, max) ou de $X+Y$.

```etapes
Lister les 8 issues :: une ligne par issue avec la valeur de $X$ et de $Y$ (le correcteur veut voir d'où viennent les cases)
Remplir le tableau :: avec les marges, et vérifier que le total vaut 1
Indépendance :: un seul contre-exemple, écrit avec les nombres
Covariance :: $E(X)$, $E(Y)$, $E(XY)$ séparément, puis $E(XY)-E(X)E(Y)$
Question bonus :: (min, max) ou $X+Y$, en regroupant les cases du tableau
```

> [!astuce] Contrôle en 10 secondes : $X$ et $Y$ ont la même loi $\mathcal B(2,\frac12)$, donc $E=1$ et $V=\frac12$. Et une covariance négative est logique : la pièce du milieu en face augmente $X$ et diminue $Y$.

> [!attention] Ce qui coûte des points : conclure « indépendantes » parce que les marges sont égales, et écrire $E(XY)=E(X)E(Y)$ sans avoir prouvé l'indépendance.

## Flashcards

```cartes
{couple@10} $\text{Cov}(X,Y)$ ? :: $E(XY)-E(X)E(Y)$
{couple@11} Indépendance d'un couple discret :: $P(X=x_i,Y=y_j)=P(X=x_i)P(Y=y_j)$ pour TOUTES les cases
{couple@12} Trois pièces : loi marginale de $X$ :: $0,1,2$ avec $\frac14,\frac12,\frac14$
{couple@13} Trois pièces : $\text{Cov}(X,Y)$ :: $\frac34-1=-\frac14$
{couple@14} Trois pièces : loi de $(\min,\max)$ :: (0,1), (0,2), (1,1), (1,2) chacun $\frac14$
```

## Réponses courtes

```exercice
? {couple} Trois pièces : donne $P(X=1,Y=1)$ en décimal.
reponse: 0.25 ~0.001
= FPF et PFP : $2/8=0{,}25$.
? {couple} Calcule $E(XY)$ (trois pièces), en décimal.
reponse: 0.75 ~0.001
= $\frac28+\frac28+\frac28=\frac34$.
? {couple} Donne $\text{Cov}(X,Y)$ en décimal.
reponse: -0.25 ~0.001
= $\frac34-1\times1=-\frac14$.
? {couple} Toujours les trois pièces : $P(X+Y=2)$ en décimal.
reponse: 0.5 ~0.001
= Cases (0,2), (1,1), (2,0) : $\frac18+\frac28+\frac18=\frac12$.
? {couple} $P(\min\{X,Y\}=0)$ en décimal.
reponse: 0.5 ~0.001
= (0,1) et (0,2) : $\frac14+\frac14$.
```

## QCM du chapitre

```qcm
? {couple} Pour montrer que $X$ et $Y$ ne sont pas indépendantes, il faut…
- vérifier que $p_{ij}=p_{i\bullet}p_{\bullet j}$ dans toutes les cases
+ trouver une seule case où $p_{ij}\neq p_{i\bullet}p_{\bullet j}$
- montrer que les lois marginales de $X$ et $Y$ sont différentes
= Un seul contre-exemple suffit. Des marges différentes ne prouvent rien ; $\text{Cov}\neq0$ suffirait aussi, mais le contre-exemple est plus rapide.

? {couple} Variante : $X$ = faces sur les pièces 1-2, $Z$ = faces sur les pièces 2-3. $\text{Cov}(X,Z)$ ?
+ $\frac14$
- $-\frac14$
- $0$
- $\frac12$
= $E(XZ)=\frac54$ et $E(X)E(Z)=1$.

? {couple} Dans l'exercice classique (faces sur 1-2, piles sur 2-3), le coefficient de corrélation vaut :
- $-\frac14$
+ $-\frac12$
- $0$
- $-1$
= $\frac{-1/4}{\sqrt{1/2}\sqrt{1/2}}$.

? {couple} Variante : $P(X+Z=2)$ ?
- $\frac12$
- $\frac38$
+ $\frac14$
- $\frac18$
= Seule la case $(1,1)$, de probabilité $\frac28$, est non nulle sur cette anti-diagonale.

? {couple} Variante : $P(Z=2\mid X=2)$ ?
- $\frac14$
- $\frac18$
- $1$
+ $\frac12$
= $\frac{P(X=2,Z=2)}{P(X=2)}=\frac{1/8}{1/4}$.

? {couple} Variante : $V(X+Z)$ ?
+ $\frac32$
- $1$
- $\frac12$
- $2$
= $\frac12+\frac12+2\times\frac14$.

? {couple} Pour **prouver** que $X$ et $Y$ sont indépendantes à partir d'un tableau 3×3, il faut :
- vérifier une case
+ vérifier les 9 cases
- vérifier que les marges sont égales
- vérifier que $\text{Cov}(X,Y)=0$
= L'indépendance est une égalité pour tous les couples de valeurs.

? {couple} Pourquoi la covariance de la variante est-elle positive ?
- Parce que $E(X)=E(Z)$
- Parce que le tableau somme à 1
+ La pièce du milieu en face augmente $X$ et $Z$
- Parce que les pièces sont équilibrées
= Une cause commune qui fait monter les deux variables donne une covariance positive.
```

## Pour viser 18+

```exercice
? {couple} Trois pièces ($X$ faces sur les pièces 1-2, $Y$ piles sur les pièces 2-3). Calcule $P(X+Y=2)$.
reponse: 0.5 ~0.001
= Anti-diagonale $i+j=2$ : $P(0,2)+P(1,1)+P(2,0)=\frac18+\frac28+\frac18=\frac12$.
? {couple} Même expérience. Calcule $P(X=Y)$.
reponse: 0.25 ~0.001
= Diagonale : $P(0,0)+P(1,1)+P(2,2)=0+\frac28+0=\frac14$.
? {couple} Même expérience. Calcule $V(X+Y)$.
reponse: 0.5 ~0.001
= $V(X+Y)=V(X)+V(Y)+2\text{Cov}(X,Y)=\frac12+\frac12-\frac12=\frac12$. Sans le terme de covariance, tu trouverais 1 : c'est l'erreur classique.
? {couple} Même expérience. Calcule le coefficient de corrélation $\rho=\frac{\text{Cov}(X,Y)}{\sigma_X\sigma_Y}$.
reponse: -0.5 ~0.001
= $\rho=\frac{-1/4}{\sqrt{1/2}\sqrt{1/2}}=-\frac12$.
? {couple} Même expérience. Calcule $P(X=1\mid Y=1)$.
reponse: 0.5 ~0.001
= $\frac{P(X=1,Y=1)}{P(Y=1)}=\frac{2/8}{4/8}=\frac12$.
```
