---
id: acides-amines
titre: Métabolisme des acides aminés
seance: TD · Biosynthèse et dégradation des acides aminés
importance: 4
---

## Avant de commencer

Il faut reconnaître un α-cétoacide (C=O à la place du NH₂) et un acide aminé.

```exercice Vérifie ton prérequis
? Quel acide aminé correspond au pyruvate ?
= L'alanine.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « on échange le NH₂ ».** La transamination transfère le groupement aminé d'un acide aminé (souvent le glutamate) à un α-cétoacide.

> [!piege] Croire que l'ammoniac est éliminé tel quel chez l'humain. Il est toxique : le foie le convertit en **urée**.

À la fin, tu sais écrire une transamination et la réaction de la glutamate déshydrogénase.

## Idée 1 · Fixer l'ammoniac

Glutamate déshydrogénase : α-cétoglutarate + NH₄⁺ + NAD(P)H ⇄ glutamate + NAD(P)⁺ + H₂O. Réversible ; de fortes concentrations de NADPH et d'α-cétoglutarate poussent vers l'assimilation de l'ammoniac.

## Idée 2 · La transamination

```grille Familles d'acides aminés non indispensables (TD)
#cols: α-cétoacide, Acides aminés formés
*Pyruvate, alanine
*Oxaloacétate, aspartate, asparagine
*α-cétoglutarate, glutamate, glutamine, proline, arginine
*3-hydroxypyruvate, sérine
```

**Exemple.** Glutamate + pyruvate ⇄ α-cétoglutarate + alanine (alanine aminotransférase, coenzyme : phosphate de pyridoxal).

## Idée 3 · Dégradation et cycle de l'urée

```etapes Devenir d'un acide aminé dégradé
1. Transamination : le NH₂ passe sur l'α-cétoglutarate (glutamate).
2. Désamination oxydative du glutamate : NH₄⁺ libéré.
3. Cycle de l'urée (foie) : NH₄⁺ + CO₂ → urée, éliminée par les reins.
4. Le squelette carboné rejoint Krebs ou la néoglucogenèse.
```

## Niveau examen · suivre l'azote d'un acide aminé jusqu'à l'urée

**1. Les deux transaminases à connaître par cœur** (coenzyme : phosphate de pyridoxal, dérivé de la vitamine B6).

| Enzyme | Réaction | Intérêt |
|---|---|---|
| ALAT (alanine aminotransférase) | alanine + α-cétoglutarate ⇄ pyruvate + glutamate | marqueur du foie en analyse de sang |
| ASAT (aspartate aminotransférase) | aspartate + α-cétoglutarate ⇄ oxaloacétate + glutamate | foie et cœur |

> [!astuce] Une transamination échange toujours un **acide aminé** et un **α-cétoacide** : à gauche un acide aminé et un cétoacide, à droite l'autre cétoacide et l'autre acide aminé. Si ton équation a deux acides aminés du même côté, elle est fausse.

**2. Pourquoi tout passe par le glutamate.** Les transaminations rassemblent l'azote sur le glutamate ; la **glutamate déshydrogénase** est la seule à le libérer en NH₄⁺ (désamination oxydative), dans la mitochondrie du foie. Le couple transamination puis désamination s'appelle la **transdésamination**.

**3. Le cycle de l'urée en cinq étapes.**

```etapes Du NH₄⁺ à l'urée (foie)
1. Mitochondrie : NH₄⁺ + HCO₃⁻ + 2 ATP → carbamoyl-phosphate (carbamoyl-phosphate synthétase I, enzyme limitante)
2. Mitochondrie : carbamoyl-phosphate + ornithine → citrulline
3. Cytosol : citrulline + aspartate + ATP → argininosuccinate (ATP → AMP + PPi)
4. Cytosol : argininosuccinate → arginine + fumarate
5. Cytosol : arginine → urée + ornithine (arginase) ; l'ornithine retourne dans la mitochondrie
```

> [!retenir] Les deux azotes de l'urée viennent l'un du **NH₄⁺**, l'autre de l'**aspartate**. Coût : 3 ATP, mais 4 liaisons riches (l'un des ATP part en AMP). Le fumarate rejoint Krebs : c'est le lien entre cycle de l'urée et cycle de Krebs.

**4. Glucoformateurs et cétoformateurs.** Un acide aminé dont le squelette donne du pyruvate ou un intermédiaire de Krebs est **glucoformateur** ; s'il donne de l'acétyl-CoA ou de l'acétoacétate, il est **cétoformateur**. La **leucine** et la **lysine** sont strictement cétoformatrices ; la plupart des autres sont glucoformateurs.

**5. Les acides aminés indispensables** (l'organisme ne sait pas les fabriquer) : leucine, thréonine, lysine, tryptophane, phénylalanine, valine, méthionine, isoleucine (plus l'histidine chez l'enfant).

> [!astuce] Phrase mnémotechnique classique : « **Le Très Lyrique Tristan Fait Vachement Méditer Iseult** » : Leu, Thr, Lys, Trp, Phe, Val, Met, Ile.

**6. Le cycle glucose-alanine.** Le muscle à l'effort transamine le pyruvate en alanine, qui porte l'azote jusqu'au foie ; le foie reprend l'azote (urée) et refait du glucose avec le pyruvate. Le muscle se débarrasse ainsi de son azote sans libérer de NH₄⁺ toxique dans le sang.

```exercice Oui ou non · acides aminés
? Vrai ou faux : Le coenzyme des transaminases est le phosphate de pyridoxal.
reponse: vrai
= **Vrai.** Dérivé de la vitamine B6.

? Vrai ou faux : Le cycle de l'urée se déroule entièrement dans le cytosol.
reponse: faux
= **Faux.** Ses deux premières étapes sont mitochondriales.

? Vrai ou faux : Un des azotes de l'urée vient de l'aspartate.
reponse: vrai
= **Vrai.** L'autre vient du NH₄⁺ via le carbamoyl-phosphate.

? Vrai ou faux : La leucine est un acide aminé glucoformateur.
reponse: faux
= **Faux.** Elle est strictement cétoformatrice, comme la lysine.

? Vrai ou faux : L'alanine transporte l'azote du muscle vers le foie.
reponse: vrai
= **Vrai.** Cycle glucose-alanine.
```

## Ce qui tombe à l'examen

> [!prof] L'examen 2020 n'a pas de question sur les acides aminés. Le chapitre reste au programme : prépare les deux réactions qui se jugent facilement en oui/non, la transamination et le cycle de l'urée.

> [!retenir] Transamination : le groupement amine passe d'un acide aminé à un acide α-cétonique, avec le **phosphate de pyridoxal** (vitamine B6) comme coenzyme. Rien n'est libéré sous forme d'ammoniac.

> [!astuce] Une molécule d'urée évacue **deux** atomes d'azote : l'un vient de l'ammoniac (via le carbamyl-phosphate), l'autre de l'aspartate.

## S'exercer

```exercice TD
? Écris la transamination qui forme l'aspartate.
= Glutamate + oxaloacétate ⇄ α-cétoglutarate + aspartate.

? L'arginine est-elle indispensable ?
= Seulement pour les nouveau-nés et les enfants, selon le TD.
```

## Flashcards

```cartes
Transamination :: Transfert du NH₂ d'un acide aminé vers un α-cétoacide.
Glutamate déshydrogénase :: α-cétoglutarate + NH₄⁺ ⇄ glutamate, réversible.
Cycle de l'urée :: Dans le foie, élimine l'azote sous forme d'urée.
Coenzyme des aminotransférases :: Phosphate de pyridoxal (vitamine B6).
```

## QCM du chapitre

```qcm
? Le pyruvate donne par transamination :
+ l'alanine
- l'aspartate
- la sérine
= Famille du pyruvate.

? L'oxaloacétate donne :
+ l'aspartate
- l'alanine
- la proline
= Puis l'asparagine.

? Principal donneur de NH₂ :
+ le glutamate
- la glycine
- l'urée
= Transaminations.

? L'urée est fabriquée dans :
+ le foie
- le rein
- le muscle
= Éliminée par le rein.

? La glutamate déshydrogénase est :
+ réversible
- irréversible
- absente du foie
= Assimilation ou libération de NH₄⁺.

? Coenzyme des aminotransférases :
+ phosphate de pyridoxal
- NAD⁺ (dérivé de la vitamine B3)
- biotine (vitamine B8)
= Vitamine B6.

? L'ammoniac libre est :
+ toxique
- inoffensif
- une réserve
= Transformé en urée.

? Le squelette carboné d'un acide aminé peut :
+ rejoindre Krebs ou la néoglucogenèse
- être éliminé sous forme d'urée
- devenir de l'ADN directement
= Glucoformateurs, cétogènes.

? La sérine dérive :
+ du 3-hydroxypyruvate
- du pyruvate
- de l'α-cétoglutarate
= Tableau du TD.

? La transamination change :
+ le groupement aminé de place
- le nombre de carbones
- l'ADN
= Échange NH₂ / C=O.

? L'ALAT catalyse
+ alanine + α-cétoglutarate ⇄ pyruvate + glutamate
- aspartate + α-cétoglutarate ⇄ oxaloacétate + glutamate
- glutamate → α-cétoglutarate + NH₄⁺
- arginine → urée + ornithine
= Alanine aminotransférase.

? La seule enzyme qui libère l'azote du glutamate en NH₄⁺ est
- l'alanine aminotransférase
+ la glutamate déshydrogénase
- l'arginase du cycle de l'urée
- l'aspartate aminotransférase
= Désamination oxydative.

? L'enzyme limitante du cycle de l'urée est
- l'arginase
- l'ASAT
+ la carbamoyl-phosphate synthétase I
- la glutamine synthétase
= Première étape, mitochondriale.

? Le cycle de l'urée coûte
- 1 ATP et 1 liaison riche
- 10 ATP et 12 liaisons riches
- aucun ATP ni liaison riche
+ 3 ATP et 4 liaisons riches
= Un ATP part en AMP + PPi.

? Le fumarate produit par le cycle de l'urée rejoint
+ le cycle de Krebs
- la glycolyse
- la β-oxydation
- le cycle de Calvin
= Lien entre les deux cycles.

? L'urée est produite
- dans le rein
+ dans le foie
- dans le muscle
- dans l'intestin
= Puis éliminée par les reins.

? Un acide aminé strictement cétoformateur est
- l'alanine
- l'aspartate
+ la lysine
- la sérine
= Avec la leucine.

? Un acide aminé indispensable chez l'adulte est
- l'alanine
- le glutamate
- la sérine
+ le tryptophane
= Le Très Lyrique Tristan…

? La transdésamination associe
+ une transamination et une désamination oxydative
- deux transaminations
- une glycolyse et une transamination
- une β-oxydation et une désamination
= L'azote passe par le glutamate.
```

## Pour viser 18+

```exercice
? Combien d'atomes d'azote une molécule d'urée permet-elle d'éliminer ?
indice: Formule de l'urée : CO(NH₂)₂.
reponse: 2
= Deux groupements NH₂, donc 2 atomes d'azote : un apporté par le carbamyl-phosphate, l'autre par l'aspartate dans le cycle de l'urée.
```
