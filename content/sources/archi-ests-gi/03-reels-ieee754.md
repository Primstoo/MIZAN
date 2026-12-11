---
id: ieee754
titre: Nombres réels · virgule fixe et norme IEEE 754 simple précision
seance: Chapitre 1 Codage (Pr Khtira) · série 2 ex. 2 · exercices de révision
importance: 5
---

## Avant de commencer

Il faut savoir convertir une partie fractionnaire en binaire (chapitre 1).

```exercice Vérifie ton prérequis
? $(0{,}625)_{10}$ en binaire s'écrit $0{,}abc$. Combien de bits à 1 ?
reponse: 2
= $0{,}625 = 0{,}5 + 0{,}125 = (0{,}101)_2$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « écriture scientifique en base 2 ».** $8{,}625 = 1{,}000101 \times 2^3$. IEEE 754 range juste trois morceaux : le signe, l'exposant (décalé de 127) et ce qui suit la virgule.

> [!piege] Oublier le **biais** : on stocke $E + 127$, pas $E$. Et oublier que le « 1, » devant la mantisse **n'est pas stocké** (bit caché).

À la fin, tu codes et décodes un réel sur 32 bits et tu donnes le résultat en hexadécimal.

## Idée 1 · Format sur 32 bits

```grille IEEE 754 simple précision
#cols: signe exposant mantisse
#rows: bits rôle
*1 !8 ~23
0=+,1=− E+127 après_le_1,
```

$$x = (-1)^S \times 1{,}M \times 2^{E_{\text{stocké}} - 127}$$

```etapes Coder 8,625 (série 2)
Binaire :: $8 = 1000$ et $0{,}625 = 0{,}101$, donc $8{,}625 = (1000{,}101)_2$.
Normaliser :: $1{,}000101 \times 2^3$.
Signe :: positif, $S = 0$.
Exposant :: $3 + 127 = 130 = (10000010)_2$.
Mantisse :: $00010100000000000000000$ (on complète à 23 bits).
Assembler :: $0\ 10000010\ 00010100\dots0$, soit $(410A0000)_{16}$.
```

```python
import struct

def ieee(x):
    bits = struct.unpack(">I", struct.pack(">f", x))[0]
    return format(bits, "032b"), format(bits, "08X")

for x in [8.625, 10.5, -0.75, -32.75, 23.75]:
    print(x, *ieee(x))
```

```sortie
8.625 01000001000010100000000000000000 410A0000
10.5 01000001001010000000000000000000 41280000
-0.75 10111111010000000000000000000000 BF400000
-32.75 11000010000000110000000000000000 C2030000
23.75 01000001101111100000000000000000 41BE0000
```

## Idée 2 · Décoder

```etapes Série 2 : $1100\ 0001\ 1111\ 0000\dots0$
Couper :: signe 1 ; exposant $10000011 = 131$ ; mantisse $1110000\dots$
Exposant réel :: $131 - 127 = 4$.
Valeur :: $-1{,}111_2 \times 2^4 = -11110_2 = -30$.
```

```python
import struct
for b in ["10111101010000000000000000000000", "11000001111100000000000000000000",
          "00111010100000000000000000000000"]:
    print(struct.unpack(">f", struct.pack(">I", int(b, 2)))[0])
```

```sortie
-0.046875
-30.0
0.0009765625
```

## Idée 3 · Cas particuliers et limites

| Exposant stocké | Mantisse | Signification |
|---|---|---|
| 0 | 0 | $\pm 0$ |
| 255 | 0 | $\pm\infty$ |
| 255 | $\ne 0$ | NaN (pas un nombre) |

> [!attention] Certains décimaux ne tombent pas juste : $19{,}6$ donne une mantisse infinie $1100\,1100\dots$ qui est **arrondie** ($419CCCCD$). C'est pour cela qu'en programmation $0{,}1 + 0{,}2 \ne 0{,}3$ exactement.

Exercice de révision : $96{,}875 = 1100000{,}111_2$ s'écrit $42C1C000$ et $-544{,}0625$ s'écrit $C4080400$.

## Ce qui tombe à l'examen

> [!prof] Aucun examen complet d'architecture n'a été fourni : ce qui suit s'appuie sur « Quelques exercices pour réviser » (dossier des sujets 2022-2023) et sur les TD de la filière. Attends-toi à 1 h 30 d'exercices de codage (bases, complément à 2, IEEE 754, ASCII), plus quelques questions de cours sur Von Neumann et la mémoire. Question type : coder un réel en IEEE 754 simple précision, ou décoder 32 bits (souvent donnés en hexadécimal).

```etapes
Signe :: 0 pour positif, 1 pour négatif
Normaliser :: écrire $|x| = 1{,}M \times 2^E$ en binaire
Exposant :: stocker $E + 127$ sur 8 bits
Mantisse :: les 23 bits après la virgule, sans le 1 caché
Présenter :: 1 + 8 + 23 bits, puis en hexadécimal si demandé
```

> [!astuce] Pour décoder, pars de l'hexadécimal, écris les 32 bits, découpe 1 + 8 + 23, puis calcule $(-1)^s \times 1{,}M \times 2^{e - 127}$.

> [!attention] Ce qui coûte des points : oublier le biais 127, stocker le 1 caché dans la mantisse, et rendre un résultat non découpé en trois champs.

## S'exercer

```exercice Exercices types
? Exposant stocké (en décimal) pour $10{,}5 = 1{,}0101 \times 2^3$ ?
reponse: 130
= $3 + 127$.

? Combien de bits pour la mantisse en simple précision ?
reponse: 23
= 1 + 8 + 23 = 32.

? Valeur de $0\ 10000000\ 000\dots0$ ?
reponse: 2
= $1{,}0 \times 2^{128-127}$.

? Exposant stocké de $0{,}0625 = 1{,}0 \times 2^{-4}$ ?
reponse: 123
= $-4 + 127$.
```

## Flashcards

```cartes
Format IEEE 754 simple :: 1 bit signe, 8 bits exposant, 23 bits mantisse.
Biais simple précision :: 127.
Bit caché :: le « 1, » de la forme normalisée n'est pas stocké.
Valeur :: $(-1)^S\times1{,}M\times2^{E-127}$.
Exposant 255, mantisse 0 :: l'infini.
8,625 en IEEE 754 :: 410A0000.
```

## QCM du chapitre

```qcm
? En simple précision, l'exposant est codé sur…
- 23 bits
+ 8 bits
- 11 bits
= 1 + 8 + 23.

? Le biais de l'exposant vaut…
+ 127
- 128
- 255
= On stocke $E + 127$.

? Le premier bit à gauche est…
- le bit de poids faible de la mantisse
+ le bit de signe
- le bit caché
= 0 positif, 1 négatif.

? $-0{,}75$ a un bit de signe égal à…
+ 1
- 0
- dépend de l'exposant
= Négatif.

? Le « 1, » de la mantisse normalisée est…
- stocké en tête de mantisse
+ sous-entendu, non stocké
- remplacé par le signe
= C'est le bit caché.

? $1{,}1 \times 2^1$ vaut en décimal…
- 1,1
+ 3
- 2,2
= $(11)_2 = 3$.

? $410A0000$ correspond à…
+ 8,625
- 10,5
- -8,625
= Exemple du cours.

? Exposant stocké 255 et mantisse non nulle :
- $+\infty$
+ NaN
- 0
= Not a Number.

? Pourquoi $19{,}6$ n'est-il pas codé exactement ?
- son exposant dépasse la plage autorisée
+ sa partie fractionnaire est infinie en binaire
- sa partie entière est trop grande
= $0{,}6 = 0{,}1001\,1001\dots_2$.

? $-30$ en IEEE 754 commence par…
+ $1\,10000011$
- $0\,10000011$
- $1\,10000100$
= Signe 1, exposant $4 + 127 = 131$.
```
