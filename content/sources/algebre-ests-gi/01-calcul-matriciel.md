---
id: calcul-matriciel
titre: Calcul matriciel · somme, produit, transposée
seance: Chapitre 1 · Matrices (1 à 4) · TD 1, exercices 1 et 2
importance: 5
---

## Avant de commencer

Il faut savoir faire une somme de produits : $a_1b_1 + a_2b_2 + a_3b_3$.

```exercice Vérifie ton prérequis
? Combien vaut $1\times 2 + 0 \times 5 + (-1)\times 3$ ?
reponse: -1
= $2 + 0 - 3 = -1$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « ligne fois colonne ».** Le coefficient $(i, j)$ de $AB$ se lit en posant la ligne $i$ de $A$ sur la colonne $j$ de $B$, puis en additionnant les produits deux à deux.

> [!piege] Croire que $AB = BA$. Le produit de matrices **n'est pas commutatif** : souvent l'un des deux n'existe même pas.

À la fin, tu sais dire si un produit existe, le calculer vite et utiliser la transposée.

## Idée 1 · Une matrice est un tableau $n \times p$

Une matrice $A \in M_{n,p}(\mathbb R)$ a $n$ lignes et $p$ colonnes ; $a_{ij}$ est le coefficient de la ligne $i$, colonne $j$.

| Nom | Ce que c'est |
|---|---|
| carrée d'ordre $n$ | $n = p$, on note $M_n(\mathbb R)$ |
| diagonale | carrée, zéros hors de la diagonale |
| triangulaire supérieure | zéros **sous** la diagonale |
| identité $I_n$ | diagonale de 1 |
| nulle $0_{n,p}$ | que des zéros |
| symétrique | $A^T = A$ |

```grille Triangulaire supérieure (orange : peut être non nul)
*a *b *c
~0 *d *e
~0 ~0 *f
```

## Idée 2 · Le produit : ligne × colonne

$AB$ existe si **le nombre de colonnes de $A$ = le nombre de lignes de $B$**. Si $A$ est $n \times p$ et $B$ est $p \times q$, alors $AB$ est $n \times q$, et

$$c_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}.$$

```html
<svg viewBox="0 0 320 120" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Le coefficient c_ij du produit s'obtient avec la ligne i de A et la colonne j de B">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="10" y="20" width="80" height="80" fill="none" stroke="currentColor"/><rect x="10" y="50" width="80" height="20" fill="#D9824F" opacity=".35"/><text x="40" y="115">A</text>
<rect x="120" y="20" width="80" height="80" fill="none" stroke="currentColor"/><rect x="150" y="20" width="20" height="80" fill="#D9824F" opacity=".35"/><text x="155" y="115">B</text>
<rect x="230" y="20" width="80" height="80" fill="none" stroke="currentColor"/><rect x="260" y="50" width="20" height="20" fill="#D9824F"/><text x="262" y="115">AB</text>
<text x="100" y="64">×</text><text x="210" y="64">=</text>
</g></svg>
```

```etapes Exemple : $\begin{pmatrix}2&1\\3&2\end{pmatrix}\begin{pmatrix}1&-1\\1&2\end{pmatrix}$
Coefficient (1,1) :: ligne $(2, 1)$ · colonne $(1, 1)$ → $2 + 1 = 3$.
Coefficient (1,2) :: $(2,1)\cdot(-1,2) = -2 + 2 = 0$.
Coefficient (2,1) :: $(3,2)\cdot(1,1) = 5$.
Coefficient (2,2) :: $(3,2)\cdot(-1,2) = -3 + 4 = 1$. Résultat : $\begin{pmatrix}3&0\\5&1\end{pmatrix}$.
```

> [!retenir] Format : $(n \times p)(p \times q) = (n \times q)$. Les deux $p$ « du milieu » doivent être égaux.

**Propriétés utiles** : $(AB)C = A(BC)$, $A(B + C) = AB + AC$, $AI_n = I_nA = A$. Mais $AB = 0$ n'entraîne pas $A = 0$ ou $B = 0$.

## Idée 3 · La transposée

$A^T$ échange lignes et colonnes : $(A^T)_{ij} = a_{ji}$.

- $(A + B)^T = A^T + B^T$, $(\lambda A)^T = \lambda A^T$ ;
- $(AB)^T = B^T A^T$ (l'ordre **s'inverse**).

## Idée 4 · TD 1, exercice 1 corrigé

$A = \begin{pmatrix}1&0&-1\\2&0&4\\1&0&-2\end{pmatrix}$, $B = \begin{pmatrix}1&2&-1\\2&3&-2\\0&0&0\end{pmatrix}$.

```etapes Corrigé
$AB$ :: $\begin{pmatrix}1&2&-1\\2&4&-2\\1&2&-1\end{pmatrix}$.
$BA$ :: $\begin{pmatrix}4&0&9\\6&0&14\\0&0&0\end{pmatrix}$ : différent de $AB$.
Format :: $A$ est $3\times3$ et $C$ est $3\times 2$ : $AC$ existe ($3\times2$), $CA$ n'existe pas ($2 \ne 3$).
```

## Ce qui tombe à l'examen

> [!prof] Les contrôles 2022-2023 à 2024-2025 et l'examen 2022-2023 du Pr Louartassi (1 h 30, documents et téléphone interdits) se ressemblent beaucoup : une puissance $A^n$, un inverse par polynôme annulateur, un déterminant et un système avec paramètre. Le contrôle 2024-2025 le précise : la rédaction est largement prise en compte. Le calcul matriciel n'est presque jamais une question seule, mais une erreur de produit ici fait perdre tout l'exercice qui suit.

```etapes
Tailles :: vérifier que $(n \times p)(p \times q)$ donne bien une $n \times q$
Produit :: coefficient $(i, j)$ = ligne $i$ de $A$ fois colonne $j$ de $B$
Ordre :: ne jamais échanger $AB$ et $BA$ sans justification
Contrôle :: recalculer un coefficient au hasard
```

> [!astuce] Pose le produit en croix : $B$ en haut à droite, $A$ en bas à gauche, le résultat dans le coin. Chaque coefficient est au croisement de sa ligne et de sa colonne, sans risque de se tromper de ligne.

> [!attention] Ce qui coûte des points : simplifier $AB = AC$ en $B = C$ sans que $A$ soit inversible, et écrire $(A + B)^2 = A^2 + 2AB + B^2$.

## S'exercer

```exercice Exercices types
? Si $A$ est $2\times 3$ et $B$ est $3 \times 4$, combien $AB$ a-t-il de coefficients ?
reponse: 8
= $AB$ est $2 \times 4$.

? Coefficient (1,1) de $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}$ ?
reponse: 17
= $5 + 12 = 17$.

? Coefficient (2,2) de $\begin{pmatrix}1&2\\3&4\end{pmatrix}^2$ ?
reponse: 22
= Ligne $(3,4)$ · colonne $(2,4)$ : $6 + 16 = 22$.

? Trace (somme de la diagonale) de $I_5$ ?
reponse: 5
= Cinq 1 sur la diagonale.
```

## Flashcards

```cartes
Condition d'existence de $AB$ :: nombre de colonnes de $A$ = nombre de lignes de $B$.
Format de $AB$ :: $(n\times p)(p\times q) \to n \times q$.
$(AB)^T$ :: $B^TA^T$.
Matrice symétrique :: $A^T = A$.
$AB = BA$ ? :: Pas en général : le produit n'est pas commutatif.
$c_{ij}$ de $AB$ :: $\sum_k a_{ik}b_{kj}$ (ligne $i$ de $A$ · colonne $j$ de $B$).
```

## QCM du chapitre

```qcm
? $A$ est $3 \times 2$, $B$ est $2 \times 3$. Quel est le format de $BA$ ?
- $3 \times 3$
+ $2 \times 2$
- n'existe pas
= $(2\times3)(3\times2) = 2\times 2$.

? $A$ est $2 \times 3$, $B$ est $2 \times 3$. $AB$…
- est $2 \times 3$
- est $3\times 3$
+ n'existe pas
= 3 colonnes contre 2 lignes.

? $\begin{pmatrix}1&0\\0&2\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}$ vaut…
+ $\begin{pmatrix}3\\8\end{pmatrix}$
- $\begin{pmatrix}3\\4\end{pmatrix}$
- $\begin{pmatrix}4\\6\end{pmatrix}$
= $(1\cdot3, 2\cdot4)$.

? $(AB)^T$ vaut…
- $A^TB^T$
+ $B^TA^T$
- $AB$
= L'ordre s'inverse.

? Une matrice triangulaire supérieure a des zéros…
+ sous la diagonale
- sur la diagonale
- au-dessus de la diagonale
= Seul le « triangle du haut » peut être non nul.

? $AI_n$ vaut…
- $I_n$
+ $A$
- $nA$
= $I_n$ est neutre.

? Si $AB = 0$ alors…
- $A = 0$ ou $B = 0$
+ rien de sûr en général
- $BA = 0$
= Exemple : $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2 = 0$.

? Le coefficient (2,1) de $AB$ utilise…
+ la ligne 2 de $A$ et la colonne 1 de $B$
- la ligne 1 de $A$ et la colonne 2 de $B$
- la colonne 2 de $A$ et la ligne 1 de $B$
= Toujours ligne de $A$, colonne de $B$.

? $(2A)^T$ vaut…
- $A^T$
+ $2A^T$
- $4A^T$
= La transposée est linéaire.

? Une matrice symétrique est forcément…
- diagonale
+ carrée
- inversible
= $A^T$ a le format inverse de $A$ ; pour être égales, il faut $n = p$.
```
