---
id: systemes-lineaires
titre: Systèmes linéaires · écriture AX = B, pivot de Gauss, paramètre, Cramer
seance: Chapitre 3 · Systèmes linéaires (polycopié d'exercices résolus)
importance: 5
---

## Avant de commencer

Il faut savoir résoudre deux équations à deux inconnues par combinaison.

```exercice Vérifie ton prérequis
? $x + y = 5$ et $x - y = 1$. Combien vaut $x$ ?
reponse: 3
= En additionnant : $2x = 6$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « escalier ».** Le pivot de Gauss transforme le système en escalier (triangulaire) : la dernière équation n'a qu'une inconnue, et on remonte.

> [!piege] Diviser par une expression qui contient le paramètre sans vérifier qu'elle est non nulle. Chaque valeur qui l'annule est **un cas à part**.

À la fin, tu sais résoudre un système 3 × 3, avec ou sans paramètre, et dire s'il a 0, 1 ou une infinité de solutions.

## Idée 1 · Écrire $AX = B$

$\begin{cases}x + y - z = 1\\2x + 3y + \alpha z = 3\\x + \alpha y + 3z = -3\end{cases}$ s'écrit $A_\alpha X = B$ avec

$$A_\alpha = \begin{pmatrix}1&1&-1\\2&3&\alpha\\1&\alpha&3\end{pmatrix},\quad X = \begin{pmatrix}x\\y\\z\end{pmatrix},\quad B = \begin{pmatrix}1\\3\\-3\end{pmatrix}.$$

Si $A$ est inversible, l'unique solution est $X = A^{-1}B$.

## Idée 2 · Le pivot de Gauss

```flux Les trois issues
système en escalier -> dernière ligne 0 = c (c ≠ 0) : aucune solution
système en escalier -> autant de pivots que d'inconnues : une solution
système en escalier -> une ligne 0 = 0 : infinité de solutions
```

```etapes Examen 2022-2023 (1re session), ex. 2 : $2x + z = 2$, $x + y = 1$, $2x + 3y - z = -1$
Réordonner :: on prend $x + y = 1$ comme 1re ligne (pivot 1).
Éliminer x :: $L_2 \leftarrow L_2 - 2L_1$ : $-2y + z = 0$ ; $L_3 \leftarrow L_3 - 2L_1$ : $y - z = -3$.
Éliminer y :: $L_3 \leftarrow 2L_3 + L_2$ : $-z = -6$, donc $z = 6$.
Remonter :: $y = z/2 = 3$, puis $x = 1 - y = -2$. Solution : $(-2, 3, 6)$.
```

## Idée 3 · Système avec paramètre (3 cas)

```etapes Examen 2022-2023 (2e sujet), ex. 2 : système $S_\alpha$ ci-dessus
Pivot :: $L_2 - 2L_1$ et $L_3 - L_1$ donnent $y + (\alpha + 2)z = 1$ et $(\alpha - 1)y + 4z = -4$.
Éliminer y :: $L_3 - (\alpha - 1)L_2$ : $\big(4 - (\alpha - 1)(\alpha + 2)\big)z = -4 - (\alpha - 1)$, soit $(2 - \alpha)(3 + \alpha)z = -(3 + \alpha)$.
Cas 1, $\alpha \ne 2$ et $\alpha \ne -3$ :: une solution : $z = \frac{1}{\alpha - 2}$, $y = \frac{-4}{\alpha - 2}$, $x = \frac{\alpha + 3}{\alpha - 2}$.
Cas 2, $\alpha = 2$ :: la dernière ligne devient $0 = -5$ : aucune solution.
Cas 3, $\alpha = -3$ :: la dernière ligne devient $0 = 0$ : infinité de solutions $x = 0$, $y = 1 + z$, $z$ quelconque.
```

```html
<svg viewBox="0 0 300 90" style="width:100%;max-width:360px;display:block;margin:10px auto" role="img" aria-label="Axe des valeurs du paramètre alpha : deux valeurs interdites, -3 et 2, partout ailleurs une solution unique">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<line x1="10" y1="45" x2="290" y2="45" stroke="currentColor"/>
<circle cx="90" cy="45" r="5" fill="#D9824F"/><text x="78" y="30">α = −3</text><text x="58" y="70">infinité</text>
<circle cx="210" cy="45" r="5" fill="#D9824F"/><text x="198" y="30">α = 2</text><text x="180" y="70">aucune</text>
<text x="120" y="85">ailleurs : solution unique</text>
</g></svg>
```

> [!retenir] Le coefficient de la dernière ligne est, au signe près, le **déterminant** : $\det A_\alpha = -(\alpha - 2)(\alpha + 3)$. Les cas spéciaux sont ses racines.

Pour $\alpha = 1$ : $A_1^{-1} = \begin{pmatrix}2&-1&1\\-\frac54&1&-\frac34\\-\frac14&0&\frac14\end{pmatrix}$ et $X = A_1^{-1}B = (-4, 4, -1)$ ; c'est bien la formule du cas 1 avec $\alpha = 1$.

## Idée 4 · Formules de Cramer

Si $\det A \ne 0$, $x_i = \frac{\det A_i}{\det A}$, où $A_i$ est $A$ dont on a remplacé la colonne $i$ par $B$. Pratique en $2 \times 2$, lourd au-delà : Gauss est plus rapide.

Exemple : $\begin{cases}2x + y = 5\\x - y = 1\end{cases}$ : $\det A = -3$, $x = \frac{\begin{vmatrix}5&1\\1&-1\end{vmatrix}}{-3} = \frac{-6}{-3} = 2$, $y = 1$.

## Ce qui tombe à l'examen

> [!prof] Les contrôles 2022-2023 à 2024-2025 et l'examen 2022-2023 du Pr Louartassi (1 h 30, documents et téléphone interdits) se ressemblent beaucoup : une puissance $A^n$, un inverse par polynôme annulateur, un déterminant et un système avec paramètre. Le contrôle 2024-2025 le précise : la rédaction est largement prise en compte. Système avec paramètre : la question classique distingue trois cas (une solution, aucune, une infinité).

```etapes
Écrire :: le système sous forme $AX = B$
Pivot :: échelonner par la méthode de Gauss
Discuter :: chaque valeur du paramètre qui annule un pivot est un cas à part
Conclure :: donner l'ensemble des solutions dans chaque cas
```

> [!astuce] Calcule d'abord $\det A$ : les valeurs qui l'annulent sont exactement les cas particuliers à étudier. Hors de ces valeurs, Cramer ou le pivot donnent la solution unique.

> [!attention] Ce qui coûte des points : diviser par une expression du paramètre sans vérifier qu'elle est non nulle, et oublier le cas sans solution.

## S'exercer

```exercice Exercices types
? Dans $S_\alpha$, pour $\alpha = 3$, combien vaut $z$ ?
reponse: 1
= $z = \frac{1}{\alpha - 2} = 1$.

? Dans $S_\alpha$, pour $\alpha = 3$, combien vaut $x$ ?
reponse: 6
= $x = \frac{3 + 3}{1} = 6$.

? Combien de valeurs de $\alpha$ rendent $A_\alpha$ non inversible ?
reponse: 2
= $\alpha = 2$ et $\alpha = -3$.

? Cramer : $3x + 2y = 7$, $x + y = 3$. Combien vaut $x$ ?
reponse: 1
= $\det A = 1$, $\det A_1 = 7 - 6 = 1$.
```

## Flashcards

```cartes
Écriture matricielle :: $AX = B$ ; si $A$ inversible, $X = A^{-1}B$.
Pivot de Gauss :: opérations sur les lignes pour obtenir un système en escalier.
Ligne $0 = c$, $c \ne 0$ :: aucune solution.
Ligne $0 = 0$ :: infinité de solutions (une inconnue libre).
Cramer :: $x_i = \det A_i / \det A$, colonne $i$ remplacée par $B$.
Cas spéciaux d'un système à paramètre :: les valeurs qui annulent $\det A$.
```

## QCM du chapitre

```qcm
? Si $\det A \ne 0$, le système $AX = B$ a…
+ une seule solution
- pas de solution
- une infinité de solutions
= $X = A^{-1}B$.

? Après Gauss, la dernière ligne est $0 = 4$. Le système…
- a une infinité de solutions
+ n'a pas de solution
- a une solution nulle
= Équation impossible.

? Après Gauss, la dernière ligne est $0 = 0$ (3 inconnues, 2 pivots). Le système…
+ a une infinité de solutions
- n'a pas de solution
- a une seule solution
= Une inconnue reste libre.

? $L_3 \leftarrow L_3 - 2L_1$ dans un système…
- change l'ensemble des solutions
+ donne un système équivalent
- divise les solutions par 2
= Opération élémentaire réversible.

? Dans $S_\alpha$, le cas $\alpha = 2$ donne…
- une solution
+ aucune solution
- une infinité
= $0\cdot z = -5$.

? Dans $S_\alpha$, le cas $\alpha = -3$ donne…
- pas de solution
+ une infinité de solutions
- une solution
= $0\cdot z = 0$.

? Dans Cramer, $A_2$ est $A$ où l'on a remplacé…
- la ligne 2 par $B$
+ la colonne 2 par $B$
- la colonne 2 par 0
= Colonne de l'inconnue cherchée.

? Les valeurs spéciales d'un paramètre se trouvent en…
+ annulant le déterminant
- annulant le second membre
- prenant le paramètre nul
= Ce sont les cas où $A$ n'est pas inversible.

? $\begin{cases}2x+z=2\\x+y=1\\2x+3y-z=-1\end{cases}$ a pour solution…
- $(1, 0, 0)$
+ $(-2, 3, 6)$
- $(2, -1, -2)$
= Vérification : $-4 + 6 = 2$, $-2 + 3 = 1$, $-4 + 9 - 6 = -1$.

? Pour un système avec paramètre, la copie doit…
- donner une seule réponse
+ traiter chaque cas séparément
- éviter les cas particuliers
= L'énoncé l'indique : « 3 cas à discuter ».
```
