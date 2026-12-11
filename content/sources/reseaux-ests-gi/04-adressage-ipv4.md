---
id: adressage-ipv4
titre: Adressage IPv4 · classes, masque, adresse réseau, broadcast, même sous-réseau ?
seance: TP « Adressage IP » (Pr Hilmani) · complément de cours sur les classes et le ET logique
importance: 5
---

## Avant de commencer

Il faut savoir convertir un octet entre décimal et binaire (128, 64, 32, 16, 8, 4, 2, 1).

```exercice Vérifie ton prérequis
? Combien vaut (11100000)₂ en décimal ?
reponse: 224
= 128 + 64 + 32 = 224.
```

## Comment aborder ce chapitre

> [!astuce] **Le masque est un pochoir.** Là où il a des 1, on garde l'adresse (partie réseau) ; là où il a des 0, on efface (partie hôte). Adresse ET masque = adresse du réseau.

> [!piege] Oublier de retirer **2** adresses pour compter les machines : la première (adresse du réseau) et la dernière (broadcast) ne vont jamais à une machine.

À la fin, tu remplis seul le tableau « classe, réseau, hôte, broadcast, masque » du TP et tu dis si deux machines sont dans le même sous-réseau.

> [!attention] Les supports fournis contiennent les énoncés de TP mais pas le cours sur l'adressage IP : la partie « Idée 1 et 2 » est notre rédaction, conforme à la RFC 791 (classes) et à l'usage actuel (CIDR).

## Idée 1 · Une adresse IPv4 = 32 bits = 4 octets

```grille 192.168.1.10/24
#cols: octet1 octet2 octet3 octet4
#rows: décimal masque partie
192 168 1 10
*255 *255 *255 ~0
!réseau !réseau !réseau hôte
```

La notation **/24** dit combien de bits valent 1 dans le masque : /24 = 255.255.255.0.

## Idée 2 · Les classes (adressage historique)

| Classe | 1er octet | Masque par défaut | Réseaux / hôtes |
|---|---|---|---|
| A | 1 à 126 (127 = boucle locale) | 255.0.0.0 (/8) | 16 777 214 hôtes par réseau |
| B | 128 à 191 | 255.255.0.0 (/16) | 65 534 hôtes |
| C | 192 à 223 | 255.255.255.0 (/24) | 254 hôtes |
| D | 224 à 239 | multicast | |
| E | 240 à 255 | réservée | |

Adresses **privées** (non routées sur Internet) : 10.0.0.0/8, 172.16.0.0 à 172.31.255.255 (/12), 192.168.0.0/16.

> [!retenir] Nombre d'hôtes d'un réseau = 2^(bits d'hôte) − 2.

## Idée 3 · Adresse réseau, adresse hôte, broadcast

```etapes 150.127.221.244 (TP, exercice 3)
Classe :: 150 est entre 128 et 191 : classe B, masque 255.255.0.0.
Adresse réseau :: on garde les 2 premiers octets, on met 0 ailleurs : 150.127.0.0.
Adresse hôte :: on garde les 2 derniers : 0.0.221.244.
Broadcast :: on met tous les bits d'hôte à 1 : 150.127.255.255.
```

Corrigé de l'exercice 1 du TP (classe et adresse du réseau) :

| Adresse | Classe | Adresse du réseau | Remarque |
|---|---|---|---|
| 125.21.2.3 | A | 125.0.0.0 | |
| 154.10.0.1 | B | 154.10.0.0 | |
| 25.2.1.10 | A | 25.0.0.0 | |
| 127.0.0.1 | A (plage) | 127.0.0.0 | **réservée** : boucle locale, jamais un vrai réseau |
| 210.25.21.1 | C | 210.25.21.0 | |
| 192.168.0.13 | C | 192.168.0.0 | adresse privée |

Corrigé complet du tableau du TP (vérifié par programme) :

| Adresse IP | Classe | Réseau | Hôte | Broadcast | Masque par défaut |
|---|---|---|---|---|---|
| 216.14.55.137 | C | 216.14.55.0 | 0.0.0.137 | 216.14.55.255 | 255.255.255.0 |
| 123.1.1.15 | A | 123.0.0.0 | 0.1.1.15 | 123.255.255.255 | 255.0.0.0 |
| 150.127.221.244 | B | 150.127.0.0 | 0.0.221.244 | 150.127.255.255 | 255.255.0.0 |
| 194.125.35.199 | C | 194.125.35.0 | 0.0.0.199 | 194.125.35.255 | 255.255.255.0 |
| 175.12.239.244 | B | 175.12.0.0 | 0.0.239.244 | 175.12.255.255 | 255.255.0.0 |

```python
import ipaddress
def classe(ip):
    premier = int(ip.split(".")[0])
    if premier < 128: return "A", 8
    if premier < 192: return "B", 16
    if premier < 224: return "C", 24
    return "D/E", None
for ip in ["216.14.55.137", "123.1.1.15", "150.127.221.244", "194.125.35.199", "175.12.239.244"]:
    c, n = classe(ip)
    reseau = ipaddress.ip_network(f"{ip}/{n}", strict=False)
    print(ip, c, reseau.network_address, reseau.broadcast_address, reseau.netmask)
```

```sortie
216.14.55.137 C 216.14.55.0 216.14.55.255 255.255.255.0
123.1.1.15 A 123.0.0.0 123.255.255.255 255.0.0.0
150.127.221.244 B 150.127.0.0 150.127.255.255 255.255.0.0
194.125.35.199 C 194.125.35.0 194.125.35.255 255.255.255.0
175.12.239.244 B 175.12.0.0 175.12.255.255 255.255.0.0
```

## Idée 4 · Deux machines dans le même sous-réseau ?

On fait le **ET logique** de chaque adresse avec le masque : même résultat = même sous-réseau.

```etapes TP exercice 2 : masque 255.255.255.240, 192.168.42.65 et 192.168.42.12
Seul le dernier octet compte :: 240 = 11110000 ; les 3 premiers octets sont identiques.
65 ET 240 :: 01000001 ET 11110000 = 01000000 = 64.
12 ET 240 :: 00001100 ET 11110000 = 00000000 = 0.
Conclusion :: 192.168.42.64 ≠ 192.168.42.0 : les deux machines ne sont **pas** dans le même sous-réseau.
```

```python
import ipaddress
m = "255.255.255.240"
r1 = ipaddress.ip_interface(f"192.168.42.65/{m}").network
r2 = ipaddress.ip_interface(f"192.168.42.12/{m}").network
print(r1, r2, r1 == r2)
```

```sortie
192.168.42.64/28 192.168.42.0/28 False
```

## Idée 5 · Adresse de sous-réseau et numéro de machine

```etapes TP exercice 3 : 199.21.46.137, masque 255.255.255.224
Masque :: 224 = 11100000 : 3 bits de sous-réseau, 5 bits d'hôte (/27).
Sous-réseau :: 137 = 10001001 ; 137 ET 224 = 10000000 = 128 → 199.21.46.128.
Machines max :: 2⁵ − 2 = 30.
Numéro de la machine :: bits d'hôte 01001 = 9 (137 − 128) : c'est la 9e machine du sous-réseau.
```

```python
import ipaddress
machine = ipaddress.ip_interface("199.21.46.137/255.255.255.224")
sr = machine.network
print("sous-réseau :", sr.network_address)
print("machines max :", sr.num_addresses - 2)
print("numéro de la machine :", int(machine.ip) - int(sr.network_address))
```

```sortie
sous-réseau : 199.21.46.128
machines max : 30
numéro de la machine : 9
```

> [!astuce] Raccourci : avec un masque en 224, les sous-réseaux avancent de **256 − 224 = 32** (0, 32, 64, 96, 128…). 137 tombe entre 128 et 159 : sous-réseau .128, broadcast .159.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour les réseaux du Pr Hilmani : ce qui suit s'appuie sur le cours et les TP de la filière. Attends-toi à quelques questions de cours (OSI, TCP/IP, équipements) et surtout à de l'adressage IPv4 : classe, masque, réseau, broadcast, sous-réseaux, plan d'adressage. Ce sont des points de calcul, rapides si la méthode est posée. Exercice presque certain : pour une adresse IP, donner la classe, le masque par défaut, l'adresse réseau, le broadcast et le nombre d'hôtes.

```etapes
Classe :: premier octet (A : 1 à 126, B : 128 à 191, C : 192 à 223)
Masque :: /8, /16 ou /24 par défaut
Adresse réseau :: ET logique entre l'adresse et le masque
Broadcast :: tous les bits hôte à 1
Hôtes :: $2^h - 2$, avec $h$ le nombre de bits hôte
```

> [!astuce] Pour savoir si deux machines sont dans le même sous-réseau, calcule l'adresse réseau de chacune avec le même masque : identiques, elles communiquent sans routeur.

> [!attention] Ce qui coûte des points : oublier de retirer 2 adresses (réseau et broadcast), et appliquer le masque par défaut alors que le sujet en donne un autre.

## S'exercer

```exercice Exercices types
? Combien d'hôtes dans un réseau de classe C par défaut ?
reponse: 254
= 2⁸ − 2.

? Valeur du dernier octet de l'adresse réseau de 10.0.0.77 avec le masque 255.255.255.192 ?
reponse: 64
= 77 ET 192 = 64 (pas de 64).

? Dernier octet du broadcast de ce même sous-réseau ?
reponse: 127
= 64 + 64 − 1.

? Combien de bits à 1 dans le masque 255.255.240.0 ?
reponse: 20
= 8 + 8 + 4.

? Combien d'hôtes dans un /26 ?
reponse: 62
= 2⁶ − 2.
```

## Flashcards

```cartes
Classe A :: 1er octet 1 à 126, masque 255.0.0.0.
Classe B :: 128 à 191, masque 255.255.0.0.
Classe C :: 192 à 223, masque 255.255.255.0.
Adresse réseau :: adresse ET masque (bits d'hôte à 0).
Broadcast :: tous les bits d'hôte à 1.
Nombre d'hôtes :: 2^(bits d'hôte) − 2.
Plages privées :: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
Pas des sous-réseaux :: 256 − valeur de l'octet du masque.
```

## QCM du chapitre

```qcm
? 175.12.239.244 est de classe…
- A
+ B
- C
= 175 est entre 128 et 191.

? Le masque par défaut de la classe A est…
+ 255.0.0.0
- 255.255.0.0
- 255.255.255.0
= /8.

? Le broadcast de 194.125.35.199 (classe C) est…
- 194.125.35.0
+ 194.125.35.255
- 194.125.255.255
= Dernier octet à 255.

? Avec 255.255.255.240, 192.168.42.65 est dans le sous-réseau…
- 192.168.42.0
+ 192.168.42.64
- 192.168.42.65
= 65 ET 240 = 64.

? Combien d'hôtes dans un /27 ?
- 32
+ 30
- 27
= 2⁵ − 2.

? Laquelle est une adresse privée ?
- 8.8.8.8
+ 172.20.5.1
- 172.32.0.1
= 172.16 à 172.31.

? 127.0.0.1 sert à…
+ tester sa propre machine (boucle locale)
- diffuser à tout le réseau
- joindre le routeur
= Loopback.

? 199.21.46.137/27 appartient au sous-réseau…
- 199.21.46.96
+ 199.21.46.128
- 199.21.46.160
= Pas de 32.

? L'opération qui donne l'adresse réseau est…
+ le ET logique avec le masque
- le OU logique avec le masque
- l'addition du masque
= Les 0 du masque effacent l'hôte.

? /24 correspond au masque…
- 255.255.0.0
+ 255.255.255.0
- 255.255.255.240
= 24 bits à 1.
```
