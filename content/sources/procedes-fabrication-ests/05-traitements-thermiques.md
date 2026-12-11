---
id: traitements-thermiques
titre: Traitements thermiques · trempe, revenu, recuit, normalisation
seance: Les aciers (parties 4 à 6)
importance: 5
---

## Avant de commencer

Il faut savoir ce que sont la dureté et la ténacité (chapitre 2).

```exercice Vérifie ton prérequis
? Un outil très dur casse net quand il tombe. Quelle propriété est trop faible ?
= La **ténacité**. Tout ce chapitre tourne autour du compromis dureté-ténacité.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « courbe température-temps ».** Chaque traitement se dessine en trois segments : chauffage, maintien, refroidissement. Ce qui change, c'est la température atteinte et la **vitesse** du refroidissement.

> [!piege] Croire que la trempe, c'est « chauffer ». La trempe, c'est le **refroidissement rapide** après chauffage. Et elle rend l'acier dur **mais fragile** : d'où le revenu juste après.

À la fin, tu sais décrire les étapes de la trempe et du revenu, donner leurs effets sur les propriétés et choisir un traitement pour un besoin.

## Idée 1 · Quatre traitements essentiels

| Traitement | Principe simplifié | Objectif |
|---|---|---|
| Recuit | chauffage puis refroidissement lent (souvent dans le four) | adoucir, faciliter formage et usinage, enlever les contraintes |
| Normalisation | austénitisation puis refroidissement à l'air | structure plus fine et régulière |
| Trempe | austénitisation puis refroidissement rapide (eau, huile) | durcir |
| Revenu | réchauffage contrôlé sous Ac₁ après trempe | réduire la fragilité, ajuster le compromis |

## Idée 2 · La trempe en trois étapes

```html
<svg viewBox="0 0 320 160" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Cycle de trempe : montée en température, palier de maintien, chute brutale">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<path d="M35 145 V12 M35 145 H305" stroke="currentColor" stroke-width="2"/>
<text x="6" y="18">T</text><text x="290" y="158">temps</text>
<path d="M35 140 L110 45 H200 L215 140" stroke="#D9824F" stroke-width="3" fill="none"/>
<path d="M35 45 H300" stroke="currentColor" stroke-dasharray="4 4"/><text x="222" y="40">austénitisation</text>
<text x="50" y="95">a chauffage</text><text x="125" y="38">b maintien</text><text x="222" y="115" fill="#D9824F">c refroidissement rapide</text>
</g></svg>
```

```etapes Les étapes de la trempe (question de cours)
a · Chauffage (austénitisation) :: Porter l'acier à une température adaptée pour former l'austénite.
b · Maintien :: Rester assez longtemps à cette température pour que toute la pièce soit austénitisée.
c · Refroidissement rapide :: Refroidir vite dans un milieu adapté (eau, huile). L'austénite se transforme en martensite, très dure.
```

| Propriété | Effet de la trempe |
|---|---|
| Dureté | augmente ↑ |
| Résistance mécanique | augmente généralement ↑ |
| Ductilité | diminue ↓ |
| Ténacité | diminue généralement ↓ |

## Idée 3 · Le revenu corrige la trempe

Le revenu réchauffe l'acier trempé **en dessous de Ac₁** (pas de nouvelle austénitisation), le maintient, puis le refroidit souvent à l'air.

```flux Trempe puis revenu
Austénite -> trempe -> martensite très dure mais fragile -> revenu -> martensite revenue : meilleur compromis
```

| Propriété | Effet du revenu |
|---|---|
| Dureté | diminue un peu ↓ |
| Fragilité et contraintes internes | diminuent ↓ |
| Ductilité et ténacité | augmentent ↑ |

> [!retenir] Trempe = durcir. Revenu = rendre moins fragile en gardant une dureté utile. On les enchaîne presque toujours.

## Idée 4 · Recuit, écrouissage et choix d'un traitement

Le formage à froid **écrouit** le métal : il devient plus dur et plus résistant mais perd sa capacité à se déformer. Un **recuit intermédiaire** lui rend sa ductilité pour continuer le formage. Tous les recuits ne demandent pas d'austénitisation.

Méthode de choix du cours en cinq étapes : fonction → forme → fabrication → comparaison des nuances et états → validation (contrôles, coût).

> [!attention] Ac₁ vaut environ 727 °C pour les aciers au carbone (valeur classique du diagramme fer-carbone, non donnée dans les diapositives) ; elle varie selon la nuance.

## Ce qui tombe à l'examen

> [!prof] Le prof a donné un guide de révision et une feuille « Questions de cours » (2026-2027) : l'examen porte surtout sur des questions de cours (environ 80 %), et un peu d'exercices. Une définition juste et complète, avec un exemple, vaut tous les points ; une définition floue en vaut la moitié. Questions types : décrire les étapes de la trempe, puis dire à quoi servent le revenu, le recuit et la normalisation.

```etapes
Trempe :: chauffer au-dessus de la température d'austénitisation, maintenir, puis refroidir rapidement (eau, huile)
Effet de la trempe :: l'acier devient très dur mais fragile
Revenu :: réchauffer à température modérée après la trempe pour retrouver de la ténacité
Recuit et normalisation :: chauffer puis refroidir lentement pour adoucir ou homogénéiser
```

> [!astuce] Retiens le couple « trempe dure, revenu adoucit » : une trempe n'est presque jamais laissée seule, le revenu la suit.

> [!attention] Ce qui coûte des points : réduire la trempe au chauffage, et oublier le maintien en température.

## S'exercer

```exercice Exercices types
? Un cycle de trempe comporte 40 min de chauffage, 30 min de maintien et 2 min de refroidissement. Durée totale en minutes ?
reponse: 72
= 40 + 30 + 2 = 72 min. Remarque la brièveté du refroidissement : c'est elle qui fait la trempe.

? Pour un acier au carbone, Ac₁ ≈ 727 °C. On fait un revenu à 550 °C. De combien de degrés est-on sous Ac₁ ?
reponse: 177
= 727 − 550 = 177 °C : on reste bien sous Ac₁, donc pas de nouvelle austénitisation.

? Une tôle s'est durcie pendant un emboutissage profond et commence à fissurer. Quel traitement proposer avant la passe suivante ?
= Un **recuit** intermédiaire : il supprime l'écrouissage et rend la ductilité.
```

## Flashcards

```cartes
Trempe :: Austénitisation, maintien, refroidissement rapide → martensite dure.
Effets de la trempe :: Dureté et résistance ↑, ductilité et ténacité ↓.
Revenu :: Réchauffage sous Ac₁ après trempe pour réduire la fragilité.
Recuit :: Chauffage et refroidissement lent : adoucir, faciliter la mise en œuvre.
Normalisation :: Austénitisation puis refroidissement à l'air : structure fine et régulière.
Écrouissage :: Durcissement dû à la déformation à froid.
Martensite :: Structure très dure obtenue par refroidissement rapide de l'austénite.
```

## QCM du chapitre

```qcm
? La trempe consiste essentiellement en…
- un chauffage lent
+ un refroidissement rapide après austénitisation
- un maintien à température ambiante
= C'est la vitesse de refroidissement qui durcit.

? Après trempe, la ductilité…
- augmente
+ diminue
- ne change pas
= L'acier devient dur mais fragile.

? Le revenu se fait…
+ en dessous de Ac₁
- au-dessus de la température de fusion
- à la température d'austénitisation
= Pas de nouvelle austénitisation.

? Le but principal du revenu est de…
- durcir encore plus la martensite
+ réduire la fragilité due à la trempe
- fondre une fine couche de surface
= Meilleur compromis dureté-ténacité.

? La structure très dure obtenue par trempe s'appelle…
- austénite
+ martensite
- ferrite
= Elle se forme lors du refroidissement rapide.

? Un recuit complet se termine par…
+ un refroidissement lent dans le four
- une trempe rapide dans l'eau
- un réchauffage court à l'air libre
= Le recuit adoucit.

? La normalisation se refroidit…
- dans l'eau
+ à l'air
- dans le four fermé pendant des jours
= Structure fine et régulière.

? L'écrouissage d'une tôle formée à froid…
+ augmente sa dureté
- augmente sa ductilité
- n'a aucun effet
= La capacité de déformation restante diminue.

? Milieux de trempe cités par le cours :
- sable et plâtre
+ eau et huile
- air chaud et vapeur
= Milieux qui refroidissent assez vite.

? On enchaîne presque toujours…
- recuit puis trempe
+ trempe puis revenu
- revenu puis recuit
= Le revenu corrige la fragilité de la trempe.
```
