---
id: sous-reseaux
titre: Sous-réseaux (subnetting) · bits empruntés, masque, hôtes, identifiants, plan d'adressage
seance: TP « Subnetting » (Pr Hilmani), exercices 1 à 4
importance: 5
---

## Avant de commencer

Il faut savoir trouver la classe et le masque par défaut d'une adresse (chapitre précédent) et connaître les puissances de 2.

```exercice Vérifie ton prérequis
? Combien vaut 2⁶ ?
reponse: 64
= 2 × 2 × 2 × 2 × 2 × 2.
```

## Comment aborder ce chapitre

> [!astuce] **Découper un gâteau.** Le réseau est un gâteau ; chaque bit « emprunté » à la partie hôte coupe toutes les parts en deux. n bits empruntés = 2ⁿ parts, chacune plus petite.

> [!piege] Confondre ce qu'on compte : 2ⁿ pour les **sous-réseaux** (sans −2), mais 2^h − 2 pour les **hôtes** (on retire réseau et broadcast).

À la fin, tu sais faire les quatre exercices du TP Subnetting, y compris le plan d'adressage d'une société.

## Idée 1 · Combien de bits emprunter ?

On cherche le plus petit n tel que **2ⁿ ≥ nombre de sous-réseaux voulus**.

| Sous-réseaux voulus | Bits (2ⁿ) | Ancienne règle (2ⁿ − 2) |
|---|---|---|
| 84 | 7 (128) | 7 (126) |
| 145 | 8 (256) | 8 (254) |
| 7 | 3 (8) | **4** (14) |
| 1 | 0 | 0 |
| 15 | 4 (16) | **5** (30) |

```python
import math
for n in [84, 145, 7, 1, 15]:
    print(n, "sous-réseaux ->", math.ceil(math.log2(n)), "bits")
```

```sortie
84 sous-réseaux -> 7 bits
145 sous-réseaux -> 8 bits
7 sous-réseaux -> 3 bits
1 sous-réseaux -> 0 bits
15 sous-réseaux -> 4 bits
```

> [!attention] Les anciens cours Cisco interdisaient le premier et le dernier sous-réseau (« sous-réseau zéro » et « tout à un ») : on comptait 2ⁿ − 2. Depuis la RFC 1878 (1995) et l'usage actuel, les 2ⁿ sont utilisables. Le TP ne précise pas la règle : **demande à ton prof** laquelle il attend et écris-la dans ta copie. Les cas qui changent sont 7 et 15.

## Idée 2 · Masque, hôtes et identifiants

```etapes 192.168.69.0 et 5 sous-réseaux
Classe et masque par défaut :: classe C, /24 (8 bits d'hôte).
Bits à emprunter :: 2³ = 8 ≥ 5, donc 3 bits.
Nouveau masque :: /27 = 255.255.255.224 (11100000 = 224).
Hôtes par sous-réseau :: il reste 5 bits : 2⁵ − 2 = 30.
Pas :: 256 − 224 = 32 ; identifiants .0, .32, .64, .96, .128 (puis .160, .192, .224 en réserve).
```

Corrigé de l'exercice 2 (vérifié par programme) :

| Réseau | Sous-réseaux | Masque | Hôtes / SR | Identifiants |
|---|---|---|---|---|
| 114.0.0.0 (A) | 7 | 255.224.0.0 (/11) | 2 097 150 | 114.0.0.0, 114.32.0.0, 114.64.0.0 … 114.192.0.0 |
| 192.168.69.0 (C) | 5 | 255.255.255.224 (/27) | 30 | .0, .32, .64, .96, .128 |
| 221.14.32.0 (C) | 6 | 255.255.255.224 (/27) | 30 | .0, .32, .64, .96, .128, .160 |
| 172.16.0.0 (B) | 12 | 255.255.240.0 (/20) | 4 094 | 172.16.0.0, 172.16.16.0 … 172.16.176.0 |
| 185.42.0.0 (B) | 56 | 255.255.252.0 (/22) | 1 022 | 3e : 185.42.8.0, 7e : 185.42.24.0, 10e : 185.42.36.0 |

```python
import ipaddress, math
cas = [("114.0.0.0/8", 7), ("192.168.69.0/24", 5), ("221.14.32.0/24", 6),
       ("172.16.0.0/16", 12), ("185.42.0.0/16", 56)]
for reseau, n in cas:
    r = ipaddress.ip_network(reseau)
    bits = math.ceil(math.log2(n))
    srs = list(r.subnets(prefixlen_diff=bits))
    print(reseau, n, "->", srs[0].netmask, f"/{srs[0].prefixlen}",
          srs[0].num_addresses - 2, "hôtes")
```

```sortie
114.0.0.0/8 7 -> 255.224.0.0 /11 2097150 hôtes
192.168.69.0/24 5 -> 255.255.255.224 /27 30 hôtes
221.14.32.0/24 6 -> 255.255.255.224 /27 30 hôtes
172.16.0.0/16 12 -> 255.255.240.0 /20 4094 hôtes
185.42.0.0/16 56 -> 255.255.252.0 /22 1022 hôtes
```

> [!retenir] Le k-ième sous-réseau a pour identifiant (k − 1) × pas. Pour 185.42.0.0 /22, le pas est 4 dans le 3e octet : 3e → 2 × 4 = 8, 7e → 6 × 4 = 24, 10e → 9 × 4 = 36. Avec l'ancienne règle (on saute le sous-réseau zéro), tout décale d'un rang : 185.42.12.0, 185.42.28.0, 185.42.40.0.

## Idée 3 · Plan d'adressage : 73 machines en 3 sous-réseaux

```etapes TP exercice 3 (SR1 : 21, SR2 : 29, SR3 : 23 machines, adresses privées)
Classe :: 73 machines tiennent dans une classe C privée : 192.168.1.0/24 (254 hôtes).
Bits :: 3 sous-réseaux → 2 bits (2² = 4 ≥ 3).
Masque :: /26 = 255.255.255.192.
Machines par SR :: 2⁶ − 2 = 62 ≥ 29, ça passe.
Adresses :: pas de 64 : SR1 = .0, SR2 = .64, SR3 = .128 (le .192 reste libre).
```

| Sous-réseau | Identifiant | 1re machine | Dernière machine installée | Broadcast |
|---|---|---|---|---|
| SR1 (21) | 192.168.1.0 | 192.168.1.1 | 192.168.1.21 | 192.168.1.63 |
| SR2 (29) | 192.168.1.64 | 192.168.1.65 | 192.168.1.93 | 192.168.1.127 |
| SR3 (23) | 192.168.1.128 | 192.168.1.129 | 192.168.1.151 | 192.168.1.191 |

```python
import ipaddress
srs = list(ipaddress.ip_network("192.168.1.0/24").subnets(new_prefix=26))
for i, nb in enumerate([21, 29, 23]):
    hotes = list(srs[i].hosts())
    print(f"SR{i+1}", srs[i], "1re :", hotes[0], "dernière installée :", hotes[nb - 1])
```

```sortie
SR1 192.168.1.0/26 1re : 192.168.1.1 dernière installée : 192.168.1.21
SR2 192.168.1.64/26 1re : 192.168.1.65 dernière installée : 192.168.1.93
SR3 192.168.1.128/26 1re : 192.168.1.129 dernière installée : 192.168.1.151
```

> [!attention] Le choix 192.168.1.0 est un exemple : n'importe quel réseau 192.168.x.0 convient. Avec l'ancienne règle, 2 bits donnent seulement 2 sous-réseaux utilisables : il faudrait 3 bits (/27, 30 machines par SR, encore suffisant).

## Idée 4 · 512 machines en 5 sous-réseaux

```etapes TP exercice 4
Identifiant :: 512 machines dépassent une classe C (254) : on prend la classe B privée 172.16.0.0/16.
Bits :: 5 sous-réseaux → 3 bits (8 sous-réseaux potentiels) ; il reste 16 − 3 = 13 bits pour les machines.
Machines max par SR :: 2¹³ − 2 = 8 190.
Masque :: /19 = 255.255.224.0 (224 = 11100000 dans le 3e octet).
Identifiants :: pas de 32 dans le 3e octet : 172.16.0.0, 172.16.32.0, 172.16.64.0, 172.16.96.0, 172.16.128.0.
```

| SR | Identifiant | 1re machine | Dernière machine |
|---|---|---|---|
| 1 | 172.16.0.0 | 172.16.0.1 | 172.16.31.254 |
| 2 | 172.16.32.0 | 172.16.32.1 | 172.16.63.254 |
| 3 | 172.16.64.0 | 172.16.64.1 | 172.16.95.254 |
| 4 | 172.16.96.0 | 172.16.96.1 | 172.16.127.254 |
| 5 | 172.16.128.0 | 172.16.128.1 | 172.16.159.254 |

```python
import ipaddress
for s in list(ipaddress.ip_network("172.16.0.0/16").subnets(new_prefix=19))[:5]:
    h = list(s.hosts())
    print(s, s.netmask, h[0], "->", h[-1])
```

```sortie
172.16.0.0/19 255.255.224.0 172.16.0.1 -> 172.16.31.254
172.16.32.0/19 255.255.224.0 172.16.32.1 -> 172.16.63.254
172.16.64.0/19 255.255.224.0 172.16.64.1 -> 172.16.95.254
172.16.96.0/19 255.255.224.0 172.16.96.1 -> 172.16.127.254
172.16.128.0/19 255.255.224.0 172.16.128.1 -> 172.16.159.254
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour les réseaux du Pr Hilmani : ce qui suit s'appuie sur le cours et les TP de la filière. Attends-toi à quelques questions de cours (OSI, TCP/IP, équipements) et surtout à de l'adressage IPv4 : classe, masque, réseau, broadcast, sous-réseaux, plan d'adressage. Ce sont des points de calcul, rapides si la méthode est posée. Exercice type : découper un réseau en $n$ sous-réseaux, donner le masque, le nombre d'hôtes et les identifiants, puis un plan d'adressage.

```etapes
Bits empruntés :: le plus petit $n$ tel que $2^n$ couvre le nombre de sous-réseaux
Masque :: masque par défaut plus $n$ bits
Pas :: $256 - $ valeur de l'octet du masque modifié
Identifiants :: 0, pas, 2 × pas… dans l'octet concerné
Plage :: première machine = identifiant + 1, dernière = broadcast − 1
```

> [!astuce] Le pas donne tout le plan d'adressage : avec un masque /26, le pas vaut 64, donc les sous-réseaux commencent en .0, .64, .128 et .192.

> [!attention] Ce qui coûte des points : attribuer l'identifiant du sous-réseau à une machine, et confondre $2^n$ (sous-réseaux) avec $2^h - 2$ (hôtes).

## S'exercer

```exercice Exercices types
? Combien de bits emprunter pour 30 sous-réseaux (règle 2ⁿ) ?
reponse: 5
= 2⁵ = 32 ≥ 30.

? Classe C, 3 bits empruntés : combien d'hôtes par sous-réseau ?
reponse: 30
= 8 − 3 = 5 bits, 2⁵ − 2.

? Valeur du 3e octet du masque d'une classe B avec 4 bits empruntés ?
reponse: 240
= 11110000.

? 10.0.0.0/8 découpé en /12 : valeur du 2e octet du 4e sous-réseau ?
reponse: 48
= Pas de 16 : 0, 16, 32, 48.

? Classe B, masque /22 : combien d'hôtes par sous-réseau ?
reponse: 1022
= 32 − 22 = 10 bits, 2¹⁰ − 2.
```

## Flashcards

```cartes
Bits à emprunter :: plus petit n tel que 2ⁿ ≥ nombre de sous-réseaux.
Hôtes par sous-réseau :: 2^(bits restants) − 2.
Pas des sous-réseaux :: 256 − octet du masque.
k-ième sous-réseau :: identifiant = (k − 1) × pas.
Ancienne règle :: 2ⁿ − 2 sous-réseaux (zéro et tout-à-un interdits).
/26 :: 255.255.255.192, 62 hôtes, pas de 64.
/27 :: 255.255.255.224, 30 hôtes, pas de 32.
/19 :: 255.255.224.0, 8190 hôtes.
```

## QCM du chapitre

```qcm
? Pour 84 sous-réseaux, on emprunte…
- 6 bits
+ 7 bits
- 8 bits
= 2⁷ = 128 ≥ 84.

? 192.168.69.0 en 5 sous-réseaux donne le masque…
- 255.255.255.192
+ 255.255.255.224
- 255.255.255.240
= 3 bits empruntés.

? 172.16.0.0 en 12 sous-réseaux : hôtes par sous-réseau ?
- 4096
+ 4094
- 2046
= 12 bits d'hôte restants.

? Le 3e sous-réseau de 185.42.0.0 (56 sous-réseaux) est…
- 185.42.12.0
+ 185.42.8.0
- 185.42.3.0
= Pas de 4 : 0, 4, 8.

? 73 machines en 3 sous-réseaux privés : le masque est…
+ 255.255.255.192
- 255.255.255.0
- 255.255.255.248
= 2 bits empruntés sur une classe C.

? Dans ce plan, la 1re machine du SR2 est…
- 192.168.1.64
+ 192.168.1.65
- 192.168.1.22
= .64 est l'identifiant du sous-réseau.

? 512 machines imposent au minimum…
- une classe C
+ une classe B
- une classe A
= Plus de 254 machines.

? 172.16.0.0/19 : le 2e sous-réseau commence à…
- 172.16.19.0
+ 172.16.32.0
- 172.16.16.0
= Pas de 32.

? Selon l'ancienne règle 2ⁿ − 2, 7 sous-réseaux demandent…
- 3 bits
+ 4 bits
- 2 bits
= 2³ − 2 = 6 < 7.

? Le broadcast de 192.168.1.64/26 est…
- 192.168.1.255
+ 192.168.1.127
- 192.168.1.128
= 64 + 64 − 1.
```
