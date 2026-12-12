---
id: nutrition-croissance
titre: Nutrition, croissance et milieux de culture
seance: Physiologie bactérienne · Types trophiques, facteurs physiques
importance: 4
---

## Avant de commencer

Il faut savoir qu'une bactérie se divise en deux (scissiparité).

```exercice Vérifie ton prérequis
? Une bactérie se divise toutes les 20 min. Combien de bactéries après 1 h à partir d'une seule ?
= 3 divisions : 2³ = 8.
reponse: 8
```

## Comment aborder ce chapitre

> [!astuce] **Pense « source d'énergie + source de carbone ».** Photo ou chimio (énergie), auto ou hétéro (carbone) : les deux mots se combinent.

> [!piege] Croire que toutes les bactéries pathogènes sont mésophiles, ou que toutes les bactéries sont pathogènes. Les deux affirmations sont **fausses** : l'immense majorité des bactéries est inoffensive ou utile.

À la fin, tu sais classer une bactérie par son type trophique et lire une courbe de croissance.

## Idée 1 · Types trophiques

```grille Types trophiques
#cols: Type, Énergie, Carbone, Exemple
*Photoautotrophe, lumière, CO₂, cyanobactéries
*Photohétérotrophe, lumière, matière organique, bactéries pourpres non sulfureuses
*Chimioautotrophe, oxydation de minéraux, CO₂, bactéries nitrifiantes
*Chimiohétérotrophe, matière organique, matière organique, E. coli, pathogènes
```

## Idée 2 · La courbe de croissance

```html
<svg viewBox="0 0 320 130" role="img" aria-label="Courbe de croissance : latence, exponentielle, stationnaire, déclin" style="max-width:380px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M30 10v110h280"/><path d="M30 105h40C110 105 120 35 160 30h80c20 0 40 15 60 35" stroke="#D9824F"/></g>
<g fill="currentColor" font-size="10"><text x="32" y="98">latence</text><text x="92" y="70">exponentielle</text><text x="170" y="22">stationnaire</text><text x="260" y="50">déclin</text></g>
</svg>
```

## Idée 3 · Facteurs physico-chimiques

- **Température** : psychrophiles, mésophiles (20-45 °C, la plupart des pathogènes), thermophiles.
- **Oxygène** : aérobies stricts, anaérobies stricts, aéro-anaérobies facultatifs (E. coli), microaérophiles.
- **pH** : les bactéries modifient le pH de leur milieu (fermentations acides) ; leur pH intracellulaire reste proche de la neutralité, différent du pH extérieur.
- **Activité de l'eau (aw)** : elle **diminue** quand la pression osmotique augmente (sel, sucre) : c'est pourquoi on conserve avec du sel.

**Milieux de culture** : synthétiques (composition exacte connue) ou complexes (bouillon nutritif, extraits) ; ils doivent être stérilisés avant usage (sauf cas particuliers).

## Niveau examen · calculer une croissance sans se tromper

**1. Les trois formules.** En phase exponentielle, la population double à chaque génération :

- N = N₀ × 2 puissance n, avec n le nombre de générations ;
- n = (log N − log N₀) / log 2 ≈ (log N − log N₀) / 0,301 ;
- temps de génération G = t / n ; taux de croissance µ = ln 2 / G.

**Exemple 1.** N₀ = 10³ bactéries/mL, G = 20 min, après 4 h : n = 240/20 = 12 générations, N = 10³ × 2¹² = **4,1 × 10⁶ bactéries/mL**.

**Exemple 2.** On passe de 10⁴ à 10⁸ bactéries/mL en 4 h. n = 4 / 0,301 ≈ 13,3 générations, G = 240 / 13,3 ≈ **18 min**.

> [!astuce] Vérification express : 10 générations multiplient par environ 1000 (2¹⁰ = 1024). Un facteur 10⁴ demande donc un peu plus de 13 générations.

**2. Lire la courbe de croissance comme le correcteur.**

| Phase | Ce qui se passe | Piège |
|---|---|---|
| latence | adaptation, synthèse d'enzymes ; pas de division | elle disparaît si l'inoculum vient d'une culture en phase exponentielle dans le même milieu |
| exponentielle | divisions à vitesse constante, G minimal | seule phase où l'on calcule G |
| stationnaire | divisions = morts (épuisement, déchets toxiques) | la population ne meurt pas : elle ne croît plus |
| déclin | les morts dépassent les divisions | |

> [!piege] Une **diauxie** (deux phases exponentielles séparées par une latence) apparaît avec deux sucres, par exemple glucose puis lactose chez E. coli : la bactérie consomme d'abord le glucose, puis induit les enzymes du lactose.

**3. Classer selon la température, l'oxygène, le sel.**

| Critère | Groupes |
|---|---|
| température | psychrophiles (optimum vers 15 °C ou moins), **psychrotrophes** (mésophiles qui poussent au froid : Listeria), mésophiles (optimum 20 à 45 °C), thermophiles (au-delà de 45 °C) |
| oxygène | aérobies stricts, anaérobies stricts, aéro-anaérobies facultatifs, microaérophiles, anaérobies aérotolérants |
| sel | halophiles (ont besoin de sel), halotolérants (le supportent : Staphylococcus aureus) |

> [!retenir] Listeria monocytogenes pousse au réfrigérateur (vers 4 °C) : c'est la preuve que « tous les pathogènes sont mésophiles » est faux, et la raison du danger des fromages au lait cru et des charcuteries.

**4. Les milieux de culture.** Synthétique (composition chimique exacte), complexe (extraits, peptones), **sélectif** (empêche certaines bactéries de pousser : sels biliaires contre les Gram +), **différentiel** (révèle un caractère : fermentation du lactose avec un indicateur de pH). Un même milieu peut être les deux (gélose MacConkey).

```exercice Croissance
? N₀ = 10² bactéries/mL, temps de génération 30 min. Combien de générations en 5 h ?
reponse: 10
= n = 300 / 30 = 10 générations ; N = 10² × 2¹⁰ ≈ 1,0 × 10⁵ bactéries/mL.
```

```exercice Vrai ou faux · croissance
? Vrai ou faux : Tous les pathogènes humains sont mésophiles.
reponse: faux
= **Faux.** Listeria pousse au froid (psychrotrophe).

? Vrai ou faux : En phase stationnaire, le nombre de divisions égale le nombre de morts.
reponse: vrai
= **Vrai.** La population totale reste constante.

? Vrai ou faux : Le temps de génération se mesure en phase exponentielle.
reponse: vrai
= **Vrai.** C'est la seule phase où il est constant.

? Vrai ou faux : L'activité de l'eau augmente quand on ajoute du sel.
reponse: faux
= **Faux.** Elle diminue : l'eau est moins disponible.

? Vrai ou faux : Un milieu sélectif empêche la croissance de certaines bactéries.
reponse: vrai
= **Vrai.** Exemple : sels biliaires contre les Gram +.
```

## Ce qui tombe à l'examen

> [!prof] Examen 2020 : une affirmation sur le pH intérieur (fausse : il est régulé et reste différent du pH extérieur), la température des pathogènes (« tous mésophiles » : faux, Listeria pousse au froid) et les milieux de culture (stérilisés avant usage).

> [!retenir] L'activité de l'eau (aw) **baisse** quand la pression osmotique monte : le sel et le sucre conservent les aliments parce qu'ils privent les bactéries d'eau disponible.

> [!astuce] En phase exponentielle, N = N₀ × 2 puissance n, où n est le nombre de générations. Avec 2¹⁰ ≈ 1000, dix générations multiplient la population par environ mille.

> [!piege] Croire qu'une bactérie pathogène ne pousse qu'à 37 °C. Listeria monocytogenes se multiplie au réfrigérateur : c'est pour cela qu'elle est dangereuse dans les aliments conservés au froid.

## S'exercer

```exercice Vrai ou faux
? « L'activité de l'eau est proportionnelle à la pression osmotique ».
= Faux : elles varient en sens inverse.

? « Le bouillon nutritif est un milieu complexe ».
= Vrai : sa composition exacte n'est pas connue (extraits de viande, peptones).
```

## Flashcards

```cartes
Chimiohétérotrophe :: Énergie et carbone tirés de la matière organique.
Phase exponentielle :: Division à vitesse maximale et constante.
aw :: Activité de l'eau ; baisse quand la pression osmotique monte.
Aéro-anaérobie facultatif :: Vit avec ou sans O₂ (E. coli).
```

## QCM du chapitre

```qcm
? E. coli est :
+ chimiohétérotrophe
- photoautotrophe
- chimioautotrophe
= Matière organique.

? Les cyanobactéries sont :
+ photoautotrophes
- chimiohétérotrophes
- parasites stricts
= Photosynthèse oxygénique.

? Toutes les bactéries sont pathogènes :
- vrai
+ faux
- vrai, sauf celles du sol
= La grande majorité est inoffensive ou utile : microbiote intestinal, cycles du sol, fermentations alimentaires.

? La phase de latence correspond à :
+ l'adaptation au milieu
- la mort des bactéries
- la division maximale
= Synthèse d'enzymes.

? Ajouter du sel à un aliment :
+ diminue l'activité de l'eau
- augmente l'activité de l'eau
- n'a aucun effet
= Conservation.

? Un milieu synthétique a :
+ une composition exactement connue
- des extraits de viande
- une composition inconnue
= Défini.

? Les bactéries peuvent modifier le pH de leur milieu :
+ vrai
- faux
- faux, le pH est fixé par le milieu de culture
= Les fermentations produisent des acides (lactique, acétique) qui font baisser le pH : c'est le principe du yaourt.

? Les mésophiles poussent idéalement vers :
+ 20 à 45 °C
- 80 °C
- 0 °C
= Température du corps humain incluse.

? Une bactérie microaérophile préfère :
+ une faible teneur en O₂
- l'absence totale d'O₂
- de l'O₂ pur
= Campylobacter.

? Les nitrifiantes sont :
+ chimioautotrophes
- photohétérotrophes
- chimiohétérotrophes
= Oxydation de NH₄⁺.

? N₀ = 10³, G = 20 min. Après 4 h, la population vaut environ
+ 4,1 × 10⁶
- 1,2 × 10⁴
- 10⁶
- 2,4 × 10⁵
= 12 générations : 2¹² = 4096.

? Une population passe de 10⁴ à 10⁸ en 4 h. Le temps de génération est d'environ
- 60 min
+ 18 min
- 4 min
- 40 min
= 13,3 générations en 240 min.

? Dix générations multiplient la population par environ
- 10
- 100
+ 1000
- 20
= 2¹⁰ = 1024.

? La diauxie s'observe avec
- une seule source de carbone
- un antibiotique
- une absence d'oxygène
+ deux sources de carbone successives
= Glucose puis lactose.

? Listeria monocytogenes est
+ psychrotrophe
- thermophile
- halophile stricte
- anaérobie stricte
= Elle pousse au réfrigérateur.

? Un milieu qui révèle la fermentation du lactose par un indicateur est
- synthétique
+ différentiel
- sélectif
- stérile
= Il montre un caractère.

? En phase de latence, les bactéries
- se divisent au maximum
- meurent en masse
+ s'adaptent sans se diviser
- sporulent toutes
= Synthèse d'enzymes.

? Staphylococcus aureus, qui supporte le sel, est
- halophile strict
- psychrophile
- anaérobie strict
+ halotolérant
= Il pousse sur milieu salé.

? Le taux de croissance µ se calcule par
+ ln 2 / G
- G / ln 2
- N / N₀
- log N − log N₀
= Inverse du temps de génération, à ln 2 près.
```

## Pour viser 18+

```exercice
? Un milieu contient 1000 bactéries en début de phase exponentielle. Le temps de génération est de 20 minutes. Combien y en a-t-il au bout de 2 heures ?
indice: 2 heures = 120 minutes, soit 6 générations.
reponse: 64000
= N = 1000 × 2⁶ = 64 000 bactéries. Ce calcul ne vaut qu'en phase exponentielle : en phase stationnaire, la population ne double plus.
? Une culture passe de 500 à 512 000 bactéries en phase exponentielle. Combien de générations se sont succédé ?
indice: 512 000 / 500 = 1024, et 1024 est une puissance de 2.
reponse: 10
= 512 000 / 500 = 1024 = 2¹⁰ : 10 générations. Si cela a pris 200 minutes, le temps de génération est de 20 minutes.
```
