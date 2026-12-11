---
id: aciers-designation
titre: Alliages, aciers et fontes · classification et désignation
seance: Les aciers (parties 1 à 3)
importance: 5
---

## Avant de commencer

Il faut savoir lire un pourcentage : 0,45 % de carbone, c'est 0,45 g de carbone pour 100 g d'acier.

```exercice Vérifie ton prérequis
? Une pièce de 2 kg d'acier contient 0,45 % de carbone. Combien de grammes de carbone ?
reponse: 9
= 2 000 g × 0,45 / 100 = 9 g.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « carte d'identité ».** Une désignation d'acier se lit comme une carte d'identité : la première lettre dit la famille, les chiffres disent soit l'usage (S355 : Re), soit la composition (C45 : carbone).

> [!piege] Avec le préfixe **X**, on ne divise plus : X5CrNi18-10 a **18 %** de chrome et **10 %** de nickel. Diviser 18 par 4 est l'erreur classique (le prof la pose dans ses questions).

À la fin, tu sais définir un alliage, distinguer acier et fonte, classer un acier de quatre façons et décoder six désignations.

## Idée 1 · Alliage, acier, fonte

Un **alliage** combine un métal avec un ou plusieurs autres éléments (métaux ou non) pour améliorer ses propriétés. Deux types :

- **de substitution** : des atomes du métal de base sont **remplacés** par des atomes de taille voisine ;
- **d'insertion** : de petits atomes (le carbone dans le fer) se **glissent entre** les atomes du réseau.

```grille Acier ou fonte ? (teneur en carbone)
#cols: Teneur en C, Nom
< 2,1 %, *acier
> 2,1 %, !fonte
```

Une **nuance** est un acier défini par des exigences précises (composition, propriétés, emploi). Atouts des aciers : E ≈ 210 GPa, large gamme de résistances ; limites : ρ ≈ 7 850 kg/m³, corrosion des aciers ordinaires.

## Idée 2 · Quatre façons de classer un acier

**1. Composition chimique (EN 10020)** : non allié (C45, S235JR), allié (42CrMo4), inoxydable (au moins 10,5 % de chrome et au plus 1,2 % de carbone, ex. X5CrNi18-10).

**2. Teneur en éléments d'alliage** : faiblement allié (chaque élément < 5 %, ex. 42CrMo4) ou fortement allié (au moins un élément ≥ 5 %, ex. X120Mn12).

**3. Teneur en carbone**

| Teneur | Exemple | Propriétés | Usages |
|---|---|---|---|
| faible (< 0,25 %) | C15 | ductile, soudable | tôles, profilés, emboutissage |
| moyenne (0,25 à 0,60 %) | C45 | compromis résistance-ductilité | arbres, axes |
| forte (> 0,60 %) | C80 | dure, peu ductile | ressorts, lames, outils |

> [!retenir] Quand le carbone augmente : dureté et résistance **montent**, ductilité et soudabilité **baissent**.

**4. Domaine d'utilisation**

| Famille d'usage | Propriété recherchée | Nuance et application |
|---|---|---|
| Usage général | résistance, soudabilité | S235JR : charpentes |
| Construction mécanique | résistance, ténacité | 42CrMo4 : arbres, engrenages |
| Outillage | dureté, usure | X153CrMoV12 : matrices |
| Inoxydables | corrosion | X5CrNi18-10 : équipements exposés |
| Spéciaux | fatigue, contact | 100Cr6 : roulements |

## Idée 3 · Décoder une désignation

```etapes Les quatre règles de lecture
Lettre d'usage (S, P, L, E, D) :: Le nombre est une caractéristique mécanique. S355J2 : acier de construction, Re mini 355 MPa, J2 = 27 J (Charpy) à −20 °C.
Lettre C :: Acier non allié. Le nombre = 100 × % de carbone. C45 : 0,45 % de C.
Pas de lettre (faiblement allié) :: Premier nombre = 100 × % C. Les nombres après les symboles se divisent par un coefficient : 4 pour Cr, Co, Mn, Ni, Si, W ; 10 pour Al, Cu, Mo, Ti, V… 42CrMo4 : 0,42 % C et 4/4 = 1 % de Cr.
Préfixe X (fortement allié) :: Premier nombre = 100 × % C, puis les nombres se lisent **directement** en %. X5CrNi18-10 : 0,05 % C, 18 % Cr, 10 % Ni.
```

Autres exemples du cours : **100Cr6** = 1 % C et 6/4 = 1,5 % Cr (roulements) ; **10CrMo9-10** = 0,10 % C, 9/4 = 2,25 % Cr, 10/10 = 1 % Mo.

**Désignation numérique (EN 10027-2)** : 1.4301 désigne X5CrNi18-10. « 1 » = acier, « 43 » = groupe, « 01 » = numéro d'ordre. Ce n'est **pas** un pourcentage.

> [!attention] Le coefficient 10 du molybdène et la liste des coefficients viennent de la norme EN 10027-1 ; le cours donne les exemples, nous avons ajouté la liste pour que tu puisses décoder d'autres nuances.

## Ce qui tombe à l'examen

> [!prof] Le prof a donné un guide de révision et une feuille « Questions de cours » (2026-2027) : l'examen porte surtout sur des questions de cours (environ 80 %), et un peu d'exercices. Une définition juste et complète, avec un exemple, vaut tous les points ; une définition floue en vaut la moitié. Exercice type : décoder une désignation d'acier normalisée (S235, C45, 42CrMo4, X5CrNi18-10) et dire à quel usage il sert.

```etapes
Lettre S ou E :: acier de construction, le nombre donne la limite d'élasticité en MPa
Lettre C :: acier non allié, le nombre divisé par 100 donne le pourcentage de carbone
Sans lettre (faiblement allié) :: carbone divisé par 100, puis les éléments avec leur coefficient (4 pour Cr, Ni, Mn, Si)
Préfixe X (fortement allié) :: carbone divisé par 100, puis les pourcentages des éléments lus directement
```

> [!astuce] Dans 42CrMo4, le 4 se divise par 4 : il y a environ 1 % de chrome. Dans X5CrNi18-10, rien ne se divise : 18 % de chrome et 10 % de nickel, c'est l'inox des couverts.

> [!attention] Ce qui coûte des points : diviser les pourcentages après X, et oublier de diviser le carbone par 100.

## S'exercer

```exercice Décoder des désignations
? Teneur en chrome (en %) de l'acier 100Cr6 ?
reponse: 1.5
= 6 / 4 = 1,5 % de chrome (et 1 % de carbone).

? Teneur en nickel (en %) de X5CrNi18-10 ?
reponse: 10
= Préfixe X : lecture directe, 10 % de nickel.

? Teneur en carbone (en %) de l'acier C35 ?
reponse: 0.35
= 35 / 100 = 0,35 %.

? Que signifie 355 dans S355J2 ? Donne la valeur en MPa.
reponse: 355
= Limite d'élasticité minimale de 355 MPa (acier de construction).
```

## Flashcards

```cartes
Acier ou fonte :: Acier : C < 2,1 % ; fonte : C > 2,1 %.
Alliage d'insertion :: De petits atomes se placent entre les atomes du réseau (C dans Fe).
Alliage de substitution :: Des atomes de taille voisine remplacent ceux du métal de base.
Acier inoxydable :: Au moins 10,5 % de Cr et au plus 1,2 % de C.
C45 :: Acier non allié, 0,45 % de carbone.
42CrMo4 :: 0,42 % C, 1 % Cr, avec Mo : construction mécanique (arbres, engrenages).
X5CrNi18-10 :: 0,05 % C, 18 % Cr, 10 % Ni : inoxydable (n° 1.4301).
S355J2 :: Construction, Re mini 355 MPa, 27 J à −20 °C.
Effet du carbone :: Plus de C = plus dur et résistant, moins ductile et soudable.
```

## QCM du chapitre

```qcm
? La limite entre acier et fonte est d'environ…
- 0,6 % de carbone
+ 2,1 % de carbone
- 10,5 % de carbone
= Au-delà de 2,1 % de C, on parle de fonte.

? Dans l'acier, le carbone forme un alliage…
- de substitution
+ d'insertion
- intermétallique pur
= Les petits atomes de C se logent entre les atomes de fer.

? X5CrNi18-10 contient…
- 4,5 % de chrome
+ 18 % de chrome
- 1,8 % de chrome
= Avec X, lecture directe.

? 42CrMo4 contient environ…
+ 0,42 % de carbone et 1 % de chrome
- 42 % de carbone et 4 % de chrome
- 4,2 % de carbone et 4 % de chrome
= 42/100 et 4/4.

? Un acier inoxydable contient au moins…
- 5 % de nickel
+ 10,5 % de chrome
- 2,1 % de carbone
= C'est le chrome qui protège de la corrosion.

? S235JR est un acier…
+ de construction (charpentes)
- d'outillage
- pour roulements
= S = construction, Re mini 235 MPa.

? Quand la teneur en carbone augmente, la soudabilité…
- augmente
+ diminue
- ne change pas
= Les aciers à faible carbone sont les plus soudables.

? 1.4301 est…
- un pourcentage de carbone
+ le numéro de nuance de X5CrNi18-10
- une dureté Brinell
= Désignation numérique EN 10027-2.

? Un acier faiblement allié a…
+ chaque élément d'alliage sous 5 %
- au moins un élément au-dessus de 5 %
- moins de 0,25 % de carbone
= Fortement allié dès qu'un élément atteint 5 %.

? Pour des ressorts et des lames, on choisit un acier…
- à faible carbone (C15)
- à carbone moyen (C45)
+ à fort carbone (C80)
= Dureté et résistance à l'usure après traitement.

? Dans 10CrMo9-10, la teneur en molybdène est…
- 10 %
+ 1 %
- 2,5 %
= Coefficient 10 pour Mo : 10/10 = 1 %.
```
