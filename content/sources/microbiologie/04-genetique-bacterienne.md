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
