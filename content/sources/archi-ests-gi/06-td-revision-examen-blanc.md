---
id: td-revision-archi
titre: TD corrigés, exercices de révision et examen blanc
seance: TD 1 (table des conversions) · « Quelques exercices pour réviser » · questions de cours
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 5.

```exercice Vérifie ton prérequis
? $(DEA)_{16}$ en décimal ?
reponse: 3562
= $13\times256 + 14\times16 + 10$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « passer par le binaire ».** Entre l'octal et l'hexadécimal, on ne passe jamais par le décimal : on écrit le binaire, puis on regroupe par 3 ou par 4.

> [!piege] Rendre un résultat IEEE 754 sans le découper en 1 + 8 + 23 bits. Le correcteur doit voir le signe, l'exposant biaisé et la mantisse.

À la fin, tu as refait toute la table du TD 1, les exercices de révision des anciens sujets et un examen blanc.

## Idée 1 · TD 1, exercice 1 : la table complète

| Décimal | Binaire | Octal | Hexadécimal |
|---|---|---|---|
| 32392 | 111111010001000 | 77210 | 7E88 |
| 50419 | 1100010011110011 | 142363 | C4F3 |
| 3421 | 110101011101 | 6535 | D5D |
| 4701 | 1001001011101 | 11135 | 125D |
| 1809 | 11100010001 | 3421 | 711 |
| 2397 | 100101011101 | 4535 | 95D |
| 257 | 100000001 | 401 | 101 |
| 65793 | 10000000100000001 | 200401 | 10101 |
| 4161 | 1000001000001 | 10101 | 1041 |
| 21 | 10101 | 25 | 15 |

```python
for n in [32392, 50419, 3421, 257, 65793]:
    print(n, bin(n)[2:], oct(n)[2:], hex(n)[2:].upper())
```

```sortie
32392 111111010001000 77210 7E88
50419 1100010011110011 142363 C4F3
3421 110101011101 6535 D5D
257 100000001 401 101
65793 10000000100000001 200401 10101
```

TD 1, ex. 1.2 : $2^8 = 256$, $2^{16} = 65\,536$, $2^{24} = 16\,777\,216$ entiers positifs. Ex. 1.3 : $10101$ vaut 21 en base 2, 4161 en base 8, 65793 en base 16. Ex. 2.3 : $79 \times 52 = 4108 = (1000000001100)_2$.

## Idée 2 · Exercices de révision (sujets 2022-2023)

```etapes Corrigés
DEA en binaire :: $D = 1101$, $E = 1110$, $A = 1010$ : $(110111101010)_2$ ; en décimal 3562.
5196 en binaire :: $(1010001001100)_2$.
−519 sur 16 bits :: $519 = 0000\,0010\,0000\,0111$ ; complément à 2 : $1111\,1101\,1111\,1001 = (FDF9)_{16}$.
5,5 en IEEE 754 :: $101{,}1 = 1{,}011\times2^2$ ; exposant 129 : $40B00000$.
19,6 en IEEE 754 :: $10011{,}1001\,1001\dots = 1{,}0011\,1001\dots\times2^4$ ; exposant 131 ; arrondi : $419CCCCD$.
1,0 en IEEE 754 :: exposant 127, mantisse nulle : $3F800000$.
```

```etapes Base b quelconque : $X = \sum c_i b^i$
0 et 1 en base b :: ils s'écrivent 0 et 1, quelle que soit la base.
Intervalle des $c_i$ :: $0 \le c_i \le b - 1$.
b en base b :: il s'écrit $10$ : $b = 1\times b^1 + 0$.
Plus petit et plus grand nombre à 3 chiffres :: $100_b = b^2$ et $(b-1)(b-1)(b-1)_b = b^3 - 1$.
Pour $b = 16$ :: $16 = (10)_{16}$, $16^2 = (100)_{16}$ ; à 3 chiffres : de $256$ à $4095$.
```

> [!attention] Les fichiers « Cours_complet_Archi » (FS Semlalia, Marrakech) et « TD1 / TD1_Correction » (FS Cadi Ayyad) du dossier ne viennent pas de l'EST Salé. La partie assembleur 80x86 qu'ils contiennent n'apparaît pas dans les cours de la filière : elle n'est pas traitée ici.

## Idée 3 · Questions de cours (TD 4)

| Question | Réponse courte |
|---|---|
| RAM et ROM ? | RAM : volatile, lecture-écriture. ROM : non volatile, lecture seule. |
| Rôle du cache ? | Garder près du processeur les données les plus utilisées pour éviter d'attendre la RAM. |
| CPU ↔ mémoire ? | Par les trois bus : adresses, données, contrôle. |
| Registre d'adresse ? | Contient l'adresse de la case à lire ou écrire. |
| Mot mémoire ? | Contenu d'une case, de la taille du bus de données. |
| Microprocesseur / microcontrôleur ? | Le microcontrôleur intègre aussi mémoire et entrées-sorties sur une seule puce. |

## Ce qui tombe à l'examen

> [!prof] Aucun examen complet d'architecture n'a été fourni : ce qui suit s'appuie sur « Quelques exercices pour réviser » (dossier des sujets 2022-2023) et sur les TD de la filière. Attends-toi à 1 h 30 d'exercices de codage (bases, complément à 2, IEEE 754, ASCII), plus quelques questions de cours sur Von Neumann et la mémoire. Refais les exercices de révision et l'examen blanc en 1 h 30, sans calculatrice si le sujet l'impose.

```etapes
Ordre :: commencer par les conversions, rapides et sûres
Présenter :: chaque résultat avec sa base en indice
IEEE 754 :: toujours découper en 1 + 8 + 23 bits
Relire :: compter les bits de chaque résultat
```

> [!astuce] Écris la base en indice partout, par exemple $(1011)_2$ : une ambiguïté de base suffit au correcteur pour retirer le point.

> [!attention] Ce qui coûte des points : des résultats sans base indiquée, et un nombre de bits qui ne correspond pas au format demandé.

## S'exercer

```exercice Examen blanc (1 h 30)
? Ex. 1. $(5196)_{10}$ en hexadécimal : combien vaut le chiffre de poids fort (en décimal) ?
reponse: 1
= $5196 = (144C)_{16}$.

? Ex. 2. $-519$ en complément à 2 sur 16 bits : combien de bits à 1 ?
reponse: 13
= $1111\,1101\,1111\,1001$.

? Ex. 3. Exposant stocké de $5{,}5$ en IEEE 754 ?
reponse: 129
= $2 + 127$.

? Ex. 4. Valeur décimale de $(1011{,}0011)_2$ ?
reponse: 11.1875
= $11 + \frac{3}{16}$.

? Ex. 5. Capacité en octets d'une mémoire à bus d'adresses de 16 bits et cases de 8 bits ?
reponse: 65536
= $2^{16}$ cases d'un octet.

? Ex. 6. Plus grand nombre à 3 chiffres en base 16, en décimal ?
reponse: 4095
= $16^3 - 1$.
```

## Flashcards

```cartes
(DEA)₁₆ :: 3562 = 1101 1110 1010.
−519 sur 16 bits :: FDF9.
5,5 en IEEE 754 :: 40B00000.
1,0 en IEEE 754 :: 3F800000.
$b$ écrit en base $b$ :: 10.
Nombres à 3 chiffres en base $b$ :: de $b^2$ à $b^3 - 1$.
Microcontrôleur :: processeur + mémoire + entrées-sorties sur une puce.
```

## QCM du chapitre

```qcm
? $(7E88)_{16}$ en octal…
+ 77210
- 77208
- 37210
= Passer par le binaire.

? $(10101)_{16}$ vaut…
- 21
- 4161
+ 65793
= $16^4 + 16^2 + 1$.

? Le complément à 2 de 519 sur 16 bits est…
+ FDF9
- FDF8
- 0207
= Complément à 1 puis $+1$.

? En base $b$, le nombre $b$ s'écrit…
- $b$
+ $10$
- $1$
= $1\times b + 0$.

? 1,0 en IEEE 754 simple est…
- 00000000
+ 3F800000
- 40000000
= Exposant 127, mantisse 0.

? $(1000)_{16}$ vaut…
- 1000
+ 4096
- 256
= $16^3$.

? Les chiffres d'un nombre en base $b$ vérifient…
+ $0 \le c_i \le b-1$
- $0 \le c_i \le b$
- $1 \le c_i \le b$
= Un chiffre est strictement inférieur à la base.

? Pour convertir de l'octal à l'hexadécimal, on passe par…
- le décimal obligatoirement
+ le binaire
- l'ASCII
= Paquets de 3 puis de 4 bits.

? Un microcontrôleur se trouve plutôt dans…
- un serveur
+ une machine à laver
- une carte graphique
= Tâches simples et automatiques.

? $79 \times 52$ vaut…
- 4018
+ 4108
- 4180
= Vérifié par programme.
```
