---
id: physique-liaison-equipements
titre: Couches physique et liaison · carte réseau, hub, switch et table MAC, routeur, supports
seance: Chapitre 2 · « Couche physique et liaison de données » (équipements, bases théoriques, supports)
importance: 5
---

## Avant de commencer

Il faut connaître les couches 1 (physique), 2 (liaison) et 3 (réseau) du modèle OSI.

```exercice Vérifie ton prérequis
? À quelle couche OSI se trouvent les adresses MAC ?
reponse: 2
= Couche liaison de données.
```

## Comment aborder ce chapitre

> [!astuce] **Classe chaque équipement par ce qu'il lit.** Le hub ne lit rien (il répète des bits, couche 1). Le switch lit l'**adresse MAC** (couche 2). Le routeur lit l'**adresse IP** (couche 3). Plus il lit haut, plus il est « intelligent ».

> [!piege] Dire qu'un hub envoie la trame « au bon ordinateur ». Non : il la recopie sur **tous** les autres ports. C'est le switch qui envoie au bon port.

À la fin, tu sais remplir la table MAC d'un switch trame après trame et calculer une durée de transfert.

## Idée 1 · La carte réseau et le débit Ethernet

La carte réseau est l'interface entre l'ordinateur et le câble. Elle convertit les données en signaux (et l'inverse), vérifie que la trame lui est destinée et contrôle le flux.

| Norme Ethernet | Débit |
|---|---|
| Ethernet | 10 Mbit/s |
| Fast Ethernet | 100 Mbit/s |
| Gigabit Ethernet | 1000 Mbit/s |

> [!retenir] Deux équipements reliés doivent communiquer **au même débit** : ils le négocient automatiquement (auto-négociation), au plus haut débit commun.

## Idée 2 · Du répéteur au routeur

```html
<svg viewBox="0 0 520 150" role="img" aria-label="Équipements classés par couche OSI : répéteur et hub en couche 1, pont et switch en couche 2, routeur en couche 3" style="max-width:520px;width:100%">
  <g font-family="inherit" font-size="13" fill="currentColor">
    <rect x="10" y="100" width="500" height="40" fill="none" stroke="currentColor"/>
    <text x="20" y="125">Couche 1 · répéteur, hub (bits)</text>
    <rect x="10" y="55" width="500" height="40" fill="none" stroke="currentColor"/>
    <text x="20" y="80">Couche 2 · pont, switch (adresses MAC)</text>
    <rect x="10" y="10" width="500" height="40" fill="none" stroke="#D9824F" stroke-width="2"/>
    <text x="20" y="35" fill="#D9824F">Couche 3 · routeur (adresses IP, meilleur chemin)</text>
  </g>
</svg>
```

| Équipement | Couche | Ce qu'il fait |
|---|---|---|
| répéteur | 1 | régénère le signal affaibli, sans aucun choix |
| hub (concentrateur) | 1 | répéteur **multiport** : recopie le signal sur tous les autres ports |
| pont | 2 | relie deux segments de LAN et garde le trafic local au niveau local |
| switch (commutateur) | 2 | pont **multiport** : envoie la trame seulement au port du destinataire |
| routeur | 3 | relie des réseaux différents, choisit le meilleur chemin grâce à l'IP |
| passerelle | jusqu'à 7 | relie deux systèmes d'architectures, de protocoles ou de formats différents |

> [!prof] Les deux comparaisons du cours à savoir par cœur : « un hub est un répéteur multiport » et « un switch est un pont multiport ».

## Idée 3 · La table MAC du switch

Le switch apprend tout seul, en lisant l'**adresse MAC source** de chaque trame reçue.

```etapes Exemple du cours : 4 machines, deux switchs reliés par E2
Règles :: Le switch note « MAC source → port d'arrivée ». Si la MAC de destination est connue, il envoie sur ce seul port ; sinon il **inonde** (tous les ports sauf celui d'arrivée).
Trame de A vers D :: Switch 1 apprend A sur E0. Il ne connaît pas D : il inonde. Switch 2 apprend A sur E2, ne connaît pas D, inonde aussi. D reçoit.
Trame de D vers A :: Switch 2 apprend D sur E1 et connaît A (E2) : envoi direct. Switch 1 apprend D sur E2 et envoie à A par E0.
Trame de B vers D :: Switch 1 apprend B sur E1 et connaît D (E2). Switch 2 apprend B sur E2 et envoie par E1. Plus d'inondation.
Trame de C vers A :: Switch 2 apprend C sur E0. Les deux tables sont complètes : le switch fonctionne « de manière optimale ».
```

Tables finales :

| Switch 1 | MAC | | Switch 2 | MAC |
|---|---|---|---|---|
| E0 | AAAA.AAAA.AAAA | | E0 | CCCC.CCCC.CCCC |
| E1 | BBBB.BBBB.BBBB | | E1 | DDDD.DDDD.DDDD |
| E2 | DDDD.DDDD.DDDD, CCCC.CCCC.CCCC | | E2 | AAAA.AAAA.AAAA, BBBB.BBBB.BBBB |

> [!attention] Le cours dit que « le switch n'enregistre que les adresses des machines et non des autres switchs ». C'est vrai pour les trames de données (un switch ne les émet pas en son nom), mais un seul port, ici E2, peut porter **plusieurs** MAC : toutes les machines situées derrière l'autre switch.

## Idée 4 · TP : concentrateur et commutateur ensemble

Le TP d'adressage (exercice 4) relie P1, P2 et P3 à un **concentrateur** (ports 1, 4 et 8), dont le port 15 rejoint le port 1 d'un **commutateur** Cisco ; P4 et P5 sont sur les ports 2 et 3 du commutateur.

| Poste | MAC | IP | Erreur |
|---|---|---|---|
| P1 | 0028AF86CE51 | 126.0.0.128 | |
| P2 | 0028AF86CF51 | 126.0.0.213 | |
| P3 | 0028AF**G**6CD51 | 126.0.0.**317** | MAC : « G » n'est pas un chiffre hexadécimal ; IP : un octet ne dépasse pas 255 |
| P4 | 0028AF86CFF1 | 126.0.0.244 | |
| P5 | 0028AF86CD1 | 126.0.0.099 | MAC : 11 chiffres au lieu de 12 (48 bits) ; IP : le zéro initial est à éviter (certains logiciels lisent 099 en octal) |

```etapes Tables et dialogue P1 ↔ P2
Table du commutateur :: port 1 : MAC de P1, P2 et P3 (tous derrière le concentrateur) ; port 2 : P4 ; port 3 : P5 ; port 4 : rien.
Table du concentrateur :: **aucune** : il travaille en couche 1 et ne lit pas les adresses. C'est le piège de la question.
Dialogue 126.0.0.128 ↔ 126.0.0.213 :: le concentrateur recopie chaque trame sur tous ses ports : les cartes de **P1, P2 et P3** la reçoivent (P3 la rejette), ainsi que le port 1 du commutateur.
Le commutateur :: il voit que la destination est sur son port 1, celui d'arrivée : il ne la transmet pas. P4 et P5 ne reçoivent rien (sauf la toute première trame si sa table était encore vide).
```

## Idée 5 · Bande passante, débit et durée de transfert

- **Bande passante** : quantité maximale théorique d'informations par seconde sur le support.
- **Débit** : ce qu'on mesure vraiment à un moment donné (toujours plus petit : nombre d'utilisateurs, équipements, serveur…).

```etapes Calcul du temps de transfert
Formule :: D = T / BP (meilleur cas) ou D = T / P (cas réel), T en **bits**.
Convertir :: un fichier de 50 Mo = 50 × 8 = 400 Mbit.
Calculer :: sur une liaison de 100 Mbit/s : D = 400 / 100 = 4 s au mieux.
```

```python
taille_Mo = 50
for debit in (10, 100, 1000):
    print(debit, "Mbit/s ->", taille_Mo * 8 / debit, "s")
```

```sortie
10 Mbit/s -> 40.0 s
100 Mbit/s -> 4.0 s
1000 Mbit/s -> 0.4 s
```

## Idée 6 · Les supports de transmission

| Support | Débit (cours) | Distance | Points forts / faibles |
|---|---|---|---|
| paire torsadée non blindée (UTP) | 100 Mbit/s (10/100/1000 Base T) | 100 m | la moins chère, flexible ; sensible aux interférences |
| paire torsadée blindée (STP) | 150 Mbit/s | 100 m | tresse contre les interférences ; moins flexible |
| coaxial fin 10Base2 | 10 Mbit/s | 185 m (≈ 200) | 30 postes max |
| coaxial épais 10Base5 | 10 Mbit/s | 500 m | 100 postes max |
| fibre optique | centaines de Gbit/s | quelques km à 60 km | aucune interférence, très faible taux d'erreur ; chère, raccordement délicat |
| sans fil | variable | variable | mobilité, pas de câblage ; sensible à l'atmosphère |

> [!attention] Le cours écrit « 10Base2 : 200 m maximum ». La norme fixe **185 m** ; le « 2 » du nom est un arrondi. Les catégories récentes de paires torsadées (Cat 5e, Cat 6) atteignent 1 Gbit/s et plus : le « 100 Mbps » du cours vaut pour les anciens câbles.

La fibre guide la lumière par **réflexion totale** : loi de Snell-Descartes n₁ sin α = n₂ sin β. Si l'angle d'incidence dépasse l'angle limite (sin α_lim = n₂ / n₁, avec n₁ > n₂), il n'y a plus de réfraction : la lumière reste dans le cœur.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour les réseaux du Pr Hilmani : ce qui suit s'appuie sur le cours et les TP de la filière. Attends-toi à quelques questions de cours (OSI, TCP/IP, équipements) et surtout à de l'adressage IPv4 : classe, masque, réseau, broadcast, sous-réseaux, plan d'adressage. Ce sont des points de calcul, rapides si la méthode est posée. Questions probables : rôle et couche de chaque équipement, et remplir la table MAC d'un switch après quelques échanges.

```etapes
Hub :: couche 1, recopie la trame sur tous les ports
Switch :: couche 2, apprend les adresses MAC et envoie au bon port
Routeur :: couche 3, relie des réseaux IP différents
Table MAC :: à chaque trame reçue, noter l'adresse MAC source et son port
```

> [!astuce] Pour la table MAC, le switch apprend uniquement l'adresse **source** de chaque trame. Une destination inconnue est envoyée sur tous les ports sauf celui d'arrivée.

> [!attention] Ce qui coûte des points : dire qu'un hub envoie au bon ordinateur, et noter l'adresse de destination dans la table MAC.

## S'exercer

```exercice Exercices types
? Un switch a 24 ports. Une trame arrive sur le port 3 pour une MAC inconnue. Sur combien de ports est-elle renvoyée ?
reponse: 23
= Tous les ports sauf celui d'arrivée.

? Durée minimale (en s) pour transférer 200 Mo sur une liaison de 100 Mbit/s ?
reponse: 16
= 200 × 8 = 1600 Mbit, 1600 / 100 = 16 s.

? Même fichier de 200 Mo, mais le débit réel mesuré est de 40 Mbit/s. Durée en s ?
reponse: 40
= D = T / P = 1600 / 40.

? Couche OSI du routeur ?
reponse: 3
= Il lit les adresses IP.
```

## Flashcards

```cartes
Hub :: répéteur multiport, couche 1, recopie sur tous les ports.
Switch :: pont multiport, couche 2, envoie au port du destinataire grâce à la table MAC.
Comment le switch remplit sa table :: avec l'adresse MAC **source** des trames reçues.
MAC inconnue :: le switch inonde tous les ports sauf celui d'arrivée.
Routeur :: couche 3, relie des réseaux, choisit le meilleur chemin (IP).
Passerelle :: relie deux systèmes d'architectures ou de protocoles différents.
Durée de transfert :: D = T / BP (théorique) ou T / P (réelle), T en bits.
Débits Ethernet :: 10, 100 (Fast), 1000 (Gigabit) Mbit/s.
```

## QCM du chapitre

```qcm
? Le hub travaille en couche…
+ 1
- 2
- 3
= Il recopie des bits.

? Un switch remplit sa table MAC avec…
- la MAC de destination
+ la MAC source
- l'adresse IP
= Il apprend d'où vient chaque machine.

? Pour une MAC de destination inconnue, le switch…
- détruit la trame sans prévenir personne
+ l'envoie sur tous les ports sauf celui d'arrivée
- la renvoie uniquement à la machine émettrice
= Inondation.

? « Pont multiport » désigne…
- le hub
+ le switch
- le routeur
= Comparaison du cours.

? Quel équipement relie deux réseaux IP différents ?
- le hub
- le répéteur
+ le routeur
= Couche 3.

? Fast Ethernet correspond à…
- 10 Mbit/s
+ 100 Mbit/s
- 1000 Mbit/s
= Gigabit = 1000.

? Le support insensible aux interférences électromagnétiques est…
- l'UTP
- le coaxial
+ la fibre optique
= Elle transporte de la lumière.

? 100 Mo sur 100 Mbit/s prennent au mieux…
- 1 s
+ 8 s
- 100 s
= 800 Mbit / 100.

? Le débit réel est en général…
+ inférieur à la bande passante
- égal à la bande passante
- supérieur à la bande passante
= Partage, équipements, serveur…

? Le répéteur sert à…
+ régénérer un signal affaibli
- choisir un chemin
- traduire des protocoles
= Aucune décision.
```
