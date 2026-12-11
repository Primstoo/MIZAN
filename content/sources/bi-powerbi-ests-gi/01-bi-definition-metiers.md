---
id: bi-definition
titre: L'informatique décisionnelle · définition, pyramide, applications, métiers
seance: « Business Intelligence - Introduction » (diapos 1 à 12) · « POWER BI » (avantages, objectifs)
importance: 4
---

## Avant de commencer

Il faut distinguer une **donnée** (« 35 ») d'une **information** (« il fait 35 °C, il fait chaud »).

```exercice Vérifie ton prérequis
? Combien de niveaux dans la chaîne « donnée → information → connaissance » ?
reponse: 3
= Vu aussi en architecture des ordinateurs.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « du tableau Excel à la décision ».** Une entreprise produit des milliers de lignes (ventes, stocks, salaires). La BI transforme ces lignes en quelques chiffres et graphiques qui aident un dirigeant à décider.

> [!piege] Confondre BI et simple stockage. Stocker n'est qu'un étage de la pyramide : la BI vise **la décision**.

À la fin, tu définis la BI, tu cites ses applications et ses quatre métiers.

## Idée 1 · Définition

L'informatique décisionnelle (ID), en anglais **Business Intelligence (BI)**, est l'informatique à l'usage des **décideurs**. Elle sert à mieux connaître l'entreprise pour définir et soutenir sa stratégie : gagner un avantage concurrentiel, améliorer la performance, réagir plus vite, augmenter la rentabilité.

> [!prof] Citation du CIGREF (2014) dans le cours : bien utilisée, la donnée devient information, puis, partagée, **connaissance** et **savoir** ; croisée avec d'autres sources, elle crée des services et de l'innovation.

## Idée 2 · La pyramide du BI

```html
<svg viewBox="0 0 260 170" style="width:100%;max-width:300px;display:block;margin:10px auto" role="img" aria-label="Pyramide du BI : collecte à la base, puis stockage, analyse, et décision au sommet">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<polygon points="130,10 250,160 10,160" fill="none" stroke="currentColor"/>
<line x1="98" y1="50" x2="162" y2="50" stroke="currentColor"/><line x1="66" y1="90" x2="194" y2="90" stroke="currentColor"/><line x1="38" y1="125" x2="222" y2="125" stroke="currentColor"/>
<text x="106" y="43" fill="#D9824F" font-weight="bold">Décision</text><text x="105" y="78">Analyse</text><text x="100" y="113">Stockage</text><text x="102" y="150">Collecte</text>
</g></svg>
```

## Idée 3 · Applications (rapport CIGREF 2009)

| Domaine | Exemple d'usage |
|---|---|
| finance | reportings financiers et budgétaires |
| vente | analyse des points de vente, rentabilité, impact des promotions |
| marketing | segmentation des clients, analyses de comportement |
| logistique | gestion des stocks, suivi des livraisons |
| ressources humaines | allocation des ressources, performance |

**Avantages cités** : décider plus vite grâce à la visualisation, repérer les tendances du marché, graphiques faciles à lire sans consultant, données dans le cloud consultables partout.

## Idée 4 · Les quatre métiers

| Métier | Rôle |
|---|---|
| Data Integrator | combine des sources hétérogènes (ETL) |
| Data Analyst | inspecte, nettoie, transforme, visualise : rend la donnée compréhensible |
| Data Scientist | statistiques avancées, algorithmes, démarche itérative sur données parfois non structurées |
| Data Steward | responsable des données d'un métier : exigences et contrôle qualité |

## Ce qui tombe à l'examen

> [!prof] Aucun sujet du Pr Oubedda n'a été fourni : ce qui suit vient du cours. Attends-toi à un mélange de questions de cours (définitions, schéma d'architecture, opérations OLAP) et d'un petit cas d'entreprise où l'on choisit des KPI et calcule des écarts. Une définition précise et un schéma propre rapportent la majorité des points. Question de cours probable : définir l'informatique décisionnelle et citer ses applications ou ses métiers.

```etapes
Définir :: la BI transforme des données en informations utiles à la décision
Pyramide :: données, information, connaissance, décision
Exemple :: un cas concret (ventes, ressources humaines, marketing)
Métiers :: un rôle par étape de la chaîne
```

> [!astuce] Une définition notée au maximum tient en trois éléments : des données de sources variées, leur transformation, et une décision au bout. Retiens la phrase, pas un paragraphe.

> [!attention] Ce qui coûte des points : réduire la BI au stockage, et réciter une liste de logiciels sans dire à quoi ils servent.

## S'exercer

```exercice Exercices types
? Combien d'étages a la pyramide du BI du cours ?
reponse: 4
= Collecte, stockage, analyse, décision.

? Combien de métiers du BI le cours présente-t-il ?
reponse: 4
= Integrator, Analyst, Scientist, Steward.

? Combien de domaines d'application cite le rapport CIGREF 2009 dans le cours ?
reponse: 5
= Finance, vente, marketing, logistique, RH.
```

## Flashcards

```cartes
BI (ID) :: informatique à l'usage des décideurs pour piloter l'entreprise.
Pyramide du BI :: collecte, stockage, analyse, décision.
Data Integrator :: intègre des sources hétérogènes (ETL).
Data Analyst :: nettoie, transforme, visualise les données.
Data Scientist :: modèles statistiques et algorithmes avancés.
Data Steward :: responsable de la qualité des données d'un métier.
```

## QCM du chapitre

```qcm
? La BI s'adresse d'abord…
+ aux décideurs
- aux techniciens réseau
- aux clients finaux
= Informatique décisionnelle.

? Le sommet de la pyramide du BI est…
- la collecte
- le stockage
+ la décision
= But final.

? Segmenter les clients relève de…
+ du marketing
- de la logistique
- de la finance
= Applications CIGREF.

? Le métier qui contrôle la qualité des données d'un métier est…
- Data Scientist
+ Data Steward
- Data Integrator
= Responsable des données.

? Combiner des fichiers Excel, une base Oracle et un service web relève…
+ du Data Integrator
- du Data Steward
- du dirigeant
= Intégration (ETL).

? « Rendre la donnée compréhensible » est le rôle…
- du Data Integrator
+ du Data Analyst
- du comptable
= Analyse et visualisation.

? Un avantage cité de la BI est…
+ une prise de décision accélérée par la visualisation
- la suppression des bases de données
- l'absence de données
= Avantages du cours.

? Le Data Scientist travaille aussi sur des données…
+ non structurées (texte…)
- chiffrées, rangées dans des tableaux
- papier, numérisées à la main
= Linguistique, sémantique.

? Suivre les livraisons relève de…
- RH
+ la logistique
- marketing
= Gestion des stocks et livraisons.

? Selon le CIGREF, une donnée partagée dans l'entreprise devient…
+ connaissance
- bruit
- doublon
= Puis savoir.
```
