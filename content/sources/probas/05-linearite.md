---
id: linearite
titre: Preuves : E(X+Y) et E(XY)
seance: B · Variables aléatoires discrètes
importance: 3
---

```html
<p class="small muted">Source : Examen 2023-24 ord. (4 pts)</p>
<p>Ces deux démonstrations sont courtes et tombent telles quelles. On travaille avec la <b>loi du couple</b> $p_{ij}=P(X=x_i,\,Y=y_j)$ et ses marginales $p_{i\bullet}=\sum_j p_{ij}=P(X=x_i)$, $p_{\bullet j}=\sum_i p_{ij}=P(Y=y_j)$.</p>
<h4>1) $E(X+Y)=E(X)+E(Y)$</h4>
$$\begin{aligned}E(X+Y)&=\sum_i\sum_j (x_i+y_j)\,p_{ij}=\sum_i x_i\sum_j p_{ij}+\sum_j y_j\sum_i p_{ij}\\&=\sum_i x_i\,p_{i\bullet}+\sum_j y_j\,p_{\bullet j}=E(X)+E(Y).\end{aligned}$$
<h4>2) Si $X$ et $Y$ sont indépendantes, $E(XY)=E(X)E(Y)$</h4>
<p>Indépendance : $p_{ij}=p_{i\bullet}\,p_{\bullet j}$ pour tous $i,j$.</p>
$$E(XY)=\sum_i\sum_j x_iy_j\,p_{ij}=\sum_i\sum_j x_iy_j\,p_{i\bullet}p_{\bullet j}=\Big(\sum_i x_ip_{i\bullet}\Big)\Big(\sum_j y_jp_{\bullet j}\Big)=E(X)E(Y).$$
<div class="box prof"><b>Barème probable.</b> Écrire la définition avec la loi du couple, séparer les sommes, reconnaître les marginales, citer l'hypothèse d'indépendance au bon endroit. Chaque étape compte : n'en saute aucune.</div>
<div class="box trap"><b>Piège.</b> La première égalité n'a besoin d'aucune hypothèse. La seconde exige l'indépendance : la réciproque est fausse ($E(XY)=E(X)E(Y)$ n'entraîne pas l'indépendance, voir la notion « Covariance nulle »).</div>
```

## Ce qui tombe à l'examen

> [!prof] Tombé en 2023-24 (exercice 2, 4 points) : les deux démonstrations, mot pour mot. Une question de cours pure, donc des points sûrs si la rédaction est complète.

```etapes
Écrire la loi du couple :: poser $p_{ij}=P(X=x_i,Y=y_j)$
Développer :: écrire la double somme, puis la séparer en deux sommes
Reconnaître les marges :: $\sum_jp_{ij}=P(X=x_i)$, à écrire explicitement
Citer l'hypothèse :: écrire « par indépendance » sur la ligne où $p_{ij}$ devient un produit
```

> [!astuce] Une seule phrase à retenir : la somme n'a besoin de rien, le produit a besoin de l'indépendance. Tu peux le vérifier en 5 secondes sur l'exemple $X=Y$ Bernoulli : $E(X\cdot X)=p\ne p^2$.

> [!attention] Le correcteur enlève des points quand « indépendance » n'apparaît pas au bon endroit, ou quand la preuve de $E(XY)$ commence par « on sait que $\text{Cov}=0$ » (c'est un raisonnement circulaire).

## QCM du chapitre

```qcm
? {linearite} $E(X+Y)=E(X)+E(Y)$ nécessite…
- l'indépendance
+ rien de plus que l'existence des espérances
- que $X$ et $Y$ aient la même loi
= La linéarité de l'espérance est toujours vraie.

? {linearite} Dans la preuve de $E(XY)=E(X)E(Y)$, l'étape clé est :
- $p_{ij}=p_{i\bullet}+p_{\bullet j}$
+ $p_{ij}=p_{i\bullet}\,p_{\bullet j}$
- $\sum_j p_{ij}=1$
= C'est la définition de l'indépendance pour un couple discret.
```

## Pour viser 18+

```exercice
? {linearite} $E(X)=2$, $E(Y)=-3$, sans autre hypothèse. Calcule $E(X+Y)$.
reponse: -1 ~0.001
= Linéarité, toujours vraie : $2+(-3)=-1$.
? {linearite} $E(X)=2$, $E(Y)=-3$, $X$ et $Y$ indépendantes. Calcule $E(XY)$.
reponse: -6 ~0.001
= Indépendance : $E(XY)=E(X)E(Y)=-6$.
? {linearite} $E(X)=2$, $E(Y)=-3$. Calcule $E(2X-3Y+1)$.
reponse: 14 ~0.001
= $2\times2-3\times(-3)+1=4+9+1=14$.
? {linearite} $X$, $Y$ indépendantes, $V(X)=1$, $V(Y)=4$. Calcule $V(X-Y)$.
reponse: 5 ~0.001
= Par indépendance $\text{Cov}=0$, et $V(X-Y)=V(X)+(-1)^2V(Y)=5$ : les variances s'ajoutent même pour une différence.
```
