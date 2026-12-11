---
id: numeration
titre: Systèmes de numération · bases 2, 8, 10, 16 et conversions
seance: Chapitre 1 (Prof. Ikidid) · TD 1 ex. 1 · série 2 ex. 1
importance: 5
---

## Avant de commencer

Il faut savoir calculer des puissances de 2 : $2^0 = 1$, $2^1 = 2$, … $2^{10} = 1024$.

```exercice Vérifie ton prérequis
? Combien vaut $2^7$ ?
reponse: 128
= $2^7 = 128$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « poids des positions ».** Dans $(1023)_4$, chaque chiffre est multiplié par une puissance de la base : $1\times4^3 + 0\times4^2 + 2\times4 + 3 = 75$. Toutes les conversions viennent de là.

> [!piege] Lire les restes des divisions successives **dans le mauvais sens**. Le premier reste obtenu est le chiffre de **droite** (poids faible).

À la fin, tu passes d'une base à l'autre en entiers et en nombres à virgule.

## Idée 1 · Une base, des symboles, des poids

Un nombre $N = (a_{n-1}\dots a_1a_0)_b$ vaut $\sum a_i b^i$, avec chaque chiffre $a_i < b$.

| Base | Nom | Symboles |
|---|---|---|
| 2 | binaire | 0, 1 |
| 8 | octal | 0 à 7 |
| 10 | décimal | 0 à 9 |
| 16 | hexadécimal | 0 à 9, A (10) à F (15) |

```grille Poids des bits d'un octet
#cols: b7 b6 b5 b4 b3 b2 b1 b0
#rows: poids bits
*128 *64 *32 *16 *8 *4 *2 *1
1 0 1 1 1 0 0 1
```

$(10111001)_2 = 128 + 32 + 16 + 8 + 1 = 185$.

> [!attention] Erreur de diapo (exemple 2, Prof. Ikidid) : le nombre est écrit $(10110101)_2$ mais la grille des poids et le calcul utilisent $1\,0\,1\,1\,1\,0\,0\,1$. Or $(10110101)_2 = 181$ ; c'est $(10111001)_2$ qui vaut 185.

> [!piege] Un nombre comme $(18095)_8$ n'existe pas : 8 et 9 ne sont pas des chiffres octaux.

## Idée 2 · Décimal → base b : divisions successives

```etapes 4701 en binaire
Diviser par 2 :: 4701 → reste 1, 2350 → 0, 1175 → 1, 587 → 1, 293 → 1, 146 → 0, 73 → 1, 36 → 0, 18 → 0, 9 → 1, 4 → 0, 2 → 0, 1 → 1.
Lire de bas en haut :: $(1001001011101)_2$.
Vérifier :: $4096 + 512 + 64 + 16 + 8 + 4 + 1 = 4701$.
```

```python
n = 4701
print(bin(n), oct(n), hex(n))
print(int("77210", 8), int("C4F3", 16), int("10101", 2))
```

```sortie
0b1001001011101 0o11135 0x125d
32392 50419 21
```

## Idée 3 · Binaire ↔ octal ↔ hexadécimal : par paquets

- Octal : paquets de **3 bits** depuis la droite ($8 = 2^3$).
- Hexadécimal : paquets de **4 bits** ($16 = 2^4$).

```flux 11100010001 en hexadécimal
111 0001 0001 -> 7 1 1 -> (711)H
```

Et en octal : $11\,100\,010\,001 \to 3\,4\,2\,1 = (3421)_8$.

## Idée 4 · Nombres à virgule

- **Partie fractionnaire → décimal** : poids négatifs $b^{-1}, b^{-2}, \dots$
- **Décimal → base b** : on **multiplie** la partie fractionnaire par $b$ et on garde les parties entières, **dans l'ordre**.

```etapes Série 2, ex. 1 : $(10{,}5625)_{10}$ en base 2
Partie entière :: $10 = (1010)_2$.
Multiplications :: $0{,}5625\times2 = 1{,}125$ → 1 ; $0{,}125\times2 = 0{,}25$ → 0 ; $0{,}25\times 2 = 0{,}5$ → 0 ; $0{,}5\times2 = 1$ → 1.
Résultat :: $(1010{,}1001)_2$, puis par paquets : $(A{,}9)_{16}$ et $(12{,}44)_8$.
```

Autres résultats de la série 2 : $(1011{,}0011)_2 = 11{,}1875$ ; $(7{,}7)_8 = 7{,}875$ ; $(4B{,}CC)_{16} = 75{,}796875$.

## Ce qui tombe à l'examen

> [!prof] Aucun examen complet d'architecture n'a été fourni : ce qui suit s'appuie sur « Quelques exercices pour réviser » (dossier des sujets 2022-2023) et sur les TD de la filière. Attends-toi à 1 h 30 d'exercices de codage (bases, complément à 2, IEEE 754, ASCII), plus quelques questions de cours sur Von Neumann et la mémoire. Les conversions entre bases ouvrent presque chaque exercice : un résultat faux ici fausse tout ce qui suit.

```etapes
Base b vers décimal :: somme des chiffres multipliés par leurs poids $b^k$
Décimal vers base b :: divisions successives, restes lus de bas en haut
Binaire et hexadécimal :: paquets de 4 bits ; binaire et octal : paquets de 3
Partie fractionnaire :: multiplications successives par b, parties entières lues de haut en bas
```

> [!astuce] Vérifie chaque conversion en refaisant le chemin inverse. Pour l'hexadécimal, apprends par cœur les 16 paquets de 4 bits : c'est la conversion la plus rapide du sujet.

> [!attention] Ce qui coûte des points : lire les restes dans le mauvais sens, et écrire un chiffre impossible dans la base (8 ou 9 en octal).

## S'exercer

```exercice Exercices types
? $(175)_8$ en décimal ?
reponse: 125
= $64 + 56 + 5$.

? $(A24)_{16}$ en décimal ?
reponse: 2596
= $10\times256 + 2\times16 + 4$.

? $(10101)_{8}$ en décimal (TD 1, ex. 1.3) ?
reponse: 4161
= $8^4 + 8^2 + 1 = 4096 + 64 + 1$.

? Combien d'entiers positifs (0 compris) peut-on coder sur 2 octets ?
reponse: 65536
= $2^{16}$.

? $(0{,}101)_2$ en décimal ?
reponse: 0.625
= $0{,}5 + 0{,}125$.
```

## Flashcards

```cartes
Valeur de $(a_{n-1}\dots a_0)_b$ :: $\sum a_ib^i$.
Décimal → binaire (entier) :: divisions par 2, restes lus de bas en haut.
Décimal → binaire (fraction) :: multiplications par 2, parties entières lues dans l'ordre.
Binaire → hexadécimal :: paquets de 4 bits depuis la virgule.
Binaire → octal :: paquets de 3 bits.
Entiers codables sur $n$ bits :: $2^n$ valeurs, de 0 à $2^n - 1$.
A, B, C, D, E, F :: 10, 11, 12, 13, 14, 15.
```

## QCM du chapitre

```qcm
? $(1111)_2$ vaut…
- 16
+ 15
- 11
= $8 + 4 + 2 + 1$.

? Pour passer du binaire à l'hexadécimal, on groupe les bits par…
- 2
- 3
+ 4
= $16 = 2^4$.

? Les restes des divisions successives se lisent…
- de haut en bas
+ de bas en haut
- dans n'importe quel ordre
= Le premier reste est le bit de poids faible.

? $(F)_{16}$ en binaire…
+ 1111
- 1110
- 10000
= $15$.

? Sur un octet, on peut coder…
- 255 valeurs
+ 256 valeurs
- 128 valeurs
= $2^8$, de 0 à 255.

? $(0{,}75)_{10}$ en binaire…
+ $0{,}11$
- $0{,}101$
- $0{,}111$
= $0{,}5 + 0{,}25$.

? $(10)_{16}$ vaut en décimal…
- 10
+ 16
- 2
= $1\times16$.

? $(12)_8$ vaut en décimal…
+ 10
- 12
- 8
= $8 + 2$.

? $(18095)_8$ est…
- égal à 8269
+ invalide
- un nombre octal pair
= 8 et 9 ne sont pas des chiffres octaux.

? $(711)_{16}$ en décimal…
- 711
+ 1809
- 1817
= $7\times256 + 16 + 1$.
```
