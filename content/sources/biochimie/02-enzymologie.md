---
id: enzymologie
titre: Enzymologie
seance: Biochimie métabolique · Enzymes, cinétique, inhibitions
importance: 5
---

## Avant de commencer

Il faut savoir qu'une réaction est spontanée si ΔG < 0, mais peut être très lente.

```exercice Vérifie ton prérequis
? Une réaction avec ΔG < 0 est-elle forcément rapide ?
= Non : ΔG dit si elle est possible, pas à quelle vitesse. C'est l'énergie d'activation qui fixe la vitesse.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « l'enzyme change le chemin, pas l'arrivée ».** Elle abaisse l'énergie d'activation ; elle ne change ni ΔG ni la constante d'équilibre.

> [!piege] Écrire qu'une enzyme baisse ΔG. **Faux** : c'est la question 1 de l'examen 2020.

À la fin, tu sais interpréter Km et Vmax et reconnaître le type d'inhibition.

## Idée 1 · Propriétés

```grille Ce que fait et ne fait pas une enzyme
#cols: Une enzyme…, Oui ou non
*abaisse l'énergie d'activation, oui
*change ΔG de la réaction, non
*change la constante d'équilibre, non
*est retrouvée intacte à la fin, oui
*catalyse dans les deux sens (si la réaction est réversible), oui
*a une structure tertiaire à l'état natif, oui (quaternaire seulement si plusieurs sous-unités)
```

## Idée 2 · Michaelis-Menten

v = Vmax·[S] / (Km + [S]). Km est la concentration de substrat qui donne la moitié de Vmax : plus Km est petit, plus l'affinité est grande.

```html
<svg viewBox="0 0 320 130" role="img" aria-label="Courbe hyperbolique de Michaelis : v tend vers Vmax, Km à Vmax/2" style="max-width:360px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M30 10v110h280"/><path d="M30 120C70 50 120 35 300 25" stroke="#D9824F"/><path d="M30 22h270M30 70h45v50" stroke-dasharray="4 4"/></g>
<g fill="currentColor" font-size="10"><text x="2" y="20">Vmax</text><text x="0" y="74">Vmax/2</text><text x="68" y="128">Km</text><text x="285" y="128">[S]</text></g>
</svg>
```

## Idée 3 · Les inhibitions

```grille Types d'inhibition
#cols: Type, Se fixe sur, Km, Vmax
*Compétitive, le site actif, augmente, inchangée
*Non compétitive, un autre site, inchangé, diminue
*Incompétitive, le complexe ES, diminue, diminue
```

## Niveau examen · Michaelis-Menten et inhibitions sans calculatrice

**1. Les valeurs qui reviennent.** Avec v = Vmax·[S]/(Km + [S]) :

| [S] | v / Vmax |
|---|---|
| Km | 1/2 (50 %) |
| 3 Km | 3/4 (75 %) |
| 9 Km | 9/10 (90 %) |
| Km/3 | 1/4 (25 %) |

> [!astuce] Règle rapide : [S] = n·Km donne v = n/(n+1)·Vmax. Exemple : Vmax = 100 µmol/min, Km = 2 mM, [S] = 6 mM = 3 Km : v = 75 µmol/min.

**2. Lineweaver-Burk (double inverse).** 1/v = (Km/Vmax)·(1/[S]) + 1/Vmax : une droite. Ordonnée à l'origine = 1/Vmax ; abscisse à l'origine = −1/Km ; pente = Km/Vmax.

```etapes Reconnaître une inhibition sur le graphe double inverse
Les droites se coupent sur l'axe vertical :: même 1/Vmax : Vmax inchangée, Km augmente : **compétitive**
Les droites se coupent sur l'axe horizontal :: même −1/Km : Km inchangé, Vmax diminue : **non compétitive** (pure)
Les droites sont parallèles :: même pente, Km et Vmax diminuent du même facteur : **incompétitive**
```

> [!retenir] Inhibiteur compétitif : Km apparent = Km × (1 + [I]/Ki). Avec [I] = Ki, le Km apparent double. On lève l'inhibition en ajoutant beaucoup de substrat : à [S] très grand, v revient à Vmax.

**3. Thermodynamique contre cinétique** (le cœur du oui/non de 2020).

| Une enzyme… | Réponse | Ce qu'il faut écrire |
|---|---|---|
| abaisse l'énergie d'activation | oui | elle stabilise l'état de transition |
| change ΔG ou ΔG°' | non | ΔG ne dépend que de l'état initial et final |
| change la constante d'équilibre | non | ΔG°' = −RT ln K'éq est inchangé |
| accélère l'atteinte de l'équilibre | oui | dans les deux sens à la fois |

Lien ΔG°' et équilibre, à 25 °C : K'éq = 1 donne ΔG°' = 0 ; K'éq = 1000 donne ΔG°' = −RT ln 1000 ≈ **−17,1 kJ/mol**. Une enzyme ne touche ni l'un ni l'autre.

> [!piege] « Le froid diminue l'énergie d'activation » : faux. Ea est une propriété de la réaction (et de l'enzyme) ; le froid réduit la fraction de molécules qui ont assez d'énergie pour la franchir. La chaleur excessive, elle, dénature l'enzyme.

**4. Les facteurs qui modifient l'activité.** Température (optimum, puis dénaturation), pH (optimum : environ 2 pour la pepsine, environ 7 à 8 pour la plupart des enzymes cytosoliques), cofacteurs (ions métalliques, coenzymes comme NAD⁺, FAD, phosphate de pyridoxal). Une enzyme **allostérique** (plusieurs sous-unités) donne une courbe **sigmoïde**, pas une hyperbole.

```exercice Michaelis-Menten
? Vmax = 100 µmol/min, Km = 2 mM. Quelle est la vitesse (µmol/min) pour [S] = 18 mM ?
reponse: 90
= [S] = 9 Km, donc v = 9/10 × Vmax = 90 µmol/min.
```

```exercice Oui ou non · enzymologie
? Vrai ou faux : Une enzyme modifie la constante d'équilibre de la réaction.
reponse: faux
= **Faux.** Elle accélère seulement l'atteinte de l'équilibre.

? Vrai ou faux : Un inhibiteur compétitif augmente le Km apparent.
reponse: vrai
= **Vrai.** Vmax est inchangée.

? Vrai ou faux : Sur le graphe double inverse, l'ordonnée à l'origine vaut 1/Vmax.
reponse: vrai
= **Vrai.** Et l'abscisse à l'origine −1/Km.

? Vrai ou faux : Une enzyme allostérique donne une courbe hyperbolique.
reponse: faux
= **Faux.** Courbe sigmoïde, à cause de la coopérativité.

? Vrai ou faux : L'inhibition compétitive est levée par un excès de substrat.
reponse: vrai
= **Vrai.** Le substrat gagne la compétition pour le site actif.
```

## Ce qui tombe à l'examen

> [!prof] Les questions 1 à 11 de l'examen 2020 portent sur ce chapitre : **11 réponses sur 28**, la plus grosse part du sujet. Ce sont des phrases à juger vraies ou fausses : « une enzyme change la constante d'équilibre », « un inhibiteur non compétitif change le Km »…

```etapes Juger une phrase oui/non sur une enzyme
Repère le mot clé :: ΔG, Kéq, Ea, Km, Vmax, structure.
Compare à la grille :: l'enzyme change seulement la **vitesse** (Ea), jamais l'équilibre (ΔG, Kéq).
Cherche le détail faux :: un seul mot (mitochondrie au lieu de cytosol, toujours au lieu de parfois) rend la phrase fausse.
Réponds :: oui ou non, puis justifie en une ligne si l'énoncé le demande.
```

> [!retenir] Inhibition compétitive : **Km augmente**, Vmax inchangée. Non compétitive : Km inchangé, **Vmax diminue**. Incompétitive : les deux diminuent.

> [!astuce] Avec Lineweaver-Burk (1/v en fonction de 1/[S]), l'ordonnée à l'origine vaut 1/Vmax et l'abscisse à l'origine vaut −1/Km. Les inhibiteurs compétitifs font tourner la droite autour de 1/Vmax : toutes les droites se croisent sur l'axe vertical.

## S'exercer

```exercice Examen 2020
? « Le froid conserve les aliments en réduisant l'énergie d'activation » ?
= Non : le froid ne change pas Ea ; il ralentit les réactions parce que moins de molécules ont l'énergie de franchir la barrière.

? « Un inhibiteur compétitif ne change pas la Vmax » ?
= Oui : un excès de substrat déplace l'inhibiteur.
```

## Flashcards

```cartes
Km :: [S] donnant Vmax/2 ; petit Km = forte affinité.
Enzyme et ΔG :: L'enzyme ne change pas ΔG ni Kéq.
Inhibition compétitive :: Km augmente, Vmax inchangée.
Inhibition non compétitive :: Km inchangé, Vmax diminue.
```

## QCM du chapitre

```qcm
? Une enzyme abaisse :
+ l'énergie d'activation
- ΔG
- la constante d'équilibre
= Catalyse.

? En fin de réaction l'enzyme est :
+ inchangée
- consommée
- dénaturée
= Catalyseur.

? Km faible signifie :
+ forte affinité
- faible affinité
- vitesse nulle
= Peu de substrat suffit.

? Inhibiteur compétitif : Vmax
+ inchangée
- diminue
- augmente
= Surmontable.

? Inhibiteur non compétitif : Km
+ inchangé
- augmente
- diminue
= Autre site.

? Le froid conserve les aliments car :
+ il ralentit les réactions
- il réduit l'énergie d'activation
- il change ΔG
= Moins de chocs efficaces.

? Une enzyme native a toujours une structure quaternaire :
- oui
+ non
- oui, dès qu'elle est catalytiquement active
= Seulement si plusieurs sous-unités.

? À [S] très grand, v tend vers :
+ Vmax
- 0
- Km
= Saturation.

? Une enzyme peut catalyser une réaction réversible :
+ dans les deux sens
- dans un seul sens
- jamais
= Elle ne change pas l'équilibre.

? Le site actif est :
+ la zone de fixation du substrat
- le gène de l'enzyme
- le produit
= Spécificité.

? Pour [S] = 3 Km, la vitesse vaut
+ 75 % de Vmax
- 50 % de Vmax
- 33 % de Vmax
- 90 % de Vmax
= n/(n+1) avec n = 3.

? Sur Lineweaver-Burk, l'abscisse à l'origine vaut
- 1/Vmax
+ −1/Km
- Km/Vmax
- −Vmax
= Quand 1/v = 0.

? Des droites qui se coupent sur l'axe vertical indiquent une inhibition
- non compétitive
- incompétitive
+ compétitive
- irréversible
= Même Vmax.

? Des droites parallèles indiquent une inhibition
- compétitive
- non compétitive
- allostérique
+ incompétitive
= Km et Vmax baissent du même facteur.

? Avec un inhibiteur compétitif à [I] = Ki, le Km apparent
+ double
- est divisé par deux
- ne change pas
- devient nul
= Km(1 + [I]/Ki).

? K'éq = 1000 à 25 °C correspond à un ΔG°' d'environ
- +17,1 kJ/mol
+ −17,1 kJ/mol
- 0 kJ/mol
- −1000 kJ/mol
= −RT ln K.

? Une enzyme à plusieurs sous-unités régulée par un effecteur donne une courbe
- hyperbolique
- linéaire
+ sigmoïde
- en cloche
= Coopérativité.

? Le froid ralentit une réaction enzymatique car
- Ea augmente fortement
- l'enzyme est dénaturée
- ΔG devient positif
+ moins de molécules franchissent Ea
= Ea ne change pas.

? Le phosphate de pyridoxal est
+ un coenzyme des transaminases
- un inhibiteur compétitif
- un substrat de la glycolyse
- un acide gras
= Dérivé de la vitamine B6.
```

## Pour viser 18+

```exercice
? Une enzyme a Vmax = 100 µmol/min et Km = 2 mM. Quelle est la vitesse v, en µmol/min, pour [S] = 6 mM ?
indice: v = Vmax × [S] / (Km + [S]).
reponse: 75
= v = 100 × 6 / (2 + 6) = 75 µmol/min. Repère : à [S] = Km, v = Vmax/2 ; à [S] = 3 Km, v = 3/4 de Vmax ; à [S] = 9 Km, v = 90 % de Vmax.
? Même enzyme (Km = 2 mM). On ajoute un inhibiteur compétitif à [I] = 10 mM, avec Ki = 5 mM. Quel est le Km apparent, en mM ?
indice: Km apparent = Km × (1 + [I] / Ki).
reponse: 6
= Km apparent = 2 × (1 + 10/5) = 6 mM : il faut trois fois plus de substrat pour atteindre Vmax/2. Vmax reste 100, car beaucoup de substrat chasse l'inhibiteur du site actif.
? Sur une droite de Lineweaver-Burk, l'ordonnée à l'origine vaut 0,02 min/µmol. Quelle est la Vmax, en µmol/min ?
indice: L'ordonnée à l'origine est 1/Vmax.
reponse: 50
= Vmax = 1 / 0,02 = 50 µmol/min. Si l'abscisse à l'origine vaut −0,5 mM⁻¹, alors Km = 1/0,5 = 2 mM.
```
