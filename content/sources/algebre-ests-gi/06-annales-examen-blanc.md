---
id: annales-algebre-gi
titre: Contrôles et examens 2022-2025 corrigés · examen blanc
seance: Contrôles continus 2022-2023, 2023-2024, 2024-2025 · examens 2022-2023
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 5.

```exercice Vérifie ton prérequis
? $C = 3I_3 + B$ avec $B^3 = 0$. Combien de termes non nuls reste-t-il dans le binôme pour $C^n$ ($n \ge 2$) ?
reponse: 3
= $3^nI + n3^{n-1}B + \binom n2 3^{n-2}B^2$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « les questions s'enchaînent ».** Dans tous les sujets de l'EST Salé, la question 1 (« vérifier que… ») donne l'outil de la question 2. Si tu bloques, admets le résultat de la question précédente et continue.

> [!piege] Perdre des points de rédaction. Le contrôle 2024-2025 le dit : « la rédaction est largement prise en compte ». Écris la justification du binôme (les matrices commutent) et la récurrence complète.

À la fin, tu as fait les cinq sujets d'algèbre fournis, au format du jour J : 1 h 30, sans document ni téléphone.

## Idée 1 · Les sujets se ressemblent

| Sujet | Ex. 1 | Ex. 2 | Ex. 3 |
|---|---|---|---|
| CC 2022-2023 | $C^k = PD^kP^{-1}$, $\sum C^k$ | $A^2 = 2I - A$ → inverse | det, comatrice, inverse de $M$ |
| Examen 2022-2023 (A) | $C = 3I + B$, $B^3 = 0$ | Gauss | $E_m$ : inverse, det, paramètre |
| Examen 2022-2023 (B) | $A^2 - 3A + 2I = 0$, $A^n$, $\sum A^k$ | système $S_\alpha$ (3 cas) | |
| CC 2023-2024 | $C = 3I + B$ | $A^3 - A^2 - A + I = 0$ → inverse | det de $M_a$, inverse |
| CC 2024-2025 | $A$, $P$, $T = 2I + N$, $A^n$ | déterminants $D_1$, $D_2$ | |

## Idée 2 · Puissances (ex. 1 de chaque sujet)

```etapes Examen 2022-2023 (A) et CC 2023-2024 : $C = \begin{pmatrix}3&2&1\\0&3&4\\0&0&3\end{pmatrix}$, $B = \begin{pmatrix}0&2&1\\0&0&4\\0&0&0\end{pmatrix}$
$C - B = 3I_3$ :: calcul direct.
$B^2$, $B^3$ :: $B^2 = \begin{pmatrix}0&0&8\\0&0&0\\0&0&0\end{pmatrix}$, $B^3 = 0$, donc $B^n = 0$ pour $n\ge3$.
Binôme ($3I$ et $B$ commutent) :: $C^n = 3^nI + n3^{n-1}B + \frac{n(n-1)}{2}3^{n-2}B^2$.
Explicite :: $C^n = \begin{pmatrix}3^n & 2n3^{n-1} & n3^{n-1} + 4n(n-1)3^{n-2}\\0&3^n&4n3^{n-1}\\0&0&3^n\end{pmatrix}$.
Inversible ? :: oui : $\det C^n = (\det C)^n = 27^n \ne 0$.
```

```etapes Examen 2022-2023 (B) : $A = \begin{pmatrix}-1&-2\\3&4\end{pmatrix}$, $X^n = (X^2 - 3X + 2)Q(X) + aX + b$
Racines :: on remplace $X$ par 1 puis par 2 (racines de $X^2 - 3X + 2$) : $a + b = 1$ et $2a + b = 2^n$.
Coefficients :: $a = 2^n - 1$, $b = 2 - 2^n$.
Passer aux matrices :: $A^2 - 3A + 2I = 0$ donc $A^n = aA + bI = (2^n - 1)A + (2 - 2^n)I$.
Résultat :: $A^n = \begin{pmatrix}3 - 2^{n+1} & 2 - 2^{n+1}\\ 3\cdot2^n - 3 & 3\cdot 2^n - 2\end{pmatrix}$.
Somme ($2^{11} = 2048$) :: $\sum_{k=0}^{10}A^k = \begin{pmatrix}-4061&-4072\\6108&6119\end{pmatrix}$.
```

```etapes CC 2024-2025 : $A = \begin{pmatrix}3&-1&1\\2&0&2\\1&-1&3\end{pmatrix}$, $P = \begin{pmatrix}1&0&1\\1&1&1\\0&1&1\end{pmatrix}$, $Q = \begin{pmatrix}0&1&-1\\-1&1&0\\1&-1&1\end{pmatrix}$
Q1-Q2 :: $A^2 = \begin{pmatrix}8&-4&4\\8&-4&8\\4&-4&8\end{pmatrix}$, $A^2 - 4A = -4I_3$, $A^{-1} = I_3 - \frac14A$.
Q3 :: $PQ = I_3$, donc $P^{-1} = Q$.
Q4-Q5 :: $T = P^{-1}AP = \begin{pmatrix}2&0&1\\0&2&1\\0&0&2\end{pmatrix} = 2I + N$, $N^2 = 0$.
Q6-Q7 :: $T^n = 2^nI + n2^{n-1}N = 2^n(1 - n)I_3 + n2^{n-1}T$.
Q8-Q9 :: $A = PTP^{-1}$, récurrence $A^n = PT^nP^{-1}$, d'où $A^n = 2^n(1-n)I_3 + n2^{n-1}A$.
Q10 :: pour $n = -1$ : $2^{-1}\cdot 2\,I_3 - 2^{-2}A = I_3 - \frac14A = A^{-1}$. La formule reste vraie.
```

## Idée 3 · Inverses, déterminants, paramètres

```etapes CC 2023-2024, ex. 2 : $A = \begin{pmatrix}0&1&0\\-1&2&0\\1&0&-1\end{pmatrix}$
Puissances :: $A^2 = \begin{pmatrix}-1&2&0\\-2&3&0\\-1&1&1\end{pmatrix}$, $A^3 = \begin{pmatrix}-2&3&0\\-3&4&0\\0&1&-1\end{pmatrix}$.
Relation :: $A^3 - A^2 - A + I = 0$, donc $A(-A^2 + A + I) = I$.
Inverse :: $A^{-1} = -A^2 + A + I = \begin{pmatrix}2&-1&0\\1&0&0\\2&-1&-1\end{pmatrix}$.
```

```etapes CC 2023-2024, ex. 3 : $M_a = \begin{pmatrix}1&1&1\\1+a&1+a^2&a+a^2\\a&a^2&a^3\end{pmatrix}$
Déterminant :: $\det M_a = a(a - 1)^3(a + 1)$.
Condition :: $M_a$ inversible $\iff a \notin \{-1, 0, 1\}$.
$a = 2$ :: $\det M_2 = 6$ et $M_2^{-1} = \begin{pmatrix}\frac83&-\frac23&\frac16\\-2&1&-\frac12\\\frac13&-\frac13&\frac13\end{pmatrix}$.
```

> [!attention] Sur le scan, la valeur de $a$ de la question 3 est corrigée à la main ; nous avons lu $a = 2$.

```etapes Examen 2022-2023 (A), ex. 3 : $E_m = \begin{pmatrix}1&-1&2\\m&1-m&2m-2\\2&m&-3m-1\end{pmatrix}$
Inverses :: $E_0^{-1} = \begin{pmatrix}1&1&0\\4&5&-2\\2&2&-1\end{pmatrix}$, $E_1^{-1} = \begin{pmatrix}0&1&0\\-2&4&-1\\-\frac12&\frac32&-\frac12\end{pmatrix}$.
Déterminants :: $\det E_0 = -1$, $\det E_1 = -2$, donc $\det(E_0E_1) = 2$ et $\det(E_1E_1) = 4$.
Paramètre :: $\det E_m = -(m + 1)$ : $E_m$ inversible $\iff m \ne -1$.
```

CC 2022-2023, ex. 2 : $A = \begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$, $A^2 = 2I_3 - A$, donc $A^{-1} = \frac12(A + I_3)$.

## Ce qui tombe à l'examen

> [!prof] Les contrôles 2022-2023 à 2024-2025 et l'examen 2022-2023 du Pr Louartassi (1 h 30, documents et téléphone interdits) se ressemblent beaucoup : une puissance $A^n$, un inverse par polynôme annulateur, un déterminant et un système avec paramètre. Le contrôle 2024-2025 le précise : la rédaction est largement prise en compte. Refais l'examen blanc en 1 h 30, sans calculatrice ni téléphone, puis compare ta rédaction au corrigé.

```etapes
Ordre :: commencer par la puissance $A^n$, la plus régulière d'un sujet à l'autre
Rédaction :: une phrase de justification par résultat (commutation, inversibilité, cas)
Temps :: environ 20 minutes par exercice
Relire :: les calculs de produits matriciels, la source de la plupart des erreurs
```

> [!astuce] Les sujets 2022 à 2025 reprennent les mêmes modèles avec d'autres matrices : refaire les quatre corrigés vaut plus que lire dix exercices nouveaux.

> [!attention] Ce qui coûte des points : la rédaction. Une récurrence incomplète ou un binôme non justifié coûte des points même si le résultat est juste.

## S'exercer

```exercice Examen blanc (1 h 30)
? Ex. 1. $A = \begin{pmatrix}-1&-2\\3&4\end{pmatrix}$. Coefficient (2,2) de $A^{3}$ ?
reponse: 22
= $3\cdot 2^3 - 2 = 22$.

? Ex. 1 (suite). Coefficient (1,1) de $A^{-1}$ ?
reponse: 2
= $A^{-1} = \frac12(3I - A)$ : $\frac12(3 + 1) = 2$.

? Ex. 2. $\det M_a$ pour $a = 2$ ?
reponse: 6
= $2 \times 1 \times 3 = 6$.

? Ex. 2 (suite). Pour quelle valeur de $m$ la matrice $E_m$ n'est-elle pas inversible ?
reponse: -1
= $\det E_m = -(m+1)$.

? Ex. 3. Valeur de $D_1$ du CC 2024-2025 ?
reponse: 8
= Après $L_2 - L_1$, $L_3 - L_1$, $L_4 + L_1$ : $1\times(-2)(-2)(2)$.

? Ex. 3 (suite). $D_2$ pour $a = b = c = 1$ ?
reponse: 4
= $a + b + c + 1$.
```

## Flashcards

```cartes
Méthode « division euclidienne » :: $X^n = P(X)Q(X) + aX + b$ avec $P(A) = 0$ donne $A^n = aA + bI$.
Trouver $a$ et $b$ :: remplacer $X$ par les racines du polynôme annulateur.
Inverse d'une puissance :: $C^n$ inversible car $\det C^n = (\det C)^n \ne 0$.
Formule valable pour $n = -1$ ? :: comparer avec $A^{-1}$ trouvé par le polynôme annulateur.
Durée et règles des sujets :: 1 h 30, documents et téléphones interdits, rédaction notée.
```

## QCM du chapitre

```qcm
? Pour trouver $a$ et $b$ dans $X^n = (X-1)(X-2)Q + aX + b$, on…
+ remplace $X$ par 1 et par 2
- dérive deux fois
- développe $(X-1)(X-2)$
= Les deux racines annulent le premier terme.

? $C = 3I + B$ avec $B^3 = 0$ : $C^n$ contient…
- 2 termes
+ 3 termes
- $n$ termes
= $I$, $B$ et $B^2$.

? $\det M_a = a(a-1)^3(a+1)$ : $M_a$ est inversible pour…
- $a = 1$
+ $a = 2$
- $a = 0$
= Seuls $-1, 0, 1$ l'annulent.

? $A^3 - A^2 - A + I = 0$ donne $A^{-1} =$…
+ $-A^2 + A + I$
- $A^2 - A - I$
- $A^2 + A$
= $A(-A^2 + A + I) = I$.

? $\det(E_0E_1)$ avec $\det E_0 = -1$, $\det E_1 = -2$ vaut…
- $-3$
+ $2$
- $-2$
= Produit des déterminants.

? Dans le CC 2024-2025, $P^{-1}$ est…
- à calculer par Gauss
+ la matrice $Q$ donnée
- $P^T$
= On vérifie $PQ = I_3$.

? Dans $S_\alpha$, combien de cas faut-il discuter ?
- 2
+ 3
- 4
= $\alpha = 2$, $\alpha = -3$, et les autres valeurs.

? $\sum_{k=0}^{10} 2^{k+1}$ vaut…
- $2048$
+ $4094$
- $4096$
= $2(2^{11} - 1)$.

? La première question d'un exercice des sujets sert en général à…
+ donner un outil pour la suite
- piéger l'étudiant
- vérifier le cours
= Les questions s'enchaînent.

? Durée des sujets d'algèbre de l'EST Salé (GI) ?
- 1 h
+ 1 h 30
- 2 h
= Indiquée sur tous les sujets fournis.
```
