---
id: ml-regression
titre: Régression linéaire, polynomiale et régularisée
seance: Séance 4 · 22 octobre 2026 (+ rappel mathématique)
importance: 5
---

## Avant de commencer

Il te faut la moyenne, la notion de variance, et la règle de mise à jour de la descente de gradient (chapitre 3).

```exercice Vérifie ton prérequis
? Calcule la moyenne et la variance de $x = [50, 70, 90, 110]$ (variance = moyenne des carrés des écarts à la moyenne).
indice: Écarts à la moyenne : −30, −10, 10, 30.
reponse: 500
= Moyenne $\bar x = 80$. Variance $= (900 + 100 + 100 + 900) / 4 = 500$. Ce sont exactement les valeurs de l'exemple du prof.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « droite qui passe au mieux ».** La régression linéaire choisit la droite (ou le plan) qui rend la somme des **carrés des erreurs verticales** la plus petite possible. Toutes les formules en découlent.

> [!piege] Croire que « linéaire » veut dire « droite en $x$ ». Le modèle doit être linéaire **en ses paramètres**. $\hat y = w_0 + w_1 x + w_2 x^2$ est une régression **linéaire** (polynomiale), même si la courbe est une parabole.

À la fin, tu sais calculer $w$ et $b$ par les moindres carrés, interpréter un coefficient, calculer MAE, RMSE et $R^2$, et expliquer quand utiliser la régression polynomiale, Ridge ou Lasso.

## Idée 1 · La régression linéaire simple

```html
<svg viewBox="0 0 340 180" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Quatre points de prix en fonction de la superficie, la droite des moindres carrés et les résidus verticaux en pointillés">
<g font-family="sans-serif" font-size="11" fill="currentColor">
<path d="M40 160H330M40 160V10" stroke="currentColor" stroke-width="1.5"/>
<line x1="60" y1="140" x2="320" y2="25" stroke="#D9824F" stroke-width="2.5"/>
<g stroke="currentColor" stroke-dasharray="3 3"><line x1="90" y1="128" x2="90" y2="126"/><line x1="150" y1="104" x2="150" y2="100"/><line x1="210" y1="64" x2="210" y2="74"/><line x1="270" y1="52" x2="270" y2="47"/></g>
<circle cx="90" cy="127" r="4.5"/><circle cx="150" cy="104" r="4.5"/><circle cx="210" cy="64" r="4.5"/><circle cx="270" cy="52" r="4.5"/>
<text x="240" y="22" fill="#D9824F">ŷ = 9,35x + 34,5</text><text x="215" y="90">résidu e₃ = +24</text>
<text x="280" y="176">superficie (m²)</text><text x="45" y="18">prix (kDH)</text></g>
</svg>
```

$$\hat y = wx + b$$

- $w$ : la **pente**, la hausse prédite pour une unité de $x$ en plus ;
- $b$ : l'**ordonnée à l'origine**, la valeur prédite pour $x = 0$ ;
- le **résidu** $e_i = y_i - \hat y_i$ : distance **verticale** entre le point et la droite. $e_i > 0$ : le modèle a **sous-estimé** ; $e_i < 0$ : il a **surestimé**.

**Les moindres carrés ordinaires (MCO).** On minimise $J(w, b) = \frac1n \sum (y_i - wx_i - b)^2$. $J$ est convexe (un bol) : son minimum est là où les dérivées partielles s'annulent. On obtient :

$$w = \frac{\text{Cov}(x, y)}{\text{Var}(x)} = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}, \qquad b = \bar y - w\,\bar x$$

```etapes L'exemple du prof : (50, 500), (70, 680), (90, 900), (110, 1050)
Moyennes :: $\bar x = 80$ m², $\bar y = 782{,}5$ kDH.
Variance de x :: $\text{Var}(x) = (900 + 100 + 100 + 900)/4 = 500$.
Covariance :: $\big[(-30)(-282{,}5) + (-10)(-102{,}5) + (10)(117{,}5) + (30)(267{,}5)\big]/4 = 18\,700/4 = 4\,675$.
Pente :: $w = 4\,675 / 500 = 9{,}35$ kDH par m², soit 9 350 DH/m².
Biais :: $b = 782{,}5 - 9{,}35 \times 80 = 34{,}5$ kDH.
Prédiction :: $\hat y(80) = 9{,}35 \times 80 + 34{,}5 = 782{,}5$ kDH. Normal : la droite passe par le point moyen $(\bar x, \bar y)$.
```

```grille Prédictions et résidus de la droite ŷ = 9,35x + 34,5
#cols: x y ŷ *e
#rows: L1 L2 L3 L4
50 500 502 *-2
70 680 689 *-9
90 900 876 *24
110 1050 1063 *-13
```

> [!retenir] Avec un biais $b$, la somme des résidus MCO est **toujours nulle** : $-2 - 9 + 24 - 13 = 0$. C'est pour ça qu'on ne peut pas mesurer l'erreur par $\sum e_i$ : on prend des carrés ou des valeurs absolues.

**Interprétation.** $b = 34{,}5$ n'a pas de sens économique (un logement de 0 m² n'existe pas), mais il cale la droite. Changer d'unité change $w$, pas la qualité du modèle : en DH au lieu de kDH, $w$ et $b$ sont multipliés par 1 000.

**Corrélation n'est pas causalité** : le modèle montre une association entre surface et prix, pas que la surface est la seule cause du prix.

**Interpolation ou extrapolation ?** Les données vont de 50 à 110 m². Prédire pour 80 m² est une **interpolation** (risque faible). Prédire pour un château de 1 000 m² est une **extrapolation** : on suppose que la droite continue à l'infini, souvent faux.

## Idée 2 · La régression linéaire multiple

$$\hat y = w_1 x_1 + w_2 x_2 + \dots + w_p x_p + b = w^T x + b$$

Avec $p = 1$ c'est une droite, avec $p = 2$ un **plan**, au-delà un **hyperplan**.

Exemple du prof : $\hat y = 8x_1 + 30x_2 - 5x_3 + 100$ (surface, chambres, distance en km ; prix en kDH). Pour 80 m², 3 chambres, 5 km :

$$\hat y = 640 + 90 - 25 + 100 = 805 \text{ kDH}$$

**Toutes choses égales par ailleurs** (*ceteris paribus*) : $w_3 = -5$ signifie qu'à surface et chambres identiques, 1 km de plus fait baisser la prédiction de 5 000 DH.

> [!piege] **Multicolinéarité.** Si deux variables sont très corrélées (surface et nombre de chambres), leurs coefficients deviennent instables et difficiles à interpréter un par un. Tu le verras dans le code plus bas.

**Forme matricielle.** On ajoute une colonne de 1 à $X$ pour absorber le biais ($\tilde X$). On minimise $\frac1n\lVert y - \tilde X \tilde w \rVert^2$ ; le gradient s'annule pour les **équations normales** :

$$\tilde X^T \tilde X\, \tilde w = \tilde X^T y \quad\Longrightarrow\quad \hat w = (\tilde X^T \tilde X)^{-1} \tilde X^T y$$

Il faut que $\tilde X^T \tilde X$ soit inversible : pas de multicolinéarité **parfaite**. Géométriquement, $\hat y = Hy$ est la **projection orthogonale** de $y$ sur l'espace engendré par les colonnes de $\tilde X$, et les résidus sont orthogonaux à ces colonnes : $\tilde X^T e = 0$.

> [!prof] Le rappel mathématique du prof démontre ces formules pas à pas (dérivée par rapport à $b$, puis à $w$, règle de la chaîne, propriété $\sum (y_i - \bar y) = 0$). En QCM, retiens surtout le résultat et les conditions.

## Idée 3 · Évaluer une régression

$$\text{MAE} = \frac1n \sum |e_i| \qquad \text{MSE} = \frac1n \sum e_i^2 \qquad \text{RMSE} = \sqrt{\text{MSE}}$$

$$R^2 = 1 - \frac{SS_{res}}{SS_{tot}} = 1 - \frac{\sum (y_i - \hat y_i)^2}{\sum (y_i - \bar y)^2}$$

```etapes Les 4 logements, e = [−2, −9, 24, −13]
MAE :: $(2 + 9 + 24 + 13)/4 = 12$ kDH.
MSE :: $(4 + 81 + 576 + 169)/4 = 830/4 = 207{,}5$ kDH².
RMSE :: $\sqrt{207{,}5} \approx 14{,}4$ kDH.
SS_tot :: $282{,}5^2 + 102{,}5^2 + 117{,}5^2 + 267{,}5^2 = 175\,675$.
R² :: $1 - 830 / 175\,675 \approx 0{,}9953$, calculé sur le train : il ne prouve pas la généralisation.
```

> [!attention] La diapo écrit $SS_{tot} = 178\,875$. Le bon total est **175 675** (refais l'addition : 79 806,25 + 10 506,25 + 13 806,25 + 71 556,25). Le $R^2 \approx 0{,}9953$ annoncé reste juste à quatre décimales.

| $R^2$ | Lecture |
|---|---|
| $= 1$ | ajustement parfait |
| $= 0$ | le modèle ne fait pas mieux que prédire la moyenne $\bar y$ |
| $< 0$ | pire que la moyenne (possible sur le test) |

> [!piege] $R^2 = 0{,}95$ ne veut pas dire « 95 % des prédictions sont exactes ». Il veut dire que **95 % de la variance** de $y$ est expliquée par le modèle.

**MAE ou RMSE ?** Modèle A : erreurs $[0, 20]$. Modèle B : $[10, 10]$. Même MAE (10), mais RMSE de A $= \sqrt{200} \approx 14{,}14$ contre 10 pour B. La RMSE punit la grosse erreur isolée : choisis-la si les grands écarts sont inacceptables.

## Idée 4 · Quand la droite ne suffit pas : la régression polynomiale

On enrichit les features : $x \to (x, x^2, \dots, x^d)$, puis on applique les MCO.

$$\hat y = w_0 + w_1 x + w_2 x^2 + \dots + w_d x^d$$

Non linéaire en $x$, mais **linéaire en $w$** : la solution reste $\hat w = (\Phi^T\Phi)^{-1}\Phi^T y$, avec $\Phi$ la **matrice de Vandermonde**.

```etapes Exemple du prof : x = −2, −1, 0, 1, 2 et y = x²
Droite (d = 1) :: Par symétrie la pente est nulle : $\hat y = \bar y = 2$. MSE $= (4 + 1 + 4 + 1 + 4)/5 = 2{,}8$. Biais fort.
Parabole (d = 2) :: Les MCO donnent $\hat y = x^2$ : MSE = 0, ajustement parfait.
Degré 9 :: Erreur d'entraînement nulle, erreur de test qui explose : surapprentissage.
```

Le **degré $d$** est un hyperparamètre : on le choisit sur la validation. Pour des degrés élevés, $\Phi^T\Phi$ est **mal conditionnée** : il faut standardiser.

Avec deux variables, `PolynomialFeatures(degree=2)` crée $x_1, x_2, x_1^2, x_2^2$ et l'**interaction** $x_1 x_2$. `include_bias=False` évite une colonne de 1 en double, car `LinearRegression` calcule déjà son biais.

## Idée 5 · Ridge et Lasso en pratique

$$\text{Ridge : } \min\ \text{MSE}(w) + \alpha \sum w_j^2 \qquad \text{Lasso : } \min\ \text{MSE}(w) + \alpha \sum |w_j|$$

En scikit-learn, la force de régularisation s'appelle `alpha` ($\alpha = 0$ : MCO classique ; $\alpha \to \infty$ : tous les poids vers 0). La standardisation est **obligatoire** avant Ridge ou Lasso : sinon la pénalité frappe plus fort les variables à petite échelle.

Voici l'atelier du prof, exécuté (10 logements, 70 % / 30 %).

```python
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

data = pd.DataFrame({
    "Surface": [50, 65, 80, 90, 110, 120, 140, 160, 180, 200],
    "Chambres": [1, 2, 2, 3, 3, 4, 4, 4, 5, 5],
    "Distance_KM": [12.0, 10.5, 8.0, 6.5, 5.0, 4.0, 3.0, 2.5, 1.5, 1.0],
    "Prix_kDH": [150, 185, 230, 270, 310, 360, 410, 450, 520, 580],
})
X = data[["Surface", "Chambres", "Distance_KM"]]
y = data["Prix_kDH"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

lr = LinearRegression().fit(X_train, y_train)
print("w :", np.round(lr.coef_, 3), " b :", round(lr.intercept_, 3))
p = lr.predict(X_test)
print(f"MAE = {mean_absolute_error(y_test, p):.2f}  RMSE = {np.sqrt(mean_squared_error(y_test, p)):.2f}  R2 = {r2_score(y_test, p):.4f}")

for nom, modele in [("Poly + MCO", LinearRegression()), ("Poly + Ridge", Ridge(alpha=10.0)), ("Poly + Lasso", Lasso(alpha=2.0))]:
    pipe = make_pipeline(PolynomialFeatures(degree=2, include_bias=False), StandardScaler(), modele)
    pipe.fit(X_train, y_train)
    nuls = int(np.sum(np.abs(pipe[-1].coef_) < 1e-9))
    print(f"{nom} : R2 test = {pipe.score(X_test, y_test):.4f}, coefficients nuls = {nuls}/9")
```

```sortie
w : [ 2.637 33.079  9.046]  b : -122.938
MAE = 12.49  RMSE = 15.57  R2 = 0.9870
Poly + MCO : R2 test = 0.9646, coefficients nuls = 0/9
Poly + Ridge : R2 test = 0.9952, coefficients nuls = 0/9
Poly + Lasso : R2 test = 0.9931, coefficients nuls = 5/9
```

Ce que ce résultat montre :

- Le coefficient de la distance est **positif** (+9) : absurde « toutes choses égales par ailleurs ». C'est la multicolinéarité : surface, chambres et distance évoluent ensemble dans ces données.
- Le polynôme seul fait **moins bien** sur le test (0,9646) que le linéaire (0,9870) : 9 features pour 7 logements, il surapprend.
- Ridge et Lasso corrigent ce surapprentissage. Lasso met **5 coefficients sur 9 à zéro** : sélection de variables.
- `pipe.score(X_test, y_test)` renvoie directement le $R^2$.

> [!attention] Sur les diapos, le code de l'atelier a des erreurs de copie : la parenthèse `})` qui ferme le `DataFrame` manque, et la ligne `r2 = r2_score(...)` a perdu son nom de variable. Le commentaire parle de « k€ » et de `Prix_kEUR` alors que tout le cours est en kDH. Le code ci-dessus est corrigé.

## Niveau examen · les propriétés qui font gagner du temps

Quatre propriétés des moindres carrés (MCO) permettent de vérifier un calcul ou de répondre à un QCM sans tout refaire.

| Propriété | Conséquence au QCM |
|---|---|
| la droite passe par $(\bar x, \bar y)$ | $\hat y(\bar x) = \bar y$ : contrôle immédiat de $b$ |
| la somme des résidus vaut 0 (avec une ordonnée $b$) | une proposition « résidus tous positifs » est fausse |
| en régression simple, $R^2 = r^2$ | si $r = -0{,}9$, alors $R^2 = 0{,}81$ |
| $w = r \cdot \sigma_y / \sigma_x$ | la pente a le **signe** de la corrélation |

```python
import numpy as np
x = np.array([1.0, 2, 3, 4, 5]); y = np.array([2.0, 3, 5, 6, 9])
w = np.sum((x - x.mean()) * (y - y.mean())) / np.sum((x - x.mean()) ** 2)
b = y.mean() - w * x.mean()
yh = w * x + b
r = np.corrcoef(x, y)[0, 1]
r2 = 1 - np.sum((y - yh) ** 2) / np.sum((y - y.mean()) ** 2)
print(round(w, 4), round(b, 4), round(w * x.mean() + b, 4), y.mean())
print(round(np.sum(y - yh), 10) + 0.0, round(r2, 4), round(r ** 2, 4), round(r * y.std() / x.std(), 4))
```

```sortie
1.7 -0.1 5.0 5.0
0.0 0.9633 0.9633 1.7
```

### Interpréter un coefficient de régression multiple

Pour $\hat{\text{prix}} = 9{,}2 \times \text{surface} - 15 \times \text{distance} + 120$ (prix en kDH, surface en m², distance au centre en km) : **à distance égale**, un m² de plus ajoute 9,2 kDH au prix prédit ; **à surface égale**, un km de plus le retire de 15 kDH.

> [!piege] Un coefficient multiple se lit « toutes choses égales par ailleurs ». Il peut même changer de signe par rapport à la régression simple, si la variable est corrélée à une autre variable du modèle.

> [!astuce] Comparer la taille de deux coefficients n'a de sens que si les variables sont **à la même échelle**. Pour savoir quelle variable « compte le plus », standardise d'abord X, ou compare les coefficients standardisés.

### Le $R^2$ ajusté

Ajouter une variable ne fait **jamais baisser** le $R^2$ sur le train, même si la variable est du pur bruit. Le $R^2$ ajusté pénalise le nombre $p$ de variables :

$$R^2_{aj} = 1 - (1 - R^2)\,\frac{n - 1}{n - p - 1}$$

```python
from sklearn.linear_model import LinearRegression
rng = np.random.default_rng(1)
n = 30
X1 = rng.normal(size=(n, 1)); yy = 2 * X1[:, 0] + rng.normal(size=n)
X2 = np.hstack([X1, rng.normal(size=(n, 5))])
for X in [X1, X2]:
    r2 = LinearRegression().fit(X, yy).score(X, yy)
    p = X.shape[1]
    print(p, round(r2, 4), round(1 - (1 - r2) * (n - 1) / (n - p - 1), 4))
```

```sortie
1 0.7444 0.7353
6 0.793 0.739
```

Les 5 variables de bruit font monter le $R^2$ mais baisser le $R^2$ ajusté : il signale qu'elles n'apportent rien.

### Les variables catégorielles et le piège des indicatrices

Une variable « ville » à 3 modalités (Béni Mellal, Casablanca, Rabat) devient 3 colonnes 0/1 par encodage one-hot. Avec une ordonnée $b$, on en garde **2** (`drop="first"`) : la troisième se déduit des deux autres (elles somment à 1), ce qui rendrait $X^T X$ non inversible (colinéarité parfaite).

```python
import pandas as pd
v = pd.DataFrame({"ville": ["BM", "Casa", "Rabat", "BM"]})
print(pd.get_dummies(v, dtype=int).shape[1], pd.get_dummies(v, drop_first=True, dtype=int).columns.tolist())
```

```sortie
3 ['ville_Casa', 'ville_Rabat']
```

### Polynomial : combien de colonnes ?

`PolynomialFeatures(degree=d)` sur $p$ variables crée **toutes** les combinaisons de degré au plus $d$, interactions comprises.

```python
from sklearn.preprocessing import PolynomialFeatures
for p, d in [(1, 3), (2, 2), (3, 2), (2, 3)]:
    print(p, d, PolynomialFeatures(degree=d).fit_transform(np.ones((1, p))).shape[1])
```

```sortie
1 3 4
2 2 6
3 2 10
2 3 10
```

Avec 2 variables et le degré 2 : $1, x_1, x_2, x_1^2, x_1x_2, x_2^2$, soit 6 colonnes (le 1 est la colonne de biais, retirable avec `include_bias=False`).

> [!attention] Un polynôme de haut degré colle aux points d'entraînement et **explose** en dehors de l'intervalle observé (extrapolation). Une régression ne doit jamais servir à prédire loin des valeurs de x vues à l'entraînement.

## Ce qui tombe à l'examen

**Quasi sûr :** calculer $w$ et $b$ par les MCO sur 3 ou 4 points, interpréter la pente dans l'unité du problème, lire un $R^2$, et reconnaître quand passer au polynôme ou à Ridge/Lasso.

```etapes MCO à la main, sans erreur
Moyennes :: $\bar x$ et $\bar y$.
Écarts :: pour chaque point, $(x_i - \bar x)$ et $(y_i - \bar y)$.
Pente :: $w = \sum (x_i - \bar x)(y_i - \bar y) \,/\, \sum (x_i - \bar x)^2$ (les $1/n$ de Cov et Var s'annulent).
Ordonnée :: $b = \bar y - w \bar x$. La droite passe toujours par $(\bar x, \bar y)$ : c'est ton contrôle.
```

> [!astuce] **Contrôle express :** la somme des résidus des MCO vaut toujours 0. Si tu as le temps, calcule $\hat y$ pour chaque point et vérifie que les erreurs se compensent.

> [!piege] **$R^2$ sur le test peut être négatif** : le modèle fait alors pire que prédire la moyenne. En QCM, l'option « $R^2$ est toujours entre 0 et 1 » est fausse dès qu'on parle de données de test.

## S'exercer

```exercice Régression à la main
? Données $(1, 2), (2, 3), (3, 5), (4, 6), (5, 9)$ (expérience en années, salaire), exemple du rappel mathématique du prof. Calcule la pente $w$ par les MCO.
indice: $\bar x = 3$, $\bar y = 5$. Écarts de x : −2, −1, 0, 1, 2. Écarts de y : −3, −2, 0, 1, 4.
reponse: 1.7
= $\sum (x_i - \bar x)(y_i - \bar y) = 6 + 2 + 0 + 1 + 8 = 17$ et $\sum (x_i - \bar x)^2 = 10$, donc $w = 1{,}7$.

? Même exemple : calcule $b$.
reponse: -0.1 ~0.001
= $b = \bar y - w\bar x = 5 - 1{,}7 \times 3 = -0{,}1$.

? Avec $\hat y = 8x_1 + 30x_2 - 5x_3 + 100$, prédis le prix (kDH) d'un logement de 100 m², 2 chambres, à 4 km.
reponse: 940
= $800 + 60 - 20 + 100 = 940$ kDH.

? Un résidu vaut $e_i = -15$. Le modèle a-t-il sous-estimé ou surestimé ?
= Surestimé : $e_i = y_i - \hat y_i = -15$ donne $\hat y_i = y_i + 15$.
```

## Flashcards

```cartes
MCO (simple) :: w = Cov(x, y) / Var(x) ; b = ȳ − w x̄. La droite passe par (x̄, ȳ).
Résidu :: e = y − ŷ, distance verticale. e > 0 : sous-estimation ; e < 0 : surestimation.
Somme des résidus MCO :: Toujours nulle quand le modèle a un biais b.
Équations normales :: X̃ᵀX̃ w̃ = X̃ᵀy, donc ŵ = (X̃ᵀX̃)⁻¹X̃ᵀy si X̃ᵀX̃ est inversible.
Ceteris paribus :: Un coefficient wj mesure l'effet de xj quand toutes les autres variables restent fixes.
Multicolinéarité :: Variables très corrélées : coefficients instables et difficiles à interpréter.
R² :: 1 − SSres/SStot : part de la variance de y expliquée. 0 = pas mieux que la moyenne ; < 0 possible sur le test.
Interpolation vs extrapolation :: Prédire dans l'intervalle des données (sûr) ou en dehors (dangereux).
Régression polynomiale :: Features x, x², …, x^d ; non linéaire en x mais linéaire en w.
include_bias=False :: Dans PolynomialFeatures, évite une colonne de 1 en double avec LinearRegression.
alpha en scikit-learn :: Force de régularisation de Ridge et Lasso (λ dans le cours).
```

## QCM du chapitre

```qcm
? Les MCO cherchent la droite qui minimise :
- la somme des résidus
+ la somme des carrés des résidus
- la plus grande erreur absolue
= La somme brute des résidus vaut toujours 0 avec un biais : il faut des carrés.


? En régression simple, la pente MCO vaut :
- $\text{Var}(x) / \text{Cov}(x, y)$
- $\bar y / \bar x$
+ $\text{Cov}(x, y) / \text{Var}(x)$
= Puis $b = \bar y - w \bar x$.


? La droite des moindres carrés passe toujours par :
+ le point moyen $(\bar x, \bar y)$
- le premier point des données
- l'origine $(0, 0)$
= $b = \bar y - w\bar x$ donne $\hat y(\bar x) = \bar y$.


? Dans l'exemple du prof, $w = 9{,}35$ signifie :
- le prix est divisé par 9,35 à chaque m²
+ chaque m² en plus ajoute 9 350 DH au prix
- un logement coûte 9,35 kDH en moyenne
= La pente est la hausse de $\hat y$ pour une unité de $x$ en plus (ici en kDH).


? Un résidu $e_i = y_i - \hat y_i > 0$ signifie que le modèle a :
- surestimé la valeur réelle
- fait une prédiction exacte
+ sous-estimé la valeur réelle
= $y_i > \hat y_i$ : la prédiction est trop basse.


? Les données vont de 50 à 110 m². Prédire le prix d'un bien de 1 000 m², c'est :
+ une extrapolation risquée
- impossible mathématiquement
- une interpolation sûre
= On suppose que la tendance linéaire continue bien au-delà des données observées.


? La formule $\hat w = (\tilde X^T \tilde X)^{-1} \tilde X^T y$ exige que :
- la cible $y$ soit centrée sur 0
+ $\tilde X^T \tilde X$ soit inversible
- chaque variable soit positive
= Si une colonne est combinaison exacte des autres, la matrice n'est pas inversible.


? Avec $\hat y = 8x_1 + 30x_2 - 5x_3 + 100$, que vaut $\hat y$ pour $(80, 3, 5)$ ?
- 830 kDH
- 780 kDH
+ 805 kDH
= $640 + 90 - 25 + 100 = 805$.


? Le terme « linéaire » dans « régression linéaire » signifie :
+ le modèle est linéaire par rapport à ses paramètres
- les données sont équidistantes
- la courbe est forcément une droite en $x$
= C'est pour ça que la régression polynomiale reste une régression linéaire.


? $R^2 = 0$ signifie que le modèle :
- est parfait sur ces données
+ fait aussi bien que la moyenne $\bar y$
- est pire que prédire la moyenne
= $SS_{res} = SS_{tot}$. Un $R^2$ négatif voudrait dire pire que la moyenne.


? $R^2 = 0{,}95$ signifie :
- l'erreur moyenne est de 5 %
- 95 % des prédictions sont exactes
+ 95 % de la variance de $y$ est expliquée
= C'est une part de variance expliquée, pas un taux de bonnes réponses.


? Erreurs du modèle A : $[0, 20]$ ; du modèle B : $[10, 10]$. Lequel a la plus grande RMSE ?
+ A
- B
- elles sont égales
= Même MAE (10), mais RMSE(A) $\approx 14{,}14$ contre 10 : la RMSE punit l'erreur isolée de 20.


? Pour $x = -2..2$ et $y = x^2$, la meilleure droite a une MSE de :
- 0
+ 2,8
- 2
= La droite est $\hat y = 2$ ; MSE $= (4 + 1 + 4 + 1 + 4)/5 = 2{,}8$. Le degré 2 donne 0.


? Pourquoi `include_bias=False` dans `PolynomialFeatures` suivi de `LinearRegression` ?
- pour standardiser les données
- pour supprimer les termes d'interaction
+ parce que `LinearRegression` calcule déjà son propre biais
= Sinon on aurait une colonne de 1 en double.


? Dans le code exécuté du chapitre, quel modèle met des coefficients exactement à zéro ?
+ Lasso
- la régression polynomiale sans pénalité
- Ridge
= Lasso (L1) annule 5 coefficients sur 9 : sélection automatique de variables.


? Pourquoi standardiser avant Ridge ou Lasso ?
- pour que $R^2$ soit positif
+ pour que la pénalité traite toutes les variables à la même échelle
- parce que ces modèles n'acceptent que des valeurs entre 0 et 1
= La pénalité porte sur la taille des coefficients, qui dépend de l'unité de chaque variable.

? x = 1, 2, 3, 4, 5 et y = 2, 3, 5, 6, 9. Que vaut la pente $w$ des moindres carrés ?
+ 1,7
- 1,5
- 1,0
- 5,0
= Écarts de x : −2, −1, 0, 1, 2 ; écarts de y : −3, −2, 0, 1, 4. Somme des produits 17, somme des carrés 10 : w = 1,7.

? Mêmes données (x = 1 à 5, y = 2, 3, 5, 6, 9) : que vaut l'ordonnée à l'origine $b$ ?
- 0,1
- 5,0
+ -0,1
- 1,7
= b = ȳ − w x̄ = 5 − 1,7 × 3 = −0,1.

? Mêmes données : que vaut la somme des résidus $\sum (y_i - \hat y_i)$ ?
- 1,7
- 0,9
+ 0,0
- Elle dépend de l'ordre des points
= Avec une ordonnée b, les MCO rendent la somme des résidus nulle : la droite passe « au milieu » des points.

? En régression linéaire simple, la corrélation entre x et y vaut $r = -0{,}9$. Que vaut le $R^2$ sur le train ?
- -0,90
- -0,81
- 0,90
+ 0,81
= En régression simple, R² = r². Le signe de r se retrouve dans la pente, pas dans le R².

? On ajoute 5 variables de pur bruit à une régression. Que fait le $R^2$ calculé sur le train ?
- Il baisse forcément
- Il devient négatif
+ Il augmente ou reste égal
- Il ne change jamais
= Les MCO peuvent toujours mettre un coefficient 0 sur la nouvelle variable : l'ajustement ne peut pas être pire. D'où le R² ajusté.

? $R^2 = 0{,}8$, $n = 21$ observations, $p = 4$ variables. Que vaut le $R^2$ ajusté ?
- 0,80
- 0,84
+ 0,75
- 0,60
= 1 − 0,2 × 20 / 16 = 1 − 0,25 = 0,75. Le R² ajusté est toujours inférieur ou égal au R².

? Dans $\hat{\text{prix}} = 9{,}2\,\text{surface} - 15\,\text{distance} + 120$, comment lire le coefficient −15 ?
+ À surface égale, chaque km de plus réduit le prix prédit de 15 kDH
- Le prix baisse de 15 % par km
- La distance est la variable la plus importante
- Le prix d'un logement à distance nulle vaut −15
= Un coefficient de régression multiple se lit toutes choses égales par ailleurs. Sa taille dépend de l'unité, pas de l'importance.

? Une variable « ville » a 3 modalités. Combien de colonnes indicatrices garder dans une régression avec ordonnée à l'origine ?
+ 2
- 3
- 1
- 6
= Les 3 indicatrices somment à 1, comme la colonne de l'ordonnée : il faut en retirer une pour éviter la colinéarité parfaite.

? Combien de colonnes crée `PolynomialFeatures(degree=2)` sur 2 variables, colonne de biais comprise ?
- 4
+ 6
- 5
- 3
= 1, x₁, x₂, x₁², x₁x₂, x₂² : 6 colonnes. On oublie souvent le terme d'interaction x₁x₂.

? Combien de colonnes crée `PolynomialFeatures(degree=3)` sur une seule variable, biais compris ?
- 3
- 9
- 8
+ 4
= 1, x, x², x³ : 4 colonnes.

? Sur le test, un modèle de régression obtient $R^2 = -0{,}3$. Que signifie ce résultat ?
- Un calcul impossible, donc un bug
+ Le modèle prédit moins bien que la moyenne des y
- Une corrélation négative entre x et y
- Un modèle parfait, mais décroissant
= R² = 1 − SSres / SStot devient négatif quand SSres dépasse SStot, c'est-à-dire quand le modèle fait pire que prédire ȳ partout.

? Une régression polynomiale de degré 9 est ajustée sur des surfaces de 40 à 120 m². Pourquoi éviter de l'utiliser pour 300 m² ?
- scikit-learn refuse toute valeur supérieure au maximum vu à l'entraînement
- Le R² du modèle devient automatiquement nul hors de l'intervalle
- Les coefficients du polynôme changent à chaque nouvelle prédiction
+ Un polynôme de haut degré extrapole de façon instable hors de l'intervalle observé
= Les termes x⁹ dominent loin des données et la courbe part vers des valeurs absurdes.

? Quelle formule donne la pente des MCO en régression simple ?
- $w = \dfrac{\bar y}{\bar x}$
- $w = \dfrac{\sum (x_i - \bar x)^2}{\sum (x_i - \bar x)(y_i - \bar y)}$
- $w = \dfrac{\sum (y_i - \bar y)^2}{\sum (x_i - \bar x)^2}$
+ $w = \dfrac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}$
= La pente vaut Cov(x, y) / Var(x) ; les facteurs 1/n se simplifient.
```

## Pour viser 18+

```exercice Pour viser 18+
? Points $(1, 2)$, $(2, 4)$, $(3, 5)$. Que vaut la pente $w$ des MCO ?
reponse: 1.5 ~0.001
= $\bar x = 2$, $\bar y = 11/3$. $\sum (x_i - \bar x)(y_i - \bar y) = (-1)(-5/3) + 0 + (1)(4/3) = 3$ ; $\sum (x_i - \bar x)^2 = 2$. Donc $w = 1{,}5$.
? Même exemple : que vaut $b$ (arrondi à 0,01) ?
reponse: 0.67 ~0.01
= $b = 11/3 - 1{,}5 \times 2 = 2/3 \approx 0{,}67$.
? Même exemple : que vaut $R^2$ (arrondi à 0,01) ?
reponse: 0.96 ~0.01
= Prédictions 2,17 ; 3,67 ; 5,17. $SS_{res} = 1/6$, $SS_{tot} = 14/3$. $R^2 = 1 - (1/6)/(14/3) \approx 0{,}964$.
```
