---
id: inverse-matrice
titre: Inverse d'une matrice · polynôme annulateur, formule 2×2, Gauss-Jordan
seance: Chapitre 1 · Matrices inversibles · TD 1, exercices 4 à 7
importance: 5
---

## Avant de commencer

Il faut savoir factoriser une expression par $A$ : $A^2 - 3A = A(A - 3I)$, sans oublier le $I$.

```exercice Vérifie ton prérequis
? Dans $A^2 - 3A + 2I = 0$, on isole $2I$. Quel coefficient faut-il mettre devant $A$ dans $A(\,\cdot\,A + 3I)$ pour retrouver $-A^2 + 3A$ ? (donne le nombre)
reponse: -1
= $A(-A + 3I) = -A^2 + 3A = 2I$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « trouver B tel que AB = I ».** Si une relation donne $A \times (\text{quelque chose}) = I$, ce « quelque chose » est $A^{-1}$. Pas besoin de calcul long.

> [!piege] Écrire $A - 3$ au lieu de $A - 3I$. Un nombre ne s'ajoute pas à une matrice : on écrit toujours $3I$.

À la fin, tu sais inverser une matrice de trois façons et choisir la plus rapide.

## Idée 1 · Définition

$A \in M_n(\mathbb R)$ est **inversible** s'il existe $B$ telle que $AB = BA = I_n$. On note $B = A^{-1}$. Pour une matrice carrée, $AB = I_n$ suffit.

| Propriété | Formule |
|---|---|
| inverse d'un produit | $(AB)^{-1} = B^{-1}A^{-1}$ |
| inverse de la transposée | $(A^T)^{-1} = (A^{-1})^T$ |
| critère | $A$ inversible $\iff \det A \ne 0$ |

## Idée 2 · Le polynôme annulateur (méthode des sujets)

```etapes Examen 2022-2023 : $A = \begin{pmatrix}-1&-2\\3&4\end{pmatrix}$ et $A^2 - 3A + 2I = 0_2$
Vérifier :: $A^2 = \begin{pmatrix}-5&-6\\9&10\end{pmatrix}$, puis $A^2 - 3A + 2I = 0_2$.
Isoler I :: $A^2 - 3A = -2I$, donc $A(3I - A) = 2I$.
Conclure :: $A \cdot \frac12(3I - A) = I$ : $A$ est inversible et $A^{-1} = \frac12(3I - A)$.
Calculer :: $A^{-1} = \begin{pmatrix}2&1\\-\frac32&-\frac12\end{pmatrix}$.
```

```etapes Contrôle 2024-2025 : $A^2 - 4A = -4I_3$
Factoriser :: $A(A - 4I_3) = -4I_3$, donc $A \cdot \frac14(4I_3 - A) = I_3$.
Conclure :: $A^{-1} = I_3 - \frac14A$.
```

> [!retenir] Relation $A^2 + aA + bI = 0$ avec $b \ne 0$ : $A^{-1} = -\frac1b(A + aI)$.

Même idée avec une matrice nilpotente déguisée (TD 1, ex. 6) : $(A + I)^3 = 0$ donne $A^3 + 3A^2 + 3A + I = 0$, donc $A^{-1} = -(A^2 + 3A + 3I)$.

## Idée 3 · La formule 2 × 2 (TD 1, ex. 5)

Pour $A = \begin{pmatrix}a&b\\c&d\end{pmatrix}$ : $A^2 - (a + d)A + (ad - bc)I = 0$. Donc si $ad - bc \ne 0$ :

$$A^{-1} = \frac{1}{ad - bc}\begin{pmatrix}d & -b\\ -c & a\end{pmatrix}.$$

```html
<svg viewBox="0 0 300 100" style="width:100%;max-width:340px;display:block;margin:10px auto" role="img" aria-label="Inverse 2 par 2 : on échange a et d, on change le signe de b et c, on divise par le déterminant">
<g font-family="sans-serif" font-size="16" fill="currentColor">
<text x="20" y="40">a</text><text x="60" y="40">b</text><text x="20" y="80">c</text><text x="60" y="80">d</text>
<text x="100" y="62">→</text>
<text x="150" y="40" fill="#D9824F">d</text><text x="190" y="40">−b</text><text x="150" y="80">−c</text><text x="190" y="80" fill="#D9824F">a</text>
<text x="235" y="62" font-size="13">÷ (ad − bc)</text>
<path d="M28 45 L58 70" stroke="#D9824F" fill="none"/>
</g></svg>
```

Exemple : $\begin{pmatrix}1&2\\0&5\end{pmatrix}^{-1} = \frac15\begin{pmatrix}5&-2\\0&1\end{pmatrix} = \begin{pmatrix}1&-\frac25\\0&\frac15\end{pmatrix}$.

## Idée 4 · Gauss-Jordan : $(A \mid I) \to (I \mid A^{-1})$

On écrit $A$ et $I$ côte à côte et on fait **les mêmes opérations sur les lignes** ($L_i \leftarrow L_i + \lambda L_j$, échange, multiplication par un nombre non nul) jusqu'à obtenir $I$ à gauche.

```etapes TD 1, ex. 4 : $C = \begin{pmatrix}1&2&1\\1&2&-1\\-2&-2&-1\end{pmatrix}$
Pivot colonne 1 :: $L_2 \leftarrow L_2 - L_1$, $L_3 \leftarrow L_3 + 2L_1$ : lignes $(0, 0, -2)$ et $(0, 2, 1)$.
Échanger :: $L_2 \leftrightarrow L_3$ pour avoir un pivot non nul en (2,2).
Remonter :: on annule au-dessus des pivots, puis on divise chaque ligne par son pivot.
Résultat :: $C^{-1} = \begin{pmatrix}-1&0&-1\\\frac34&\frac14&\frac12\\\frac12&-\frac12&0\end{pmatrix}$.
```

> [!attention] Une matrice avec une ligne nulle n'est **pas** inversible (TD 1, ex. 4 : la matrice $B$ a sa 3e ligne nulle, $\det B = 0$).

## Ce qui tombe à l'examen

> [!prof] Les contrôles 2022-2023 à 2024-2025 et l'examen 2022-2023 du Pr Louartassi (1 h 30, documents et téléphone interdits) se ressemblent beaucoup : une puissance $A^n$, un inverse par polynôme annulateur, un déterminant et un système avec paramètre. Le contrôle 2024-2025 le précise : la rédaction est largement prise en compte. Question type : « Vérifie que $A^2 - 3A + 2I = 0$ et déduis-en que $A$ est inversible et $A^{-1}$. »

```etapes
Vérifier :: calculer $A^2$ et la combinaison demandée, sans sauter d'étape
Isoler I :: $A(A - 3I) = -2I$
Factoriser :: $A \cdot \left(-\frac12(A - 3I)\right) = I$
Conclure :: $A$ est inversible et $A^{-1} = -\frac12(A - 3I)$, avec la matrice écrite en entier
```

> [!astuce] Vérifie ton inverse en calculant un seul coefficient de $AA^{-1}$ : il doit valoir 1 sur la diagonale et 0 ailleurs.

> [!attention] Ce qui coûte des points : écrire $A - 3$ au lieu de $A - 3I$, et laisser $A^{-1}$ sous forme factorisée sans écrire la matrice. Pour une matrice carrée, $AB = I$ suffit : inutile de vérifier aussi $BA$.

## S'exercer

```exercice Exercices types
? $A = \begin{pmatrix}3&1\\5&2\end{pmatrix}$. Coefficient (1,2) de $A^{-1}$ ?
reponse: -1
= $\det A = 1$ ; $A^{-1} = \begin{pmatrix}2&-1\\-5&3\end{pmatrix}$.

? Si $A^2 - 5A + 6I = 0$, $A^{-1} = \frac16(\alpha I - A)$. Que vaut $\alpha$ ?
reponse: 5
= $A(5I - A) = 6I$.

? $A^2 = 2I - A$ (contrôle 2022-2023). $A^{-1} = \frac12(A + \beta I)$. Que vaut $\beta$ ?
reponse: 1
= $A^2 + A = 2I$, donc $A\cdot\frac12(A + I) = I$.

? Déterminant de $\begin{pmatrix}2&4\\1&2\end{pmatrix}$ ? (0 = non inversible)
reponse: 0
= $4 - 4 = 0$.
```

## Flashcards

```cartes
$A$ inversible :: il existe $B$ avec $AB = BA = I$ ; équivaut à $\det A \ne 0$.
Inverse 2×2 :: $\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
$(AB)^{-1}$ :: $B^{-1}A^{-1}$.
$A^2 + aA + bI = 0$, $b\ne0$ :: $A^{-1} = -\frac1b(A + aI)$.
Gauss-Jordan :: $(A\mid I) \to (I \mid A^{-1})$ par opérations sur les lignes.
Ligne nulle :: la matrice n'est pas inversible.
```

## QCM du chapitre

```qcm
? $A^2 - 3A + 2I = 0$. $A^{-1}$ vaut…
+ $\frac12(3I - A)$
- $\frac12(A - 3I)$
- $3I - A$
= $A(3I - A) = 2I$.

? $(AB)^{-1}$ vaut…
- $A^{-1}B^{-1}$
+ $B^{-1}A^{-1}$
- $AB$
= L'ordre s'inverse.

? $\begin{pmatrix}2&0\\0&4\end{pmatrix}^{-1}$ vaut…
- $\begin{pmatrix}-2&0\\0&-4\end{pmatrix}$
+ $\begin{pmatrix}\frac12&0\\0&\frac14\end{pmatrix}$
- $\begin{pmatrix}4&0\\0&2\end{pmatrix}$
= On inverse chaque coefficient diagonal.

? Une matrice carrée est inversible si et seulement si…
- tous ses coefficients sont non nuls
+ son déterminant est non nul
- elle est symétrique
= Critère du déterminant.

? Dans Gauss-Jordan, on agit sur…
+ les lignes seulement
- les colonnes seulement
- lignes et colonnes au choix
= Les mêmes opérations sur les lignes de $A$ et de $I$.

? Si $(A + I)^3 = 0$, alors…
- $A$ n'est jamais inversible
+ $A^{-1} = -(A^2 + 3A + 3I)$
- $A^{-1} = A^2 + 3A$
= $A^3 + 3A^2 + 3A = -I$.

? $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ vérifie toujours…
+ $A^2 - (a+d)A + (ad - bc)I = 0$
- $A^2 = I$
- $A^2 - (ad - bc)A = 0$
= Relation de Cayley-Hamilton en dimension 2 (TD 1, ex. 5).

? Une matrice avec une ligne nulle…
- est inversible
+ n'est pas inversible
- est nilpotente
= Son déterminant est nul.

? $A^2 - 4A = -4I$ donne $A^{-1} =$…
- $4I - A$
+ $I - \frac14A$
- $\frac14 A - I$
= $A\cdot\frac14(4I - A) = I$.

? Pour montrer que $Q$ est l'inverse de $P$ (carrées), il suffit de vérifier…
+ $PQ = I$
- $P + Q = I$
- $\det P = \det Q$
= Pour les matrices carrées, un côté suffit.
```
