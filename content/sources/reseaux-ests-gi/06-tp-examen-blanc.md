---
id: tp-examen-blanc
titre: Révision et examen blanc · cours, équipements, adressage et plan d'adressage complet
seance: Synthèse des trois cours et des deux TP du Pr Hilmani (aucun sujet d'examen fourni)
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 5.

```exercice Vérifie ton prérequis
? Combien d'hôtes dans un /26 ?
reponse: 62
= 2⁶ − 2.
```

## Comment aborder ce chapitre

> [!astuce] **Une réponse d'adressage se justifie en binaire.** Écris l'octet utile en binaire, fais le ET avec le masque, puis repasse en décimal : le correcteur voit ta méthode, même si tu te trompes d'une unité.

> [!piege] Donner l'identifiant du sous-réseau comme « première machine ». L'identifiant (ex. .64) n'est jamais attribué : la première machine est .65.

À la fin, tu as traité un sujet type complet en 1 h 30.

> [!attention] Aucun sujet d'examen de réseaux n'a été fourni. Cet examen blanc est construit à partir des TP et des cours du Pr Hilmani ; le barème est indicatif.

## Idée 1 · Fiche express du module

| Thème | À savoir par cœur |
|---|---|
| classification | PAN < LAN < MAN < WAN ; client-serveur ou poste à poste |
| performances | débit (bit/s), latence ; 1 octet = 8 bits ; D = T / débit |
| OSI | 7 couches : Physique, Liaison, Réseau, Transport, Session, Présentation, Application |
| TCP/IP | 4 couches : Accès réseau, Internet, Transport, Application |
| équipements | hub (1), switch et pont (2), routeur (3), passerelle |
| classes | A 1-126 /8, B 128-191 /16, C 192-223 /24 |
| privées | 10/8, 172.16/12, 192.168/16 |
| subnetting | 2ⁿ ≥ sous-réseaux ; hôtes = 2^h − 2 ; pas = 256 − octet du masque |

## Idée 2 · Examen blanc (sur 20)

**Exercice 1 · Cours (5 pts).**
1. Citer les 7 couches OSI dans l'ordre et un protocole pour les couches 3 et 4.
2. Expliquer la différence entre un hub et un switch.
3. Comparer TCP et UDP (deux différences).

**Exercice 2 · Table MAC (3 pts).** Un switch a 4 ports : A (port 1), B (2), C (3), D (4). Table vide. Trames : A → C, C → A, B → A. Donner la table après chaque trame et dire sur quels ports chaque trame sort.

**Exercice 3 · Adressage (5 pts).** Machine 172.20.75.200/20. Donner la classe, le masque en décimal pointé, l'adresse du sous-réseau, le broadcast et le nombre d'hôtes.

**Exercice 4 · Plan d'adressage (7 pts).** L'EST veut trois sous-réseaux privés à partir de 192.168.10.0/24 : GI (50 postes), GEII (40), Administration (20). Donner le nombre de bits empruntés, le masque, le nombre de postes par sous-réseau et, pour chaque sous-réseau, l'identifiant, la première et la dernière machine installée et le broadcast.

## Idée 3 · Corrigé

```etapes Exercice 1
Couches :: Physique, Liaison, Réseau (IP, ICMP), Transport (TCP, UDP), Session, Présentation, Application.
Hub / switch :: le hub (couche 1) recopie le signal sur tous les ports ; le switch (couche 2) lit l'adresse MAC et envoie la trame au seul port du destinataire.
TCP / UDP :: TCP est orienté connexion et fiable (accusés, retransmission, ordre) ; UDP est sans connexion, sans garantie, plus rapide.
```

```etapes Exercice 2
A → C :: le switch apprend A = port 1 ; C inconnu : la trame sort sur 2, 3 et 4.
C → A :: il apprend C = port 3 ; A connu : la trame sort sur le port 1 seulement.
B → A :: il apprend B = port 2 ; sortie sur le port 1. Table : A-1, B-2, C-3 (D encore inconnu).
```

```etapes Exercice 3 : 172.20.75.200/20
Classe :: 172 est entre 128 et 191 : classe B (adresse privée).
Masque :: /20 = 255.255.240.0.
Sous-réseau :: 3e octet : 75 = 01001011 ; ET 11110000 = 01000000 = 64 → 172.20.64.0.
Broadcast :: pas de 16 : le sous-réseau va jusqu'à 64 + 15 = 79 → 172.20.79.255.
Hôtes :: 12 bits d'hôte : 2¹² − 2 = 4 094.
```

```etapes Exercice 4
Bits :: 3 sous-réseaux → 2 bits (4 ≥ 3).
Masque :: /26 = 255.255.255.192.
Postes par SR :: 2⁶ − 2 = 62 ≥ 50.
GI :: identifiant 192.168.10.0 ; machines .1 à .50 ; broadcast .63.
GEII :: identifiant 192.168.10.64 ; machines .65 à .104 ; broadcast .127.
Administration :: identifiant 192.168.10.128 ; machines .129 à .148 ; broadcast .191. Le bloc .192/26 reste libre pour l'avenir.
```

Vérification par programme :

```python
import ipaddress
besoins = {"GI": 50, "GEII": 40, "Admin": 20}
srs = list(ipaddress.ip_network("192.168.10.0/24").subnets(new_prefix=26))
for (nom, nb), s in zip(besoins.items(), srs):
    h = list(s.hosts())
    print(nom, s.network_address, h[0], h[nb - 1], s.broadcast_address)
m = ipaddress.ip_interface("172.20.75.200/20")
print(m.network, m.network.broadcast_address, m.network.num_addresses - 2)
```

```sortie
GI 192.168.10.0 192.168.10.1 192.168.10.50 192.168.10.63
GEII 192.168.10.64 192.168.10.65 192.168.10.104 192.168.10.127
Admin 192.168.10.128 192.168.10.129 192.168.10.148 192.168.10.191
172.20.64.0/20 172.20.79.255 4094
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour les réseaux du Pr Hilmani : ce qui suit s'appuie sur le cours et les TP de la filière. Attends-toi à quelques questions de cours (OSI, TCP/IP, équipements) et surtout à de l'adressage IPv4 : classe, masque, réseau, broadcast, sous-réseaux, plan d'adressage. Ce sont des points de calcul, rapides si la méthode est posée. Refais l'examen blanc sur 20 sans calculatrice, puis compare avec le corrigé.

```etapes
Cours :: couches et équipements, en quelques lignes
Adressage :: un tableau par adresse (classe, masque, réseau, broadcast, hôtes)
Plan d'adressage :: un tableau par sous-réseau (identifiant, première et dernière machine, broadcast)
Relire :: chaque adresse, octet par octet
```

> [!astuce] Présente le plan d'adressage en tableau : le correcteur vérifie une colonne d'un coup d'œil, et toi aussi.

> [!attention] Ce qui coûte des points : un octet hors de 0 à 255, et un plan sans adresse de broadcast.

## S'exercer

```exercice Exercices types
? Dernier octet de la dernière machine GEII installée ?
reponse: 104
= 64 + 40.

? Valeur du 3e octet du broadcast de 172.20.75.200/20 ?
reponse: 79
= 64 + 16 − 1.

? Sur combien de ports sort la 1re trame A → C (switch à 4 ports, table vide) ?
reponse: 3
= Tous sauf le port d'arrivée.

? Combien de sous-réseaux /26 dans un /24 ?
reponse: 4
= 2².
```

## Flashcards

```cartes
Justifier une adresse réseau :: écrire l'octet en binaire, ET avec le masque.
Identifiant de SR :: jamais attribué à une machine.
Pas d'un /20 :: 16 dans le 3e octet.
Pas d'un /26 :: 64 dans le 4e octet.
Première trame vers une MAC inconnue :: inondée.
Couche du switch :: 2.
```

## QCM du chapitre

```qcm
? 172.20.75.200/20 est dans le sous-réseau…
- 172.20.75.0
+ 172.20.64.0
- 172.20.72.0
= 75 ET 240 = 64.

? Son broadcast est…
+ 172.20.79.255
- 172.20.75.255
- 172.20.255.255
= Pas de 16.

? Pour 3 sous-réseaux, on emprunte…
- 1 bit
+ 2 bits
- 3 bits
= 2² = 4 ≥ 3.

? La première machine du sous-réseau GEII est…
- 192.168.10.64
+ 192.168.10.65
- 192.168.10.51
= .64 est l'identifiant.

? Après la trame C → A, le switch connaît…
- seulement A
+ A et C
- A, B et C
= B n'a encore rien envoyé.

? IP appartient à la couche OSI…
- 2
+ 3
- 4
= Réseau.

? Le hub envoie une trame…
+ sur tous les autres ports
- au seul destinataire
- au routeur
= Couche 1.

? Un protocole sans connexion est…
- TCP
+ UDP
- HTTP
= Pas d'établissement de connexion.

? Combien de postes au maximum par sous-réseau /26 ?
- 64
+ 62
- 50
= 2⁶ − 2.

? 172.20.0.0 est une adresse…
+ privée de classe B
- publique de classe B
- privée de classe C
= 172.16 à 172.31.
```
