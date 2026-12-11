---
id: codage-caracteres
titre: Codage des caractères · ASCII, Unicode et UTF-8
seance: Chapitre 1 Codage (Pr Khtira) · TD 1 ex. 3 · série 2 ex. 3 · exercice « Du clavier à la mémoire »
importance: 4
---

## Avant de commencer

Il faut savoir convertir un octet entre décimal, binaire et hexadécimal.

```exercice Vérifie ton prérequis
? $(41)_{16}$ en décimal ?
reponse: 65
= $4\times16 + 1$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une table de correspondance ».** Un caractère n'est qu'un numéro dans une table : « A » est 65, « a » est 97, l'espace est 32. Décoder, c'est chercher chaque numéro dans la table.

> [!piege] Confondre le **chiffre** « 5 » (caractère, code 53) et le **nombre** 5 (entier, $00000101$). Dans le message WhatsApp de l'exercice, « 512 » tapé au clavier est d'abord une suite de trois caractères.

À la fin, tu sais décoder une chaîne ASCII, coder un mot en hexadécimal et expliquer comment un texte arabe est stocké.

## Idée 1 · La table ASCII

ASCII code 128 caractères sur **7 bits** (souvent stockés sur un octet).

| Plage | Contenu |
|---|---|
| 0 à 31 | caractères de contrôle (LF = 10, CR = 13) |
| 32 | espace |
| 48 à 57 | chiffres « 0 » à « 9 » |
| 65 à 90 | majuscules A à Z |
| 97 à 122 | minuscules a à z |

> [!retenir] Minuscule = majuscule + 32 (un seul bit change : le bit de poids 32).

```python
codes = "70 114 101 101 32 80 97 108 101 115 116 105 110 101 32 33"
print("".join(chr(int(c)) for c in codes.split()))
print(" ".join(format(ord(c), "X") for c in "VICTORY"))
print(bytes.fromhex("434C452D494E464F524D415449515545").decode("ascii"))
```

```sortie
Free Palestine !
56 49 43 54 4F 52 59
CLE-INFORMATIQUE
```

## Idée 2 · Unicode et UTF-8

ASCII ne suffit pas pour l'arabe, le chinois ou les emojis. **Unicode** donne un numéro (point de code) à chaque caractère : « ا » (alif) est U+0627. **UTF-8** stocke ce numéro sur 1 à 4 octets.

| Points de code | Octets UTF-8 |
|---|---|
| U+0000 à U+007F (ASCII) | 1 octet `0xxxxxxx` |
| U+0080 à U+07FF (arabe…) | 2 octets `110xxxxx 10xxxxxx` |
| U+0800 à U+FFFF | 3 octets |

```etapes TD 1, ex. 3.3 : $1101100010100111$
Repérer le format :: $110\,11000$ puis $10\,100111$ : deux octets UTF-8.
Extraire les bits utiles :: $11000$ et $100111$ → $11000100111_2 = (627)_{16}$.
Lire la table :: U+0627 = « ا ». Les 9 codes du TD donnent le mot « الْأَقْصى » (avec ses voyelles).
```

> [!attention] Le TD dit « en utilisant l'Unicode » : les codes donnés sont en fait les **octets UTF-8** des caractères, pas leurs points de code Unicode. Il faut d'abord retirer les préfixes `110` et `10`.

## Idée 3 · Du clavier à la mémoire

```flux Message « Bonjour Siham / 512 / 23.75 »
touches du clavier -> codes des caractères (ASCII/UTF-8) -> conversion par le programme -> entier 512 en binaire, réel 23.75 en IEEE 754 -> mémoire
```

- « Bonjour Siham » : 13 octets ASCII ($42\,6F\,6E\dots$).
- 512 comme entier : $(0000\,0010\,0000\,0000)_2$ sur 16 bits.
- 23,75 comme réel : $41BE0000$ en IEEE 754 (chapitre 3).

## Ce qui tombe à l'examen

> [!prof] Aucun examen complet d'architecture n'a été fourni : ce qui suit s'appuie sur « Quelques exercices pour réviser » (dossier des sujets 2022-2023) et sur les TD de la filière. Attends-toi à 1 h 30 d'exercices de codage (bases, complément à 2, IEEE 754, ASCII), plus quelques questions de cours sur Von Neumann et la mémoire. Question type : décoder une suite de codes ASCII en texte, ou expliquer la différence entre le caractère « 5 » et le nombre 5.

```etapes
Repères ASCII :: 'A' = 65, 'a' = 97, '0' = 48, espace = 32
Décoder :: convertir chaque octet (souvent en hexadécimal) en décimal, puis en caractère
Majuscule et minuscule :: écart constant de 32
```

> [!astuce] Retiens trois codes (48, 65, 97) : tous les autres chiffres et lettres s'en déduisent par simple addition.

> [!attention] Ce qui coûte des points : confondre le caractère « 5 » (code 53) et l'entier 5.

## S'exercer

```exercice Exercices types
? Code ASCII décimal de « a » ?
reponse: 97
= $65 + 32$.

? Code ASCII décimal du caractère « 5 » ?
reponse: 53
= Les chiffres commencent à 48.

? Combien d'octets UTF-8 pour une lettre arabe ?
reponse: 2
= Plage U+0600 à U+06FF.

? Combien de caractères peut coder l'ASCII standard ?
reponse: 128
= 7 bits.
```

## Flashcards

```cartes
ASCII :: 7 bits, 128 caractères.
Code de « A » :: 65 (0x41).
Code de « a » :: 97 (0x61).
Code de l'espace :: 32.
Chiffres « 0 »-« 9 » :: 48 à 57.
UTF-8 sur 2 octets :: 110xxxxx 10xxxxxx.
Alif « ا » :: U+0627, octets UTF-8 D8 A7.
```

## QCM du chapitre

```qcm
? Le code ASCII de « B » est…
- 65
+ 66
- 98
= « A » = 65.

? L'ASCII standard utilise…
+ 7 bits
- 16 bits
- 4 bits
= 128 caractères.

? Pour passer d'une majuscule à la minuscule, on ajoute…
- 26
+ 32
- 64
= « A » 65 → « a » 97.

? Un texte arabe est généralement stocké en…
- ASCII
+ UTF-8
- IEEE 754
= ASCII ne contient pas l'arabe.

? En UTF-8, un octet qui commence par `10`…
+ est un octet de continuation
- est un caractère ASCII
- commence un caractère de 3 octets
= Il suit l'octet de tête.

? Le caractère « 0 » a pour code…
- 0
+ 48
- 30
= En hexadécimal, 30.

? 13 caractères ASCII occupent…
+ 13 octets
- 7 octets
- 104 octets
= Un octet par caractère.

? $(4F)_{16}$ correspond à…
- « F »
+ « O »
- « N »
= $79$.

? Le point de code Unicode d'un caractère est…
+ son numéro dans la table Unicode
- son encodage en octets
- sa taille en bits
= UTF-8 est une façon de le stocker.

? « 512 » tapé dans un message est d'abord…
- un entier sur 16 bits
+ trois caractères
- un réel IEEE 754
= Le programme le convertit ensuite.
```
