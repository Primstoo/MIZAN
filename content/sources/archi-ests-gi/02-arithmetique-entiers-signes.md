---
id: arithmetique-signes
titre: Arithmétique binaire et entiers signés · complément à 2, débordement
seance: Chapitre 1 Codage (Pr Khtira) · TD 1 ex. 2 · série 2 ex. 4
importance: 5
---

## Avant de commencer

Il faut savoir poser une addition avec retenue en décimal.

```exercice Vérifie ton prérequis
? En binaire, $1 + 1$ s'écrit $10$. Quel est le chiffre de retenue ?
reponse: 1
= $1 + 1 = 2 = (10)_2$ : on écrit 0 et on retient 1.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « compteur kilométrique ».** Sur 8 bits, après $11111111$ on revient à $00000000$. Le complément à 2 utilise ce tour de compteur : $-1$ est la valeur juste avant 0, donc $11111111$.

> [!piege] Oublier de **fixer le nombre de bits**. $-58$ n'a pas de complément à 2 « tout court » : il en a un sur 8 bits, un autre sur 16 bits.

À la fin, tu calcules en binaire et tu codes un entier négatif en complément à 2, en repérant les débordements.

## Idée 1 · Les quatre opérations

| Addition | Résultat |
|---|---|
| $0 + 0$ | 0 |
| $0 + 1$ | 1 |
| $1 + 1$ | 0, retenue 1 |
| $1 + 1 + 1$ | 1, retenue 1 |

```etapes TD 1 : $1111 + 0101$
Colonne de droite :: $1 + 1 = 10$ : on écrit 0, retenue 1.
Colonne 2 :: $1 + 0 + 1 = 10$ : 0, retenue 1.
Colonne 3 :: $1 + 1 + 1 = 11$ : 1, retenue 1.
Colonne 4 :: $1 + 0 + 1 = 10$ : 0, retenue 1, qui sort à gauche : $10100$ ($15 + 5 = 20$).
```

La **multiplication** est une suite de décalages et d'additions : $1100 \times 101 = 1100 + 110000 = 111100$ ($12\times5 = 60$). La **division** se pose comme en décimal : $100100 / 11 = 1100$ ($36 / 3 = 12$).

```python
print(bin(0b1111 + 0b0101), bin(0b1100 * 0b101), bin(0b100100 // 0b11))
print(bin(0b11001110 - 0b1010011))
```

```sortie
0b10100 0b111100 0b1100
0b1111011
```

## Idée 2 · Trois façons de coder un négatif sur n bits

| Codage | Règle | $-5$ sur 8 bits |
|---|---|---|
| signe + valeur absolue | bit de gauche = signe | 10000101 |
| complément à 1 | on inverse tous les bits | 11111010 |
| **complément à 2** | complément à 1, puis $+1$ | **11111011** |

> [!retenir] En complément à 2 sur $n$ bits, on code de $-2^{n-1}$ à $2^{n-1} - 1$. Sur 8 bits : de $-128$ à $+127$. Un seul zéro, et l'addition marche « telle quelle ».

```etapes Série 2, ex. 4 : 37 et −58 sur 8 bits
37 :: $00100101$.
58 :: $00111010$ ; complément à 1 : $11000101$ ; $+1$ : $-58 = 11000110$.
37 + (−58) :: $00100101 + 11000110 = 11101011$, qui est $-21$ (complément à 2 de $00010101$). Pas de débordement.
37 − (−58) :: $37 + 58 = 00100101 + 00111010 = 01011111 = 95$. Pas de débordement ($95 \le 127$).
```

```python
print(format(-58 & 0xFF, "08b"), format((37 - 58) & 0xFF, "08b"))
print(format(-519 & 0xFFFF, "016b"))
```

```sortie
11000110 11101011
1111110111111001
```

## Idée 3 · Le débordement

On additionne deux nombres **de même signe** et on obtient un résultat **de signe opposé** : il y a débordement (overflow). La retenue qui sort à gauche, elle, est ignorée en complément à 2.

```flux Repérer un débordement sur 8 bits
positif + positif -> bit de signe à 1 ? -> débordement
négatif + négatif -> bit de signe à 0 ? -> débordement
```

Exemple : $01101011 + 10111101$ (TD 1) : $107 + (-67) = 40$, signes différents, **pas** de débordement ; la retenue sortante est ignorée et il reste $00101000$.

## Ce qui tombe à l'examen

> [!prof] Aucun examen complet d'architecture n'a été fourni : ce qui suit s'appuie sur « Quelques exercices pour réviser » (dossier des sujets 2022-2023) et sur les TD de la filière. Attends-toi à 1 h 30 d'exercices de codage (bases, complément à 2, IEEE 754, ASCII), plus quelques questions de cours sur Von Neumann et la mémoire. Question type : coder un négatif en complément à 2 sur 8 ou 16 bits, puis faire une addition et dire s'il y a débordement.

```etapes
Fixer n :: écrire le nombre de bits avant tout calcul
Complément à 2 :: écrire $|x|$ en binaire, inverser tous les bits, ajouter 1
Additionner :: poser l'addition bit à bit et ignorer la retenue qui sort
Débordement :: deux opérandes de même signe et un résultat de signe opposé
```

> [!astuce] Raccourci pour le complément à 2 : recopie les bits de droite jusqu'au premier 1 inclus, puis inverse tous les autres. Une seule passe, sans addition.

> [!attention] Ce qui coûte des points : un complément à 2 sans nombre de bits, et confondre la retenue finale avec un débordement.

## S'exercer

```exercice Exercices types
? Valeur décimale de $11111111$ en complément à 2 sur 8 bits ?
reponse: -1
= C'est le complément à 2 de $00000001$.

? Plus petit entier codable en complément à 2 sur 8 bits ?
reponse: -128
= $-2^7$.

? $10110 \times 1011$ en décimal ?
reponse: 242
= $22 \times 11$.

? $110000 / 110$ en décimal ?
reponse: 8
= $48 / 6$.

? Combien de bits à 1 dans le complément à 2 de $-58$ sur 8 bits ?
reponse: 4
= $11000110$.
```

## Flashcards

```cartes
$1 + 1$ en binaire :: 0, retenue 1.
Complément à 1 :: on inverse tous les bits.
Complément à 2 :: complément à 1 puis $+1$.
Intervalle en complément à 2 sur $n$ bits :: $[-2^{n-1}, 2^{n-1} - 1]$.
Débordement :: deux opérandes de même signe, résultat de signe contraire.
Retenue sortante en complément à 2 :: ignorée.
Multiplier par 2 en binaire :: décaler d'un rang à gauche (ajouter un 0).
```

## QCM du chapitre

```qcm
? $-1$ sur 8 bits en complément à 2 s'écrit…
- 10000001
+ 11111111
- 11111110
= Complément à 1 de $00000001$ puis $+1$.

? Sur 8 bits en complément à 2, le plus grand positif est…
- 255
+ 127
- 128
= $2^7 - 1$.

? $0110 + 0011$ vaut…
+ 1001
- 1010
- 0111
= $6 + 3 = 9$.

? Le complément à 1 de $00101100$ est…
- 00101101
+ 11010011
- 11010100
= On inverse chaque bit.

? $100 + 100$ (positifs sur 8 bits signés) donne…
- 200 sans problème
+ un débordement
- 0
= $200 > 127$.

? Avec signe + valeur absolue, zéro a…
- une représentation
+ deux représentations
- trois représentations
= $+0$ et $-0$.

? Multiplier un binaire par 4 revient à…
- ajouter 4
+ le décaler de 2 rangs à gauche
- inverser ses bits
= $4 = 2^2$.

? $-5$ en complément à 2 sur 8 bits est…
+ 11111011
- 10000101
- 11111010
= $00000101 \to 11111010 \to 11111011$.

? Additionner un positif et un négatif…
- déborde toujours
+ ne déborde jamais
- déborde une fois sur deux
= Le résultat est entre les deux.

? $11001110 - 1010011$ vaut en décimal…
- 129
+ 123
- 83
= $206 - 83$.
```
