---
id: determinants
titre: Déterminants · Sarrus, développement, propriétés, comatrice
seance: Chapitre 2 · Déterminants · TD 2 Déterminants
importance: 5
---

## Avant de commencer

Il faut savoir calculer $ad - bc$ sans se tromper de signe.

```exercice Vérifie ton prérequis
? Combien vaut $\begin{vmatrix}1&3\\2&4\end{vmatrix}$ ?
reponse: -2
= $1\times4 - 3\times2 = -2$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « fabriquer des zéros d'abord ».** Avant de développer, on remplace une ligne par elle-même moins un multiple d'une autre : le déterminant ne change pas, et on développe ensuite sur une ligne pleine de zéros.

> [!piege] Croire que $\det(A + B) = \det A + \det B$ ou que $\det(\lambda A) = \lambda \det A$. En dimension $n$, $\det(\lambda A) = \lambda^n \det A$.

À la fin, tu sais calculer un déterminant d'ordre 3 ou 4, avec ou sans paramètre, et l'utiliser pour inverser.

## Idée 1 · Ordre 2 et ordre 3

$\begin{vmatrix}a&b\\c&d\end{vmatrix} = ad - bc$.

À l'ordre 3, on **développe** selon une ligne ou une colonne : chaque coefficient est multiplié par son **cofacteur** $(-1)^{i+j}\times$ (mineur obtenu en barrant sa ligne et sa colonne).

```grille Signes des cofacteurs (−1)^(i+j)
*+ !− *+
!− *+ !−
*+ !− *+
```

```etapes Exemple du cours : $\begin{vmatrix}1&3&0\\2&6&4\\-1&0&2\end{vmatrix}$ selon la 1re colonne
Terme 1 :: $+1\times\begin{vmatrix}6&4\\0&2\end{vmatrix} = 12$.
Terme 2 :: $-2\times\begin{vmatrix}3&0\\0&2\end{vmatrix} = -12$.
Terme 3 :: $+(-1)\times\begin{vmatrix}3&0\\6&4\end{vmatrix} = -12$.
Total :: $12 - 12 - 12 = -12$.
```

> [!retenir] Règle de Sarrus (ordre 3 **seulement**) : on recopie les deux premières colonnes à droite, on additionne les trois diagonales descendantes et on soustrait les trois montantes.

## Idée 2 · Les propriétés qui font gagner du temps

| Opération | Effet sur det |
|---|---|
| échanger deux lignes (ou colonnes) | $\times(-1)$ |
| multiplier une ligne par $\lambda$ | $\times\lambda$ |
| $L_i \leftarrow L_i + \lambda L_j$ | aucun |
| deux lignes égales ou proportionnelles | det $= 0$ |
| matrice triangulaire | produit des coefficients diagonaux |
| $\det(AB)$ | $\det A \cdot \det B$ |
| $\det(A^T)$ | $\det A$ |
| $\det(A^{-1})$ | $\frac{1}{\det A}$ |

```etapes TD 2, ex. 5 : colonnes de B = $(2C_2,\ C_3 - C_1,\ 3C_3)$
Sortir les facteurs :: $\det B = 2 \times 3 \times \det(C_2, C_3 - C_1, C_3)$.
Retirer $C_3$ :: $C_3 - C_1$ moins la 3e colonne $C_3$ donne $-C_1$ : $\det(C_2, -C_1, C_3) = -\det(C_2, C_1, C_3)$.
Remettre dans l'ordre :: un échange $C_1 \leftrightarrow C_2$ change encore le signe : $\det B = 6\det A$.
```

> [!attention] Conséquence : $A$ nilpotente ($A^p = 0$) donne $(\det A)^p = 0$, donc $\det A = 0$ (TD 2, ex. 1).

## Idée 3 · Comatrice et inverse

La **comatrice** $\mathrm{com}(A)$ contient les cofacteurs. Si $\det A \ne 0$ :

$$A^{-1} = \frac{1}{\det A}\,\mathrm{com}(A)^T.$$

```etapes Contrôle 2022-2023, ex. 3 : $M = \begin{pmatrix}1&0&1\\2&-1&1\\-1&1&-1\end{pmatrix}$
Déterminant :: développement sur la 1re ligne : $1\times(1 - 1) - 0 + 1\times(2 - 1) = 1$.
Comatrice transposée :: $\mathrm{com}(M)^T = \begin{pmatrix}0&1&1\\1&0&1\\1&-1&-1\end{pmatrix}$.
Inverse :: $M^{-1} = \mathrm{com}(M)^T$ (car $\det M = 1$). Vérification : $MM^{-1} = I_3$.
```

## Idée 4 · Déterminants des contrôles

```etapes Contrôle 2024-2025, ex. 2
$D_1$ (ordre 4, lignes $(1,1,1,1)$, $(1,-1,1,1)$, $(1,1,-1,1)$, $(-1,1,1,1)$) :: $L_2 - L_1$, $L_3 - L_1$, $L_4 + L_1$ donnent $(0,-2,0,0)$, $(0,0,-2,0)$, $(0,2,2,2)$ ; on développe : $D_1 = 8$.
$D_2 = \begin{vmatrix}c&c&1+c\\1+a&a&a\\b&1+b&b\end{vmatrix}$ :: $C_1 - C_2$ et $C_3 - C_2$ font apparaître des 0 et des 1 ; on trouve $D_2 = a + b + c + 1$.
```

TD 2, ex. 3 : $D_1 = 195$, $D_2 = -74$, $D_3 = -1$. Ex. 4 : $1$ et $-2$.

## Ce qui tombe à l'examen

> [!prof] Les contrôles 2022-2023 à 2024-2025 et l'examen 2022-2023 du Pr Louartassi (1 h 30, documents et téléphone interdits) se ressemblent beaucoup : une puissance $A^n$, un inverse par polynôme annulateur, un déterminant et un système avec paramètre. Le contrôle 2024-2025 le précise : la rédaction est largement prise en compte. Déterminant d'ordre 3 ou 4, souvent avec un paramètre, puis « pour quelles valeurs $A$ est-elle inversible ? ».

```etapes
Simplifier :: créer des zéros par des opérations sur les lignes ou colonnes
Développer :: selon la ligne ou la colonne la plus creuse
Factoriser :: garder le résultat factorisé en le paramètre
Conclure :: $A$ inversible si et seulement si $\det A \neq 0$
```

> [!astuce] Si toutes les lignes ont la même somme, ajoute toutes les colonnes à la première : elle devient constante et tu factorises tout de suite.

> [!attention] Ce qui coûte des points : $\det(\lambda A) = \lambda \det A$ (c'est $\lambda^n$), et oublier de transposer la comatrice pour l'inverse.

## S'exercer

```exercice Exercices types
? $\det\begin{pmatrix}2&0&0\\-1&2&0\\1&2&3\end{pmatrix}$ ?
reponse: 12
= Triangulaire : $2\times2\times3$.

? $\det A = 5$ avec $A \in M_3(\mathbb R)$. Que vaut $\det(2A)$ ?
reponse: 40
= $2^3 \times 5$.

? $\det A = -2$, $\det B = 3$. Que vaut $\det(AB)$ ?
reponse: -6
= Produit des déterminants.

? $\begin{vmatrix}5&2&1\\4&7&6\\6&3&9\end{vmatrix}$ (TD 2, ex. 3) ?
reponse: 195
= Sarrus : $315 + 72 + 12 - 42 - 90 - 72 = 195$.
```

## Flashcards

```cartes
$\det(\lambda A)$, $A$ d'ordre $n$ :: $\lambda^n\det A$.
$\det(AB)$ :: $\det A\cdot\det B$.
Échanger deux lignes :: le déterminant change de signe.
$L_i \leftarrow L_i + \lambda L_j$ :: le déterminant ne change pas.
Cofacteur de $a_{ij}$ :: $(-1)^{i+j}\times$ mineur.
$A^{-1}$ par la comatrice :: $\frac{1}{\det A}\mathrm{com}(A)^T$.
Triangulaire :: déterminant = produit de la diagonale.
```

## QCM du chapitre

```qcm
? $\det(3A)$ pour $A \in M_2(\mathbb R)$ vaut…
- $3\det A$
+ $9\det A$
- $6\det A$
= $3^2\det A$.

? Échanger deux colonnes…
+ change le signe du déterminant
- ne change rien
- annule le déterminant
= Antisymétrie.

? $L_2 \leftarrow L_2 - 4L_1$…
- multiplie det par $-4$
+ ne change pas det
- change son signe
= Ajouter un multiple d'une autre ligne ne change rien.

? Le signe du cofacteur en position (2,3) est…
- $+$
+ $-$
- dépend de la matrice
= $(-1)^{5} = -1$.

? La règle de Sarrus s'applique…
+ seulement à l'ordre 3
- à tout ordre
- seulement à l'ordre 2
= À l'ordre 4, il faut développer.

? $\det(A^{-1})$ vaut…
- $-\det A$
+ $\frac1{\det A}$
- $\det A$
= $\det(A)\det(A^{-1}) = \det I = 1$.

? Une matrice avec deux lignes proportionnelles a un déterminant…
+ nul
- égal à 1
- négatif
= Les lignes sont liées.

? Dans $A^{-1} = \frac1{\det A}\mathrm{com}(A)^T$, on oublie souvent…
- le déterminant
+ la transposée
- le signe des mineurs
= La comatrice doit être transposée.

? $\det\begin{pmatrix}1&0&0\\1&0&1\\2&2&2\end{pmatrix}$ vaut…
- $0$
+ $-2$
- $2$
= Développement sur la 1re ligne : $1\times(0 - 2) = -2$.

? Si $A$ est nilpotente, $\det A$ vaut…
+ $0$
- $1$
- on ne peut pas savoir
= $(\det A)^p = \det(A^p) = 0$.
```
