---
id: puissances-matrices
titre: Puissances de matrices · nilpotentes, binôme, A = PDP⁻¹
seance: Chapitre 1 · Matrices (puissances) · TD 1, exercices 3, 8 et 9
importance: 5
---

## Avant de commencer

Il faut connaître le binôme : $(a + b)^n = \sum_{k=0}^{n}\binom{n}{k}a^{n-k}b^k$, et $\binom{n}{2} = \frac{n(n-1)}{2}$.

```exercice Vérifie ton prérequis
? Combien vaut $\binom{5}{2}$ ?
reponse: 10
= $\frac{5 \times 4}{2} = 10$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « découper pour simplifier ».** On n'élève jamais une matrice à la puissance $n$ « à la main » : on l'écrit $\lambda I + N$ avec $N$ nilpotente, ou $PDP^{-1}$ avec $D$ diagonale. Les sujets te donnent toujours ce découpage dans une question précédente.

> [!piege] Appliquer le binôme à $(A + B)^n$ sans vérifier que $AB = BA$. Avec $\lambda I + N$, c'est toujours vrai car $I$ commute avec tout : **il faut l'écrire** dans la copie.

À la fin, tu sais calculer $A^n$ par les trois méthodes des sujets.

## Idée 1 · Les matrices simples

- **Diagonale** : $D = \mathrm{diag}(d_1, \dots, d_n)$ donne $D^n = \mathrm{diag}(d_1^n, \dots, d_n^n)$.
- **Nilpotente** : $N^p = 0$ pour un certain $p$. Une matrice triangulaire avec des zéros sur la diagonale est nilpotente.

```grille N strictement triangulaire : N³ = 0
~0 *2 *1
~0 ~0 *4
~0 ~0 ~0
```

Exemple : $N = \begin{pmatrix}0&2&1\\0&0&4\\0&0&0\end{pmatrix}$ donne $N^2 = \begin{pmatrix}0&0&8\\0&0&0\\0&0&0\end{pmatrix}$ et $N^3 = 0$.

## Idée 2 · Binôme de Newton : $A = \lambda I + N$

Si $AB = BA$, alors $(A + B)^n = \sum_{k} \binom nk A^{n-k}B^k$. Avec $N^2 = 0$ :

$$(\lambda I + N)^n = \lambda^n I + n\lambda^{n-1} N.$$

Avec $N^3 = 0$, on ajoute $\binom n2 \lambda^{n-2}N^2$.

```etapes Contrôle 2024-2025 : $T = \begin{pmatrix}2&0&1\\0&2&1\\0&0&2\end{pmatrix}$
Découper :: $T = 2I_3 + N$ avec $N = \begin{pmatrix}0&0&1\\0&0&1\\0&0&0\end{pmatrix}$ et $N^2 = 0_3$.
Justifier :: $2I_3$ et $N$ commutent ($I_3$ commute avec toute matrice).
Binôme :: tous les termes avec $N^k$, $k \ge 2$, sont nuls : $T^n = 2^n I_3 + n2^{n-1}N$.
Remplacer $N$ :: $N = T - 2I_3$ donne $T^n = 2^n(1 - n)I_3 + n2^{n-1}T$.
```

```etapes TD 1, ex. 8 : $A = \begin{pmatrix}1&-1&1\\0&1&-2\\0&0&1\end{pmatrix}$, $N = A - I$
Puissances de N :: $N^2 = \begin{pmatrix}0&0&2\\0&0&0\\0&0&0\end{pmatrix}$, $N^3 = 0$, donc $N^n = 0$ pour $n \ge 3$.
Binôme :: $A^n = I + nN + \frac{n(n-1)}{2}N^2$.
Résultat :: $A^n = \begin{pmatrix}1&-n&n^2\\0&1&-2n\\0&0&1\end{pmatrix}$ (le coefficient (1,3) vaut $n + n(n-1) = n^2$).
```

## Idée 3 · Diagonaliser : $A = PDP^{-1}$

Si $D = P^{-1}AP$ est diagonale, alors $A = PDP^{-1}$ et, par récurrence,

$$A^n = PD^nP^{-1}$$

car les $P^{-1}P$ du milieu se simplifient.

```flux Pourquoi ça marche
A² = PDP⁻¹·PDP⁻¹ -> P D (P⁻¹P) D P⁻¹ -> P D² P⁻¹
```

```etapes Contrôle 2022-2023 / TD 1 ex. 9 : $C = \begin{pmatrix}0&-1\\2&3\end{pmatrix}$, $P = \begin{pmatrix}1&1\\-1&-2\end{pmatrix}$
Inverse de P :: $\det P = -1$, $P^{-1} = \begin{pmatrix}2&1\\-1&-1\end{pmatrix}$.
D :: $P^{-1}CP = \begin{pmatrix}1&0\\0&2\end{pmatrix}$.
Puissance :: $C^k = PD^kP^{-1} = \begin{pmatrix}2 - 2^k & 1 - 2^k\\ 2^{k+1} - 2 & 2^{k+1} - 1\end{pmatrix}$.
Somme (avec $2^{11} = 2048$) :: $\sum_{k=0}^{10}2^k = 2047$, d'où $\sum_{k=0}^{10}C^k = \begin{pmatrix}-2025&-2036\\4072&4083\end{pmatrix}$.
```

## Idée 4 · Matrice de rotation (TD 1, ex. 3)

$A(\alpha) = \begin{pmatrix}\cos\alpha & -\sin\alpha\\ \sin\alpha & \cos\alpha\end{pmatrix}$. Les formules d'addition donnent $A(\alpha)A(\alpha') = A(\alpha + \alpha')$, donc $A(\alpha)^n = A(n\alpha)$.

## Ce qui tombe à l'examen

> [!prof] Les contrôles 2022-2023 à 2024-2025 et l'examen 2022-2023 du Pr Louartassi (1 h 30, documents et téléphone interdits) se ressemblent beaucoup : une puissance $A^n$, un inverse par polynôme annulateur, un déterminant et un système avec paramètre. Le contrôle 2024-2025 le précise : la rédaction est largement prise en compte. Exercice 1 de presque chaque sujet : calculer $A^n$, par le binôme ($A = \lambda I + N$) ou par $A = PDP^{-1}$, parfois suivi d'une somme $\sum A^k$.

```etapes
Décomposer :: $A = \lambda I + N$ et calculer $N^2$, $N^3$ jusqu'à trouver $0$
Justifier :: « $\lambda I$ et $N$ commutent, donc le binôme s'applique »
Développer :: $A^n = \sum_{k} \binom nk \lambda^{n-k} N^k$, en ne gardant que les $N^k$ non nuls
Vérifier :: remplacer $n$ par 1 (et par 0) dans la formule obtenue
```

> [!astuce] Le test $n = 1$ doit redonner $A$ et $n = 0$ doit redonner $I$. Ce contrôle de 30 secondes attrape la plupart des erreurs de coefficients binomiaux.

> [!attention] Ce qui coûte des points : ne pas écrire que les matrices commutent, et oublier de prouver la formule par récurrence quand le sujet le demande.

## S'exercer

```exercice Exercices types
? Avec $T = 2I + N$, $N^2 = 0$ : coefficient (1,3) de $T^3$ si $N$ a un 1 en position (1,3) ?
reponse: 12
= $T^3 = 8I + 3\cdot 4\,N$ : $3 \times 2^2 = 12$.

? Coefficient (1,3) de $A^{5}$ pour la matrice du TD 1, ex. 8 ?
reponse: 25
= $n^2 = 25$.

? Coefficient (1,1) de $C^{3}$ pour $C = \begin{pmatrix}0&-1\\2&3\end{pmatrix}$ ?
reponse: -6
= $2 - 2^3 = -6$.

? $D = \mathrm{diag}(1, 2, 3)$ : coefficient (3,3) de $D^4$ ?
reponse: 81
= $3^4$.
```

## Flashcards

```cartes
Binôme pour matrices :: valable si les deux matrices commutent ($AB = BA$).
$(\lambda I + N)^n$ avec $N^2 = 0$ :: $\lambda^nI + n\lambda^{n-1}N$.
Matrice nilpotente :: $N^p = 0$ pour un $p$ ; ex. triangulaire à diagonale nulle.
$A = PDP^{-1}$ :: $A^n = PD^nP^{-1}$.
Puissance d'une diagonale :: on élève chaque coefficient diagonal.
$A(\alpha)^n$ (rotation) :: $A(n\alpha)$.
```

## QCM du chapitre

```qcm
? Pourquoi peut-on appliquer le binôme à $(2I + N)^n$ ?
- parce que $N$ est nilpotente
+ parce que $2I$ et $N$ commutent
- parce que $N$ est triangulaire
= Condition du binôme : les matrices commutent.

? Si $N^2 = 0$, $(3I + N)^n$ vaut…
+ $3^nI + n3^{n-1}N$
- $3^nI + N^n$
- $3^nI$
= Les termes en $N^k$, $k\ge2$, sont nuls.

? $\mathrm{diag}(2, -1)^3$ vaut…
- $\mathrm{diag}(6, -3)$
+ $\mathrm{diag}(8, -1)$
- $\mathrm{diag}(8, 1)$
= On élève chaque coefficient.

? Si $A = PDP^{-1}$, alors $A^n$ vaut…
- $P^nD^nP^{-n}$
+ $PD^nP^{-1}$
- $D^n$
= Les $P^{-1}P$ se simplifient.

? Une matrice triangulaire supérieure à diagonale nulle d'ordre 3 vérifie…
- $N^2 = 0$ toujours
+ $N^3 = 0$
- $N = 0$
= Elle est nilpotente d'indice au plus 3.

? $\sum_{k=0}^{10}2^k$ vaut…
- $2048$
+ $2047$
- $1024$
= $2^{11} - 1$.

? $A(\alpha)A(\beta)$ (rotations) vaut…
+ $A(\alpha + \beta)$
- $A(\alpha\beta)$
- $A(\alpha) + A(\beta)$
= Formules d'addition du cosinus et du sinus.

? Pour prouver $A^n = PT^nP^{-1}$ pour tout $n$, on fait…
- un calcul direct
+ une récurrence
- un déterminant
= C'est ce que demande la question 8 du contrôle 2024-2025.

? Avec $T^n = 2^nI + n2^{n-1}N$ et $N = T - 2I$, on obtient…
+ $2^n(1-n)I + n2^{n-1}T$
- $2^nI + n2^{n-1}T$
- $2^n(1+n)I - n2^{n-1}T$
= $2^n - n2^{n-1}\cdot 2 = 2^n(1 - n)$.

? $N = \begin{pmatrix}0&1\\0&0\end{pmatrix}$, $N^2$ vaut…
- $N$
+ $0$
- $I$
= Exemple de matrice nilpotente.
```
