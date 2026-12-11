---
id: precipitation-complexation
titre: Précipitation et complexation
seance: Chapitre I-3 · Solubilité, Ks, complexes
importance: 4
---

## Avant de commencer

Il faut savoir écrire une dissolution : $AgCl(s) \rightleftharpoons Ag^+ + Cl^-$.

```exercice Vérifie ton prérequis
? Combien d'ions OH⁻ libère une unité de Cu(OH)₂ ?
= Deux : $Cu(OH)_2 \rightleftharpoons Cu^{2+} + 2OH^-$.
reponse: 2
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tableau d'avancement avec s ».** Note s la solubilité, écris les concentrations en fonction de s, puis Ks.

> [!piege] Oublier les exposants. Pour Cu(OH)₂, $K_s = [Cu^{2+}][OH^-]^2 = s(2s)^2 = 4s^3$, pas $s^2$.

À la fin, tu sais relier Ks et solubilité, prévoir un précipité et l'effet d'un ion commun.

## Idée 1 · Produit de solubilité

```grille Ks en fonction de s
#cols: Sel, Ks
*AB (AgCl), s²
*AB₂ ou A₂B (Cu(OH)₂, Ag₂CrO₄), 4s³
*A₃B ou AB₃, 27s⁴
```

## Idée 2 · Prévoir la précipitation

```html
<svg viewBox="0 0 320 70" role="img" aria-label="Comparer le produit ionique Q à Ks : précipité si Q > Ks" style="max-width:380px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M10 35h300"/><path d="M160 25v20" stroke="#D9824F"/></g>
<g fill="currentColor" font-size="11"><text x="152" y="18">Ks</text><text x="30" y="60">Q &lt; Ks : pas de précipité</text><text x="185" y="60">Q &gt; Ks : précipité</text></g>
</svg>
```

**Effet d'ion commun** : ajouter Cl⁻ à une solution de AgCl diminue sa solubilité. **Effet du pH** : un hydroxyde est moins soluble en milieu basique.

## Idée 3 · Les complexes

Un complexe = un ion central + des ligands. Constante de formation $\beta = \frac{[ML_n]}{[M][L]^n}$. Former un complexe peut redissoudre un précipité (AgCl dans l'ammoniac : $Ag(NH_3)_2^+$).

## Ce qui tombe à l'examen

> [!prof] Le devoir 2 du Pr Hafid tient en trois exercices courts : un pH (ampholyte), un produit de solubilité et une pile (potentiels, fem, constante). Les fiches de révision 2021 ajoutent mélanges, dosages, équilibrage redox et cinétique. Partout, le correcteur note l'approximation annoncée et sa vérification. Le Ks tombe comme au devoir 2 : solution saturée dont on donne le pH ou la solubilité, puis calcul du Ks ou de la solubilité dans une autre solution.

```etapes
Équilibre de dissolution :: l'écrire avec les coefficients
Tableau en s :: exprimer chaque ion en fonction de s (attention aux coefficients 2 et 3)
Ks :: produit des concentrations à la puissance de leur coefficient
Ion commun ou pH :: remplacer la concentration imposée par sa valeur
Précipitation :: comparer Q à Ks (Q > Ks : précipité)
```

> [!astuce] Ion commun : si l'ion ajouté est beaucoup plus concentré que s, la solubilité vaut Ks divisé par sa concentration (pour un sel AB). Pas besoin de résoudre une équation.

> [!attention] Ce qui coûte des points : écrire Ks = s² pour Cu(OH)₂ ou Ag₂CrO₄ (c'est 4s³), et oublier le carré sur [OH⁻].

## S'exercer

```exercice Devoir 2, exercice 2
? Solution saturée de Cu(OH)₂ à pH = 7,4. Ks ?
= [OH⁻] = 10⁻⁶·⁶ ≈ 2,5·10⁻⁷ M ; [Cu²⁺] = [OH⁻]/2 ≈ 1,26·10⁻⁷ M ; Ks = [Cu²⁺][OH⁻]² ≈ **7,9·10⁻²¹**.

? AgCl, Ks = 1,8·10⁻¹⁰. Solubilité dans l'eau pure ?
= s = √Ks ≈ **1,34·10⁻⁵** mol/L.
```

> [!attention] La valeur de Ks obtenue (≈ 8·10⁻²¹) est plus petite que la valeur des tables pour Cu(OH)₂ (≈ 2·10⁻²⁰) : la donnée pH = 7,4 du devoir est arrondie. Le raisonnement est ce qui est noté.

## Flashcards

```cartes
Ks de AB₂ :: 4s³.
Condition de précipitation :: Produit ionique Q > Ks.
Effet d'ion commun :: Diminue la solubilité.
Complexe et précipité :: La complexation peut redissoudre un précipité.
```

## QCM du chapitre

```qcm
? Ks de AgCl en fonction de s :
+ s²
- 4s³
- 2s
= Sel 1:1.

? Ks de Cu(OH)₂ :
- s²
+ 4s³
- 27s⁴
= [OH⁻] = 2s.

? Un précipité se forme si :
+ Q > Ks
- Q < Ks
- Q = 0
= Solution sursaturée.

? Ajouter NaCl à une solution de AgCl :
+ diminue la solubilité de AgCl
- l'augmente
- ne change rien
= Ion commun.

? Un hydroxyde métallique est plus soluble :
+ en milieu acide
- en milieu basique
- jamais
= H₃O⁺ consomme OH⁻.

? AgCl se dissout dans l'ammoniac grâce à :
+ la formation de Ag(NH₃)₂⁺
- l'oxydation
- l'ion commun
= Complexation.

? Plus Ks est petit, le sel est :
+ moins soluble
- plus soluble
- toujours insoluble
= À formule comparable.

? Un ligand est :
+ un donneur de doublet
- un accepteur de doublet
- un précipité insoluble
= Base de Lewis.

? Solubilité de AgCl (Ks = 1,8·10⁻¹⁰) :
+ ≈ 1,3·10⁻⁵ M
- 1,8·10⁻¹⁰ M
- ≈ 10⁻³ M
= √Ks.

? β est la constante :
+ de formation d'un complexe
- de solubilité
- d'acidité
= Plus elle est grande, plus le complexe est stable.
```

## Pour viser 18+

```exercice Sel du type A₂B
? Ag₂CrO₄ avec Ks = 4·10⁻¹². Solubilité dans l'eau pure, en mmol/L ?
reponse: 0.1 ~0.001
= $K_s = 4s^3$, donc $s = \sqrt[3]{10^{-12}} = 10^{-4}$ mol/L = 0,1 mmol/L.
```

```exercice Effet d'ion commun
? AgCl (Ks = 1,8·10⁻¹⁰) dans NaCl à 0,1 mol/L. Solubilité, en nmol/L ?
reponse: 1.8 ~0.01
= s = Ks / [Cl⁻] = 1,8·10⁻⁹ mol/L = 1,8 nmol/L, environ 7 400 fois moins que dans l'eau pure.
```

```exercice Début de précipitation d'un hydroxyde
? [Mg²⁺] = 0,01 mol/L et Ks(Mg(OH)₂) = 1,8·10⁻¹¹. À quel pH le précipité apparaît-il ?
reponse: 9.63 ~0.02
= $[OH^-] = \sqrt{K_s / 0{,}01} \approx 4{,}24\cdot10^{-5}$ M, pOH ≈ 4,37, donc pH ≈ 9,63.
```
