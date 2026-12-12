---
id: ml-fondements
titre: Fondements du Machine Learning
seance: Séance 1 · 1er octobre 2026
importance: 4
---

## Avant de commencer

Il te faut une seule chose : savoir lire un tableau de données. Une **ligne** décrit un individu (un logement, une connexion réseau), une **colonne** décrit une information sur tous les individus (la surface, la durée).

```exercice Vérifie ton prérequis
? Un tableau contient 200 logements et, pour chacun, la surface, le nombre de chambres et le prix. Combien de lignes et de colonnes ?
indice: Un logement = une ligne.
= 200 lignes (une par logement) et 3 colonnes (surface, chambres, prix). Si on veut **prédire** le prix, la colonne prix joue un rôle à part : c'est la cible.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « exemples → règle ».** En programmation classique, tu écris la règle. En Machine Learning, tu donnes des exemples et l'algorithme trouve la règle tout seul.

> [!piege] Croire que le ML, c'est « programmer sans programme ». Le prof insiste : l'**algorithme d'apprentissage** est bel et bien programmé. Ce qui n'est pas écrit à la main, ce sont les **paramètres** du modèle.

À la fin, tu sais définir le ML, situer IA / ML / Deep Learning / Data Science, reconnaître un problème de classification, de régression ou non supervisé, et expliquer pourquoi on teste un modèle sur des données qu'il n'a jamais vues.

## Idée 1 · Programmation classique ou Machine Learning

```html
<svg viewBox="0 0 360 150" style="width:100%;max-width:440px;display:block;margin:10px auto" role="img" aria-label="Programmation classique : règles et données donnent un résultat. Machine Learning : données et résultats donnent un modèle">
<g font-family="sans-serif" font-size="12" fill="currentColor" text-anchor="middle">
<text x="90" y="18" font-weight="700">Programmation classique</text>
<rect x="20" y="30" width="140" height="28" rx="6" fill="none" stroke="currentColor"/><text x="90" y="48">Règles + Données</text>
<path d="M90 60v18" stroke="currentColor" stroke-width="1.5"/><path d="M85 72l5 8 5-8" fill="currentColor"/>
<rect x="20" y="84" width="140" height="28" rx="6" fill="none" stroke="currentColor"/><text x="90" y="102">Programme → Résultat</text>
<text x="270" y="18" font-weight="700" fill="#D9824F">Machine Learning</text>
<rect x="200" y="30" width="140" height="28" rx="6" fill="none" stroke="#D9824F" stroke-width="2"/><text x="270" y="48">Données + Résultats</text>
<path d="M270 60v18" stroke="#D9824F" stroke-width="1.5"/><path d="M265 72l5 8 5-8" fill="#D9824F"/>
<rect x="200" y="84" width="140" height="28" rx="6" fill="none" stroke="#D9824F" stroke-width="2"/><text x="270" y="102">Algorithme → Modèle</text>
<text x="180" y="138" font-size="11">Le modèle appris sert ensuite à prédire sur de nouvelles données</text></g>
</svg>
```

Certaines règles s'écrivent facilement : « si température > 38 °C, alors fièvre ». D'autres sont impossibles à écrire à la main : reconnaître un spam, une attaque réseau, un visage.

**Définition du prof.** Le Machine Learning (apprentissage automatique) est un domaine de l'IA qui étudie des méthodes permettant à un système de **construire un modèle à partir de données**, puis d'utiliser ce modèle pour produire des prédictions ou des classifications **sur de nouvelles données**.

**Définition de Tom Mitchell** (classique en QCM) : un programme apprend d'une **expérience E**, pour une **tâche T**, selon une **mesure de performance P**, si sa performance sur T, mesurée par P, s'améliore avec E.

| Filtre anti-spam | |
|---|---|
| E (expérience) | des e-mails passés, étiquetés spam / non-spam |
| T (tâche) | classer un nouvel e-mail |
| P (performance) | une métrique, par exemple la proportion d'e-mails bien classés |

## Idée 2 · IA ⊃ ML ⊃ Deep Learning, et la Data Science à côté

```html
<svg viewBox="0 0 360 170" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Trois ensembles emboîtés : l'intelligence artificielle contient le machine learning, qui contient le deep learning">
<g font-family="sans-serif" font-size="12" fill="currentColor" text-anchor="middle">
<ellipse cx="180" cy="88" rx="170" ry="78" fill="none" stroke="currentColor" stroke-width="1.5"/>
<ellipse cx="200" cy="100" rx="115" ry="55" fill="none" stroke="#D9824F" stroke-width="2"/>
<ellipse cx="220" cy="110" rx="58" ry="30" fill="#D9824F" fill-opacity=".18" stroke="#D9824F" stroke-width="2"/>
<text x="70" y="40" font-weight="700">IA</text><text x="140" y="70" font-weight="700" fill="#D9824F">Machine Learning</text><text x="220" y="114" font-weight="700">Deep Learning</text></g>
</svg>
```

- **IA** : le domaine général. Il regroupe le ML, mais aussi le raisonnement symbolique, la planification, la vision, le langage…
- **ML** : les méthodes qui **apprennent un modèle à partir de données**.
- **Deep Learning** : une famille du ML fondée sur des **réseaux de neurones à plusieurs couches**, qui apprennent des représentations de plus en plus abstraites. Il n'est pas défini par un nombre fixe de couches.
- **Data Science** : une démarche interdisciplinaire pour tirer de l'information des données (collecte, nettoyage, statistiques, visualisation, modélisation). Elle **utilise** souvent le ML, mais pas seulement.

> [!retenir] Le ML est une approche de l'IA, mais l'IA ne se limite pas au ML. Ces domaines sont liés, pas synonymes.

## Idée 3 · Observations, caractéristiques, cible

On range les données dans une matrice $X$ de taille $n \times p$ et, en supervisé, un vecteur cible $y$ :

- $n$ = nombre d'**observations** (lignes) ;
- $p$ = nombre de **caractéristiques** ou *features* (colonnes) ;
- $x_{ij}$ = valeur de la caractéristique $j$ pour l'observation $i$ ;
- $y_i$ = valeur réelle de la cible pour l'observation $i$, et $\hat y_i$ = valeur **prédite**.

```grille Exemple du prof : 4 maisons, 3 features (X : m², chambres, km) et la cible prix (y, en milliers de MAD)
#cols: m² | Ch. | km | Prix y
#rows: M1 | M2 | M3 | M4
80 2 3.2 *720
120 3 2.1 *1050
65 2 5.4 *580
150 4 1.8 *1350
```

Ici $n = 4$ et $p = 3$ : $X \in \mathbb{R}^{4 \times 3}$ et $y$ contient 4 valeurs. L'erreur de prédiction sur une observation est $e_i = y_i - \hat y_i$.

Le modèle s'écrit $\hat y = f_\theta(x)$ : $f$ est la forme du modèle, $\theta$ ses **paramètres appris** à partir des données.

## Idée 4 · Les trois paradigmes

```flux Quelle information a-t-on pendant l'apprentissage ?
Données avec cible connue -> Supervisé (prédire y)
Données sans cible -> Non supervisé (découvrir une structure)
Interaction avec un environnement -> Renforcement (apprendre une politique)
```

| Paradigme | Données | But | Exemples |
|---|---|---|---|
| Supervisé | $(X, y)$ étiquetées | prédire $y$ | classification, régression |
| Non supervisé | $X$ seul | trouver une structure | clustering (K-Means, CAH), réduction de dimension (PCA) |
| Renforcement | états, actions, récompenses | maximiser la récompense **cumulée** | jeux, robotique |

En renforcement : un **agent** observe un **état**, choisit une **action**, reçoit une **récompense** et un nouvel état. Sa **politique** est la règle qui dit quelle action prendre dans chaque état.

> [!retenir] **Classification ou régression ?** Regarde la cible. Une **catégorie** (spam / non-spam, attaque / normale, type de malware) → classification. Une **valeur numérique** (prix, température, durée) → régression.

## Idée 5 · Apprendre n'est pas mémoriser

Un modèle peut être excellent sur ses données d'entraînement et mauvais sur de nouvelles données : c'est le **surapprentissage** (*overfitting*).

- **Apprentissage** : ajuster le modèle aux données disponibles.
- **Généralisation** : bien fonctionner sur des données **jamais vues**.

D'où la séparation **entraînement / test** : on apprend sur l'un, on évalue sur l'autre. Le jeu de test ne doit servir **ni** à choisir le modèle, **ni** à régler ses hyperparamètres.

```python nontest
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)
model = LogisticRegression()
model.fit(X_train, y_train)      # apprendre les paramètres
y_pred = model.predict(X_test)   # prédire sur des données inédites
```

> [!prof] Dans ce module, **scikit-learn** est la bibliothèque principale. Presque tous ses modèles partagent la même interface : `fit()` apprend, `predict()` prédit.

> [!piege] Choisir l'algorithme en premier. Le prof le répète : un projet ML commence par **comprendre le problème et les données**, pas par le choix d'un algorithme.

## Niveau examen · les distinctions qui piègent

Au QCM, les questions de définitions ne se ratent pas par ignorance, mais parce qu'un mot de l'énoncé change la réponse. Voici les cas limites à savoir trancher en quelques secondes.

| Énoncé | Type de problème | Le mot qui décide |
|---|---|---|
| prédire le prix d'un appartement en kDH | régression supervisée | un **nombre** continu |
| prédire si un client va résilier | classification binaire | deux **classes** |
| prédire la note de 1 à 5 étoiles d'un avis | classification multiclasse (souvent) | une valeur entre deux n'a pas de sens |
| regrouper des clients sans étiquette | clustering (non supervisé) | **pas de cible** |
| repérer des connexions anormales sans exemples d'attaques | détection d'anomalies (non supervisé) | pas d'étiquettes « attaque » |
| un robot apprend à marcher en tombant | apprentissage par renforcement | **récompense** après une **action** |
| réduire 50 colonnes à 2 pour les dessiner | réduction de dimension (non supervisé) | pas de cible, on transforme X |

> [!piege] « Les données sont des nombres » ne veut pas dire régression. Le type de problème se lit sur la **cible y**, jamais sur les caractéristiques X.

### Mitchell : identifier E, T et P dans un énoncé

Pour un filtre anti-spam : **T** = classer chaque e-mail en spam ou non ; **P** = le pourcentage d'e-mails bien classés (ou le rappel sur les spams) ; **E** = la base d'e-mails déjà étiquetés par les utilisateurs.

```etapes Retrouver E, T, P dans n'importe quel énoncé
T, la tâche :: Le verbe de l'énoncé : classer, prédire, regrouper, jouer.
P, la performance :: Le chiffre qu'on veut voir monter : accuracy, erreur, score, gain.
E, l'expérience :: Les données ou les essais dont le programme se sert pour progresser.
Vérifier :: Phrase complète : « plus il voit d'E, meilleur est P sur T ».
```

> [!astuce] Si une proposition de QCM met « les règles écrites par le programmeur » à la place de E, elle décrit la programmation classique, pas le Machine Learning : c'est le distracteur favori.

### Apprendre, ce n'est pas mémoriser

Un modèle qui récite parfaitement ses exemples d'entraînement mais se trompe sur des exemples nouveaux n'a rien appris d'utile : c'est le **surapprentissage**. Le but est la **généralisation**, mesurée sur des données que le modèle n'a jamais vues.

```python
import numpy as np
from sklearn.tree import DecisionTreeClassifier
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
X, y = make_classification(n_samples=300, n_features=10, flip_y=0.2, random_state=0)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=0)
arbre = DecisionTreeClassifier(random_state=0).fit(Xtr, ytr)
print(round(arbre.score(Xtr, ytr), 2), round(arbre.score(Xte, yte), 2))
```

```sortie
1.0 0.69
```

Score de 1 sur l'entraînement, nettement moins sur le test : l'arbre a appris par cœur, bruit compris (`flip_y=0.2` inverse au hasard 20 % des étiquettes).

> [!retenir] Le score sur les données d'entraînement **ne mesure pas** la qualité d'un modèle. Seul le score sur des données jamais vues (validation, test) mesure la généralisation.

## Ce qui tombe à l'examen

> [!prof] Le Pr Madani a annoncé un examen composé **d'au moins 90 % de QCM**. Ce chapitre fournit les questions « faciles » du sujet : une erreur ici coûte autant qu'une erreur sur un calcul d'entropie. Aucun sujet passé n'a encore été vu sur ToumaiLearn.

**Quasi sûr :** reconnaître le type de problème (classification, régression, non supervisé, renforcement) à partir d'un énoncé d'une ligne, la définition de Mitchell (E, T, P), et la place IA ⊃ ML ⊃ Deep Learning.

```etapes Reconnaître le type de problème en 5 secondes
Y a-t-il une cible y dans les données ? :: Non → non supervisé (clustering). Oui → supervisé.
La cible est-elle une catégorie ou un nombre ? :: Catégorie (spam / pas spam, attaque / normal) → classification. Nombre (prix en kDH) → régression.
Un agent agit-il et reçoit-il une récompense ? :: Oui → apprentissage par renforcement.
```

> [!astuce] **Le piège du nombre qui est une catégorie :** une note de 1 à 5 étoiles ou un code postal sont des nombres, mais on les traite souvent en **classification** (on ne calcule pas une moyenne de codes postaux). Demande-toi : « une valeur entre deux a-t-elle un sens ? » Si non, c'est une catégorie.

> [!retenir] **Mitchell en une ligne :** un programme apprend de l'**E**xpérience pour une **T**âche, mesurée par une **P**erformance, si P sur T s'améliore avec E. Moyen mnémotechnique : **E**lle **T**ravaille, donc **P**rogresse.

## S'exercer

```exercice La mini-activité du prof
? Problème 1 : prédire le prix d'une maison à partir de sa surface, du nombre de chambres et de sa localisation. Type de problème ? Cible ? Supervisé ou non ?
= Régression (le prix est un nombre). Cible : le prix. Features : surface, chambres, localisation. Supervisé, car on connaît le prix des maisons d'entraînement.

? Problème 2 : déterminer si une connexion réseau est normale ou une attaque.
= Classification binaire. Cible : la classe normale / attaque. Features : durée, paquets, octets, protocole… Supervisé.

? Problème 3 : regrouper les utilisateurs d'un réseau selon leurs comportements, sans catégories préalables.
= Non supervisé (clustering). Pas de cible. Les features décrivent le comportement de chaque utilisateur.
```

## Flashcards

```cartes
Définition du ML (Pr Madani) :: Domaine de l'IA : construire un modèle à partir de données pour prédire ou classer de nouvelles données.
Définition de Mitchell :: Un programme apprend d'une expérience E, pour une tâche T, selon une performance P, si P sur T s'améliore avec E.
IA, ML, DL :: IA ⊃ ML ⊃ Deep Learning. Le DL utilise des réseaux de neurones à plusieurs couches.
Feature et cible :: Feature = information en entrée (colonne de X). Cible y = ce qu'on veut prédire.
n et p :: n = nombre d'observations (lignes), p = nombre de caractéristiques (colonnes). X ∈ R^(n×p).
Classification ou régression :: Cible catégorielle → classification. Cible numérique → régression.
Renforcement :: Un agent choisit des actions selon des états et cherche à maximiser la récompense cumulée.
Généralisation :: Capacité à bien prédire sur des données jamais vues pendant l'apprentissage.
fit() et predict() :: fit apprend les paramètres sur le train ; predict applique le modèle appris à de nouvelles données.
```

## QCM du chapitre

```qcm
? Selon le cours, qu'est-ce qui n'est **pas** écrit à la main en Machine Learning ?
+ les paramètres du modèle
- le code de prétraitement des données
- l'algorithme d'apprentissage
= L'algorithme est bien programmé. Ce sont les paramètres, appris à partir des exemples, qui ne sont pas fixés à la main.


? Dans la définition de Mitchell, que désigne E ?
- l'erreur commise par le modèle
+ l'expérience : les données disponibles
- l'espérance de la performance
= E = expérience, T = tâche, P = mesure de performance.


? Quelle relation est correcte ?
- Deep Learning ⊃ ML ⊃ IA
- ML ⊃ IA ⊃ Deep Learning
+ IA ⊃ ML ⊃ Deep Learning
= Le Deep Learning est une famille du ML, qui est une branche de l'IA.


? Le Deep Learning se définit par :
+ des réseaux de neurones à plusieurs couches
- un apprentissage sans données d'entraînement
- un réseau d'au moins 10 couches de neurones
= Le prof précise qu'aucun nombre fixe de couches ne définit le « deep ».


? Une matrice de données $X \in \mathbb{R}^{300 \times 5}$ contient :
- 1 500 observations
+ 300 observations et 5 caractéristiques
- 5 observations et 300 caractéristiques
= $n$ lignes = observations, $p$ colonnes = caractéristiques.


? Prédire la durée d'une connexion réseau (en secondes) est un problème de :
- clustering
- classification
+ régression
= La cible est une valeur numérique.


? Déterminer le type de malware (ransomware, trojan, ver) est un problème de :
+ classification multiclasse
- régression
- renforcement
= La cible est une catégorie parmi plus de deux.


? Regrouper des clients sans catégories connues relève de :
- l'apprentissage supervisé
+ l'apprentissage non supervisé
- l'apprentissage par renforcement
= Pas de cible : on cherche une structure (des groupes) dans les données.


? En apprentissage par renforcement, l'agent cherche à maximiser :
- la précision sur un jeu de test
- le nombre d'états visités
+ la récompense cumulée au cours du temps
= La politique apprise doit maximiser la somme des récompenses obtenues.


? Un modèle excellent sur l'entraînement mais mauvais sur de nouvelles données :
+ surapprend
- généralise bien
- sous-apprend
= C'est le surapprentissage (overfitting) : il a mémorisé au lieu d'apprendre une règle générale.


? À quoi sert le jeu de test ?
- entraîner le modèle et ajuster ses poids
+ évaluer le modèle final sur du neuf
- choisir les meilleurs hyperparamètres
= Il doit rester indépendant : ni entraînement, ni sélection du modèle.


? Par quoi commence un projet de Machine Learning, selon le prof ?
- le réglage des hyperparamètres
- le choix de l'algorithme
+ la compréhension du problème et des données
= Il faut d'abord savoir ce que le modèle doit prédire, avec quelles données, et comment mesurer la qualité.


? En scikit-learn, la méthode qui apprend les paramètres est :
+ `fit()`
- `predict()`
- `score()`
= `fit()` entraîne ; `predict()` applique le modèle appris.

? Un modèle doit prédire la consommation électrique (en kWh) d'un bâtiment à partir de la température. De quel type de problème s'agit-il ?
- Classification supervisée
- Clustering
+ Régression supervisée
- Apprentissage par renforcement
= La cible est un nombre continu et les données contiennent cette cible : régression supervisée.

? On veut regrouper des étudiants selon leurs notes, sans aucune étiquette de groupe. Quel paradigme ?
- Apprentissage supervisé
- Apprentissage par renforcement
- Programmation classique par règles
+ Apprentissage non supervisé
= Aucune cible n'est fournie : on cherche une structure dans X seul.

? Un programme de jeu d'échecs améliore sa stratégie en jouant contre lui-même et reçoit +1 en cas de victoire. Quel paradigme ?
- Apprentissage supervisé
- Clustering
- Régression
+ Apprentissage par renforcement
= Un agent agit, reçoit une récompense et ajuste sa stratégie : c'est la définition du renforcement.

? Dans un filtre anti-spam vu selon Mitchell, que représente E ?
- Le pourcentage d'e-mails bien classés
- Le fait de classer chaque e-mail
+ Les e-mails déjà étiquetés spam ou non spam
- Les règles écrites par le programmeur
= E est l'expérience : les données dont le programme apprend. Le pourcentage est P, la classification est T.

? Pour prédire la note d'un avis de 1 à 5 étoiles, on choisit souvent :
- Une régression, car la note est un nombre
+ Une classification multiclasse, car une valeur entre deux n'a pas de sens
- Un clustering, car il y a 5 groupes
- Un apprentissage par renforcement, car l'avis est une récompense
= Le type de problème dépend de la cible : 3,7 étoiles ne correspond à aucun avis réel. Une régression reste possible, mais la lecture habituelle est la classification.

? Qu'est-ce qui distingue le Machine Learning de la programmation classique ?
- Le Machine Learning n'utilise pas d'ordinateur classique
- La programmation classique ne traite pas de données
+ Les règles sont apprises à partir des données au lieu d'être écrites à la main
- Le Machine Learning donne un résultat exact garanti
= En programmation classique : données + règles → réponses. En ML : données + réponses → règles (le modèle).

? Quelle relation est correcte ?
- IA ⊂ Machine Learning ⊂ Deep Learning
- Machine Learning ⊂ Deep Learning ⊂ IA
+ Deep Learning ⊂ Machine Learning ⊂ IA
- Deep Learning et Machine Learning sont disjoints
= Le Deep Learning est une famille de méthodes de ML (réseaux de neurones profonds), le ML une branche de l'IA.

? Dans un tableau de données, une ligne représente :
- Une caractéristique
- La cible
+ Une observation (un exemple)
- Un modèle
= Lignes = observations, colonnes = caractéristiques (features), et une colonne particulière peut être la cible.

? Un arbre de décision obtient 1,00 sur ses données d'entraînement et 0,69 sur le test. Que conclure ?
- Le modèle est excellent, car il est parfait sur l'entraînement
- Il y a sous-apprentissage : le modèle est trop simple
+ Il y a surapprentissage : le modèle a mémorisé l'entraînement
- Le test est mal construit, il faut l'ignorer
= Un grand écart entre le score d'entraînement et celui du test est la signature du surapprentissage (variance élevée).

? Détecter des transactions bancaires anormales sans disposer d'exemples étiquetés de fraude relève :
- De la classification supervisée binaire
+ Du non supervisé (détection d'anomalies)
- De la régression
- Du renforcement
= Sans étiquettes « fraude », on ne peut pas faire de supervisé : on cherche les points qui s'écartent des autres.

? Dans la définition de Mitchell, quelle condition dit que le programme apprend ?
+ Sa performance P sur la tâche T s'améliore avec l'expérience E
- Il atteint une performance de 100 % sur T
- Il traite plus de données en moins de temps
- Il n'a plus besoin de données après l'entraînement
= Apprendre, c'est progresser avec l'expérience, pas être parfait.

? Quel élément d'un problème supervisé sert à vérifier les prédictions ?
- Les caractéristiques X
+ La cible y
- L'indice des lignes
- Le nombre de colonnes
= La cible est la réponse connue : on compare les prédictions à y pour mesurer l'erreur.
```

## Pour viser 18+

```exercice Pour viser 18+
? Un jeu de données compte 1 000 logements décrits par 8 caractéristiques, plus le prix. Combien de colonnes a la matrice $X$ ?
reponse: 8
= **8** : $X$ contient seulement les caractéristiques ($n \times p = 1\,000 \times 8$). Le prix est la cible $y$, à part. Mettre la cible dans $X$, c'est une fuite de données.
? On découpe ces 1 000 logements en 80 % d'entraînement et 20 % de test. Combien de logements le modèle ne voit-il jamais pendant l'entraînement ?
reponse: 200
= **200** : le jeu de test. C'est lui qui mesure la capacité à **généraliser**, la vraie question du ML.
```
