---
id: metabolisme-glucidique
titre: Bioénergétique et métabolisme glucidique
seance: Glycolyse, cycle de Krebs, phosphorylation oxydative, couplage
importance: 5
---

## Avant de commencer

Il faut savoir que NAD⁺ capte des électrons et devient NADH.

```exercice Vérifie ton prérequis
? NADH est-il la forme oxydée ou réduite ?
= Réduite : il porte des électrons qu'il donnera à la chaîne respiratoire.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « où, quoi, combien ».** Pour chaque voie : compartiment, entrée et sortie, ATP et coenzymes.

> [!piege] Placer la glycolyse dans la mitochondrie. Elle se déroule dans le **cytosol** ; Krebs et la chaîne respiratoire sont mitochondriaux.

À la fin, tu sais faire le bilan de l'oxydation complète du glucose et expliquer le couplage énergétique.

## Idée 1 · Les voies et leurs lieux

```grille Bilan
#cols: Voie, Lieu, Bilan
*Glycolyse, cytosol, glucose → 2 pyruvates + 2 ATP + 2 NADH
*Pyruvate déshydrogénase, matrice, 2 pyruvates → 2 acétyl-CoA + 2 CO₂ + 2 NADH
*Cycle de Krebs, matrice, 2 acétyl-CoA → 4 CO₂ + 6 NADH + 2 FADH₂ + 2 GTP
*Phosphorylation oxydative, membrane interne, NADH et FADH₂ → ATP (≈ 30-32 ATP au total)
```

## Idée 2 · Le couplage énergétique

```etapes Faire passer une réaction défavorable
1. Réaction A : ΔG > 0, impossible seule.
2. On la couple à une réaction B très favorable (souvent l'hydrolyse de l'ATP).
3. Il faut que ΔG(A) + ΔG(B) < 0.
4. Une enzyme spécifique réalise le couplage.
```

## Idée 3 · La photosynthèse

Phase claire (thylakoïdes) : la lumière produit ATP et NADPH, l'eau est oxydée et libère O₂. Cycle de Calvin (stroma) : le CO₂ est fixé en glucides. Elle produit la biomasse, régénère l'O₂ et consomme du CO₂. L'activité humaine augmente le CO₂ ; plus de végétation le diminue. Le trou de la couche d'ozone est dû surtout aux CFC, pas au CO₂.

## Niveau examen · compter l'ATP et juger un couplage

**1. Le bilan du glucose, ligne par ligne** (valeurs actuelles : 2,5 ATP par NADH, 1,5 par FADH₂).

| Étape | Produits par glucose | ATP |
|---|---|---|
| glycolyse | 2 ATP + 2 NADH | 2 + 2 × 2,5 = 7 |
| pyruvate déshydrogénase | 2 NADH | 5 |
| cycle de Krebs | 2 GTP + 6 NADH + 2 FADH₂ | 2 + 15 + 3 = 20 |
| **total** | | **32** |

> [!attention] Le NADH de la glycolyse est dans le cytosol. Selon la navette qui le fait entrer, il vaut 2,5 ATP (malate-aspartate, foie, cœur) ou 1,5 ATP (glycérol-3-phosphate, muscle squelettique). D'où les deux totaux **30 ou 32**. Les anciens livres donnent 36 ou 38 avec 3 et 2 ATP par NADH et FADH₂ : si le prof utilise ces valeurs, suis-le et précise-le.

**2. Où se passe quoi** (oui/non fréquent).

| Voie | Lieu |
|---|---|
| glycolyse, voie des pentoses, synthèse des acides gras | cytosol |
| pyruvate déshydrogénase, Krebs, β-oxydation | matrice mitochondriale |
| chaîne respiratoire, ATP synthase | membrane interne mitochondriale |
| néoglucogenèse | surtout cytosol, avec un début dans la mitochondrie (pyruvate → oxaloacétate) |
| cycle de Calvin | stroma du chloroplaste |

**3. Juger un couplage.** Exemple du cours : glucose + Pi → glucose-6-phosphate, ΔG°' = +13,8 kJ/mol (impossible seule). Couplée à ATP → ADP + Pi (−30,5 kJ/mol) : ΔG°' global = 13,8 − 30,5 = **−16,7 kJ/mol** : la réaction couplée a lieu (hexokinase).

```etapes Les trois conditions à écrire
1. La somme des ΔG est négative (pas positive, pas nulle).
2. Les deux réactions partagent un intermédiaire commun ou se font sur la même enzyme.
3. Une enzyme spécifique réalise le couplage.
```

> [!piege] « Le produit doit être indispensable à la cellule » n'est pas une condition du couplage : c'est une condition biologique, pas thermodynamique. Réponse **non** à l'examen 2020.

**4. La photosynthèse en oui/non.** Phase claire (thylakoïdes) : photolyse de l'eau, O₂ libéré, ATP et NADPH produits. Phase sombre ou cycle de Calvin (stroma) : la Rubisco fixe le CO₂ ; elle consomme ATP et NADPH. L'O₂ libéré vient de **l'eau**, pas du CO₂. La couche d'ozone est détruite surtout par les **CFC** ; le CO₂ est un gaz à effet de serre, ce qui est un autre problème.

```exercice Couplage
? Une réaction a ΔG°' = +20,0 kJ/mol. On la couple à l'hydrolyse de l'ATP (−30,5 kJ/mol). Quel est le ΔG°' global en kJ/mol ?
reponse: -10.5 ~0.1
= ΔG°' = 20,0 − 30,5 = −10,5 kJ/mol : négatif, le couplage fonctionne.
```

```exercice Oui ou non · bioénergétique
? Vrai ou faux : La glycolyse a lieu dans la mitochondrie.
reponse: faux
= **Faux.** Elle a lieu dans le cytosol.

? Vrai ou faux : Un couplage exige un ΔG global négatif.
reponse: vrai
= **Vrai.** Sinon la réaction couplée ne se fait pas.

? Vrai ou faux : L'oxygène libéré par la photosynthèse vient du CO₂.
reponse: faux
= **Faux.** Il vient de la photolyse de l'eau.

? Vrai ou faux : Le cycle de Krebs produit directement l'essentiel de l'ATP.
reponse: faux
= **Faux.** Il produit surtout NADH et FADH₂ ; l'ATP vient de la chaîne respiratoire.

? Vrai ou faux : La β-oxydation se fait dans la matrice mitochondriale.
reponse: vrai
= **Vrai.** Comme Krebs.
```

## Ce qui tombe à l'examen

> [!prof] Examen 2020 : la question 10 place la glycolyse (réponse : cytosol, pas mitochondrie), la question 12 porte sur les conditions du couplage énergétique et la question 15 sur la photosynthèse (6 phrases, dont le piège CO₂ et couche d'ozone).

> [!retenir] Couplage : **ΔG global < 0** et une **enzyme spécifique** qui réalise les deux réactions ensemble. « Un produit indispensable » n'est pas une condition.

> [!astuce] Pour un bilan, écris une ligne par compartiment : cytosol (glycolyse), matrice (pyruvate déshydrogénase, Krebs), membrane interne (chaîne respiratoire). La moitié des pièges oui/non jouent sur le lieu.

> [!piege] Le trou de la couche d'ozone est causé surtout par les CFC ; le CO₂ est un gaz à effet de serre. L'examen 2020 mélange les deux dans une même question.

## S'exercer

```exercice Application
? Couplage : faut-il ΔG global > 0 ?
= Non : il faut ΔG global < 0.

? Combien de CO₂ libère l'oxydation complète d'un glucose ?
= 6 (2 par la pyruvate déshydrogénase, 4 par le cycle de Krebs).
reponse: 6
```

## Flashcards

```cartes
Glycolyse :: Cytosol ; 2 ATP et 2 NADH nets par glucose.
Krebs :: Matrice ; 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ par acétyl-CoA.
Couplage :: ΔG global < 0, grâce à une réaction très favorable.
Ozone et CO₂ :: Le trou d'ozone vient surtout des CFC, pas du CO₂.
```

## QCM du chapitre

```qcm
? La glycolyse a lieu dans :
+ le cytosol
- la mitochondrie
- le noyau
= Pas d'O₂ nécessaire.

? Le cycle de Krebs a lieu dans :
+ la matrice mitochondriale
- le cytosol
- le réticulum
= Mitochondrie.

? La majorité de l'ATP vient de :
+ la phosphorylation oxydative
- la glycolyse
- le cycle de Calvin
= Chaîne respiratoire.

? Pour qu'un couplage marche :
+ ΔG global < 0
- ΔG global > 0
- ΔG global = 0
= Spontanéité.

? La photosynthèse libère l'O₂ à partir :
+ de l'eau
- du CO₂
- du glucose
= Photolyse.

? Le cycle de Calvin se déroule dans :
+ le stroma
- les thylakoïdes
- la mitochondrie
= Fixation du CO₂.

? L'acétyl-CoA vient du pyruvate par :
+ la pyruvate déshydrogénase
- la glycolyse
- la β-oxydation seulement
= Décarboxylation oxydative.

? Le trou de la couche d'ozone est surtout dû :
+ aux CFC
- au CO₂
- à la photosynthèse
= Chlorofluorocarbures.

? NADH donne ses électrons :
+ à la chaîne respiratoire
- au glucose
- à la glycolyse
= Complexe I.

? Plus de forêts :
+ diminue le CO₂ atmosphérique
- augmente le CO₂
- n'a aucun effet
= Puits de carbone.

? Avec 2,5 ATP par NADH et 1,5 par FADH₂, l'oxydation complète d'un glucose donne au plus
+ 32 ATP
- 38 ATP
- 2 ATP
- 106 ATP
= 30 avec la navette glycérol-3-phosphate.

? Le cycle de Krebs, pour un glucose, produit
- 2 NADH, 2 ATP
+ 6 NADH, 2 FADH₂, 2 GTP
- 10 NADH, 2 FADH₂
- 2 pyruvates
= Deux tours.

? Glucose + Pi → G6P (+13,8 kJ/mol) couplé à l'hydrolyse de l'ATP donne
- +44,3 kJ/mol
- −44,3 kJ/mol
+ −16,7 kJ/mol
- +16,7 kJ/mol
= 13,8 − 30,5.

? La chaîne respiratoire est située
- dans le cytosol, près du noyau
- dans la matrice, avec le cycle de Krebs
- dans le stroma du chloroplaste
+ dans la membrane interne mitochondriale
= Avec l'ATP synthase.

? La Rubisco catalyse
+ la fixation du CO₂
- la photolyse de l'eau
- la glycolyse
- la β-oxydation
= Cycle de Calvin.

? Le trou de la couche d'ozone est dû surtout
- au CO₂
+ aux CFC
- à l'O₂ de la photosynthèse
- au méthane des marais
= Chlorofluorocarbures.

? L'O₂ libéré par la photosynthèse provient
- du CO₂
- du glucose
+ de l'eau
- de l'ATP
= Photolyse.

? La navette glycérol-3-phosphate fait valoir un NADH cytosolique
- 2,5 ATP
- 3 ATP
- 0 ATP
+ 1,5 ATP
= Ses électrons entrent au niveau du FAD.

? Une condition non thermodynamique, donc non exigée, du couplage est
+ un produit indispensable à la cellule
- une somme des ΔG négative
- une enzyme spécifique
- un intermédiaire commun
= Question piège de 2020.
```

## Pour viser 18+

```exercice
? Glucose + Pi → glucose-6-phosphate a un ΔG°' de +13,8 kJ/mol. On la couple à l'hydrolyse de l'ATP (ΔG°' = −30,5 kJ/mol). Quel est le ΔG°' global, en kJ/mol ?
indice: Les ΔG°' des réactions couplées s'additionnent.
reponse: -16.7 ~0.1
= +13,8 − 30,5 = −16,7 kJ/mol : négatif, la réaction couplée (catalysée par l'hexokinase) devient possible. C'est l'exemple type de la condition « ΔG global < 0 ».
```
