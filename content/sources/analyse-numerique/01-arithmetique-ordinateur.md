---
id: arithmetique-ordinateur
titre: Introduction et arithmétique de l'ordinateur
seance: Chapitres 0 et 1 · Introduction, arithmétique de l'ordinateur
importance: 4
---

## Avant de commencer

Il te faut savoir écrire un nombre en puissances de 10 : $4526 = 4\times10^3 + 5\times10^2 + 2\times10 + 6$. Tout le chapitre fait la même chose en base 2.

```exercice Vérifie ton prérequis
? Écris $0.0523$ sous la forme $0.d_1d_2d_3 \times 10^e$ avec $d_1 \neq 0$.
indice: Décale la virgule jusqu'à ce que le premier chiffre après la virgule soit non nul.
= $0.0523 = 0.523 \times 10^{-1}$. C'est exactement la « forme normalisée » du cours.
```

## Comment aborder ce chapitre

> [!astuce] **L'ordinateur ne connaît pas les réels.** Il ne stocke qu'un nombre fini de chiffres. Chaque nombre et chaque opération sont donc arrondis. Le chapitre t'apprend à mesurer et à prévoir ces petites erreurs.

> [!piege] Croire qu'un calcul « juste en théorie » donne un résultat juste en machine. La suite $u_{n+1} = 1 - 2u_n$ avec $u_0 = 1/3$ est constante en théorie, et pourtant elle explose en machine.

À la fin, tu sais convertir entre bases, coder un entier en complément à 2, normaliser un flottant, calculer erreur absolue et relative, et expliquer absorption, non-distributivité et instabilité.

## Idée 1 · Pourquoi l'analyse numérique

```flux Démarche d'un problème scientifique (chapitre 0)
Phénomène réel -> Modèle mathématique -> Analyse numérique -> Implémentation informatique -> Résultat
```

L'analyse numérique sert quand la solution exacte est **inaccessible** : équation sans formule ($x = \cos x$), intégrale impossible à calculer, équation différentielle trop complexe. On construit alors une **approximation fiable**, et on étudie sa **convergence**, sa **stabilité** et son **coût**.

```python
import math
x = 1.0
for n in range(1, 31):
    x = math.cos(x)
    if n in (1, 2, 10, 30):
        print(n, round(x, 6))
```

```sortie
1 0.540302
2 0.857553
10 0.744237
30 0.739087
```

C'est l'exemple du prof : la suite $x_{n+1} = \cos(x_n)$ s'approche de la solution de $x = \cos x$, environ $0.739085$.

## Idée 2 · Trois sources d'erreurs

```grille D'où viennent les erreurs
#cols: Source Exemple
Données mesures imprécises, bruit
Méthode troncature, discrétisation
*Machine arrondis, overflow, underflow
```

- **Conditionnement** : sensibilité du **problème** aux perturbations des données. Exemple du prof : $f(x) = \frac{1}{1-x}$ donne $f(0.99) = 100$ mais $f(0.991) \approx 111.11$.
- **Stabilité** : un **algorithme** est stable s'il n'amplifie pas les erreurs d'arrondi.

> [!retenir] Un problème bien conditionné peut être mal résolu si l'algorithme est instable.

## Idée 3 · Entiers : bases et complément à 2

Conversion décimal → base $b$ : divisions successives par $b$, on lit les restes **de bas en haut**.

```etapes Coder −12 sur 5 bits en complément à 2
Écrire |x| en binaire :: $12 = (01100)_2$ sur 5 bits.
Inverser tous les bits :: $01100 \to 10011$.
Ajouter 1 :: $10011 + 1 = 10100$. Donc $-12 = (10100)_2$.
Vérifier :: On stocke $2^5 + x = 32 - 12 = 20 = (10100)_2$. Même résultat.
```

```python
def c2(x, n):
    return format((2**n + x) % 2**n, f"0{n}b")

print(bin(42), oct(57), hex(57))
print(c2(-12, 5), c2(-13, 6))
print("intervalle 8 bits :", -2**7, 2**7 - 1)
```

```sortie
0b101010 0o71 0x39
10100 110011
intervalle 8 bits : -128 127
```

Sur $n$ bits signés : $-2^{n-1} \le x \le 2^{n-1} - 1$. Au-delà, **dépassement** : sur 8 bits, $72 + 59 = 131$ devient $-125$.

## Idée 4 · Réels : virgule flottante normalisée

Partie fractionnaire → binaire : on **multiplie par 2** et on garde la partie entière.

```grille 0.375 en binaire
#cols: Calcul Bit
2 × 0.375 = 0.75 *0
2 × 0.75 = 1.5 *1
2 × 0.5 = 1.0 *1
```

Donc $0.375 = (0.011)_2$ et $3.375 = (11.011)_2$. Mais $0.1 = (0.000110011\ldots)_2$ : **infini et périodique**. D'où le fameux $0.1 + 0.2 \neq 0.3$.

Forme normalisée : $x = (-1)^s\, m \times B^e$, $m = 0.d_1d_2\ldots d_t$ avec $d_1 \neq 0$, donc $B^{-1} \le m < 1$.

| Format | Signe | Exposant | Mantisse | $x_{max}$ |
|---|---|---|---|---|
| Simple (32 bits) | 1 | 8 | 23 | $\approx 3.4\times10^{38}$ |
| Double (64 bits) | 1 | 11 | 52 | $\approx 1.8\times10^{308}$ |

```python
from fractions import Fraction
print(0.1 + 0.2, 0.1 + 0.2 == 0.3)
print(Fraction(0.1))
print(float(int("11001", 2) + Fraction(0b01101, 2**5)))
print(float(0x1AC + Fraction(0x2B, 256)))
```

```sortie
0.30000000000000004 False
3602879701896397/36028797018963968
25.40625
428.16796875
```

> [!attention] Dans la diapo 22, $(1AC.2B)_{16}$ est converti en $428.1250000078093$. C'est faux : $428 + \frac{2}{16} + \frac{11}{256} = 428.16796875$ (vérifié ci-dessus).

## Idée 5 · Arrondi, erreur absolue et relative

Avec $t$ chiffres : on garde $d_1\ldots d_t$ ; si $d_{t+1} \ge B/2$ on ajoute $B^{-t}$ (arrondi), sinon on coupe.

- Erreur absolue : $\Delta x = |x - fl(x)|$ (la quantité d'erreur).
- Erreur relative : $\delta x = \Delta x / |x|$ (l'importance de l'erreur, souvent en %).

```python
x, fx = 0.3147, 0.315
da = abs(x - fx)
print(round(da, 6), round(da / abs(x), 6))
```

```sortie
0.0003 0.000953
```

> [!attention] La diapo 32 appelle « troncature » le premier cas de la règle. En réalité les deux cas forment **l'arrondi au plus proche**. La troncature, c'est couper **toujours**, sans regarder $d_{t+1}$ : $3.14159 \to 3.14$ (TD 1).

## Idée 6 · Arithmétique flottante : absorption, non-distributivité

Chaque opération est arrondie : $x \oplus y = fl(fl(x) + fl(y))$. Pour additionner, on **aligne les exposants** : le petit nombre perd ses chiffres.

```python
def fl(x, t):
    from math import floor, log10
    if x == 0: return 0.0
    e = floor(log10(abs(x))) + 1
    return float(f"{round(x / 10**e, t)}e{e}")

print(fl(76.54 + 0.004856, 4))                    # absorption, t = 4
print(fl(122 * fl(333 + 695, 3), 3))              # 122 x (333 + 695)
print(fl(fl(122 * 333, 3) + fl(122 * 695, 3), 3))  # 122x333 + 122x695
print(1e9 + 1e-9 == 1e9)
```

```sortie
76.54
126000.0
125000.0
True
```

Exemple du prof avec $t = 3$ : $0.126\times10^6 \neq 0.125\times10^6$. La distributivité échoue, et « $x + y = x \Rightarrow y = 0$ » n'est plus vrai.

## Idée 7 · Stabilité : la suite qui explose

```etapes Pourquoi u(n+1) = 1 − 2 u(n) explose
Théorie :: Avec $u_0 = 1/3$, on a $u_n = 1/3$ pour tout $n$.
Erreur initiale :: La machine stocke $u_0 + \epsilon_0$, avec $\epsilon_0 \approx 10^{-17}$.
Propagation :: $\epsilon_n = -2\,\epsilon_{n-1}$, donc $\epsilon_n = (-2)^n \epsilon_0$.
Explosion :: Dès que $2^n \approx 10^{16}$, soit $n \approx 55$ à $60$, l'erreur domine.
Remède :: Récurrence inversée $u_n = (1 - u_{n+1})/2$ : l'erreur est **divisée** par 2 à chaque pas.
```

```python
u = 1/3
for n in range(1, 81):
    u = 1 - 2*u
    if n in (1, 10, 40, 60, 80):
        print(n, u)

v = 0.0                      # u100 très mal connu (erreur 1/3)
for n in range(99, 79, -1):
    v = (1 - v) / 2
print("inversée u80 =", v)
```

```sortie
1 0.33333333333333337
10 0.3333333333333144
40 0.33331298828125
60 -21.0
80 -22369621.0
inversée u80 = 0.33333301544189453
```

> [!prof] Le prof insiste : **un algorithme correct en théorie peut être inutilisable en pratique**. Choisis toujours un algorithme stable.

## Niveau examen · expliquer une erreur numérique

Ce chapitre ne fait pas un exercice entier dans les annales, mais il revient en **question de cours** et il explique tous les « pourquoi » des chapitres suivants. Trois questions types, avec la réponse attendue.

**1. Coder un entier en complément à 2.** $-45$ sur 8 bits : $45 = (00101101)_2$, on inverse : $11010010$, on ajoute 1 : $11010011$. Contrôle : $2^8 - 45 = 211 = (11010011)_2$.

**2. Coder un réel en simple précision (IEEE 754).** $-6.75$ : signe $1$ ; $6.75 = (110.11)_2 = (1.1011)_2 \times 2^2$ ; exposant biaisé $2 + 127 = 129 = (10000001)_2$ ; mantisse sans le 1 de tête : $1011\,0\ldots0$.

```python
import struct
bits = format(struct.unpack(">I", struct.pack(">f", -6.75))[0], "032b")
print(bits[0], bits[1:9], bits[9:])
print(format((-45) & 0xFF, "08b"))
```

```sortie
1 10000001 10110000000000000000000
11010011
```

> [!attention] Le cours écrit la mantisse normalisée $m = 0.d_1d_2\ldots$ avec $d_1 \neq 0$ (format « théorique »). La norme IEEE 754 utilisée par les machines écrit $1.d_1d_2\ldots$ et ne stocke pas le 1. Sur ta copie, suis l'énoncé : s'il dit « mantisse $0.d_1\ldots$ », l'exposant vaut un de plus ($6.75 = 0.11011 \times 2^3$).

**3. La soustraction de deux nombres voisins (élimination).** C'est l'erreur la plus dangereuse : les chiffres justes s'annulent et il ne reste que les erreurs d'arrondi.

| Calcul | Formule naïve | Formule stable | Valeur exacte |
|---|---|---|---|
| $\sqrt{x+1} - \sqrt{x}$, $x = 10^8$ | $5.0000000556\times10^{-5}$ | $\dfrac{1}{\sqrt{x+1} + \sqrt{x}} = 4.99999998750\times10^{-5}$ | $4.99999998750\times10^{-5}$ |
| petite racine de $x^2 - 10^8x + 1$ | $\dfrac{-b - \sqrt\Delta}{2} = 7.45\times10^{-9}$ | $\dfrac{2c}{-b + \sqrt\Delta} = 10^{-8}$ | $\approx 10^{-8}$ |

```python
import math
x = 1e8
print(math.sqrt(x + 1) - math.sqrt(x), 1 / (math.sqrt(x + 1) + math.sqrt(x)))
b, c = -1e8, 1.0
d = math.sqrt(b * b - 4 * c)
print((-b - d) / 2, 2 * c / (-b + d))
print(1e16 + 1 - 1e16, 1e16 - 1e16 + 1)
```

```sortie
5.000000055588316e-05 4.9999999874999996e-05
7.450580596923828e-09 1e-08
0.0 1.0
```

La petite racine naïve est fausse de **25 %** : $-b$ et $\sqrt\Delta$ valent presque $10^8$, leur différence perd presque tous ses chiffres. La formule stable vient de $x_1 x_2 = c/a$ : on calcule la grande racine sans risque, puis la petite par le produit.

```etapes Rédiger « pourquoi le résultat est faux »
Nommer le phénomène :: absorption ($a + b$ avec $|b| \ll |a|$), élimination (soustraction de voisins) ou instabilité (erreur amplifiée à chaque pas).
Le montrer sur l'exemple :: aligner les exposants, ou écrire $\epsilon_n = (-2)^n\epsilon_0$.
Proposer le remède :: réécrire la formule (conjugué, produit des racines), changer l'ordre des opérations (additionner les petits d'abord), ou inverser la récurrence.
```

> [!astuce] Réflexe de copie : dès que tu vois $a - b$ avec $a \approx b$, multiplie par la quantité conjuguée. Ça marche pour $\sqrt{\ }$, pour $1 - \cos x$ (écrire $2\sin^2(x/2)$) et pour la formule du second degré.

> [!retenir] L'erreur relative d'une soustraction est amplifiée par le facteur $\dfrac{|a| + |b|}{|a - b|}$ : plus $a$ et $b$ sont proches, plus le résultat est faux. L'addition de deux nombres de même signe, elle, ne l'amplifie jamais.

## Ce qui tombe à l'examen

> [!prof] Les annales 2022/23 et 2023/24 n'ont pas d'exercice sur l'arithmétique de l'ordinateur : les quatre exercices portent sur les systèmes, les équations et l'interpolation. Ce chapitre sert à comprendre pourquoi on arrête une méthode itérative à une précision donnée, et il peut revenir en question de cours (série 1).

> [!retenir] Trois idées à savoir expliquer en une phrase : un réel comme $0.1$ n'a pas d'écriture binaire finie, donc il est arrondi ; une petite valeur ajoutée à une grande peut être **absorbée** ; un algorithme instable **amplifie** l'erreur d'arrondi à chaque pas.

> [!astuce] Pour lire un entier négatif en complément à 2 sur $n$ bits : si le bit de gauche vaut 1, retire $2^n$ à la valeur binaire lue. Exemple : $11111011_2 = 251$, et $251 - 256 = -5$.

## S'exercer

```exercice Exercices types (série 1)
? Convertis $57$ en binaire, puis en octal et en hexadécimal.
= $57 = (111001)_2$. Groupes de 3 bits : $111\,001 = (71)_8$. Groupes de 4 : $0011\,1001 = (39)_{16}$. Vérification : $3\times16 + 9 = 57$.

? Représente $-13$ sur 6 bits en complément à 2 et donne l'intervalle représentable.
= $13 = 001101$, inversé $110010$, $+1$ : $110011$. Intervalle $[-32, 31]$.

? Normalise $12.75$ en binaire.
= $12 = 1100_2$, $0.75 = 0.11_2$, donc $12.75 = 1100.11_2 = 1.10011_2 \times 2^3$ (ou $0.110011_2\times 2^4$ en forme $0.d_1\ldots$ du cours).

? Erreur relative si $x = 0.3147$ est arrondi à $0.315$ ? (en notation scientifique, 2 chiffres)
reponse: 0.00095 ~0.00002
= $\Delta x = 0.0003$, $\delta x = 0.0003 / 0.3147 \approx 9.5\times10^{-4}$.
```

## Flashcards

```cartes
Conversion décimal → base b (entier) :: Divisions successives par b, restes lus de bas en haut.
Complément à 2 de x < 0 sur n bits :: On stocke $2^n + x$ : inverser les bits de $|x|$ puis ajouter 1.
Intervalle des entiers signés sur n bits :: $[-2^{n-1},\ 2^{n-1} - 1]$.
Mantisse normalisée en base B :: $m = 0.d_1d_2\ldots d_t$ avec $d_1 \neq 0$, donc $B^{-1} \le m < 1$.
Double précision IEEE 754 :: 64 bits : 1 signe, 11 exposant, 52 mantisse.
Erreur relative :: $\delta x = |x - fl(x)| / |x|$ : mesure l'importance de l'erreur.
Absorption :: Un très petit nombre ajouté à un grand disparaît après alignement des exposants.
Conditionnement vs stabilité :: Conditionnement = sensibilité du problème ; stabilité = l'algorithme n'amplifie pas les erreurs.
Pourquoi $u_{n+1} = 1 - 2u_n$ explose :: L'erreur est multipliée par $-2$ à chaque pas : $\epsilon_n = (-2)^n\epsilon_0$.
```

## QCM du chapitre

```qcm
? $42$ s'écrit en binaire :
- $(110101)_2$
+ $(101010)_2$
- $(100110)_2$
= Divisions par 2 : restes 0,1,0,1,0,1 lus de bas en haut.

? $-12$ sur 5 bits en complément à 2 :
- $11100$
+ $10100$
- $01100$
= $01100 \to 10011 \to 10100$.

? Sur 8 bits signés, on représente :
- $[0, 255]$
+ $[-128, 127]$
- $[-127, 127]$
= $[-2^7, 2^7 - 1]$, un seul zéro en complément à 2.

? Pourquoi $0.1 + 0.2 \neq 0.3$ en Python ?
- Python a un bug connu dans l'addition des décimaux
+ $0.1$ a une écriture binaire infinie, donc il est arrondi
- Les flottants ne gardent que 8 chiffres significatifs
= $0.1 = (0.000110011\ldots)_2$ ne tient pas dans 52 bits de mantisse.

? $(0.375)_{10}$ en binaire :
- $(0.101)_2$
+ $(0.011)_2$
- $(0.0011)_2$
= $0.375 = 1/4 + 1/8$.

? En double précision, la mantisse occupe :
- 23 bits
- 11 bits
+ 52 bits
= 1 + 11 + 52 = 64 bits.

? $x = 0.2\times10^{-3}$ et $fl(x) = 0.22\times10^{-3}$. L'erreur relative vaut :
- $0.2\times10^{-4}$
+ $10\,\%$
- $1\,\%$
= $\Delta x = 0.2\times10^{-4}$, divisé par $0.2\times10^{-3}$ : $0.1$.

? Le phénomène d'absorption, c'est :
+ un petit nombre ajouté à un grand qui disparaît
- un dépassement de la plus grande valeur
- une division par zéro
= Après alignement des exposants, les chiffres du petit nombre sortent de la mantisse.

? La suite $u_{n+1} = 1 - 2u_n$, $u_0 = 1/3$, calculée en machine :
- reste égale à $1/3$ à chaque itération
+ diverge : l'erreur est multipliée par 2 à chaque pas
- converge lentement vers 0
= $\epsilon_n = (-2)^n\epsilon_0$ : vers $n \approx 60$, l'erreur dépasse la valeur.

? Le conditionnement mesure :
- la vitesse d'exécution d'un algorithme
+ la sensibilité de la solution aux erreurs sur les données
- le nombre de bits de la mantisse utilisée
= C'est une propriété du problème, pas de l'algorithme.

? $-45$ codé sur 8 bits en complément à 2 :
+ $11010011$
- $10101101$
- $11010010$
- $00101101$
= $256 - 45 = 211 = (11010011)_2$. $11010010$ est l'inversion seule, sans le $+1$ ; $10101101$ est le signe-valeur absolue.

? En IEEE 754 simple précision, l'exposant de $-6.75$ est stocké comme :
- $2$, sans biais
+ $129$, soit $2 + 127$
- $130$, soit $3 + 127$
- $-2$, en complément à 2
= $6.75 = 1.1011 \times 2^2$ : exposant $2$, biais $127$. $130$ correspondrait à l'écriture $0.11011 \times 2^3$ du cours, qui n'est pas celle d'IEEE.

? Pourquoi $\sqrt{10^8 + 1} - \sqrt{10^8}$ est-il mal calculé en double précision ?
- Le résultat dépasse $x_{max}$
- $\sqrt{\ }$ n'est pas arrondie
+ Deux nombres voisins se soustraient
- Il y a absorption de $10^8$
= Élimination : les deux racines ont les mêmes premiers chiffres. Le remède est $1/(\sqrt{x+1} + \sqrt{x})$.

? Pour la petite racine de $x^2 - 10^8 x + 1 = 0$, la formule fiable est :
- $x_1 = \dfrac{-b - \sqrt\Delta}{2a}$
- $x_1 = \dfrac{-b}{2a}$
- $x_1 = \dfrac{\sqrt\Delta}{2a}$
+ $x_1 = \dfrac{2c}{-b + \sqrt\Delta}$
= Elle vient de $x_1x_2 = c/a$ et évite de soustraire deux nombres proches. La formule usuelle donne $7.45 \times 10^{-9}$ au lieu de $10^{-8}$.

? En double précision, $(10^{16} + 1) - 10^{16}$ vaut :
+ $0$
- $1$
- $2$
- $10^{-16}$
= Absorption : près de $10^{16}$, l'écart entre deux flottants vaut $2$, donc $10^{16} + 1$ est arrondi à $10^{16}$. Dans l'ordre $10^{16} - 10^{16} + 1$, on trouve bien $1$.

? Pour sommer beaucoup de termes positifs de tailles différentes, on a intérêt à :
- Commencer par les plus grands
+ Commencer par les plus petits
- Les sommer deux par deux au hasard
- Les arrondir d'abord à l'entier
= Les petits s'accumulent avant d'être ajoutés au grand total, au lieu d'être absorbés un par un.

? Le facteur d'amplification de l'erreur relative de $a - b$ est :
- $\dfrac{|a - b|}{|a| + |b|}$
- $|a| \cdot |b|$
+ $\dfrac{|a| + |b|}{|a - b|}$
- $\dfrac{1}{|a| + |b|}$
= Il devient énorme quand $a \approx b$ : c'est l'élimination.

? $1 - \cos x$ pour $x$ petit se calcule sans élimination par :
- $\cos(1 - x)$
- $1 - \sqrt{1 - \sin^2 x}$
- $\sin x - \cos x$
+ $2\sin^2(x/2)$
= Identité $1 - \cos x = 2\sin^2(x/2)$ : plus de soustraction de voisins. $1 - \sqrt{1 - \sin^2 x}$ en contient toujours une.
```

## Pour viser 18+

```exercice Entiers et flottants
? Valeur décimale de $11111011$ lu en complément à 2 sur 8 bits ?
reponse: -5
= $11111011_2 = 251$ et le bit de signe vaut 1 : $251 - 2^8 = -5$.
? Plus grand entier représentable en complément à 2 sur 8 bits ?
reponse: 127
= $2^7 - 1 = 127$. Le plus petit est $-128$ : il y a un négatif de plus que de positifs.
? En double précision, que donne $(10^{16} + 1) - 10^{16}$ ?
reponse: 0
= $0$ : l'écart entre deux doubles voisins vaut $2$ près de $10^{16}$, donc le $+1$ est **absorbé**. En calculant $10^{16} - 10^{16} + 1$, on obtiendrait $1$ : l'addition flottante n'est pas associative.
? Pour $u_{n+1} = 1 - 2u_n$, par combien l'erreur initiale est-elle multipliée (en valeur absolue) après 10 itérations ?
reponse: 1024
= $\varepsilon_n = (-2)^n \varepsilon_0$, donc $|\varepsilon_{10}| = 2^{10}|\varepsilon_0| = 1024\,|\varepsilon_0|$.
```
