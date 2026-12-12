---
id: examen-blanc-2
titre: Examen blanc n°2 · 40 QCM au format annoncé
seance: Révision finale · décembre 2026
importance: 5
---

Le Pr Madani a annoncé un examen composé **d'au moins 90 % de QCM**, sur les notions de cours et les TP. Ce second examen blanc complète celui du chapitre 9 : 40 questions **toutes nouvelles**, du même niveau que les questions les plus dures probables, mélangées comme le jour J. Chaque calcul et chaque sortie de code ont été vérifiés en exécutant Python (scikit-learn 1.x).

## Avant de commencer

Fais d'abord l'examen blanc du chapitre 9 et le chapitre 10 sur les calculs. Prévois 50 minutes, sans ordinateur et sans notes, une calculatrice simple autorisée.

```exercice Vérifie ton prérequis
? Quel score as-tu obtenu, sur 37, à l'examen blanc du chapitre 9 ? Note-le avant de commencer.
reponse: 37
indice: Cet examen-ci est plus dur : compare les deux scores.
= L'idéal est **37** sur 37. Au-dessous de 30, refais d'abord les QCM des chapitres où tu as perdu des points : cet examen mesure ta maîtrise, il ne remplace pas les chapitres.
```

## Comment aborder ce chapitre

> [!astuce] **Trois passes.** Passe 1 (15 min) : les définitions, immédiates. Passe 2 (25 min) : les calculs, au brouillon, en fractions. Passe 3 (10 min) : relis les questions où un mot change tout (« ne… pas », « toujours », « sur le test »).

> [!piege] Choisir la proposition « qui a l'air savante ». Dans ce cours, les mauvaises réponses sont souvent des notions **vraies mais hors sujet** (une propriété de L2 proposée pour L1, la spécificité à la place du rappel). Demande-toi toujours : est-ce la réponse **à cette question** ?

À la fin, tu sais exactement quelles notions il te reste à revoir, chapitre par chapitre.

## Barème et lecture du score

| Score | Niveau | Ce que tu fais ensuite |
|---|---|---|
| 36 à 40 | prêt pour 18+ | relis seulement les explications des questions ratées |
| 30 à 35 | solide | refais les encadrés « Niveau examen » des chapitres concernés |
| 24 à 29 | fragile | refais les QCM des chapitres où tu as perdu des points |
| moins de 24 | à reprendre | reprends les chapitres dans l'ordre, puis refais les deux examens blancs |

> [!prof] Le format exact (nombre de questions, points négatifs, durée) n'a pas été publié. Si les mauvaises réponses font perdre des points, ne réponds qu'aux questions où tu as éliminé au moins deux propositions.

## Ce qui tombe à l'examen

Les 40 questions suivent la répartition du cours : 10 sur les fondements et le cycle de vie, 10 sur les maths et la régression, 10 sur la classification et les arbres, 10 sur le clustering et les TP.

```etapes Traiter une question en 30 secondes
Repérer le type :: définition, calcul, lecture de code, choix de méthode.
Éliminer :: les propositions hors intervalle (une précision > 1, un gain négatif) et celles qui répondent à une autre question.
Calculer si besoin :: au brouillon, en fractions.
Trancher :: entre les deux restantes, cherche le mot qui rend l'une fausse.
```

## QCM · Partie 1 · Fondements et cycle de vie

```qcm
? Selon la définition de Mitchell, un programme apprend de l'expérience E pour une tâche T si :
- Il mémorise toutes les données de E
- Il est programmé explicitement pour T
- Sa performance sur E atteint 100 %
+ Sa performance P sur T s'améliore avec E
= E = l'expérience (les données), T = la tâche, P = la mesure de performance, qui doit s'améliorer avec E.

? Prédire la durée d'une connexion réseau en secondes est un problème :
- De classification binaire
- De clustering
+ De régression
- De réduction de dimension
= La cible est un nombre continu, connu sur les exemples d'entraînement.

? Un agent apprend à jouer en recevant des récompenses et des pénalités. C'est de l'apprentissage :
+ Par renforcement
- Supervisé
- Non supervisé
- Semi-supervisé
= Il n'y a pas d'étiquette par exemple, seulement un signal de récompense après des actions.

? À quoi sert l'ensemble de validation ?
- À entraîner le modèle final
- À mesurer la performance finale annoncée
- À remplacer la validation croisée sur le test
+ À choisir les hyperparamètres sans toucher au test
= Train : apprendre ; validation : régler ; test : mesurer une seule fois à la fin.

? Validation croisée à 5 folds sur une grille de 4 valeurs, avec `refit=True`. Combien d'entraînements au total ?
+ 21
- 20
- 9
- 25
= 5 × 4 = 20 pendant la recherche, plus 1 réentraînement du meilleur réglage sur tout le train : 21.

? Une variable va de 20 à 60. Que vaut 50 après normalisation Min-Max ?
- 0,83
- 0,5
- 1,25
+ 0,75
= (50 − 20) / (60 − 20) = 30/40 = 0,75.

? Une colonne « ville » a 5 modalités. Combien de colonnes crée `OneHotEncoder(drop='first')` ?
+ 4
- 5
- 1
- 6
= Une colonne par modalité moins celle de référence : 4. Sans `drop`, ce serait 5.

? Lequel est une fuite de données ?
- Fixer `random_state` dans `train_test_split`
- Stratifier la séparation sur la cible
- Standardiser dans un Pipeline réglé par validation croisée
+ Imputer les manquants avec la moyenne calculée sur toute la base avant la séparation
= La moyenne contient de l'information du test, qui influence alors l'entraînement.

? Train 62 %, test 60 %, objectif 90 %. Diagnostic ?
- Surapprentissage : variance élevée
- Fuite de données
+ Sous-apprentissage : biais élevé
- Modèle parfait, le test est trop dur
= Les deux scores sont mauvais et proches : le modèle est trop simple. On augmente sa complexité ou on ajoute des variables.

? Quel scaler résiste le mieux aux valeurs aberrantes ?
- `StandardScaler`, qui utilise la moyenne et l'écart-type
- `MinMaxScaler`, qui utilise le minimum et le maximum
+ `RobustScaler`, qui utilise la médiane et l'écart interquartile
- `Normalizer`, qui met chaque ligne à norme 1
= La médiane et l'IQR ne bougent presque pas avec quelques valeurs extrêmes ; la moyenne, l'écart-type, le min et le max, si.
```

## QCM · Partie 2 · Maths et régression

```qcm
? Erreurs 2, −2, 4. Que vaut la RMSE (3 décimales) ?
+ 2,828
- 2,667
- 8,000
- 1,333
= MSE = (4 + 4 + 16)/3 = 8 ; RMSE = √8 ≈ 2,828. 2,667 est la MAE.

? J(w) = (w − 3)². Depuis w = 0 avec η = 0,25, que vaut w après un pas de gradient ?
- 0,75
- 3,0
+ 1,5
- −1,5
= J'(w) = 2(w − 3) = −6 en 0 ; w = 0 − 0,25 × (−6) = 1,5.

? Même fonction J(w) = (w − 3)² : à partir de quel η la descente diverge-t-elle ?
- η > 0,5
+ η > 1
- η > 3
- η > 0,1
= w − 3 est multiplié par (1 − 2η) à chaque pas ; |1 − 2η| > 1 dès que η > 1. À η = 0,5 on atteint 3 en un seul pas.

? Quelle pénalité peut mettre des coefficients exactement à zéro ?
- L2 (Ridge)
- L'Elastic Net, jamais
- La pénalité L2 avec un α très petit
+ L1 (Lasso)
= La norme L1 a des « coins » sur les axes : l'optimum tombe souvent sur un axe, d'où des poids nuls. L'Elastic Net, qui combine L1 et L2, peut donc lui aussi en annuler.

? Dans Ridge, quand α tend vers l'infini, les coefficients (hors biais) :
- Tendent vers ceux des MCO
- Deviennent tous égaux à 1
+ Tendent vers 0
- Deviennent exactement 0 dès α = 1
= La pénalité domine la perte. Quand α tend vers 0, on retrouve les MCO.

? Prix = 50 + 1,2 × Surface (kDH, m²). Que signifie 1,2 ?
+ Chaque m² de plus est associé à 1,2 kDH de plus en moyenne
- Le prix d'un logement de 1 m² est 1,2 kDH
- La surface explique 1,2 % du prix
- Un logement de 50 m² coûte 1,2 kDH
= La pente est une variation de la cible par unité de la variable, toutes choses égales par ailleurs ; c'est une association, pas une causalité.

? On ajoute à une régression une colonne de bruit pur. Sur le train, le R² :
- Baisse forcément
- Reste exactement identique dans tous les cas
+ Ne peut pas baisser
- Devient négatif
= Les MCO peuvent toujours mettre le nouveau poids à 0 : le R² du train augmente ou reste égal. D'où le R² ajusté, qui pénalise les variables inutiles.

? R² = 0,80 avec n = 21 observations et p = 5 variables. Que vaut le R² ajusté (3 décimales) ?
- 0,800
- 0,840
+ 0,733
- 0,760
= 1 − 0,2 × 20/15 ≈ 0,733. Il est toujours inférieur ou égal au R².

? `PolynomialFeatures(degree=2, include_bias=False)` sur 3 variables. Combien de colonnes ?
+ 9
- 6
- 10
- 3
= 3 variables + 3 carrés + 3 produits croisés = 9. Avec la constante (`include_bias=True`), 10.

? Un modèle de degré 15 a un R² de 0,99 sur le train et de −0,4 sur le test. Que faire ?
+ Réduire le degré ou ajouter une régularisation Ridge
- Augmenter encore le degré
- Évaluer le modèle sur le train seulement
- Supprimer la standardisation
= Surapprentissage typique : on réduit la complexité ou on la pénalise, en choisissant le réglage par validation croisée.
```

## QCM · Partie 3 · Classification et arbres

```qcm
? Régression logistique : le coefficient d'une variable vaut ln 2. Quand la variable augmente de 1, les odds :
+ Sont multipliés par 2
- Augmentent de 2
- Sont multipliés par ln 2
- Restent identiques
= odds = e^(wx + b) : +1 sur x multiplie les odds par e^w = e^(ln 2) = 2.

? w = 2, b = −5 en une variable. À partir de quelle valeur de x la classe 1 est-elle prédite (seuil 0,5) ?
- x > 5
- x > 0
- x > −2,5
+ x > 2,5
= σ(z) > 0,5 ⇔ z > 0 ⇔ 2x − 5 > 0 ⇔ x > 2,5.

? On baisse le seuil de décision de 0,5 à 0,3. En général :
+ Le rappel augmente et la précision baisse
- La précision augmente et le rappel baisse
- La précision et le rappel augmentent ensemble
- L'AUC augmente, car le seuil est plus bas
= Plus d'exemples sont déclarés positifs : on rate moins de positifs mais on fait plus de faux positifs. L'AUC ne dépend pas du seuil.

? 100 exemples, 90 de classe A et 10 de classe B. F1 de A = 0,95, F1 de B = 0,40. Que vaut le F1 macro ?
- 0,895
- 0,950
+ 0,675
- 0,400
= Moyenne simple des deux classes : 0,675. 0,895 est le F1 pondéré par les effectifs.

? Pourquoi choisir k impair en KNN binaire ?
- Pour accélérer le calcul des distances
- Pour que la distance soit euclidienne
- Pour réduire automatiquement le surapprentissage
+ Pour éviter les égalités de vote
= Avec deux classes et k impair, il y a toujours une majorité.

? Quand k augmente en KNN, la frontière de décision devient :
- Plus irrégulière : biais ↓, variance ↑
- Toujours linéaire
+ Plus lisse : biais ↑, variance ↓
- Identique, k n'influe que sur le temps
= k = 1 colle aux données (variance forte) ; k = n prédit toujours la classe majoritaire (biais fort).

? Entropie d'un nœud 2 / 6 (3 décimales) ?
- 0,375
- 0,250
- 1,000
+ 0,811
= Proportions 0,25 / 0,75 : H ≈ 0,811. 0,375 est le Gini de ce nœud.

? Arbre de régression : critère par défaut de `DecisionTreeRegressor` ?
- `gini` : l'impureté de Gini des feuilles
- `entropy` : le gain d'information des feuilles
- `log_loss` : la perte logistique des feuilles
+ `squared_error` : la baisse de variance dans les feuilles
= Gini et entropie sont des critères de classification. En régression, la feuille prédit la moyenne et on minimise l'erreur quadratique.

? Une variable « numéro de client » obtient la plus forte importance MDI d'une forêt. Le plus probable :
- Le numéro de client cause la cible
- La forêt n'a pas été entraînée
- La MDI mesure la corrélation linéaire avec la cible
+ La MDI favorise les variables à très nombreuses valeurs distinctes
= Une variable à beaucoup de valeurs offre beaucoup de seuils et « explique » le bruit. L'importance par permutation sur le test corrige ce biais.

? Quel réglage décorrèle davantage les arbres d'une forêt ?
- Augmenter `max_features` jusqu'au nombre total de variables
- Désactiver le bootstrap
+ Diminuer `max_features`
- Augmenter `n_estimators`
= Moins de variables candidates par nœud = arbres plus différents. Avec toutes les variables et sans bootstrap, tous les arbres seraient presque identiques.
```

## QCM · Partie 4 · Clustering et TP

```qcm
? K-Means est garanti de converger vers :
- Le minimum global de l'inertie, quelle que soit l'initialisation
+ Un minimum local de l'inertie, qui dépend de l'initialisation
- Le nombre de groupes optimal pour les données
- Une inertie nulle après assez d'itérations
= Chaque itération fait baisser l'inertie, mais le point d'arrivée dépend des centroïdes de départ : d'où `n_init` et K-Means++.

? Centroïdes 2 et 10 en 1D. À quel groupe va le point 6 ?
+ Égalité : la règle de départage de l'implémentation décide
- Au groupe de 2, car c'est le plus petit centroïde
- Au groupe de 10, car c'est le plus grand centroïde
- Il devient du bruit, exclu des deux groupes
= |6 − 2| = |6 − 10| = 4. K-Means n'a pas de bruit ; une implémentation comme `argmin` prend le premier centroïde.

? Silhouette moyenne de 0,72 pour K = 3 et de 0,48 pour K = 4. Que retenir ?
- K = 4, plus de groupes
- Aucun, il faut l'inertie la plus basse
+ K = 3, la silhouette la plus haute
- K = 4, car 0,48 est plus proche de 0,5
= On maximise la silhouette moyenne ; l'inertie, elle, baisse toujours avec K.

? Ward fusionne en priorité les deux groupes qui :
- Ont les deux points les plus proches
- Ont les deux points les plus éloignés
- Ont le plus grand nombre de points
+ Augmentent le moins l'inertie intra-classe
= « Les deux points les plus proches » est le lien Single, « les plus éloignés » le lien Complete.

? Ward : groupes de 2 et 2 points, ‖μ₁ − μ₂‖² = 10. Hausse d'inertie ?
+ 10
- 40
- 20
- 5
= n₁n₂/(n₁ + n₂) × ‖μ₁ − μ₂‖² = 4/4 × 10 = 10.

? DBSCAN : on double ε sans changer MinPts. En général :
- Plus de bruit et plus de groupes
+ Moins de bruit, et des groupes qui peuvent fusionner
- Le nombre de groupes reste fixe
- Tous les points deviennent du bruit
= Des voisinages plus grands contiennent plus de points : plus de cœurs, moins de bruit, risque de fusion.

? Que contient `DBSCAN(...).fit(X).labels_` pour un point de bruit ?
- `0`
- `None`
- `nan`
+ `-1`
= scikit-learn étiquette le bruit −1 ; les groupes sont numérotés à partir de 0.

? `model.predict_proba(X_test)` pour un classifieur binaire et 50 exemples : forme du résultat ?
+ `(50, 2)`
- `(50,)`
- `(2, 50)`
- `(50, 1)`
= Une ligne par exemple, une colonne par classe ; chaque ligne somme à 1. `[:, 1]` donne la probabilité de la classe positive.

? `train_test_split(X, y, test_size=0.25)` sur 200 lignes : taille du test ?
+ 50
- 25
- 150
- 75
= 0,25 × 200 = 50 lignes de test, 150 d'entraînement.

? TP 2 : `cross_val_score(pipe, X_train, y_train, cv=5)` renvoie :
- Un seul score, la moyenne
- Le modèle entraîné
- Les prédictions sur `X_train`
+ Un tableau de 5 scores, un par fold
= On en prend ensuite `.mean()` et `.std()` : la moyenne estime la performance, l'écart-type la stabilité.
```

## Pour viser 18+

```exercice Pour viser 18+
? J(w) = (w − 3)², w₀ = 0, η = 0,4. Que vaut w après 2 pas ?
reponse: 2.88 ~0.001
= Chaque pas multiplie w − 3 par (1 − 2 × 0,4) = 0,2 : w − 3 = −3 × 0,2² = −0,12, donc w = **2,88**.
? Validation croisée 10 folds sur 1 000 lignes : combien de lignes dans chaque fold de validation ?
reponse: 100
= 1 000 / 10 = **100** lignes en validation, 900 en entraînement, à chaque tour.
? Combien d'entraînements fait `GridSearchCV` avec 3 valeurs de C, 4 valeurs de gamma, cv = 5 et `refit=True` ?
reponse: 61
= 3 × 4 = 12 réglages, × 5 folds = 60, + 1 réentraînement final = **61**.
```
