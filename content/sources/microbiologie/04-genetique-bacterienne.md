---
id: genetique-bacterienne
titre: Génétique bactérienne
seance: Transformation, conjugaison, transduction
importance: 5
---

## Avant de commencer

Il faut savoir qu'une bactérie a un chromosome circulaire et souvent des plasmides.

```exercice Vérifie ton prérequis
? Un plasmide est-il indispensable à la survie de la bactérie ?
= Non : il porte des gènes accessoires (résistance, facteur F).
```

## Comment aborder ce chapitre

> [!astuce] **Pense « trois façons de recevoir de l'ADN ».** Le ramasser (transformation), le recevoir par un pont (conjugaison), ou par un virus (transduction).

> [!piege] Mélanger les trois. La transduction n'utilise **ni pont ni ADN libre** : c'est un **bactériophage** qui transporte l'ADN.

À la fin, tu sais reconnaître chaque mode de transfert et les souches F⁺, F⁻ et Hfr.

## Idée 1 · Les trois modes de transfert

```grille Transferts horizontaux
#cols: Mode, Vecteur, Contact entre bactéries ?
*Transformation, ADN libre du milieu, non
*Conjugaison, pilus sexuel (pont), oui
*Transduction, bactériophage, non
```

## Idée 2 · Conjugaison et facteur F

```html
<svg viewBox="0 0 320 90" role="img" aria-label="Conjugaison : bactérie F+ reliée par un pilus à une bactérie F-" style="max-width:360px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="25" width="100" height="40" rx="20"/><rect x="200" y="25" width="100" height="40" rx="20"/><path d="M120 45h80" stroke="#D9824F" stroke-width="3"/><circle cx="60" cy="45" r="8" stroke="#D9824F"/></g>
<g fill="currentColor" font-size="10"><text x="55" y="80">F⁺</text><text x="240" y="80">F⁻</text><text x="135" y="38">pilus</text></g>
</svg>
```

```grille Souches
#cols: Souche, Facteur F, Transfert
*F⁺, plasmide F libre, transmet F (le receveur devient F⁺)
*F⁻, absent, receveur
*Hfr, F intégré au chromosome, transmet des gènes chromosomiques à haute fréquence
```

## Idée 3 · La transduction

Un phage, en s'assemblant, emporte par erreur un morceau d'ADN bactérien et l'injecte dans une autre bactérie. Généralisée (n'importe quel gène, phage lytique) ou spécialisée (gènes voisins du site d'intégration d'un prophage). Une bactérie qui porte un prophage est dite **lysogène**.

## Niveau examen · identifier le mode de transfert à partir d'une expérience

**1. Les deux expériences qui tranchent.**

```etapes Quel mode de transfert ?
On ajoute de la DNase au milieu :: si le transfert est bloqué, c'est une **transformation** (l'ADN libre est détruit) ; la conjugaison et la transduction sont protégées (ADN dans la bactérie ou dans la capside)
On sépare les deux souches par un filtre (tube en U de Davis) :: si le transfert disparaît, il fallait un contact : **conjugaison**
Le transfert passe le filtre et résiste à la DNase :: l'agent traverse le filtre et protège l'ADN : **transduction** (un phage)
```

> [!retenir] DNase = test de la transformation. Filtre = test de la conjugaison. Ce qui passe les deux = transduction. C'est une question de synthèse très rentable.

**2. Conjugaison : les croisements à connaître.**

| Croisement | Résultat |
|---|---|
| F⁺ × F⁻ | le receveur devient **F⁺** ; peu de gènes chromosomiques transférés |
| Hfr × F⁻ | gènes chromosomiques transférés dans un ordre fixe ; le receveur reste le plus souvent **F⁻** (le facteur F passe en dernier, transfert rarement complet) |
| F′ × F⁻ | le receveur reçoit F et le morceau de chromosome porté par F′ : il devient diploïde partiel |

> [!astuce] La **conjugaison interrompue** (on sépare les bactéries au mixeur à des temps croissants) donne l'ordre des gènes sur le chromosome, en minutes : un gène qui entre à 10 min est plus près de l'origine de transfert qu'un gène qui entre à 25 min.

**3. Cycle lytique et cycle lysogénique.**

| | Cycle lytique | Cycle lysogénique |
|---|---|---|
| devenir du génome du phage | répliqué tout de suite | intégré au chromosome : **prophage** |
| bactérie | lysée, libère des phages | survit, devient **lysogène** |
| type de phage | virulent ou tempéré | tempéré seulement (ex. λ) |
| transduction associée | généralisée | spécialisée |

**4. Mutations : elles précèdent la sélection.** L'expérience des répliques (Lederberg) montre que les mutants résistants existent **avant** le contact avec l'antibiotique : l'antibiotique ne crée pas la mutation, il sélectionne les mutants. C'est la base de la compréhension des résistances.

> [!piege] « L'antibiotique provoque l'apparition de bactéries résistantes » est faux au sens strict : il sélectionne des résistances apparues par mutation au hasard ou acquises par transfert (plasmides R).

```exercice Vrai ou faux · génétique bactérienne
? Vrai ou faux : La DNase bloque la transformation.
reponse: vrai
= **Vrai.** Elle détruit l'ADN libre.

? Vrai ou faux : La transduction nécessite un contact entre deux bactéries.
reponse: faux
= **Faux.** Le phage sert d'intermédiaire.

? Vrai ou faux : Après un croisement Hfr × F⁻, le receveur devient le plus souvent F⁺.
reponse: faux
= **Faux.** Le facteur F passe en dernier : il reste F⁻.

? Vrai ou faux : Une bactérie qui porte un prophage est lysogène.
reponse: vrai
= **Vrai.** Le génome du phage est intégré.

? Vrai ou faux : Les mutants résistants apparaissent avant le contact avec l'antibiotique.
reponse: vrai
= **Vrai.** Expérience des répliques de Lederberg.
```

## Ce qui tombe à l'examen

> [!prof] Examen 2020 : la transduction par un bactériophage (affirmation 9) et la souche Hfr (affirmation 11). Les affirmations testent toujours le même couple : quel vecteur, et y a-t-il contact entre les bactéries ?

> [!retenir] Trois modes, trois vecteurs : transformation = ADN **libre**, conjugaison = **pilus** (contact), transduction = **phage**. Seule la conjugaison demande un contact entre bactéries.

> [!astuce] Hfr veut dire « haute fréquence de recombinaison » : le facteur F intégré entraîne les gènes chromosomiques. Le transfert est rarement complet, si bien que le receveur reste le plus souvent F⁻.

> [!piege] Penser qu'un receveur de souche Hfr devient F⁺. C'est le croisement F⁺ × F⁻ qui donne un receveur F⁺ ; avec une Hfr, le facteur F passe en dernier et n'arrive presque jamais.

## S'exercer

```exercice Vrai ou faux
? « Une bactérie contenant le facteur F intégré à son chromosome est une souche Hfr ».
= Vrai.

? « La transduction est réalisée par un pont de conjugaison et de l'ADN libre ».
= Faux : par un bactériophage.
```

## Flashcards

```cartes
Transformation :: Absorption d'ADN libre du milieu.
Conjugaison :: Transfert par un pilus sexuel, contact nécessaire.
Transduction :: Transfert par un bactériophage.
Hfr :: Facteur F intégré au chromosome.
```

## QCM du chapitre

```qcm
? La transduction utilise :
+ un bactériophage
- un pilus
- de l'ADN libre
= Virus de bactérie.

? Une souche Hfr a le facteur F :
+ intégré au chromosome
- libre
- absent
= Haute fréquence de recombinaison.

? La conjugaison nécessite :
+ un contact entre bactéries
- un virus
- de l'ADN mort
= Pilus.

? Après conjugaison F⁺ × F⁻, le receveur devient :
+ F⁺
- Hfr
- lysogène
= Il reçoit le plasmide.

? Griffith a découvert :
+ la transformation
- la transduction
- la conjugaison
= Pneumocoques.

? Une bactérie lysogène porte :
+ un prophage
- un plasmide F
- une capsule
= Génome viral intégré.

? Le facteur F est :
+ un plasmide
- un ribosome
- une protéine de paroi
= Fertilité.

? Les transferts horizontaux favorisent la diffusion :
+ des résistances aux antibiotiques
- des ribosomes entre espèces
- des spores de résistance
= Les plasmides R, transmis par conjugaison, portent des gènes de résistance qui passent d'une bactérie à l'autre, même entre espèces.

? Transduction spécialisée :
+ gènes voisins du site d'intégration
- n'importe quel gène du chromosome
- aucun gène bactérien, juste l'ADN du phage
= Le prophage intégré emporte en s'excisant les gènes voisins de son site : la transduction généralisée, elle, peut transférer n'importe quel gène.

? La transformation nécessite :
+ une bactérie compétente
- un pilus
- un phage
= Capable d'absorber l'ADN.

? Un transfert bloqué par la DNase est
+ une transformation
- une conjugaison
- une transduction
- une mutation
= L'ADN libre est détruit.

? Un transfert qui disparaît quand un filtre sépare les souches est
- une transformation
+ une conjugaison
- une transduction
- une lysogénie
= Il faut un contact.

? Dans un croisement F⁺ × F⁻, le receveur devient
- Hfr
- F⁻
+ F⁺
- lysogène
= Il reçoit le plasmide F.

? La conjugaison interrompue permet
- de détruire les phages
- de mesurer le temps de génération
- de colorer les bactéries
+ d'ordonner les gènes sur le chromosome
= Temps d'entrée en minutes.

? Un prophage est
+ le génome d'un phage intégré au chromosome
- un phage libre dans le milieu
- un plasmide de résistance
- un pilus sexuel
= Cycle lysogénique.

? La transduction spécialisée est associée
- au cycle lytique
+ au cycle lysogénique
- à la transformation
- à la sporulation
= Gènes voisins du site d'intégration.

? L'expérience des répliques montre que les mutations
- sont provoquées par l'antibiotique
- n'existent pas chez les bactéries
+ précèdent la sélection
- sont toujours avantageuses
= Lederberg.

? Une souche F′ porte
- aucun facteur F, comme une F⁻
- un prophage intégré au chromosome
- un simple pilus commun d'adhésion
+ un facteur F avec un morceau de chromosome
= Elle crée des diploïdes partiels.

? Les plasmides R portent
+ des gènes de résistance aux antibiotiques
- les gènes du ribosome
- les gènes du peptidoglycane
- le génome d'un phage
= Transmissibles par conjugaison.
```

## Pour viser 18+

```exercice
? Expérience de conjugaison interrompue (pour aller plus loin) : une souche Hfr transfère le gène A au bout de 8 minutes et le gène B au bout de 20 minutes. Quelle est la distance entre A et B sur la carte, en minutes ?
indice: Les gènes entrent dans l'ordre où ils sont placés sur le chromosome, à vitesse constante.
reponse: 12
= 20 − 8 = 12 minutes. La carte génétique d'E. coli se mesure ainsi en minutes de transfert. Cette méthode n'est pas au polycopié : c'est un approfondissement.
? Quel mode de transfert reste possible si l'on ajoute une DNase qui détruit l'ADN libre du milieu et qu'on sépare les bactéries par un filtre que les phages traversent ? Écris T (transformation), C (conjugaison) ou D (transduction).
indice: La DNase détruit l'ADN libre, le filtre empêche le contact, mais l'ADN protégé dans une capside passe.
reponse: D
= La transformation est bloquée par la DNase, la conjugaison par l'absence de contact. La transduction passe : l'ADN est protégé dans la capside du phage. C'est le principe de l'expérience de Zinder et Lederberg.
```
