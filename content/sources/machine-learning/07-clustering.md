---
id: ml-clustering
titre: Apprentissage non supervisé · K-Means, CAH, DBSCAN
seance: Séance 7 · 9 novembre 2026
importance: 5
---

## Avant de commencer

Il te faut la distance euclidienne entre deux points du plan et la formule du Z-score (chapitres 2 et 5).

```exercice Vérifie ton prérequis
? Calcule la distance euclidienne entre $A(1, 2)$ et $B(4, 6)$.
indice: $\sqrt{(4-1)^2 + (6-2)^2}$
reponse: 5
= $\sqrt{9 + 16} = 5$. La distance de Manhattan vaut $3 + 4 = 7$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « carte sans légende ».** Il n'y a pas de cible $y$ : l'algorithme ne sait pas ce qu'il cherche. Il s'appuie sur une seule idée géométrique : des points **proches** doivent être dans le même groupe, des groupes différents doivent être **loin**.

> [!piege] Lancer K-Means ou DBSCAN sur des données **non standardisées**. Avec l'âge (20 à 60) et le salaire (10 000 à 100 000 DH), la distance ne voit que le salaire. Standardise d'abord.

À la fin, tu sais choisir une distance, standardiser, dérouler K-Means à la main, calculer une inertie et une silhouette, lire un dendrogramme (Single, Complete, Average, Ward), et classer des points avec DBSCAN.

## Idée 1 · Supervisé ou non supervisé

| | Supervisé | Non supervisé |
|---|---|---|
| Données | caractéristiques **+ étiquettes** | caractéristiques **seules** |
| But | prédire | **découvrir** une structure |

Les quatre familles du non supervisé : **clustering** (regrouper), **réduction de dimension** (ex. PCA : 3D → 2D), **détection d'anomalies**, **règles d'association** (« achat X ⇒ achat Z »).

Un bon clustering optimise deux critères à la fois : la **cohésion** (points proches de leur centroïde, variance interne minimale) et la **séparation** (groupes éloignés les uns des autres). Le **centroïde** $\mu$ d'un groupe est la moyenne de ses points.

## Idée 2 · Mesurer la similarité

| Mesure | Formule | Exemple A(1, 2), B(4, 6) |
|---|---|---|
| Euclidienne ($L_2$) | $\sqrt{\sum (a_j - b_j)^2}$ | 5 |
| Manhattan ($L_1$) | $\sum \lvert a_j - b_j \rvert$ | 7 |
| Minkowski | $\big(\sum \lvert a_j - b_j\rvert^p\big)^{1/p}$ | $p = 1$ : Manhattan, $p = 2$ : euclidienne |

**Similarité cosinus** : l'angle entre deux vecteurs, pas leur longueur. $A(1, 2)$, $B(2, 1)$ : $\cos = \dfrac{4}{\sqrt5 \times \sqrt5} = 0{,}8$. Et $A(1, 2)$, $B(2, 4)$ ont la même direction : $\cos = 1$. Elle varie de $-1$ (opposés) à $1$ (même direction) ; $0$ = perpendiculaires. Ce n'est pas une distance au sens strict : on utilise $d_{cos} = 1 - \cos$. Très utilisée pour le **texte** (vecteurs TF-IDF).

> [!piege] Coder les villes Béni Mellal = 1, Casablanca = 2, Rabat = 3, puis calculer une distance euclidienne : Rabat devient « deux fois plus loin » de Béni Mellal que Casablanca. Absurde. Solutions : **One-Hot**, distance de **Hamming** (0 si identique, 1 sinon), distance de **Gower** (données mixtes), ou l'algorithme **K-Modes** (données 100 % catégorielles).

**Standardisation.** Clients A (20 ans, 20 000 DH) et B (40 ans, 80 000 DH) : distance brute $\approx 60\,000$, l'âge ne compte pas. Avec $\mu_{âge} = 30$, $\sigma_{âge} = 10$, $\mu_{sal} = 50\,000$, $\sigma_{sal} = 30\,000$ : $A' = (-1, -1)$, $B' = (1, 1)$, distance $\sqrt8 \approx 2{,}83$, et les deux variables pèsent autant.

```python
import numpy as np
from sklearn.preprocessing import StandardScaler

X = np.array([[20, 20000], [30, 50000], [40, 80000]])
print(StandardScaler().fit_transform(X).round(2))
```

```sortie
[[-1.22 -1.22]
 [ 0.    0.  ]
 [ 1.22  1.22]]
```

`fit_transform` fait deux choses : `fit` (calcule $\mu$ et $\sigma$ de chaque colonne) puis `transform` (applique $z = (x - \mu)/\sigma$). Min-Max force dans $[0, 1]$ (10 → 0, 50 → 1, donc 30 → 0,5). Si les données ont des valeurs extrêmes : `RobustScaler`.

## Idée 3 · K-Means

```html
<svg viewBox="0 0 320 170" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Six clients en deux groupes, chacun avec son centroïde marqué d'une croix">
<g font-family="sans-serif" font-size="11" fill="currentColor">
<path d="M30 150H310M30 150V10" stroke="currentColor" stroke-width="1.2"/>
<g fill="#D9824F"><circle cx="70" cy="130" r="5"/><circle cx="85" cy="110" r="5"/><circle cx="100" cy="120" r="5"/></g>
<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="220" cy="50" r="5"/><circle cx="250" cy="50" r="5"/><circle cx="235" cy="30" r="5"/></g>
<path d="M80 116l10 10M90 116l-10 10" stroke="#D9824F" stroke-width="3"/><path d="M230 38l10 10M240 38l-10 10" stroke="currentColor" stroke-width="3"/>
<text x="60" y="95" fill="#D9824F">C1, μ₁ = (1,5 ; 1,5)</text><text x="185" y="80">C2, μ₂ = (5,5 ; 5,33)</text></g>
</svg>
```

On fixe $K$, puis on minimise l'**inertie intra-classe** (WCSS) :

$$J = \sum_{k=1}^{K} \sum_{x_i \in C_k} \lVert x_i - \mu_k \rVert^2$$

```etapes L'algorithme de Lloyd (1957)
1. Initialiser :: Choisir $K$ centroïdes (au hasard, ou mieux avec **K-Means++**, le défaut de scikit-learn, qui les éloigne les uns des autres).
2. Affecter :: Chaque point rejoint le centroïde le plus proche.
3. Mettre à jour :: Chaque centroïde devient la moyenne des points de son groupe (un point virtuel, pas forcément une observation).
4. Répéter :: Jusqu'à ce que les affectations ne changent plus (ou que les centroïdes bougent moins qu'une tolérance).
```

```etapes Exemple du prof : 6 clients, K = 2
Données :: P1 (1, 1), P2 (1,5 ; 2), P3 (2 ; 1,5), P4 (5, 5), P5 (6, 5), P6 (5,5 ; 6). Départ : μ₁ = P1, μ₂ = P5.
Affectation de P2 :: $d(P2, \mu_1) = \sqrt{0{,}25 + 1} \approx 1{,}118$ ; $d(P2, \mu_2) \approx 5{,}408$ → C1.
Groupes :: C1 = {P1, P2, P3} et C2 = {P4, P5, P6}.
Nouveaux centroïdes :: μ₁ = (1,5 ; 1,5) et μ₂ = (5,5 ; 5,33).
Itération suivante :: Les affectations ne changent plus : convergence.
Inertie :: $J_1 = 0{,}5 + 0{,}25 + 0{,}25 = 1$ ; $J_2 \approx 0{,}361 + 0{,}361 + 0{,}444 = 1{,}167$ ; $J \approx 2{,}167$.
```

```python
from sklearn.cluster import KMeans

X = np.array([[1, 1], [1.5, 2], [2, 1.5], [5, 5], [6, 5], [5.5, 6]])
km = KMeans(n_clusters=2, init=np.array([[1, 1], [6, 5]]), n_init=1).fit(X)
print(km.labels_)
print(km.cluster_centers_.round(2))
print(round(km.inertia_, 3))
```

```sortie
[0 0 0 1 1 1]
[[1.5  1.5 ]
 [5.5  5.33]]
2.167
```

**Propriétés.** Lloyd converge toujours, en un nombre fini d'itérations, mais vers un **minimum local** : le résultat dépend de l'initialisation (d'où `n_init`, plusieurs lancements, le meilleur gardé). Complexité $O(n \cdot K \cdot I \cdot d)$ : rapide, adapté aux gros volumes.

> [!piege] **L'inertie diminue toujours quand $K$ augmente.** Avec $K = n$, chaque point est son propre centroïde : $J = 0$, et on n'a rien appris. C'est l'équivalent du surapprentissage. Ne cherche pas l'inertie minimale.

**Choisir $K$.**

- **Méthode du coude** : tracer l'inertie en fonction de $K$ ; le « coude » est là où la baisse ralentit nettement. Il n'est pas toujours net.
- **Silhouette** : pour chaque point, $a(i)$ = distance moyenne à son groupe, $b(i)$ = plus petite distance moyenne à un autre groupe.

$$s(i) = \frac{b(i) - a(i)}{\max\big(a(i), b(i)\big)} \in [-1, 1]$$

$s \approx 1$ : bien placé ; $s \approx 0$ : à la frontière ; $s < 0$ : probablement mal affecté. Exemple du prof : $a = 2$, $b = 5$ → $s = 3/5 = 0{,}6$. Le score global (`silhouette_score`) est la moyenne : on choisit le $K$ qui le **maximise**. Contrairement à l'inertie, il ne baisse pas mécaniquement avec $K$.

## Idée 4 · La classification ascendante hiérarchique (CAH)

On part de $n$ groupes d'un point, puis on fusionne à chaque étape les **deux groupes les plus proches**, jusqu'à n'en avoir qu'un. L'historique forme un **dendrogramme**.

Toute la question est : quelle distance entre deux **groupes** (le *linkage*) ? Exemple du prof : $C_1 = \{A(1, 1), B(2, 1)\}$ et $C_2 = \{C(6, 5), D(7, 5)\}$, avec $d(A,C) = 6{,}403$, $d(A,D) = 7{,}211$, $d(B,C) = 5{,}657$, $d(B,D) = 6{,}403$.

| Linkage | Règle | Valeur | Tendance |
|---|---|---|---|
| **Single** | distance **minimale** | 5,657 | effet de **chaîne**, formes étirées, sensible au bruit |
| **Complete** | distance **maximale** | 7,211 | groupes compacts, sensible aux outliers |
| **Average** | **moyenne** des distances | 6,419 | compromis |
| **Ward** | plus faible **hausse d'inertie** $\frac{n_1 n_2}{n_1 + n_2}\lVert \mu_1 - \mu_2\rVert^2$ | $\frac{4}{4} \times 41 = 41$ | groupes compacts et homogènes |

La valeur de Ward est une hausse d'inertie, pas une distance : on ne la compare pas aux trois autres.

```html
<svg viewBox="0 0 300 170" style="width:100%;max-width:340px;display:block;margin:10px auto" role="img" aria-label="Dendrogramme de cinq points : A et B fusionnent à 1, D et E à 1, AB et C à 1,58, puis tout à 5,15, avec une coupe horizontale qui donne deux groupes">
<g font-family="sans-serif" font-size="11" fill="currentColor" text-anchor="middle">
<path d="M40 150V130H80V150M60 130V112H120V150M90 112V30H220V130M200 150V130H240V150" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="20" y1="70" x2="280" y2="70" stroke="#D9824F" stroke-width="2" stroke-dasharray="6 4"/>
<text x="40" y="164">A</text><text x="80" y="164">B</text><text x="120" y="164">C</text><text x="200" y="164">D</text><text x="240" y="164">E</text>
<text x="270" y="134" font-size="10">h = 1</text><text x="150" y="108" font-size="10">1,58</text><text x="155" y="24" font-size="10">5,15</text>
<text x="255" y="64" fill="#D9824F">coupe → 2 groupes</text></g>
</svg>
```

**Lire le dendrogramme.** La hauteur d'une fusion = la distance à laquelle elle a lieu. On coupe horizontalement là où le **saut vertical sans fusion est le plus grand** (ici entre 1,58 et 5,15). Le nombre de branches verticales coupées = le nombre de groupes.

| | K-Means | CAH |
|---|---|---|
| Nombre de groupes | fixé **avant** | lu **après**, sur le dendrogramme |
| Résultat | dépend de l'initialisation | **déterministe** (distance et linkage fixés) |
| Formes | compactes, sphériques | étirées possibles (Single) |
| Gros volumes | très rapide | lourd ($O(N^3)$ en version naïve) |

En pratique : SciPy (`linkage`, `dendrogram`) pour explorer et choisir $K$, puis scikit-learn (`AgglomerativeClustering(n_clusters=..., linkage=...)`) pour affecter les points.

## Idée 5 · DBSCAN : les groupes comme zones denses

Deux paramètres : $\varepsilon$ (le rayon du voisinage) et **MinPts** (le nombre minimal de points dans ce rayon). Le voisinage $N_\varepsilon(p) = \{q : d(p, q) \le \varepsilon\}$ **contient $p$ lui-même**.

| Type | Condition |
|---|---|
| **Cœur** | $\lvert N_\varepsilon(p)\rvert \ge$ MinPts |
| **Frontière** | moins de MinPts voisins, mais dans le voisinage d'un point cœur |
| **Bruit** | ni l'un ni l'autre → étiquette **−1** |

Un cluster se propage de proche en proche, de point cœur en point cœur (effet boule de neige). Un point frontière appartient au cluster mais ne propage rien.

```etapes Exemple du prof : ε = 1,5, MinPts = 4
Point A (1, 1) :: Voisins : A, B, C, D (distances 0 ; 1 ; 1 ; 1,41). 4 points ≥ 4 → cœur, le cluster C1 naît.
Point D (2, 2) :: Capte A, B, C, lui-même et E (3, 2) : 5 voisins → cœur, le cluster s'étend à E.
Point E (3, 2) :: Ne capte que E, D, B : 3 < 4 → **frontière**. Dans C1, mais le cluster s'arrête là.
Point X (4,5 ; 4,5) :: Le plus proche est E à $\approx 2{,}91 > 1{,}5$. Voisinage = {X} → **bruit** (−1).
```

> [!attention] Un point « bruit » n'est pas forcément une anomalie : il est peut-être juste dans une zone peu dense. Le prof insiste sur cette nuance.

**Choisir les paramètres.** MinPts d'abord : au moins $2 \times d$ ($d$ = dimension), au minimum 3, plus si les données sont bruitées ou volumineuses. Puis $\varepsilon$ par le **graphe des k-distances** ($k$ = MinPts) : distance de chaque point à son $k$-ième voisin, triée ; $\varepsilon$ = l'ordonnée du coude. $\varepsilon$ trop petit : beaucoup de bruit, groupes fragmentés. Trop grand : groupes fusionnés.

| | K-Means | CAH | DBSCAN |
|---|---|---|---|
| Principe | centroïdes | fusions successives | densité |
| Nombre de groupes | fixé | coupe du dendrogramme | **découvert seul** |
| Formes | sphériques | selon le linkage | **quelconques** (lunes, anneaux) |
| Bruit | non détecté (tout point est affecté) | non détecté | **détecté** (−1) |
| Paramètres | $K$, initialisation | linkage, nombre de groupes | $\varepsilon$, MinPts |

Limite de DBSCAN : un seul couple ($\varepsilon$, MinPts) convient mal à des groupes de **densités très différentes**, et il marche moins bien en grande dimension.

## Niveau examen · dérouler chaque algorithme à la main

### Trois distances sur le même couple de points

Pour $A = (1, 2)$ et $B = (4, 6)$ :

```python
import numpy as np
from scipy.spatial.distance import euclidean, cityblock, chebyshev, cosine
A, B = np.array([1, 2]), np.array([4, 6])
print(euclidean(A, B), cityblock(A, B), chebyshev(A, B), round(1 - cosine(A, B), 4))
```

```sortie
5.0 7 4 0.9923
```

| Distance | Formule | Ici |
|---|---|---|
| euclidienne | $\sqrt{\sum (a_j - b_j)^2}$ | $\sqrt{9 + 16} = 5$ |
| Manhattan | $\sum \lvert a_j - b_j \rvert$ | $3 + 4 = 7$ |
| Chebyshev | $\max \lvert a_j - b_j \rvert$ | 4 |
| similarité cosinus | $\frac{A \cdot B}{\lVert A \rVert \lVert B \rVert}$ | $\frac{16}{\sqrt 5 \sqrt{52}} \approx 0{,}9923$ |

> [!astuce] Pour tout couple de points : Chebyshev ≤ euclidienne ≤ Manhattan. Si une réponse de QCM viole cet ordre, elle est fausse.

### Une exécution complète de K-Means

Six points en 1D : 1, 2, 3, 10, 11, 20, avec $K = 2$ et les centroïdes de départ 1 et 2.

```etapes K-Means à la main
Itération 1, affectation :: 1 va à 1 ; 2, 3, 10, 11, 20 vont à 2 (plus proches de 2).
Itération 1, recentrage :: μ₁ = 1 ; μ₂ = (2 + 3 + 10 + 11 + 20)/5 = 9,2.
Itération 2, affectation :: frontière au milieu (1 + 9,2)/2 = 5,1 : {1, 2, 3} et {10, 11, 20}.
Itération 2, recentrage :: μ₁ = 2 ; μ₂ = 41/3 ≈ 13,67.
Itération 3 :: la frontière (2 + 13,67)/2 ≈ 7,83 ne change aucune affectation : l'algorithme s'arrête.
```

```python
x = np.array([1, 2, 3, 10, 11, 20], dtype=float)
mu = np.array([1.0, 2.0])
for it in range(1, 5):
    lab = np.argmin(np.abs(x[:, None] - mu[None, :]), axis=1)
    nouveau = np.array([x[lab == k].mean() for k in range(2)])
    inertie = sum(((x[lab == k] - nouveau[k]) ** 2).sum() for k in range(2))
    print(it, lab, np.round(nouveau, 2), round(inertie, 2))
    if np.allclose(nouveau, mu):
        break
    mu = nouveau
```

```sortie
1 [0 1 1 1 1 1] [1.  9.2] 210.8
2 [0 0 0 1 1 1] [ 2.   13.67] 62.67
3 [0 0 0 1 1 1] [ 2.   13.67] 62.67
```

> [!piege] Le point 20 tire le centroïde du second groupe vers le haut : K-Means utilise la **moyenne**, donc il est sensible aux valeurs extrêmes. K-Medoids (centre = un vrai point) résiste mieux.

### Une silhouette calculée de bout en bout

```python
from sklearn.metrics import silhouette_samples, silhouette_score
X = x.reshape(-1, 1)
lab = np.array([0, 0, 0, 1, 1, 1])
a = np.mean([abs(3 - 1), abs(3 - 2)])
b = np.mean([abs(3 - 10), abs(3 - 11), abs(3 - 20)])
print(a, round(b, 3), round((b - a) / max(a, b), 4))
print(np.round(silhouette_samples(X, lab), 3))
print(round(silhouette_score(X, lab), 3))
```

```sortie
1.5 10.667 0.8594
[0.882 0.914 0.859 0.312 0.444 0.472]
0.647
```

Pour le point 3 : $a = 1{,}5$ (distance moyenne aux autres membres de son groupe, **lui-même exclu**), $b \approx 10{,}667$, donc $s \approx 0{,}859$. La plus faible silhouette n'est pas celle de 20 mais celle de 10 (0,312) : il est à 5,5 en moyenne de son propre groupe et à 8 seulement de l'autre. C'est le point le plus « hésitant ».

> [!attention] Dans $a(i)$, on divise par $n_k - 1$ (on n'inclut pas le point lui-même). Diviser par $n_k$ est l'erreur la plus fréquente sur la copie.

### Single, Complete, Average sur un même couple de groupes

Groupes $G_1 = \{1, 2\}$ et $G_2 = \{6, 9\}$ en 1D. Les quatre distances croisées valent 5, 8, 4 et 7.

| Linkage | Règle | Ici |
|---|---|---|
| Single | plus petite distance | 4 |
| Complete | plus grande distance | 8 |
| Average | moyenne des distances croisées | (5 + 8 + 4 + 7)/4 = 6 |
| Centroïde | distance entre les moyennes | \|1,5 − 7,5\| = 6 |

```python
from scipy.cluster.hierarchy import linkage
pts = np.array([[1], [2], [6], [9]], dtype=float)
for m in ["single", "complete", "average"]:
    print(m, linkage(pts, method=m)[-1, 2])
```

```sortie
single 4.0
complete 8.0
average 6.0
```

Single fait des « chaînes » (effet de chaînage), Complete fait des groupes compacts mais sensibles aux points isolés, Ward fait des groupes de tailles proches.

### DBSCAN : classer chaque point

Points 1D : 1, 2, 3, 4, 8, 9, 20 avec $\varepsilon = 1{,}5$ et MinPts = 3 (le point compte dans son propre voisinage).

```python
from sklearn.cluster import DBSCAN
x = np.array([1, 2, 3, 4, 8, 9, 20], dtype=float).reshape(-1, 1)
db = DBSCAN(eps=1.5, min_samples=3).fit(x)
voisins = [int((np.abs(x - v) <= 1.5).sum()) for v in x.ravel()]
coeur = np.zeros(len(x), dtype=bool)
coeur[db.core_sample_indices_] = True
print(voisins)
print(db.labels_)
print(coeur)
```

```sortie
[2, 3, 3, 2, 2, 2, 1]
[ 0  0  0  0 -1 -1 -1]
[False  True  True False False False False]
```

| Point | Voisins (lui compris) | Type |
|---|---|---|
| 1 | 2 | frontière (voisin du cœur 2) |
| 2, 3 | 3 | cœur |
| 4 | 2 | frontière |
| 8, 9 | 2 | bruit : aucun cœur dans leur voisinage |
| 20 | 1 | bruit |

> [!piege] 8 et 9 sont proches l'un de l'autre, mais aucun n'est cœur : ils sont du **bruit** (étiquette −1). Un groupe DBSCAN contient toujours au moins un point cœur.

## Ce qui tombe à l'examen

**Quasi sûr :** une itération de K-Means à la main (affectation puis recentrage), une silhouette, la méthode du coude, les linkages de la CAH et les trois types de points de DBSCAN.

```etapes Une itération de K-Means
Affectation :: chaque point va au centroïde le plus proche.
Mise à jour :: chaque centroïde devient la moyenne des points de son groupe.
Arrêt :: quand plus aucun point ne change de groupe.
Inertie :: somme des carrés des distances de chaque point à son centroïde ; elle ne remonte jamais d'une itération à l'autre.
```

> [!astuce] **Silhouette en un coup d'œil :** $s = (b - a)/\max(a, b)$. Si $a < b$ (plus proche de son groupe), $s > 0$ ; si $a > b$, $s < 0$ et le point est mal placé. Pas besoin de calculer pour répondre « signe de la silhouette ».

> [!retenir] **Quel algorithme ?** K-Means : groupes ronds, $K$ connu, gros volumes. CAH : petits volumes, $K$ choisi sur le dendrogramme. DBSCAN : formes quelconques, bruit à détecter, $K$ inconnu.

> [!piege] L'inertie baisse **toujours** quand $K$ augmente (elle vaut 0 avec un groupe par point). On ne choisit donc pas le $K$ qui minimise l'inertie, mais celui du **coude**.

## S'exercer

```exercice Clustering à la main
? Similarité cosinus entre $A(1, 0)$ et $B(0, 1)$ ?
reponse: 0
= Produit scalaire nul : vecteurs perpendiculaires, $\cos = 0$.

? Silhouette d'un point avec $a(i) = 4$ et $b(i) = 2$ ?
reponse: -0.5
= $(2 - 4)/4 = -0{,}5 < 0$ : le point est plus proche du groupe voisin, sans doute mal affecté.

? Groupe {(0, 0), (2, 0)}. Calcule son inertie autour de son centroïde.
indice: Le centroïde est (1, 0).
reponse: 2
= Chaque point est à distance 1 du centroïde : $1^2 + 1^2 = 2$.

? Ward : deux groupes de 1 et 3 points, $\lVert \mu_1 - \mu_2 \rVert^2 = 8$. Hausse d'inertie ?
reponse: 6
= $\frac{1 \times 3}{4} \times 8 = 6$.
```

## Flashcards

```cartes
Non supervisé :: Pas de cible y ; on découvre une structure (groupes, dimensions, anomalies, associations).
Cohésion et séparation :: Points proches dans un groupe ; groupes éloignés entre eux.
Similarité cosinus :: A·B / (‖A‖‖B‖) ∈ [−1, 1] ; mesure l'orientation, pas la longueur. Utile pour le texte.
Variables catégorielles et distance :: One-Hot, Hamming, Gower (mixte) ou K-Modes ; jamais un codage 1, 2, 3 arbitraire.
Inertie (WCSS) :: Σ ‖xi − μk‖² ; diminue toujours quand K augmente (0 si K = n).
Lloyd :: Affecter au centroïde le plus proche, recalculer les moyennes, répéter. Converge vers un minimum local.
K-Means++ :: Initialisation qui éloigne les centroïdes de départ (défaut de scikit-learn).
Silhouette :: s = (b − a)/max(a, b) ∈ [−1, 1] ; on choisit le K qui la maximise.
Single / Complete / Average :: Distance min (effet de chaîne) / max (compacts, outliers) / moyenne (compromis).
Ward :: Fusion qui augmente le moins l'inertie : n1n2/(n1 + n2) ‖μ1 − μ2‖².
Couper un dendrogramme :: Là où le saut vertical sans fusion est le plus grand.
DBSCAN :: Cœur (≥ MinPts dans ε), frontière (voisin d'un cœur), bruit (−1). Trouve seul le nombre de groupes.
Choisir ε :: Graphe des k-distances (k = MinPts) : ε = ordonnée du coude.
```

## QCM du chapitre

```qcm
? Quelle tâche relève de l'apprentissage **non** supervisé ?
- prédire le prix d'un logement
+ regrouper des acheteurs selon leur comportement
- détecter un spam à partir d'e-mails étiquetés
= Pas d'étiquettes : on découvre des groupes.


? Similarité cosinus entre $A(1, 2)$ et $B(2, 4)$ :
- 0
- 0,8
+ 1
= Même direction ; la cosinus ne dépend pas de la longueur.


? Coder Béni Mellal = 1, Casablanca = 2, Rabat = 3 avant un clustering euclidien est une erreur car :
+ cela crée un ordre et des distances qui n'ont pas de sens
- les nombres sont trop petits
- K-Means n'accepte que des entiers pairs
= Une variable nominale doit être encodée en One-Hot ou traitée avec une distance adaptée.


? Pourquoi standardiser avant K-Means ?
- pour que l'algorithme converge en une itération
+ pour qu'une variable à grande échelle ne domine pas la distance
- pour obtenir exactement K groupes
= K-Means repose entièrement sur des distances.


? Dans K-Means, le centroïde d'un groupe est :
- le premier point affecté au groupe
- le point le plus central parmi les observations
+ la moyenne des coordonnées des points du groupe
= Ce peut être un point virtuel, absent des données.


? Quand on augmente $K$, l'inertie de K-Means :
+ diminue toujours
- augmente toujours
- reste constante
= Avec $K = n$ elle vaut même 0 : il ne faut donc pas chercher le minimum absolu.


? L'algorithme de Lloyd garantit :
- de trouver le meilleur clustering possible
+ de converger, mais éventuellement vers un minimum local
- un résultat indépendant de l'initialisation
= D'où K-Means++ et le paramètre `n_init`.


? Dans l'exemple du prof, $\mu_2$ après la première mise à jour vaut :
- (6 ; 5)
- (5 ; 5)
+ (5,5 ; 5,33)
= Moyenne de (5, 5), (6, 5) et (5,5 ; 6).


? Un point a $a(i) = 2$ et $b(i) = 5$. Sa silhouette vaut :
+ 0,6
- 2,5
- 0,4
= $(5 - 2)/5 = 0{,}6$.


? Une silhouette négative signifie que le point :
- est un point cœur de son groupe
+ est plus proche d'un autre groupe
- est parfaitement bien affecté
= $a(i) > b(i)$ : affectation probablement mauvaise.


? Avec le score de silhouette global, on choisit $K$ qui :
- le rend égal à 0
- le minimise
+ le maximise
= Plus proche de 1, meilleure partition.


? Quel linkage provoque l'**effet de chaîne** ?
+ Single (distance minimale)
- Complete (distance maximale)
- Ward
= Il suffit d'une paire proche pour fusionner deux groupes, même étirés.


? Le critère de Ward fusionne les deux groupes qui :
- ont les centroïdes les plus éloignés
+ augmentent le moins l'inertie intra-classe
- contiennent le plus de points
= Hausse $\frac{n_1 n_2}{n_1 + n_2}\lVert \mu_1 - \mu_2\rVert^2$, qui tient compte des effectifs.


? Sur un dendrogramme, on coupe de préférence :
- à mi-hauteur, par convention
- tout en bas, pour garder chaque point
+ là où le saut vertical est le plus grand
= Couper plus haut forcerait l'union de groupes très éloignés.


? Avantage de la CAH sur K-Means :
+ on choisit le nombre de groupes après coup
- elle est plus rapide sur 500 000 points
- elle détecte le bruit avec l'étiquette −1
= Mais elle est bien plus lourde en calcul et en mémoire.


? Dans DBSCAN, un point dont le voisinage contient au moins MinPts points est :
- un point bruit
+ un point cœur
- un point frontière
= Le point lui-même compte dans son voisinage.


? Avec $\varepsilon = 1{,}5$ et MinPts = 4, le point E a 3 points dans son voisinage mais il est voisin d'un point cœur. E est :
- du bruit
- un point cœur
+ un point frontière
= Il appartient au cluster sans pouvoir le propager.


? Quelle étiquette scikit-learn donne-t-il aux points de bruit de DBSCAN ?
+ −1
- `None`
- 0
= Les points non rattachés à un cluster reçoivent −1.


? Pourquoi DBSCAN réussit-il sur deux lunes entrelacées là où K-Means échoue ?
- parce qu'il utilise la distance de Manhattan
+ il suit les zones denses, sans centre
- parce qu'on lui impose K = 2 groupes
= K-Means coupe par une frontière droite entre deux centroïdes.


? Si on augmente fortement $\varepsilon$ dans DBSCAN :
- l'algorithme ne converge plus
- on obtient plus de points de bruit
+ des groupes distincts risquent de fusionner
= Un rayon trop grand relie tout ; trop petit, tout devient bruit.

? Distance de Manhattan entre (1, 2) et (4, 6) ?
- 5
- 4
+ 7
- 25
= |1 − 4| + |2 − 6| = 3 + 4 = 7. 5 est la distance euclidienne, 4 celle de Chebyshev.

? Pour deux points quelconques, quel ordre est toujours vrai ?
- Manhattan ≤ euclidienne ≤ Chebyshev
+ Chebyshev ≤ euclidienne ≤ Manhattan
- euclidienne ≤ Chebyshev ≤ Manhattan
- Chebyshev ≤ Manhattan ≤ euclidienne
= Le maximum des écarts est plus petit que la racine de la somme des carrés, elle-même plus petite que la somme des écarts.

? Points 1, 2, 3, 10, 11, 20 ; K = 2 ; centroïdes de départ 1 et 2. Que vaut le second centroïde après le premier recentrage ?
- 11,4
- 13,67
+ 9,2
- 7,83
= Seul 1 est plus proche de 1 ; les cinq autres vont au centroïde 2, dont la moyenne est 46/5 = 9,2.

? Même exemple : quels sont les centroïdes finaux ?
- 1 et 9,2
- 3 et 13,67
- 2 et 10,5
+ 2 et 13,67
= À l'itération 2 les groupes deviennent {1, 2, 3} et {10, 11, 20}, de moyennes 2 et 41/3 ≈ 13,67 ; ensuite plus rien ne bouge.

? Inertie finale de ce K-Means (2 décimales) ?
- 2,00
- 60,67
+ 62,67
- 31,33
= Groupe 1 : 1 + 0 + 1 = 2. Groupe 2 : 3,67² + 2,67² + 6,33² ≈ 60,67. Total ≈ 62,67.

? Point 3 dans le groupe {1, 2, 3}, l'autre groupe étant {10, 11, 20}. Que vaut a(3) ?
- 1,0
- 2,0
+ 1,5
- 10,667
= Moyenne des distances aux autres membres du groupe, sans le point lui-même : (2 + 1)/2 = 1,5. Diviser par 3 donne 1,0, l'erreur classique.

? Même point : que vaut sa silhouette (3 décimales) ?
- 0,141
- 0,600
- 1,000
+ 0,859
= b = (7 + 8 + 17)/3 ≈ 10,667 ; s = (10,667 − 1,5)/10,667 ≈ 0,859.

? Pourquoi K-Means est-il sensible aux valeurs extrêmes ?
- Il utilise la distance de Manhattan
- Il fixe le nombre de groupes à l'avance
- Il standardise les données automatiquement
+ Chaque centroïde est une moyenne, qu'un point lointain déplace
= La moyenne n'est pas robuste. K-Medoids, dont le centre est un vrai point, résiste mieux.

? Groupes {1, 2} et {6, 9} : distance en lien Single ?
- 8
+ 4
- 6
- 5
= La plus petite distance croisée : |2 − 6| = 4. Complete donnerait 8 et Average 6.

? Mêmes groupes : distance en lien Average ?
- 4
- 8
+ 6
- 5
= (5 + 8 + 4 + 7)/4 = 6 : moyenne des quatre distances croisées.

? Quel linkage produit l'effet de chaînage (longs groupes étirés) ?
- Complete
- Ward
- Average
+ Single
= Il suffit d'une paire de points proches pour fusionner deux groupes, d'où des chaînes.

? DBSCAN, ε = 1,5, MinPts = 3, points 1, 2, 3, 4, 8, 9, 20. Quel est le type du point 8 ?
- Cœur
+ Bruit
- Frontière
- Centroïde
= Son voisinage {8, 9} a 2 points (< 3), donc il n'est pas cœur, et aucun cœur n'est à moins de 1,5 : c'est du bruit (−1).

? Même exemple : combien de groupes DBSCAN trouve-t-il ?
- 2
+ 1
- 3
- 0
= Un seul groupe {1, 2, 3, 4} autour des cœurs 2 et 3 ; 8, 9 et 20 sont du bruit.

? Dans DBSCAN de scikit-learn, `min_samples` compte-t-il le point lui-même ?
- Non, seuls les autres points comptent
+ Oui, le point fait partie de son propre voisinage
- Seulement si le point est un cœur
- Seulement en dimension 1
= La documentation précise que le point est inclus. C'est la convention du cours : N_ε(p) contient p.
```

## Pour viser 18+

```exercice Pour viser 18+
? Points sur une droite : 1, 2, 3, 10, 11, 12. Centroïdes initiaux 1 et 12. Après une itération, où est le premier centroïde ?
reponse: 2
= Affectation : {1, 2, 3} au centroïde 1, {10, 11, 12} au centroïde 12. Recentrage : $(1 + 2 + 3)/3 = 2$ et $(10 + 11 + 12)/3 = 11$.
? Même exemple : que vaut l'inertie après cette itération ?
reponse: 4
= $(1 + 0 + 1) + (1 + 0 + 1) = 4$. Une deuxième itération ne change plus rien : l'algorithme s'arrête.
? Silhouette d'un point avec $a(i) = 4$ et $b(i) = 2$ ?
reponse: -0.5 ~0.001
= $(2 - 4)/\max(4, 2) = -0{,}5$. Négative : le point est plus proche d'un autre groupe que du sien.
```
