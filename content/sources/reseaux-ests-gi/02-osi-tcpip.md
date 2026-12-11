---
id: osi-tcpip
titre: Modèles en couches · OSI (7 couches), TCP/IP (4 couches), encapsulation, TCP et UDP
seance: Chapitre I (architectures en couches) · « Architecture et fonctionnement d'un RI » (OSI, TCP/IP)
importance: 5
---

## Avant de commencer

Il faut savoir qu'un protocole est un ensemble de règles de communication.

```exercice Vérifie ton prérequis
? Combien de couches dans le modèle OSI ?
reponse: 7
= De la physique à l'application.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « courrier postal ».** Tu écris une lettre (application), tu la mets dans une enveloppe (transport), le facteur ajoute l'adresse de la ville (réseau), le camion l'emporte (liaison, physique). Chaque étape ajoute **son** enveloppe : c'est l'**encapsulation**.

> [!piege] Croire que TCP/IP a aussi 7 couches. Il en a **4** : il regroupe les couches 5-6-7 d'OSI en « Application » et les couches 1-2 en « Accès réseau ».

À la fin, tu cites les couches dans l'ordre, avec un protocole et une unité de données pour chacune.

## Idée 1 · Le modèle OSI

| N° | Couche | Rôle | Protocoles (cours) | Unité |
|---|---|---|---|---|
| 7 | Application | communication avec les logiciels | DNS, FTP, SNMP, Telnet, HTTP | données |
| 6 | Présentation | format, compression, chiffrement | GIF, MPEG, ZIP, MD5 | données |
| 5 | Session | ouverture et fermeture du dialogue | SQL, NetBIOS, X Window | données |
| 4 | Transport | qualité de la transmission, ports | TCP, UDP | segment |
| 3 | Réseau | choix du chemin, adressage logique | IP, ICMP, ARP | paquet |
| 2 | Liaison de données | adressage physique, trames | MAC (Ethernet), HDLC, PPP | trame |
| 1 | Physique | signaux sur le support | UTP, STP, fibre optique | bit |

> [!retenir] Moyen mnémotechnique de bas en haut : « **P**our **L**e **R**éseau **T**out **S**e **P**asse **A**utomatiquement » (Physique, Liaison, Réseau, Transport, Session, Présentation, Application).

> [!attention] Le cours range ARP dans la couche 3 et MAC dans la couche 2 : ARP fait justement le lien entre adresse IP (3) et adresse MAC (2), on le place souvent « entre » les deux.

## Idée 2 · Encapsulation

```flux Envoi d'une page web
données HTTP -> + en-tête TCP = segment -> + en-tête IP = paquet -> + en-tête et queue Ethernet = trame -> bits sur le câble
```

À la réception, chaque couche retire l'en-tête de sa couche : c'est la **désencapsulation**.

## Idée 3 · Le modèle TCP/IP

```grille Correspondance OSI / TCP/IP
#cols: OSI TCP/IP
#rows: 7 6 5 4 3 2 1
Application *Application
Présentation *Application
Session *Application
Transport !Transport
Réseau !Internet
Liaison ~Accès_réseau
Physique ~Accès_réseau
```

Points communs : deux modèles en couches, avec encapsulation. TCP/IP est le modèle **réellement utilisé** par Internet ; OSI sert de référence pour expliquer.

## Idée 4 · TCP contre UDP

| | TCP | UDP |
|---|---|---|
| connexion | oui (établie avant, puis libérée) | non |
| fiabilité | accusés de réception, retransmission, ordre | aucune garantie |
| vitesse | plus lent | plus rapide |
| usages | web, mail, transfert de fichiers | vidéo en direct, jeux, DNS, voix |

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour les réseaux du Pr Hilmani : ce qui suit s'appuie sur le cours et les TP de la filière. Attends-toi à quelques questions de cours (OSI, TCP/IP, équipements) et surtout à de l'adressage IPv4 : classe, masque, réseau, broadcast, sous-réseaux, plan d'adressage. Ce sont des points de calcul, rapides si la méthode est posée. Question presque certaine : citer les 7 couches OSI dans l'ordre, les comparer aux 4 couches TCP/IP, et placer des protocoles.

```etapes
OSI :: physique, liaison, réseau, transport, session, présentation, application
TCP/IP :: accès réseau, internet, transport, application
Protocoles :: HTTP, FTP, DNS en application ; TCP, UDP en transport ; IP en réseau ; Ethernet en liaison
Encapsulation :: chaque couche ajoute son en-tête (segment, paquet, trame, bits)
```

> [!astuce] Retiens l'ordre OSI de bas en haut avec une phrase dont chaque mot commence par la lettre de la couche : Pour Le Réseau, Tout Se Passe Automatiquement (physique, liaison, réseau, transport, session, présentation, application).

> [!attention] Ce qui coûte des points : donner 7 couches à TCP/IP, et inverser TCP (fiable, avec connexion) et UDP (rapide, sans connexion).

## S'exercer

```exercice Exercices types
? Numéro de la couche Transport dans OSI ?
reponse: 4
= Au milieu.

? Combien de couches OSI sont regroupées dans la couche Application de TCP/IP ?
reponse: 3
= Session, Présentation, Application.

? Numéro OSI de la couche où travaille IP ?
reponse: 3
= Couche réseau.

? Combien de couches dans TCP/IP ?
reponse: 4
= Accès réseau, Internet, Transport, Application.
```

## Flashcards

```cartes
OSI de bas en haut :: Physique, Liaison, Réseau, Transport, Session, Présentation, Application.
TCP/IP :: Accès réseau, Internet, Transport, Application.
Unité de la couche 2 :: trame.
Unité de la couche 3 :: paquet.
Unité de la couche 4 :: segment (TCP) ou datagramme (UDP).
Encapsulation :: chaque couche ajoute son en-tête aux données de la couche du dessus.
TCP / UDP :: avec connexion, fiable / sans connexion, rapide.
```

## QCM du chapitre

```qcm
? La couche qui choisit le chemin entre réseaux est…
- Liaison
+ Réseau
- Transport
= Routage, IP.

? Ethernet (adresses MAC) travaille en couche…
- 1
+ 2
- 3
= Liaison de données.

? La compression et le chiffrement relèvent de la couche…
+ Présentation
- Session
- Physique
= Formats (ZIP, MPEG).

? Le modèle d'Internet est…
- OSI
+ TCP/IP
- X Window
= OSI reste un modèle de référence.

? Un câble UTP appartient à la couche…
+ Physique
- Réseau
- Application
= Support.

? Pour une vidéo en direct, on préfère…
- TCP
+ UDP
- FTP
= Une image perdue vaut mieux qu'un retard.

? L'unité de données de la couche Réseau est…
- la trame
+ le paquet
- le bit
= IP transporte des paquets.

? DNS appartient à la couche…
+ Application
- Transport
- Liaison
= Service de noms.

? À la réception, chaque couche…
+ retire son en-tête
- ajoute un en-tête
- renvoie tout à l'émetteur
= Désencapsulation.

? La couche « Accès réseau » de TCP/IP correspond aux couches OSI…
+ 1 et 2
- 3 et 4
- 5, 6 et 7
= Physique et liaison.
```
