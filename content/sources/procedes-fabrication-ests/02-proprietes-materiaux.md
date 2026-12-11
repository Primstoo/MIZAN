---
id: proprietes-materiaux
titre: Propriétés des matériaux · mécaniques, physiques, chimiques, technologiques
seance: Propriétés des matériaux
importance: 5
---

## Avant de commencer

Il faut savoir qu'une contrainte est une force divisée par une surface, et que 1 MPa = 1 N/mm².

```exercice Vérifie ton prérequis
? Une barre de section 100 mm² supporte une force de 10 000 N. Quelle contrainte, en MPa ?
reponse: 100
= σ = F / S = 10 000 / 100 = 100 N/mm² = 100 MPa. C'est l'exemple du cours.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « deux questions ».** Le cours sépare : la pièce tient-elle **en service** (résistance, rigidité, fatigue) ? Et peut-on la **fabriquer** (coulabilité, formabilité, usinabilité, soudabilité) ? Chaque propriété répond à l'une des deux.

> [!piege] Un matériau dur n'est pas forcément tenace. Le verre est dur mais casse au moindre choc ; la ténacité, c'est résister à la propagation d'une fissure.

À la fin, tu sais lire une courbe de traction, définir chaque propriété en une phrase et relier une propriété à un procédé.

## Idée 1 · L'essai de traction

```html
<svg viewBox="0 0 320 190" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Courbe contrainte-déformation d'un métal ductile : droite élastique jusqu'à Re, montée jusqu'à Rm puis chute jusqu'à la rupture">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<path d="M40 170 V15 M40 170 H305" stroke="currentColor" stroke-width="2"/>
<text x="8" y="20">σ</text><text x="296" y="186">ε</text>
<path d="M40 170 L70 100 Q120 60 190 45 Q240 50 270 80" stroke="#D9824F" stroke-width="3" fill="none"/>
<circle cx="70" cy="100" r="4" fill="currentColor"/><text x="76" y="112">Re</text>
<circle cx="190" cy="45" r="4" fill="currentColor"/><text x="182" y="36">Rm</text>
<text x="272" y="78">rupture</text>
<text x="46" y="150">élastique</text><text x="120" y="130">plastique</text>
</g></svg>
```

Une éprouvette est tirée jusqu'à la rupture. On en tire quatre grandeurs :

| Grandeur | Sens |
|---|---|
| Re (limite d'élasticité) | début de la déformation permanente |
| Rm (résistance à la traction) | effort maximal divisé par la section initiale |
| A % (allongement à rupture) | ductilité : (Lu − L0) / L0 × 100 |
| E (module d'Young) | pente de la droite élastique : rigidité |

Exemple du cours pour un métal ductile : Re ≈ 200 MPa, Rm ≈ 500 MPa, A ≈ 40 %.

Trois comportements : **fragile** (verre, céramiques, rupture sans plasticité), **ductile** (métaux : élastique puis plastique), **élastomère** (caoutchouc : grande déformation réversible, non proportionnelle).

## Idée 2 · Les propriétés mécaniques en une phrase

| Propriété | Définition |
|---|---|
| Résistance | supporter des contraintes sans rupture |
| Élasticité | se déformer puis reprendre sa forme quand l'effort cesse |
| Rigidité | résister à la déformation élastique (module E) |
| Plasticité | garder une déformation permanente sans rompre |
| Ductilité | se déformer plastiquement **en traction** avant rupture |
| Malléabilité | se déformer plastiquement **en compression** sans fissurer |
| Dureté | résister à la pénétration locale |
| Ténacité | résister à la propagation d'une fissure |
| Résilience | énergie absorbée lors d'un choc |
| Fatigue | rupture sous charges répétées, même modérées (courbe S–N) |
| Fluage | déformation lente sous charge constante, surtout à chaud |

**Essais de dureté** : Brinell (bille de 10 mm, on mesure le diamètre de l'empreinte), Vickers (pyramide en diamant, on mesure la diagonale de l'empreinte carrée), Rockwell (HRC).

> [!retenir] Le fluage devient important au-delà d'environ 40 % de la température de fusion absolue des métaux : turbines, moteurs à réaction.

## Idée 3 · Propriétés physiques et chimiques

- **Densité** : masse d'un volume de matériau / masse du même volume d'eau à 4 °C (sans unité).
- **Masse volumique** ρ : m = ρ × V. Acier courant ≈ 7 850 kg/m³.
- **Conductivité thermique** λ en W/(m·K) ; **dilatation thermique** α en K⁻¹ ; **conductivité électrique** σ.
- **Coefficient de frottement** f : faible f = moins d'échauffement entre pièces en mouvement.
- Chimiques : résistance à la **corrosion**, à l'**oxydation**, **neutralité chimique**.

## Idée 4 · Propriétés technologiques : l'aptitude à être fabriqué

```grille Propriété technologique → procédé
#cols: Propriété, Procédé associé
*Coulabilité, moulage
*Formabilité, déformation plastique (emboutissage)
*Malléabilité, laminage, forgeage
*Usinabilité, tournage, fraisage, perçage
*Soudabilité, soudage
*Trempabilité, traitement thermique
```

Liens à retenir du cours :

- une **dureté élevée diminue l'usinabilité** (efforts de coupe, usure de l'outil) ;
- une **ductilité élevée favorise le formage** ;
- une **conductivité thermique élevée** aide l'usinage (la chaleur s'évacue) ;
- une **dilatation élevée** augmente les distorsions au soudage et aux traitements thermiques.

> [!piege] « Plus tendre » ne veut pas dire « plus facile à usiner » : un métal trop tendre fait des copeaux qui collent à l'outil.

## Ce qui tombe à l'examen

> [!prof] Le prof a donné un guide de révision et une feuille « Questions de cours » (2026-2027) : l'examen porte surtout sur des questions de cours (environ 80 %), et un peu d'exercices. Une définition juste et complète, avec un exemple, vaut tous les points ; une définition floue en vaut la moitié. Questions types : définir une propriété mécanique (dureté, ténacité, élasticité, ductilité, résilience) et donner un matériau qui l'illustre.

```etapes
Nommer la famille :: mécanique, physique, chimique ou technologique
Définir :: en une phrase, ce que la propriété mesure
Illustrer :: un matériau qui l'a beaucoup et un qui l'a peu
Préciser :: l'essai qui la mesure quand tu le connais (dureté, traction, choc)
```

> [!astuce] Le couple verre et acier doux règle beaucoup de questions : le verre est dur mais fragile, l'acier doux est moins dur mais tenace et ductile.

> [!attention] Ce qui coûte des points : confondre dureté et ténacité, et répondre par un exemple sans définition.

## S'exercer

```exercice Exercices types
? Une éprouvette de longueur initiale 50 mm mesure 70 mm après rupture. Allongement A en % ?
reponse: 40
= A = (70 − 50) / 50 × 100 = 40 %. Métal très ductile.

? Une barre d'acier (ρ = 7 850 kg/m³) a un volume de 0,002 m³. Sa masse en kg ?
reponse: 15.7 ~0.1
= m = ρ × V = 7 850 × 0,002 = 15,7 kg.

? Une tige de section 50 mm² reçoit 12 000 N. Si Re = 235 MPa, se déforme-t-elle de façon permanente ? Donne la contrainte en MPa.
reponse: 240
= σ = 12 000 / 50 = 240 MPa > 235 MPa : oui, on dépasse la limite d'élasticité.
```

## Flashcards

```cartes
Ductilité :: Aptitude à se déformer plastiquement en traction avant rupture (indicateur : A %).
Malléabilité :: Aptitude à se déformer plastiquement en compression sans fissurer.
Dureté :: Résistance à la pénétration locale (Brinell, Vickers, Rockwell).
Ténacité :: Résistance à la propagation d'une fissure.
Résilience :: Énergie absorbée lors d'un choc.
Fatigue :: Rupture sous charges répétées (courbe S–N).
Fluage :: Déformation lente sous charge constante, surtout à haute température.
Coulabilité :: Aptitude du métal liquide à remplir le moule.
Usinabilité :: Aptitude à être coupé avec bon état de surface et usure d'outil limitée.
Re et Rm :: Limite d'élasticité et résistance à la traction (MPa).
```

## QCM du chapitre

```qcm
? La ténacité est la résistance…
- à la pénétration d'un poinçon
+ à la propagation d'une fissure
- à la corrosion
= À ne pas confondre avec la dureté.

? Dans l'essai de traction, Re marque…
+ le début de la déformation permanente
- la rupture de l'éprouvette
- l'effort maximal
= Limite d'élasticité.

? Le module d'Young caractérise…
- la ductilité
+ la rigidité
- la dureté
= C'est la pente de la partie élastique.

? L'essai Vickers utilise…
- une bille d'acier de 10 mm
+ une pyramide en diamant
- un pendule
= Empreinte carrée dont on mesure la diagonale.

? La malléabilité se rapporte à une déformation…
- en traction
+ en compression
- élastique
= La ductilité est en traction, la malléabilité en compression.

? Le verre a un comportement…
+ fragile
- ductile
- élastomère
= Rupture sans déformation plastique.

? Une pièce soumise à des millions de cycles de charge modérée risque…
- le fluage
+ la fatigue
- la corrosion
= Courbe S–N : contrainte en fonction du nombre de cycles.

? Une dureté élevée rend l'usinage…
- plus facile
+ plus difficile
- impossible
= Efforts de coupe plus élevés et usure des outils.

? La coulabilité intéresse surtout…
+ le moulage
- le soudage
- le tournage
= Remplir correctement l'empreinte.

? La densité d'un matériau est…
- une masse en kg/m³
+ un rapport sans unité
- une force
= Masse d'un volume / masse du même volume d'eau à 4 °C.

? La trempabilité est l'aptitude d'un acier…
- à être moulé sans retassure
- à être soudé sans fissurer
+ à durcir en profondeur lors d'une trempe
= Propriété technologique liée au traitement thermique.
```
