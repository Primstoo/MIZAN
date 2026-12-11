---
id: intro-reseaux
titre: Introduction aux réseaux · définitions, composants, classifications, débit
seance: Chapitre I (Pr Hilmani) · « Architecture et fonctionnement d'un RI » (bits, débit, types de réseaux)
importance: 4
---

## Avant de commencer

Il faut savoir qu'un octet vaut 8 bits.

```exercice Vérifie ton prérequis
? Combien de bits dans 3 octets ?
reponse: 24
= $3\times8$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « graphe ».** Un réseau, ce sont des **nœuds** (ordinateurs, imprimantes : les équipements informatiques) reliés par des **arcs** (les liaisons de données).

> [!piege] Mélanger **bits** et **octets** dans un calcul de temps de transfert. Les débits sont en **bits** par seconde (Mbit/s), les fichiers souvent en **octets** (Mo) : on multiplie par 8.

À la fin, tu classes un réseau et tu calcules un temps de transfert.

## Idée 1 · Définitions et composants

- **Réseau informatique** : ensemble d'équipements reliés pour échanger des informations et partager des ressources (fichiers, imprimantes, Internet).
- **Nœuds** = équipements informatiques (E.I) qui **stockent** et **traitent** l'information.
- **Arcs** = liaisons de données (L.D) : support de transmission (câble, fibre, ondes) + **ETCD** (équipement terminal de circuit de données : modem, codec).

Modes de diffusion : **unicast** (un destinataire), **multicast** (un groupe), **broadcast** (tous).

## Idée 2 · Classer les réseaux par taille

```html
<svg viewBox="0 0 300 120" style="width:100%;max-width:360px;display:block;margin:10px auto" role="img" aria-label="Cercles emboîtés : PAN dans LAN dans MAN dans WAN, de quelques mètres à la planète">
<g font-family="sans-serif" font-size="12" fill="currentColor" fill-opacity="0" stroke="currentColor">
<ellipse cx="150" cy="60" rx="140" ry="55"/><ellipse cx="130" cy="62" rx="95" ry="40"/><ellipse cx="110" cy="64" rx="55" ry="25"/><ellipse cx="95" cy="66" rx="22" ry="12" stroke="#D9824F" stroke-width="2"/>
</g>
<g font-family="sans-serif" font-size="11" fill="currentColor">
<text x="84" y="70" fill="#D9824F">PAN</text><text x="140" y="70">LAN</text><text x="196" y="66">MAN</text><text x="252" y="64">WAN</text>
</g></svg>
```

| Type | Portée | Exemple |
|---|---|---|
| PAN (Personal) | quelques mètres | Bluetooth téléphone-écouteurs |
| LAN (Local) | un bâtiment, un campus | salle TP de l'EST |
| MAN (Metropolitan) | une ville | réseau d'une ville ou d'une université multi-sites |
| WAN (Wide) | pays, planète | Internet |
| SAN | stockage | baies de disques d'un datacenter |
| VPN | réseau privé virtuel sur Internet | télétravail |

## Idée 3 · Performances : débit et latence

- **Débit** (bande passante) : quantité de bits transmise par seconde (bit/s, Mbit/s, Gbit/s).
- **Latence** : délai pour qu'un bit aille de l'émetteur au récepteur.

$$\text{temps de transfert} = \frac{\text{taille du fichier (bits)}}{\text{débit (bits/s)}}$$

```python
taille_Mo = 100
debit_Mbits = 20
print(taille_Mo * 8 / debit_Mbits, "s")
```

```sortie
40.0 s
```

## Idée 4 · Avec ou sans connexion

| Mode | Analogie du cours | Protocole |
|---|---|---|
| avec connexion | appel téléphonique : établir, parler, raccrocher | TCP |
| sans connexion | lettre postée avec une adresse | UDP, IP |

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour les réseaux du Pr Hilmani : ce qui suit s'appuie sur le cours et les TP de la filière. Attends-toi à quelques questions de cours (OSI, TCP/IP, équipements) et surtout à de l'adressage IPv4 : classe, masque, réseau, broadcast, sous-réseaux, plan d'adressage. Ce sont des points de calcul, rapides si la méthode est posée. Questions probables : définir un réseau, classer LAN, MAN et WAN, et calculer une durée de transfert.

```etapes
Définir :: des équipements reliés pour échanger des données
Classer :: par taille (PAN, LAN, MAN, WAN) avec un exemple chacun
Durée de transfert :: taille du fichier en bits divisée par le débit en bit/s
Latence :: ajouter le délai de propagation si le sujet le donne
```

> [!astuce] Convertis tout en bits avant de diviser : 1 octet = 8 bits. Un fichier de 100 Mo sur un lien de 100 Mbit/s met 8 secondes, pas 1.

> [!attention] Ce qui coûte des points : mélanger bits et octets, et donner un temps sans unité.

## S'exercer

```exercice Exercices types
? Temps (s) pour envoyer 50 Mo à 100 Mbit/s ?
reponse: 4
= $400 / 100$.

? Temps (s) pour 1 Go (1000 Mo) à 1 Gbit/s ?
reponse: 8
= $8000 / 1000$.

? Combien de types de réseaux « par taille » (PAN à WAN) ?
reponse: 4
= PAN, LAN, MAN, WAN.
```

## Flashcards

```cartes
Réseau informatique :: équipements reliés pour échanger et partager.
Nœud / arc :: équipement informatique / liaison de données.
ETCD :: équipement de circuit de données (modem).
LAN :: réseau local (bâtiment, campus).
WAN :: réseau étendu (pays, Internet).
Débit :: bits transmis par seconde.
Latence :: délai de transmission d'un bit.
Broadcast :: envoi à tous.
```

## QCM du chapitre

```qcm
? Le réseau d'une salle de TP est un…
+ LAN
- MAN
- WAN
= Local.

? Internet est le plus grand…
- PAN
- LAN
+ WAN
= Réseau étendu.

? Un modem est un…
+ ETCD
- nœud de stockage
- protocole
= Équipement de circuit de données.

? Envoyer un message à toutes les machines du réseau, c'est…
- l'unicast
+ le broadcast
- le multicast
= Diffusion générale.

? Le débit se mesure en…
+ bits par seconde
- octets par minute
- secondes
= Bande passante.

? La latence est…
+ un délai
- une quantité de données
- un type de câble
= Temps de propagation.

? Le mode « avec connexion » ressemble à…
+ un appel téléphonique
- une lettre postée
- une radio
= Établissement préalable.

? Écouteurs Bluetooth et téléphone forment un…
+ PAN
- LAN
- SAN
= Personnel.

? 100 Mo à 100 Mbit/s prennent…
- 1 s
+ 8 s
- 100 s
= 800 Mbit / 100.

? Le VPN permet…
+ un réseau privé à travers Internet
- de stocker des disques
- de remplacer les câbles
= Virtual Private Network.
```
