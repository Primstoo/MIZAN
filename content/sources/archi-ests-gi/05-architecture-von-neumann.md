---
id: von-neumann
titre: Architecture d'un ordinateur · composants, Von Neumann, mémoires et bus
seance: Chapitre 2 (Pr Khtira) · TD 4 Architecture de Von Neumann
importance: 5
---

## Avant de commencer

Il faut savoir que $1\ \text{ns} = 10^{-9}\ \text{s}$ et que $2^{10} = 1024$.

```exercice Vérifie ton prérequis
? Combien de nanosecondes dans une microseconde ?
reponse: 1000
= $1\ \mu s = 10^{-6}\ s = 1000\ ns$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « un bureau ».** Le processeur est la personne qui travaille, la RAM est le bureau (rapide, petit, vidé le soir), le disque est l'armoire (lent, grand, permanent), le cache est la main qui garde la feuille en cours. Les bus sont les couloirs.

> [!piege] Confondre **bus d'adresses** (il dit **où** lire, sa largeur fixe le nombre de cases) et **bus de données** (il transporte **ce qui** est lu, sa largeur fixe la taille du mot).

À la fin, tu décris le modèle de Von Neumann, tu compares les mémoires et tu calcules une capacité ou un débit.

## Idée 1 · Les composants de l'unité centrale

| Composant | Rôle |
|---|---|
| carte mère | relie tous les composants (« chef d'orchestre ») |
| socket | support du processeur : LGA (broches sur le socket), PGA (trous), BGA (soudé) |
| processeur | exécute les instructions ; fréquence en GHz |
| RAM | mémoire vive, rapide, volatile |
| disque dur HDD / SSD | stockage permanent ; le SSD est bien plus rapide |
| CMOS | garde la configuration du BIOS et l'heure grâce à une pile |
| slots PCI, PCI-Express | cartes d'extension (graphique, réseau, son) |
| nappes SATA | relient disques et lecteurs |

> [!prof] Comparatif des diapos : SSD 2 To, lecture 3200 Mo/s contre HDD 2 To, 210 Mo/s, soit environ 15 fois plus rapide.

## Idée 2 · Le modèle de Von Neumann

Programme **et** données sont rangés dans **la même mémoire**. Le processeur répète : chercher l'instruction, la décoder, l'exécuter.

```html
<svg viewBox="0 0 320 170" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Von Neumann : le processeur, avec unité de commande et unité arithmétique et logique, relié par trois bus à la mémoire centrale et aux entrées-sorties">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="10" y="15" width="120" height="90" fill="none" stroke="#D9824F" stroke-width="2"/><text x="40" y="32">Processeur</text>
<rect x="20" y="40" width="100" height="25" fill="none" stroke="currentColor"/><text x="25" y="57">Unité de commande</text>
<rect x="20" y="72" width="100" height="25" fill="none" stroke="currentColor"/><text x="48" y="89">UAL</text>
<rect x="190" y="15" width="120" height="45" fill="none" stroke="currentColor"/><text x="200" y="42">Mémoire centrale</text>
<rect x="190" y="70" width="120" height="35" fill="none" stroke="currentColor"/><text x="210" y="92">Entrées / sorties</text>
<line x1="10" y1="130" x2="310" y2="130" stroke="currentColor"/><text x="12" y="125">bus d'adresses</text>
<line x1="10" y1="145" x2="310" y2="145" stroke="#D9824F" stroke-width="2"/><text x="120" y="141">bus de données</text>
<line x1="10" y1="160" x2="310" y2="160" stroke="currentColor" stroke-dasharray="4 3"/><text x="220" y="156">bus de contrôle</text>
<line x1="70" y1="105" x2="70" y2="160" stroke="currentColor"/><line x1="250" y1="105" x2="250" y2="160" stroke="currentColor"/>
</g></svg>
```

```etapes Une lecture en mémoire centrale
Adresse :: le processeur place l'adresse dans le registre d'adresse (RA), qui la pose sur le bus d'adresses.
Commande :: le bus de contrôle envoie le signal « lecture ».
Données :: la mémoire place le mot sur le bus de données ; il arrive dans le registre de données.
```

## Idée 3 · Les mémoires

| Type | Volatile ? | Exemple, usage |
|---|---|---|
| RAM | oui | programmes en cours |
| ROM | non | BIOS / firmware |
| SRAM | oui | cache : bascules, rapide, chère, pas de rafraîchissement |
| DRAM | oui | barrettes de RAM : condensateurs, rafraîchissement périodique, dense |
| cache | oui | copie des données les plus utilisées, tout près du processeur |

**Temps d'accès** : durée entre la demande et la disponibilité de la donnée. **Mot mémoire** : contenu d'une case.

## Idée 4 · Calculs du TD 4

```etapes Exercice 1 : bus d'adresses de 12 bits, cases de 8 bits
Nombre de cases :: $2^{12} = 4096$.
Capacité en bits :: $4096 \times 8 = 32\,768$ bits.
En octets :: $4096$ octets $= 4$ Ko.
Bus de 16 bits :: $2^{16} = 65\,536$ cases, 16 fois plus.
```

```etapes Exercice 2 : temps d'accès
50 ns :: $\frac{1}{50\times10^{-9}} = 20$ millions d'accès par seconde.
1000 lectures :: $1000 \times 50\ ns = 50\ \mu s$.
100 ns :: 10 millions par seconde : deux fois plus lente.
10 ns :: 100 millions par seconde.
```

## Ce qui tombe à l'examen

> [!prof] Aucun examen complet d'architecture n'a été fourni : ce qui suit s'appuie sur « Quelques exercices pour réviser » (dossier des sujets 2022-2023) et sur les TD de la filière. Attends-toi à 1 h 30 d'exercices de codage (bases, complément à 2, IEEE 754, ASCII), plus quelques questions de cours sur Von Neumann et la mémoire. Questions de cours sur le modèle de Von Neumann, et calcul de capacité mémoire à partir du bus d'adresses.

```etapes
Bus d'adresses :: $n$ fils donnent $2^n$ cases
Bus de données :: sa largeur donne la taille d'une case (le mot)
Capacité :: nombre de cases × taille d'une case
Unités :: convertir en Ko, Mo ou Go avec $2^{10} = 1024$
```

> [!astuce] Retiens $2^{10} \approx$ 1 kilo, $2^{20} \approx$ 1 méga, $2^{30} \approx$ 1 giga : un bus de 32 bits adresse $2^{32}$ cases, soit 4 Gi cases.

> [!attention] Ce qui coûte des points : confondre bus d'adresses et bus de données, et mélanger bits et octets dans la capacité.

## S'exercer

```exercice Exercices types
? Nombre de cases adressables avec un bus d'adresses de 10 bits ?
reponse: 1024
= $2^{10}$.

? Capacité en Ko d'une mémoire de $2^{16}$ cases d'un octet ?
reponse: 64
= $65\,536 / 1024$.

? Accès par seconde (en millions) pour un temps d'accès de 25 ns ?
reponse: 40
= $1 / 25\ ns = 4\times10^7$.

? Temps en µs pour 2000 lectures à 50 ns ?
reponse: 100
= $2000 \times 50\ ns = 100\ 000\ ns$.
```

## Flashcards

```cartes
Von Neumann :: programme et données dans la même mémoire.
Bus d'adresses de $n$ bits :: $2^n$ cases adressables.
Bus de données :: transporte le contenu (taille du mot).
Bus de contrôle :: signaux lecture/écriture, horloge.
RAM / ROM :: volatile, lecture-écriture / non volatile, lecture seule.
SRAM / DRAM :: bascules, rapide, cache / condensateurs, rafraîchie, RAM principale.
Registre d'adresse (RA) :: contient l'adresse de la case à lire ou écrire.
Mémoire cache :: petite mémoire rapide qui garde les données les plus utilisées.
```

## QCM du chapitre

```qcm
? Dans le modèle de Von Neumann, les instructions sont rangées…
+ dans la même mémoire que les données
- dans une mémoire séparée
- dans le processeur uniquement
= C'est sa caractéristique principale.

? La largeur du bus d'adresses détermine…
- la taille d'un mot
+ le nombre de cases adressables
- la fréquence du processeur
= $2^n$ cases.

? Une mémoire volatile…
+ perd son contenu sans courant
- garde son contenu éteinte
- est en lecture seule
= Exemple : la RAM.

? La mémoire cache utilise en général de la…
- DRAM
+ SRAM
- ROM
= Rapide, sans rafraîchissement.

? La DRAM doit être…
- programmée une seule fois
+ rafraîchie périodiquement
- refroidie à l'eau
= Les condensateurs se déchargent.

? Le BIOS est stocké en…
+ ROM (ou flash)
- RAM
- cache
= Il doit survivre à l'extinction.

? Un socket BGA…
- se démonte facilement
+ soude le processeur à la carte mère
- contient des trous
= Ball Grid Array.

? L'UAL sert à…
- stocker le programme et les données
+ faire les calculs et les opérations logiques
- relier les périphériques au processeur
= Unité arithmétique et logique.

? 12 bits d'adresse et des cases d'un octet donnent…
- 12 octets
+ 4 Ko
- 4 Mo
= $2^{12}$ octets.

? Le signal « lecture » circule sur…
- le bus de données
- le bus d'adresses
+ le bus de contrôle
= Il commande l'opération.
```
