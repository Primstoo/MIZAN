---
id: kpi-tableaux-bord
titre: Indicateurs (KPI) et tableaux de bord · familles, choix, écarts
seance: « POWER BI » (dashboards, KPI, tableau fonction / indicateurs) · « Tableau de bord - remontée des comptes »
importance: 5
---

## Avant de commencer

Il faut savoir calculer un pourcentage : $\frac{\text{partie}}{\text{total}}\times100$.

```exercice Vérifie ton prérequis
? Une marge de 300 DH sur un chiffre d'affaires de 1 200 DH représente combien de % ?
reponse: 25
= $\frac{300}{1200}\times100$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tableau de bord de voiture ».** Le conducteur ne lit pas le moteur : il regarde la vitesse, l'essence, un voyant rouge. Un tableau de bord d'entreprise montre **peu** d'indicateurs, bien choisis, avec des alertes.

> [!piege] Mettre trop d'indicateurs. Un KPI doit être relié à un **objectif** et déclencher une **action** ; sinon c'est un simple chiffre.

À la fin, tu choisis des KPI pour une fonction de l'entreprise et tu calcules un écart.

## Idée 1 · Les KPI

Les indicateurs clés de performance (KPI) traduisent la stratégie en objectifs **mesurables**. Ils servent à : **mesurer l'avancement** (résultat contre objectif), **éclairer les décisions** (répartir les ressources), **aligner les équipes**.

| Famille | Exemples du cours |
|---|---|
| financiers | chiffre d'affaires, marge, rentabilité, trésorerie, fonds de roulement |
| commerciaux et marketing | coût d'acquisition client (CAC), taux de conversion, ROI |
| ressources humaines | turnover, absentéisme |
| qualité et RSE | taux de conformité, réclamations clients |

| Fonction | Préoccupation | KPI utiles |
|---|---|---|
| vente | meilleurs points de vente, périodes de remise | ventes par produit, client, équipe ; produits les plus vendus ; retours |
| marketing | effet des promotions | panier moyen avec et sans action marketing |
| finances | CA réalisé, trésorerie | CA par point de vente, cumulé par semaine ; coût des périmés |
| logistique | stock et livraisons | valeur du stock, ruptures, coûts d'entreposage |
| RH | performance des employés | articles vendus par employé |

## Idée 2 · Le tableau de bord

**Définition (document « remontée des comptes »)** : synthèse d'informations, de structure et de contenu stables pendant une période, utilisée régulièrement pour piloter une organisation.

Éléments visuels : graphiques (courbes, secteurs), **jauges**, **feux de circulation** (rouge = problème). Rafraîchissement périodique (par exemple toutes les heures).

```flux Objectifs du tableau de bord
collecter -> comparer prévisions et réalisations -> analyser les écarts et leurs causes -> mesurer les performances -> corriger
```

## Idée 3 · Calculer un écart

Écart = réalisation − prévision ; taux de réalisation = réalisation / prévision.

```python
prevu = {"Salé": 50000, "Rabat": 80000, "Kénitra": 30000}
realise = {"Salé": 56000, "Rabat": 72000, "Kénitra": 30000}
for ville in prevu:
    ecart = realise[ville] - prevu[ville]
    taux = realise[ville] / prevu[ville] * 100
    feu = "vert" if taux >= 100 else ("orange" if taux >= 90 else "rouge")
    print(f"{ville:8} écart {ecart:+6d} DH  réalisation {taux:5.1f} %  {feu}")
```

```sortie
Salé     écart  +6000 DH  réalisation 112.0 %  vert
Rabat    écart  -8000 DH  réalisation  90.0 %  orange
Kénitra  écart     +0 DH  réalisation 100.0 %  vert
```

> [!retenir] Un écart se lit toujours avec sa **cause** : prix, quantité ou coût. Le contrôleur de gestion l'analyse et propose une action corrective.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet du Pr Oubedda n'a été fourni : ce qui suit vient du cours. Attends-toi à un mélange de questions de cours (définitions, schéma d'architecture, opérations OLAP) et d'un petit cas d'entreprise où l'on choisit des KPI et calcule des écarts. Une définition précise et un schéma propre rapportent la majorité des points. Exercice probable : choisir des KPI pour une fonction de l'entreprise, puis calculer un écart entre prévision et réalisation.

```etapes
Objectif :: partir de l'objectif de la fonction (vendre, fidéliser, produire)
KPI :: un indicateur mesurable par objectif, avec sa formule
Écart :: réalisé moins prévu, en valeur puis en pourcentage du prévu
Interpréter :: favorable ou défavorable, et l'action à mener
```

> [!astuce] Pour un taux d'écart, divise toujours par la valeur prévue : $\frac{\text{réalisé} - \text{prévu}}{\text{prévu}}$. Écris la formule avant de remplacer, c'est déjà un point.

> [!attention] Ce qui coûte des points : un KPI sans objectif ni action associée, et un écart en pourcentage calculé sur la mauvaise base.

## S'exercer

```exercice Exercices types
? CA prévu 40 000 DH, réalisé 34 000 DH. Écart en DH ?
reponse: -6000
= $34\,000 - 40\,000$.

? Même cas : taux de réalisation en % ?
reponse: 85
= $34\,000 / 40\,000$.

? CA 200 000 DH, coût des ventes 150 000 DH. Taux de marge sur CA en % ?
reponse: 25
= $50\,000 / 200\,000$.

? 120 visiteurs, 18 achats. Taux de conversion en % ?
reponse: 15
= $18 / 120$.
```

## Flashcards

```cartes
KPI :: indicateur clé de performance relié à un objectif mesurable.
Tableau de bord :: synthèse stable et régulière d'indicateurs pour piloter.
Écart :: réalisation − prévision.
Feu rouge :: indicateur hors objectif, action nécessaire.
CAC :: coût d'acquisition d'un client.
Turnover :: taux de rotation du personnel (RH).
Panier moyen :: CA / nombre de commandes.
```

## QCM du chapitre

```qcm
? Le turnover est un indicateur…
- financier
+ des ressources humaines
- logistique
= Rotation du personnel.

? Un feu rouge sur un tableau de bord signifie…
+ un problème à traiter
- un objectif dépassé
- une donnée manquante
= Code couleur.

? Un KPI doit être…
+ relié à un objectif mesurable
- le plus nombreux possible
- secret
= Sinon ce n'est qu'un chiffre.

? Le panier moyen est suivi par…
- la logistique
+ le marketing
- les RH
= Effet des promotions.

? Écart = …
+ réalisation − prévision
- prévision × réalisation
- prévision / 2
= Positif si on dépasse.

? Les ruptures de stock sont un KPI…
+ logistique
- RH
- RSE
= Gestion des stocks.

? Le tableau de bord a un contenu…
+ stable pendant une période
- qui change à chaque consultation
- choisi au hasard
= Définition du cours.

? Le ROI mesure…
+ le retour sur investissement
- le nombre de clients
- la taille du stock
= Return On Investment.

? Un tableau de bord Power BI se met à jour grâce à…
+ un rafraîchissement périodique
- une saisie manuelle de chaque chiffre
- l'impression
= Toutes les heures, par exemple.

? Les jauges servent à…
+ situer une valeur par rapport à un objectif
- stocker les données de l'indicateur
- extraire les données des sources
= Élément visuel.
```
