---
id: calculs-examen
titre: Les calculs à la main de l'examen · méthode, vérification, pièges
seance: Révision finale · décembre 2026
importance: 5
---

Dans un QCM de Machine Learning, environ une question sur trois demande un **petit calcul** : une précision, un gain, une silhouette, une itération de gradient. Ce chapitre rassemble les huit calculs qui peuvent tomber, chacun avec la méthode la plus rapide sur brouillon, un réflexe pour vérifier le résultat et les distracteurs que tu verras dans les propositions. Tous les chiffres ont été recalculés en Python.

## Avant de commencer

Il faut avoir fait les chapitres 2 à 7. Ce chapitre ne réexplique pas les notions : il les **chronomètre**.

```exercice Vérifie ton prérequis
? Un classifieur a 8 vrais positifs et 2 faux positifs. Que vaut sa précision ?
reponse: 0.8
indice: La précision regarde les prédictions positives.
= Précision = VP / (VP + FP) = 8 / 10 = **0,8**. Si tu as hésité avec le rappel, relis le chapitre 2 avant de continuer.
```

## Comment aborder ce chapitre

> [!astuce] **Calcule d'abord l'ordre de grandeur.** Avant tout calcul, devine : « une entropie entre 0 et 1 », « une silhouette positive », « un gain petit ». Une proposition hors de cet intervalle s'élimine sans calcul.

> [!piege] Les distracteurs d'un QCM de calcul sont **les résultats d'erreurs classiques** : le rappel à la place de la précision, $n$ au lieu de $n - 1$, l'entropie du parent au lieu du gain, la somme au lieu de la moyenne. Si ton résultat tombe sur une proposition, vérifie qu'il ne s'agit pas d'une de ces erreurs.

À la fin, tu sais faire chacun des huit calculs en moins de deux minutes, et tu reconnais les pièges des propositions.

## Idée 1 · La matrice de confusion en 30 secondes

```html
<svg viewBox="0 0 320 170" role="img" aria-label="Matrice de confusion : VP en haut à gauche, FN en haut à droite, FP en bas à gauche, VN en bas à droite" width="100%" style="max-width:340px">
<text x="170" y="18" text-anchor="middle" fill="currentColor" font-size="13">prédit</text>
<text x="125" y="40" text-anchor="middle" fill="currentColor" font-size="12">positif</text>
<text x="235" y="40" text-anchor="middle" fill="currentColor" font-size="12">négatif</text>
<text x="20" y="85" fill="currentColor" font-size="12">réel +</text>
<text x="20" y="140" fill="currentColor" font-size="12">réel −</text>
<rect x="75" y="50" width="100" height="50" fill="#D9824F" opacity="0.35" stroke="currentColor"/>
<rect x="185" y="50" width="100" height="50" fill="none" stroke="currentColor"/>
<rect x="75" y="105" width="100" height="50" fill="none" stroke="currentColor"/>
<rect x="185" y="105" width="100" height="50" fill="#D9824F" opacity="0.15" stroke="currentColor"/>
<text x="125" y="80" text-anchor="middle" fill="currentColor" font-size="14">VP</text>
<text x="235" y="80" text-anchor="middle" fill="currentColor" font-size="14">FN</text>
<text x="125" y="135" text-anchor="middle" fill="currentColor" font-size="14">FP</text>
<text x="235" y="135" text-anchor="middle" fill="currentColor" font-size="14">VN</text>
</svg>
```

Exemple : détection d'attaques réseau sur 200 connexions, 30 attaques réelles. Le modèle signale 25 connexions, dont 20 vraies attaques.

```etapes Remplir la matrice à partir d'un énoncé
VP :: attaques signalées à raison : 20.
FP :: signalées à tort : 25 − 20 = 5.
FN :: attaques ratées : 30 − 20 = 10.
VN :: le reste : 200 − 20 − 5 − 10 = 165.
```

```python
import numpy as np
from sklearn.metrics import precision_score, recall_score, f1_score, accuracy_score
VP, FP, FN, VN = 20, 5, 10, 165
y = np.array([1] * VP + [0] * FP + [1] * FN + [0] * VN)
yp = np.array([1] * VP + [1] * FP + [0] * FN + [0] * VN)
print(precision_score(y, yp), round(recall_score(y, yp), 4), round(f1_score(y, yp), 4), accuracy_score(y, yp), round(VN / (VN + FP), 4))
```

```sortie
0.8 0.6667 0.7273 0.925 0.9706
```

| Mesure | Formule | Ici |
|---|---|---|
| précision | VP / (VP + FP) | 20 / 25 = 0,8 |
| rappel (sensibilité) | VP / (VP + FN) | 20 / 30 ≈ 0,667 |
| F1 | 2PR / (P + R) | ≈ 0,727 |
| accuracy | (VP + VN) / total | 185 / 200 = 0,925 |
| spécificité | VN / (VN + FP) | 165 / 170 ≈ 0,971 |

> [!astuce] **Moyen mnémotechnique.** **P**récision : on regarde les **P**rédits positifs (colonne). **R**appel : on regarde les **R**éels positifs (ligne). Le F1 est toujours **entre** P et R, plus proche du plus petit : 0,727 est entre 0,667 et 0,8.

## Idée 2 · MCO et R² sans calculatrice scientifique

Sur $x = 1, 2, 3, 4$ et $y = 3, 5, 6, 10$ :

```etapes Pente, ordonnée à l'origine, R²
Moyennes :: x̄ = 2,5 ; ȳ = 6.
Écarts :: x − x̄ = −1,5 ; −0,5 ; 0,5 ; 1,5. y − ȳ = −3 ; −1 ; 0 ; 4.
Pente :: w = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² = (4,5 + 0,5 + 0 + 6) / 5 = 11 / 5 = 2,2.
Ordonnée :: b = ȳ − w x̄ = 6 − 2,2 × 2,5 = 0,5.
R² :: 1 − SS_res / SS_tot, avec SS_tot = Σ(y − ȳ)² = 26.
```

```python
x = np.array([1, 2, 3, 4.0]); y = np.array([3, 5, 6, 10.0])
w = ((x - x.mean()) * (y - y.mean())).sum() / ((x - x.mean()) ** 2).sum()
b = y.mean() - w * x.mean()
r = y - (w * x + b)
print(round(w, 4), round(b, 4), np.round(r, 2), round((r ** 2).sum(), 2), round(1 - (r ** 2).sum() / ((y - y.mean()) ** 2).sum(), 4))
```

```sortie
2.2 0.5 [ 0.3  0.1 -1.1  0.7] 1.8 0.9308
```

> [!retenir] Deux contrôles gratuits : la somme des résidus vaut **0** (ici 0,3 + 0,1 − 1,1 + 0,7 = 0), et la droite passe par le point moyen $(\bar x, \bar y) = (2{,}5 ; 6)$.

## Idée 3 · Une itération de descente de gradient

Modèle $\hat y = w x$, MSE $J(w) = \frac{1}{n}\sum (w x_i - y_i)^2$, donc $J'(w) = \frac{2}{n}\sum x_i (w x_i - y_i)$. Données $x = 1, 2$, $y = 2, 4$, départ $w_0 = 0$, $\eta = 0{,}1$.

```python
x = np.array([1, 2.0]); y = np.array([2, 4.0]); w = 0.0
for k in range(3):
    g = 2 / len(x) * (x * (w * x - y)).sum()
    w = w - 0.1 * g
    print(k + 1, round(g, 4), round(w, 4), round(((w * x - y) ** 2).mean(), 4))
```

```sortie
1 -10.0 1.0 2.5
2 -5.0 1.5 0.625
3 -2.5 1.75 0.1562
```

```etapes Mise à jour
Gradient en w₀ = 0 :: (2/2) × [1 × (0 − 2) + 2 × (0 − 4)] = −10.
Pas :: w₁ = 0 − 0,1 × (−10) = 1.
Contrôle :: le gradient est négatif, donc w augmente, vers la solution w = 2.
```

> [!piege] Oublier le facteur $2/n$, ou le signe moins dans $w - \eta \nabla J$. Les distracteurs typiques : $w_1 = -1$ (signe oublié) et $w_1 = 2$ (facteur 2 sans la division par $n$, donc un gradient de −20). Remarque que l'erreur diminue à chaque pas (2,5 puis 0,625 puis 0,156) : si elle augmentait, $\eta$ serait trop grand.

## Idée 4 · Sigmoïde, softmax et log-loss

```python
from scipy.special import expit, softmax
z = 0.5 * 2 - 1.5
print(round(expit(z), 4), round(expit(0), 4))
print(np.round(softmax([2.0, 1.0, 0.0]), 4))
print(round(-np.log(0.8), 4), round(-np.log(0.2), 4))
```

```sortie
0.3775 0.5
[0.6652 0.2447 0.09  ]
0.2231 1.6094
```

| Calcul | Valeurs repères |
|---|---|
| $\sigma(z) = 1/(1 + e^{-z})$ | $\sigma(0) = 0{,}5$ ; $\sigma(-z) = 1 - \sigma(z)$ ; $z = 0{,}5 \times 2 - 1{,}5 = -0{,}5$ donne 0,3775 |
| softmax(2, 1, 0) | 0,665 ; 0,245 ; 0,090 : la somme vaut 1 et l'ordre des scores est conservé |
| log-loss d'un exemple positif | $-\ln p$ : 0,223 si $p = 0{,}8$, 1,609 si $p = 0{,}2$ |

> [!astuce] $z < 0 \Rightarrow \sigma(z) < 0{,}5 \Rightarrow$ classe 0 au seuil 0,5. Pas besoin de calculer l'exponentielle pour trouver la classe : le signe de $z$ suffit.

## Idée 5 · Entropie, Gini, gain : l'ordre du calcul

Parent : 8 exemples (4 oui, 4 non). Séparation A : {3 oui, 1 non} et {1 oui, 3 non}. Séparation B : {4 oui, 2 non} et {0 oui, 2 non}.

```python
def H(*n):
    p = np.array(n) / sum(n); p = p[p > 0]
    return -np.sum(p * np.log2(p))
def G(*n):
    p = np.array(n) / sum(n)
    return 1 - np.sum(p ** 2)
gA = H(4, 4) - (4 / 8 * H(3, 1) + 4 / 8 * H(1, 3))
gB = H(4, 4) - (6 / 8 * H(4, 2) + 2 / 8 * H(0, 2))
print(round(gA, 4), round(gB, 4))
print(round(G(4, 4) - (0.5 * G(3, 1) + 0.5 * G(1, 3)), 4), round(G(4, 4) - (0.75 * G(4, 2) + 0.25 * G(0, 2)), 4))
```

```sortie
0.1887 0.3113
0.125 0.1667
```

La séparation **B** gagne : elle crée une feuille pure. Les deux critères (entropie et Gini) donnent ici le même choix, ce qui est le cas le plus fréquent.

> [!piege] Moyenne **pondérée** par la taille des enfants, pas moyenne simple. Sur B, la moyenne simple de 0,918 et 0 donne 0,459 au lieu de 0,689, et un gain faux.

## Idée 6 · KNN à la main

Point à classer $q = (2, 2)$, $k = 3$. Voisins : A (1, 1) classe +, B (2, 4) classe −, C (3, 2) classe +, D (5, 5) classe −, E (2, 1) classe −.

```python
P = np.array([[1, 1], [2, 4], [3, 2], [5, 5], [2, 1]]); cl = np.array(["+", "−", "+", "−", "−"])
d = np.sqrt(((P - [2, 2]) ** 2).sum(axis=1))
o = np.argsort(d, kind="stable")
print(np.round(d, 3), ["ABCDE"[i] for i in o[:3]], cl[o[:3]].tolist())
```

```sortie
[1.414 2.    1.    4.243 1.   ] ['C', 'E', 'A'] ['+', '−', '+']
```

Les trois plus proches sont C et E (distance 1), puis A ($\sqrt 2 \approx 1{,}414$) : deux « + » contre un « − », donc **+**. Avec $k = 1$, il y a une égalité entre C et E : c'est pour cela qu'on préfère un $k$ impair et qu'on précise la règle de départage.

> [!astuce] Compare les **carrés** des distances : la racine ne change pas l'ordre. Ici 1, 1, 2, 4, 18 se lisent plus vite que des racines.

## Idée 7 · K-Means, silhouette, DBSCAN : le résumé chiffré

| Calcul | Formule | Exemple |
|---|---|---|
| centroïde | moyenne des points du groupe | {(0, 0), (2, 0), (1, 3)} → (1, 1) |
| inertie | Σ distances² au centroïde | 2 + 2 + 4 = 8 |
| silhouette | (b − a) / max(a, b) | a = 2, b = 5 → 0,6 ; a = 4, b = 2 → −0,5 |
| DBSCAN cœur | au moins MinPts points dans le rayon ε, lui compris | |

```python
c = np.array([[0, 0], [2, 0], [1, 3.0]])
m = c.mean(axis=0)
print(m, ((c - m) ** 2).sum(), (5 - 2) / 5, (2 - 4) / 4)
```

```sortie
[1. 1.] 8.0 0.6 -0.5
```

## Ce qui tombe à l'examen

**Quasi sûr :** une précision ou un rappel sur un énoncé en mots, une entropie ou un Gini, une silhouette, une itération de K-Means. **Probable :** une pente MCO sur 4 ou 5 points, une itération de gradient, un vote KNN. **Possible :** un softmax, une log-loss.

```etapes Traiter une question de calcul en QCM
Lire les propositions d'abord :: elles donnent le format (fraction, décimale, pourcentage) et les erreurs à éviter.
Estimer :: intervalle attendu (0 à 1, signe, plus grand ou plus petit que la donnée).
Calculer au brouillon :: en fractions quand c'est possible : 20/30 se simplifie, 0,6667 non.
Vérifier :: avec le contrôle de l'idée correspondante (somme des résidus nulle, F1 entre P et R, gain ≥ 0).
```

> [!retenir] Un gain d'information n'est **jamais négatif**, une entropie binaire est entre 0 et 1, un Gini binaire entre 0 et 0,5, une silhouette entre −1 et 1, un R² sur le train d'une régression avec constante entre 0 et 1.

## S'exercer

```exercice
? 200 e-mails, 40 spams. Le filtre en signale 35, dont 28 spams. Que vaut le rappel ?
reponse: 0.7
= Rappel = VP / (VP + FN) = 28 / 40 = **0,7**. FN = 40 − 28 = 12 spams ratés.
? Même filtre : que vaut la précision ?
reponse: 0.8
= Précision = 28 / 35 = **0,8**. FP = 35 − 28 = 7 vrais e-mails classés en spam.
? Même filtre : que vaut l'accuracy ?
reponse: 0.905
= VN = 160 − 7 = 153 ; (28 + 153) / 200 = **0,905**.
? Pente MCO sur x = 1, 2, 3 et y = 2, 4, 9 ?
reponse: 3.5
= x̄ = 2, ȳ = 5. Σ(x − x̄)(y − ȳ) = (−1)(−3) + 0 + (1)(4) = 7 ; Σ(x − x̄)² = 2 ; w = **3,5**.
? Même régression : que vaut b ?
reponse: -2.0
= b = ȳ − w x̄ = 5 − 3,5 × 2 = **−2**.
? ŷ = w x, x = (1, 3), y = (3, 9), w₀ = 0, η = 0,05. Que vaut w₁ ?
reponse: 1.5
= Gradient = (2/2)[1 × (−3) + 3 × (−9)] = −30 ; w₁ = 0 − 0,05 × (−30) = **1,5**.
? Gini d'un nœud de 6 exemples : 2 de classe A, 2 de B, 2 de C (3 décimales) ?
reponse: 0.667 ~0.001
= 1 − 3 × (1/3)² = 1 − 1/3 ≈ **0,667**.
? Silhouette d'un point avec a = 3 et b = 4 ?
reponse: 0.25
= (4 − 3) / max(3, 4) = 1/4 = **0,25** : le point est bien placé, mais près de la frontière.
```

## Flashcards

```cartes
Précision :: VP / (VP + FP) : parmi les prédits positifs, combien le sont vraiment.
Rappel :: VP / (VP + FN) : parmi les vrais positifs, combien on en trouve.
Contrôle du F1 :: Il est toujours entre la précision et le rappel, plus près du plus petit.
Pente MCO :: w = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² ; puis b = ȳ − w x̄.
Gradient de la MSE pour ŷ = wx :: (2/n) Σ xᵢ(w xᵢ − yᵢ) ; mise à jour w ← w − η × gradient.
σ(0) :: 0,5 ; et σ(−z) = 1 − σ(z).
Gain d'information :: H(parent) − moyenne pondérée des H(enfants) ; jamais négatif.
KNN plus vite :: Comparer les carrés des distances : même ordre, pas de racine.
```

## QCM du chapitre

```qcm
? 200 connexions, 30 attaques. Le modèle en signale 25, dont 20 vraies. Que vaut le rappel (3 décimales) ?
- 0,800
- 0,925
+ 0,667
- 0,727
= 20 / 30 ≈ 0,667. 0,800 est la précision, 0,925 l'accuracy, 0,727 le F1.

? Même énoncé : combien de faux négatifs ?
- 5
- 165
+ 10
- 25
= Attaques réelles non signalées : 30 − 20 = 10. Les 5 sont les faux positifs.

? Précision 0,8 et rappel 0,5. Que vaut le F1 (3 décimales) ?
- 0,650
- 0,400
- 0,800
+ 0,615
= 2 × 0,8 × 0,5 / 1,3 ≈ 0,615. 0,650 est la moyenne arithmétique : le F1 est une moyenne harmonique, plus proche du plus petit.

? x = 1, 2, 3, 4 et y = 3, 5, 6, 10. Que vaut la pente MCO ?
+ 2,2
- 2,4
- 1,1
- 6,0
= Σ(x − x̄)(y − ȳ) = 11 et Σ(x − x̄)² = 5 : w = 2,2.

? Par quel point passe toujours la droite des MCO avec constante ?
- L'origine (0, 0)
- Le premier point des données
+ Le point moyen (x̄, ȳ)
- Le point de plus grand résidu
= b = ȳ − w x̄ garantit que ŷ(x̄) = ȳ.

? ŷ = wx, x = (1, 2), y = (2, 4), w₀ = 0, η = 0,1, MSE. Que vaut w₁ ?
- -1,0
- 2,0
+ 1,0
- 0,5
= Gradient −10, donc w₁ = 0 − 0,1 × (−10) = 1. −1 vient d'un signe oublié.

? z = −0,5. Quelle classe prédit la régression logistique au seuil 0,5 ?
+ La classe 0, car σ(z) < 0,5
- La classe 1, car z est proche de 0
- On ne peut pas conclure sans calculer e^0,5
- La classe 1, car |z| < 1
= σ est croissante et σ(0) = 0,5 : z < 0 donne une probabilité inférieure à 0,5.

? Que vaut la plus grande composante de softmax(2, 1, 0) (3 décimales) ?
- 0,667
- 0,881
- 0,500
+ 0,665
= e²/(e² + e + 1) ≈ 7,389 / 11,107 ≈ 0,665. 0,667 serait 2/3, la proportion des scores, qui n'est pas le softmax.

? Log-loss d'un exemple positif prédit avec p = 0,2 (3 décimales) ?
- 0,223
- 0,200
+ 1,609
- 0,699
= −ln 0,2 ≈ 1,609. 0,223 est la perte si p = 0,8 ; 0,699 vient d'un log en base 10.

? Parent 4 oui / 4 non ; enfants {4 oui, 2 non} et {0 oui, 2 non}. Gain d'information (3 décimales) ?
+ 0,311
- 0,541
- 0,689
- 0,189
= 1 − 0,75 × 0,918 ≈ 0,311. 0,541 vient d'une moyenne simple des entropies des enfants ; 0,689 est l'entropie pondérée des enfants, pas le gain.

? Même parent, enfants {3 oui, 1 non} et {1 oui, 3 non}. Gain (3 décimales) ?
+ 0,189
- 0,311
- 0,811
- 0,000
= 1 − 0,811 ≈ 0,189 : moins bon que la séparation qui crée une feuille pure (0,311).

? KNN, q = (2, 2), k = 3 ; A (1, 1) +, B (2, 4) −, C (3, 2) +, D (5, 5) −, E (2, 1) −. Prédiction ?
+ +, avec C, E et A
- −, avec B, D et E
- −, avec C, E et B
- +, avec A, B et C
= Distances au carré : C 1, E 1, A 2, B 4, D 18. Les 3 plus proches donnent 2 « + » contre 1 « − ».

? Groupe {(0, 0), (2, 0), (1, 3)} : que vaut son inertie autour du centroïde ?
- 4
+ 8
- 6
- 12
= Centroïde (1, 1) ; distances au carré 2, 2 et 4 ; somme 8.

? Silhouette d'un point avec a = 4 et b = 2 ?
+ -0,5
- 0,5
- -1,0
- 2,0
= (2 − 4) / max(4, 2) = −0,5 : le point est plus proche de l'autre groupe, il est probablement mal affecté.

? Laquelle de ces valeurs est impossible ?
- Une silhouette de −0,3
- Un R² de test négatif
+ Un gain d'information de −0,05
- Une entropie de 1,58 avec trois classes
= Le gain est toujours ≥ 0. Un R² de test peut être négatif (modèle pire que la moyenne), et log₂ 3 ≈ 1,585.
```

## Pour viser 18+

```exercice Pour viser 18+
? Un modèle prédit « positif » pour tout le monde. 100 exemples, 10 positifs. Que vaut sa précision ?
reponse: 0.1
= VP = 10, FP = 90 : précision = 10/100 = **0,1** ; son rappel vaut 1. C'est pour cela qu'on ne regarde jamais une seule mesure.
? ŷ = wx, MSE, une seule donnée x = 2, y = 4, w₀ = 0. Quel η fait atteindre w = 2 en un seul pas ?
reponse: 0.125
= Gradient en 0 : 2 × 2 × (0 − 4) = −16. Il faut 0 − η × (−16) = 2, donc η = **0,125**. Plus grand, on dépasse ; deux fois plus grand (0,25), on oscille sans fin.
? Une forêt de 1 000 arbres, chacun entraîné sur un bootstrap de 500 observations. En moyenne, combien d'observations distinctes voit un arbre (à l'unité) ?
reponse: 316
= 500 × (1 − (1 − 1/500)⁵⁰⁰) ≈ 500 × 0,632 ≈ **316**. Le nombre d'arbres ne change rien à ce calcul.
```
