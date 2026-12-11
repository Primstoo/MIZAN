---
id: deformation-plastique
titre: Mise en forme par déformation plastique · forgeage, estampage, laminage, emboutissage
seance: Procédés de mise en forme par déformation plastique
importance: 5
---

## Avant de commencer

Il faut savoir ce qu'est la limite d'élasticité Re et la ductilité (chapitre 2).

```exercice Vérifie ton prérequis
? Pour qu'une barre garde la forme qu'on lui impose, faut-il rester sous Re ou dépasser Re ?
= **Dépasser Re** : sous Re, la barre reprend sa forme (élastique). Toute la mise en forme plastique se fait au-delà de la limite élastique.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « pâte à modeler ».** On ne retire rien, on pousse la matière ailleurs. Le volume se conserve : si l'épaisseur diminue, la longueur ou la largeur augmente.

> [!piege] Confondre **estampage** et **matriçage**. Même principe (lopin chaud entre deux matrices gravées), mais l'estampage concerne surtout les **aciers**, le matriçage les **non ferreux** (aluminium, cuivre, laiton, titane).

À la fin, tu sais classer les procédés, décrire les étapes de l'estampage, et définir laminage et emboutissage avec leurs applications.

## Idée 1 · Deux grandes catégories

Les métaux à former doivent avoir une **faible limite de résistance** et une **ductilité suffisante**. Chauffer améliore la ductilité et réduit la résistance : d'où le travail à chaud et à froid.

| Catégorie | Pièce de départ | Procédés |
|---|---|---|
| Déformation par compression (massive) | barres, billettes, lopins | laminage, forgeage, extrusion, tréfilage |
| Formage des tôles | plaques, bandes, bobines (surface/volume très grand) | emboutissage, pliage, découpage |

- **Laminage** : l'épaisseur est réduite entre deux cylindres tournant en sens inverse.
- **Forgeage** : la pièce est comprimée entre deux matrices.
- **Extrusion** : le métal solide est poussé à travers une filière dont il prend la section.
- **Tréfilage** : un fil est **tiré** à travers une filière pour réduire son diamètre.

> [!retenir] À chaud : grands changements de forme. À froid : meilleure précision, et l'**écrouissage** augmente la résistance de la pièce.

## Idée 2 · Le forgeage et ses trois variantes

Pour les aciers, on chauffe le lopin entre **950 et 1 250 °C**, puis on le comprime à la presse ou au marteau-pilon. Pièces typiques : vilebrequins, bielles, pièces de boîtes de vitesses.

| Variante | Matrices | Bavure |
|---|---|---|
| Forgeage libre | planes | écoulement latéral libre |
| Estampage / matriçage | à empreintes (gravures) | oui, à enlever |
| Forgeage sans bavure | empreinte fermée | non : volume du lopin très précis |

## Idée 3 · Les étapes de l'estampage (exemple : la bielle)

```etapes Estampage d'une bielle
1 · Chauffage :: Porter le lopin à la température de forgeage.
2 · Préformage :: Laminer, étirer ou rouler le lopin pour répartir la matière (section variable), puis cintrer si besoin.
3 · Ébauchage :: Approcher la forme finale dans l'empreinte d'ébauche.
4 · Finition :: Remplir l'empreinte de finition.
5 · Ébavurage :: Supprimer la bavure formée au plan de joint, à chaud ou à froid.
```

**Les outillages (matrices)** doivent avoir : résistance mécanique, dureté et résistance à l'usure, ténacité, résistance à la fatigue, tenue à chaud. Ils coûtent cher : l'estampage n'est rentable qu'en **grande série**.

**Machines** : presses hydrauliques (vitesse réglable, course importante, force constante, mais cadence faible), presses mécaniques (rapides, cadences élevées), presses à vis.

Applications : automobile, travaux publics, machinisme agricole, transmission ; le matriçage sert surtout l'**aéronautique**.

## Idée 4 · Le laminage

Procédé continu à forte productivité, à chaud ou à froid, pour la plupart des métaux ductiles.

| Produit de départ | Devient |
|---|---|
| Bloom | profilés (poutres, rails) |
| Brame | produits plats (tôles, plaques) |
| Billette | barres, tiges, produits longs |

Applications : tôles de carrosserie, poutrelles IPE/HEA, rails, ronds à béton, feuilles d'aluminium d'emballage. Atouts : productivité, bonne utilisation de la matière ; limites : équipements coûteux, peu flexible.

## Idée 5 · L'emboutissage

```html
<svg viewBox="0 0 320 150" style="width:100%;max-width:400px;display:block;margin:10px auto" role="img" aria-label="Emboutissage : le poinçon pousse le flan dans la matrice, le serre-flan tient le bord">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="125" y="10" width="70" height="70" fill="#D9824F" opacity="0.85"/><text x="135" y="45" fill="#fff">poinçon</text>
<rect x="40" y="62" width="75" height="14" fill="none" stroke="currentColor"/><rect x="205" y="62" width="75" height="14" fill="none" stroke="currentColor"/><text x="50" y="56">serre-flan</text>
<path d="M40 80 H118 V120 H202 V80 H280" stroke="currentColor" stroke-width="3" fill="none"/>
<path d="M40 85 H113 V140 M207 140 V85 H280" stroke="currentColor" stroke-width="1"/><text x="20" y="104">matrice</text><text x="140" y="138">flan déformé</text>
</g></svg>
```

L'emboutissage transforme une **tôle mince** (le flan) en **pièce creuse** non développable, sur une presse avec un **poinçon** (relief, forme l'intérieur), une **matrice** (creux, forme l'extérieur) et un **serre-flan** (empêche les plis).

- **À froid** : meilleure précision, pas d'oxyde, coûts réduits.
- **À chaud** : pièces plus profondes, mais cadence plus faible et précision moindre.

Applications : canettes et conserves, carrosseries, électroménager, lavabos et bacs de douche.

## Ce qui tombe à l'examen

> [!prof] Le prof a donné un guide de révision et une feuille « Questions de cours » (2026-2027) : l'examen porte surtout sur des questions de cours (environ 80 %), et un peu d'exercices. Une définition juste et complète, avec un exemple, vaut tous les points ; une définition floue en vaut la moitié. Questions types : décrire le forgeage, l'estampage, le laminage et l'emboutissage, et dire ce qui les distingue.

```etapes
Forgeage :: déformer un métal chaud par chocs ou pression
Estampage et matriçage :: lopin chaud entre deux matrices gravées, aciers d'un côté, non ferreux de l'autre
Laminage :: faire passer le métal entre des cylindres pour réduire son épaisseur
Emboutissage :: former une tôle mince en creux avec un poinçon et une matrice
```

> [!astuce] Pour chaque procédé, donne la matière de départ (lopin, lingot, tôle) et un produit fini. C'est ce qui montre au correcteur que tu as compris.

> [!attention] Ce qui coûte des points : confondre estampage et matriçage, et décrire l'emboutissage sans dire qu'il part d'une tôle mince.

## S'exercer

```exercice Exercices types
? Une plaque de 20 mm d'épaisseur est laminée à 15 mm. Réduction d'épaisseur en % ?
reponse: 25
= (20 − 15) / 20 × 100 = 25 %.

? Une brame de 1 m de long est laminée de 20 mm à 10 mm d'épaisseur, largeur inchangée. Nouvelle longueur en m ?
reponse: 2
= Le volume se conserve : épaisseur divisée par 2, longueur multipliée par 2.

? Quelle est la différence entre extrusion et tréfilage ?
= En extrusion, on **pousse** le métal à travers la filière ; en tréfilage, on **tire** le fil à travers la filière.
```

## Flashcards

```cartes
Laminage :: Réduire l'épaisseur entre deux cylindres tournant en sens inverse.
Forgeage :: Comprimer la pièce entre deux matrices (souvent à chaud, 950 à 1 250 °C pour l'acier).
Estampage :: Forgeage à chaud entre matrices gravées, surtout pour les aciers.
Matriçage :: Même principe pour les non ferreux (Al, Cu, laiton, Ti).
Étapes de l'estampage :: Chauffage, préformage, ébauchage, finition, ébavurage.
Emboutissage :: Transformer une tôle en pièce creuse avec poinçon, matrice et serre-flan.
Rôle du serre-flan :: Empêcher la tôle de plisser.
Brame :: Demi-produit pour les produits plats laminés (tôles).
```

## QCM du chapitre

```qcm
? Le laminage réduit l'épaisseur grâce à…
+ deux cylindres tournant en sens inverse
- un poinçon et une matrice
- une filière où l'on pousse le métal
= Compression entre les rouleaux.

? L'estampage concerne surtout…
+ les aciers
- les polymères
- les céramiques
= Le matriçage, lui, les non ferreux.

? Dans quel ordre se font les étapes de l'estampage ?
- ébauchage, chauffage, finition, préformage
+ chauffage, préformage, ébauchage, finition, ébavurage
- finition, ébauchage, chauffage, ébavurage
= On répartit la matière avant de remplir les empreintes.

? La bavure apparaît…
- au centre de la pièce
+ au plan de joint des matrices
- uniquement en forgeage libre
= Le surplus de métal s'échappe entre les matrices.

? Le serre-flan sert à…
- découper la tôle
+ éviter les plis de la tôle
- chauffer le flan
= Il maintient le pourtour du flan.

? Les brames servent à produire…
+ des tôles et des plaques
- des rails
- des fils
= Les blooms donnent les profilés, les billettes les barres.

? Le tréfilage consiste à…
- pousser une billette dans une filière
+ tirer un fil à travers une filière
- écraser une tôle
= Réduction du diamètre d'un fil.

? Forger à chaud plutôt qu'à froid permet…
+ de réduire les efforts nécessaires
- d'augmenter la limite élastique pendant le forgeage
- d'éviter tout chauffage
= Le métal chaud est plus ductile et moins résistant.

? L'emboutissage à chaud a pour limite…
- de ne pas faire de pièces profondes
+ une cadence et une précision plus faibles
- de ne marcher qu'avec le plastique
= Il permet en revanche des pièces profondes.

? L'avantage d'une presse hydraulique est…
+ une force constante et une course importante
- une cadence bien plus élevée que les autres
- la possibilité de travailler sans matrice
= Sa cadence est faible.

? Pourquoi l'estampage est-il réservé aux séries importantes ?
- il est très lent
+ les matrices sont chères à fabriquer
- il ne marche qu'avec l'acier inoxydable
= Le coût de l'outillage doit être amorti.
```
