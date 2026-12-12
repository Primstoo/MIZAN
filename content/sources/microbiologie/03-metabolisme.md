---
id: metabolisme
titre: Métabolisme énergétique bactérien
seance: Glycolyse, voie des pentoses, respiration, fermentation, O₂
importance: 5
---

## Avant de commencer

Il faut savoir que le glucose a 6 carbones et le pyruvate 3.

```exercice Vérifie ton prérequis
? Combien de pyruvates donne un glucose par la glycolyse ?
= Deux (6 C → 2 × 3 C).
reponse: 2
```

## Comment aborder ce chapitre

> [!astuce] **Pense « qui accepte les électrons à la fin ? ».** O₂ : respiration aérobie. Un autre minéral (NO₃⁻, SO₄²⁻) : respiration anaérobie. Une molécule organique : fermentation.

> [!piege] Classer comme aérobie stricte une bactérie sans catalase ni superoxyde dismutase. Sans ces enzymes, l'O₂ produit des espèces toxiques qu'elle ne peut pas détruire : c'est une **anaérobie stricte**.

À la fin, tu sais distinguer respiration et fermentation et relier les enzymes au type respiratoire.

## Idée 1 · Les voies cataboliques

```grille Voies
#cols: Voie, Bilan clé
*Glycolyse, glucose → 2 pyruvates (3 C) ; consomme 2 ATP puis en produit 4 (bilan net 2 ATP)
*Voie des pentoses, produit NADPH et pentoses ; à la fois anabolique et catabolique ; part du glucose-6-phosphate (et d'autres oses)
*Cycle de Krebs, oxyde l'acétyl-CoA, produit NADH et FADH₂
```

## Idée 2 · Respiration et fermentation

```etapes Classer un métabolisme
1. Respiration aérobie : glycolyse + Krebs + chaîne respiratoire, O₂ accepteur final.
2. Respiration anaérobie : chaîne respiratoire avec un autre accepteur (nitrate…). E. coli en est capable.
3. Fermentation : pas de chaîne respiratoire ; le pyruvate (ou dérivé) accepte les électrons ; peu d'ATP.
```

## Idée 3 · L'oxygène et ses dangers

L'O₂ produit des espèces toxiques (superoxyde, H₂O₂). La **superoxyde dismutase** et la **catalase** les détruisent.

```grille Enzymes et type respiratoire
#cols: Type, SOD, Catalase
*Aérobie strict, oui, oui
*Aéro-anaérobie facultatif, oui, oui (le plus souvent)
*Anaérobie strict, non, non
```

Les autotrophes fixent le CO₂ par **carboxylation** du ribulose-1,5-bisphosphate (cycle de Calvin), pas par décarboxylation.

## Niveau examen · trouver le type respiratoire à partir des indices

**1. Le tableau qui répond à la moitié des vrai/faux.**

| Type | Croissance en gélose profonde | SOD | Catalase | Exemple |
|---|---|---|---|---|
| aérobie strict | seulement en surface | oui | oui | Pseudomonas, Mycobacterium |
| anaérobie strict | seulement au fond | non | non | Clostridium |
| aéro-anaérobie facultatif | dans tout le tube, plus dense en haut | oui | oui (le plus souvent) | E. coli, Staphylococcus |
| anaérobie aérotolérant | dans tout le tube, uniformément | oui | non | Streptococcus, Lactobacillus |
| microaérophile | une bande juste sous la surface | oui (peu) | faible | Campylobacter |

> [!astuce] Test de la catalase en TP : une goutte d'eau oxygénée sur la colonie. Des bulles (O₂ libéré) = catalase positive. Staphylococcus est catalase +, Streptococcus est catalase − : c'est ainsi qu'on les distingue en premier.

**2. Respiration anaérobie ou fermentation ?** La question est : y a-t-il une **chaîne respiratoire** ?

| | Respiration aérobie | Respiration anaérobie | Fermentation |
|---|---|---|---|
| chaîne respiratoire | oui | oui | **non** |
| accepteur final | O₂ | minéral autre que O₂ : NO₃⁻, SO₄²⁻, CO₂ | molécule organique (pyruvate ou dérivé) |
| ATP | beaucoup (phosphorylation oxydative) | moins que l'aérobie | **2 ATP par glucose** (phosphorylation au niveau du substrat) |
| exemple | Pseudomonas | E. coli sur nitrate, Desulfovibrio sur sulfate | Lactobacillus, levures, E. coli sans accepteur |

> [!piege] « La respiration anaérobie est une fermentation » : faux. Une respiration anaérobie utilise une chaîne respiratoire ; une fermentation n'en a pas. E. coli sait faire les trois selon le milieu.

**3. Les fermentations à nommer.**

| Fermentation | Produits | Organismes |
|---|---|---|
| lactique homofermentaire | 2 lactates | Lactobacillus, Streptococcus (yaourt) |
| alcoolique | 2 éthanols + 2 CO₂ | levures (Saccharomyces) |
| acides mixtes | lactate, acétate, succinate, formiate, éthanol, CO₂, H₂ | E. coli (test du rouge de méthyle positif) |
| butanediol | 2,3-butanediol, CO₂ | Enterobacter (test de Voges-Proskauer positif) |

**4. Les chimiolithotrophes.** Ils tirent leur énergie de l'oxydation de minéraux : **Nitrosomonas** (NH₄⁺ → NO₂⁻), **Nitrobacter** (NO₂⁻ → NO₃⁻) : c'est la nitrification. Autotrophes, ils fixent le CO₂ par le cycle de Calvin, par **carboxylation du ribulose-1,5-bisphosphate** (Rubisco).

```exercice Vrai ou faux · métabolisme
? Vrai ou faux : Les anaérobies stricts possèdent la catalase.
reponse: faux
= **Faux.** Ils n'ont ni SOD ni catalase.

? Vrai ou faux : Une fermentation utilise une chaîne respiratoire.
reponse: faux
= **Faux.** C'est la respiration anaérobie qui en utilise une.

? Vrai ou faux : Le nitrate peut servir d'accepteur final en respiration anaérobie.
reponse: vrai
= **Vrai.** Exemple : E. coli, nitrate réductase.

? Vrai ou faux : Une fermentation produit 2 ATP par glucose.
reponse: vrai
= **Vrai.** Par phosphorylation au niveau du substrat, dans la glycolyse.

? Vrai ou faux : Streptococcus est catalase positive.
reponse: faux
= **Faux.** Catalase négative ; Staphylococcus est positive.
```

## Ce qui tombe à l'examen

> [!prof] C'est le chapitre le plus interrogé de l'examen 2020 : catalase des anaérobies (affirmations 1 et 8), voie des pentoses (2), pyruvate à 3 carbones (3), fixation du CO₂ (15), bilan de la glycolyse (23), respiration anaérobie d'E. coli (32).

```etapes Classer un type respiratoire à partir des enzymes
SOD et catalase présentes :: la bactérie supporte l'O₂ : aérobie stricte ou aéro-anaérobie facultative.
Ni SOD ni catalase :: l'O₂ la tue : anaérobie stricte.
Accepteur final :: O₂ = respiration aérobie ; nitrate ou sulfate = respiration anaérobie ; molécule organique = fermentation.
```

> [!retenir] Glycolyse : 2 ATP consommés, 4 produits, **bilan net 2 ATP** par glucose. Une fermentation s'arrête à ce bilan, d'où son faible rendement.

> [!piege] Confondre respiration anaérobie et fermentation. Les deux se passent sans O₂, mais la respiration anaérobie utilise une chaîne respiratoire avec un autre accepteur (nitrate), la fermentation n'en a pas.

## S'exercer

```exercice Vrai ou faux
? « Les bactéries anaérobies possèdent la catalase ».
= Faux pour les anaérobies stricts.

? « La glycolyse consomme et produit de l'ATP ».
= Vrai : 2 consommés, 4 produits.
```

## Flashcards

```cartes
Pyruvate :: Molécule à 3 carbones.
Fermentation :: Accepteur final organique, pas de chaîne respiratoire.
Sans SOD ni catalase :: Anaérobie stricte.
Fixation du CO₂ :: Carboxylation du ribulose-1,5-bisphosphate.
```

## QCM du chapitre

```qcm
? L'acide pyruvique a :
+ 3 carbones
- 4 carbones
- 6 carbones
= Moitié de glucose.

? L'accepteur final de la respiration aérobie :
+ O₂
- le pyruvate
- le nitrate
= Avec cycle de Krebs.

? E. coli peut faire une respiration anaérobie :
+ vrai
- faux
- faux, elle ne fait que fermenter sans O₂
= Sans O₂, E. coli utilise le nitrate comme accepteur final d'électrons : c'est une respiration anaérobie, pas une fermentation.

? La voie des pentoses est :
+ anabolique et catabolique
- anabolique, sans rôle catabolique
- catabolique, sans rôle anabolique
= Elle dégrade des oses (catabolisme) et fournit le NADPH et le ribose-5-phosphate des synthèses (anabolisme).

? Une bactérie sans SOD ni catalase est :
+ anaérobie stricte
- aérobie stricte
- photosynthétique
= Ne supporte pas l'O₂.

? Bilan net en ATP de la glycolyse :
+ 2
- 4
- 38
= 4 produits − 2 consommés.

? La fermentation produit :
+ peu d'ATP
- plus d'ATP que la respiration
- aucun produit
= Pas de chaîne respiratoire.

? Le CO₂ est fixé par :
+ carboxylation du ribulose bisphosphate
- décarboxylation du ribulose
- la glycolyse
= Rubisco.

? La catalase détruit :
+ H₂O₂
- le glucose
- l'ATP
= Eau oxygénée.

? Oxygéner l'eau élimine les bactéries aérobies :
- vrai
+ faux
- vrai, l'O₂ produit des radicaux qui les tuent
= Les aérobies ont la SOD et la catalase contre les dérivés toxiques de l'O₂. Ce sont les anaérobies stricts, sans ces enzymes, que l'oxygène élimine.

? Une bactérie qui pousse seulement au fond d'une gélose profonde est
+ anaérobie stricte
- aérobie stricte
- microaérophile
- aéro-anaérobie facultative
= L'O₂ lui est toxique.

? Des bulles au contact de l'eau oxygénée révèlent
- la superoxyde dismutase
+ la catalase
- la nitrate réductase
- la β-lactamase
= H₂O₂ → H₂O + O₂.

? Un anaérobie aérotolérant possède
- la catalase mais pas la SOD
- la catalase et la SOD
+ la SOD mais pas la catalase
- ni SOD ni catalase
= Exemple : Streptococcus.

? En respiration anaérobie, l'accepteur final peut être
- l'O₂
- le pyruvate
- l'acétaldéhyde
+ le nitrate
= Un minéral autre que l'O₂.

? La fermentation alcoolique des levures produit
+ éthanol et CO₂
- lactate seul
- acétate et H₂
- butanediol
= Saccharomyces.

? Le test de Voges-Proskauer positif signale
- la fermentation lactique
+ la fermentation butanediolique
- la respiration aérobie
- la nitrification
= Enterobacter.

? Nitrosomonas oxyde
- NO₂⁻ en NO₃⁻
- le glucose en lactate
+ NH₄⁺ en NO₂⁻
- H₂S en soufre
= Première étape de la nitrification.

? Les autotrophes fixent le CO₂ par
- décarboxylation du pyruvate
- la glycolyse
- la β-oxydation
+ carboxylation du ribulose-1,5-bisphosphate
= Cycle de Calvin.

? Dans une fermentation, l'ATP vient de
+ la phosphorylation au niveau du substrat
- la chaîne respiratoire
- la photosynthèse
- l'ATP synthase membranaire
= Pas de chaîne respiratoire.
```

## Pour viser 18+

```exercice
? Combien d'ATP la glycolyse produit-elle en bilan net, pour une molécule de glucose ?
indice: Elle en consomme 2 dans la phase de préparation et en produit 4 ensuite.
reponse: 2
= 4 produits − 2 consommés = 2 ATP nets (affirmation 23 de l'examen 2020). C'est tout le rendement d'une fermentation lactique.
```
