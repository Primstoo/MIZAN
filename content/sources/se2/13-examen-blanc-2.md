---
id: examen-blanc-2
titre: Examen blanc n°2 (format 2025, 1 h 30)
seance: Révision · Examen blanc
importance: 4
---

## Avant de commencer

Ce second examen blanc couvre **les cinq thèmes** des deux sujets 2025 dans un seul sujet, avec des pièges que l'examen blanc du chapitre 11 n'avait pas : un processus qui arrive pile à la fin d'un quantum, une requête hors du disque, deux stratégies d'allocation qui divergent, et une solution producteur/consommateur à corriger.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> En Round-Robin, un processus arrive exactement quand un autre termine son quantum. Qui passe devant ?</summary><p>Le processus qui arrive (convention du cours) : il entre dans la file avant le processus préempté. Tu en auras besoin dès l'exercice 2.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Fais le sujet en 1 h 30 sur papier, sans calculatrice ni ordinateur, puis corrige-toi avec le barème. Commence par l'exercice 2 (le plus lourd) tant que tu es frais, et garde l'exercice 1 pour la fin : il se fait en 5 minutes.

> [!piege] Recopier un Gantt « de mémoire » d'un exercice déjà vu. Les durées et les arrivées changent tout : réécris la file des prêts à **chaque** événement.

À la fin, tu sais traiter un sujet complet en temps limité et tu sais où tu perds des points.

## Le sujet

> [!prof] Barème inspiré des sujets 2025 : ordonnancement 6 points, disque 5, mémoire 4, synchronisation 3, processus 2. Gestion du temps conseillée : 30, 20, 15, 15 et 5 minutes, plus 5 minutes de relecture.

**Exercice 1 · Processus (2 points).** Combien de processus ce fragment engendre-t-il ? Dessine l'arbre.

```c nontest
for (int i = 0; i < 2; i++) {
        if (fork() == 0)
            fork();
    }
```

**Exercice 2 · Ordonnancement (6 points).** P1 (arrivée 0, durée 7), P2 (2, 4), P3 (3, 6), P4 (5, 2), P5 (8, 3).
1. Diagramme de Gantt en Round-Robin avec un quantum de 3 (convention du cours).
2. Tableau : fin, rotation, attente, rendement ; TMR et TMA.
3. Donne le TMA en SRTF et compare.

**Exercice 3 · Mémoire (4 points).**
1. Pages de 2 Ko : page et déplacement des adresses 6000 et 12500.
2. Table des segments : segment 0 (base 2000, limite 600), segment 1 (5000, 300), segment 2 (800, 1200). Traduis (0:599), (1:300), (2:1000).
3. Zones libres Z1 = 200, Z2 = 500, Z3 = 150, Z4 = 350 Ko. Place les demandes 180, 300, 15, 200 Ko en first-fit puis en next-fit.

**Exercice 4 · Fichiers et disque (5 points).**
1. Disque de 800 cylindres (0 à 799), tête en 300. Requêtes dans l'ordre : 120, 520, 850, 40, 610, 290, 780. Déplacement total en FIFO.
2. Disque de 256 Go, blocs de 16 Ko : nombre de blocs, bits d'une adresse de bloc, nombre de blocs occupés par la FAT.
3. i-node classique (12 directs, simple, double, triple), blocs de 2 Ko, pointeurs de 4 octets : taille maximale d'un fichier et nombre total de blocs pour un fichier de 1 Mo.

**Exercice 5 · Synchronisation (3 points).** Un étudiant écrit le producteur ainsi (Mutex = 1, Vide = N, Plein = 0) : `Mutex.P(); Vide.P(); deposer(m); Mutex.V(); Plein.V();`. Le consommateur est celui du cours. Montre par un scénario que la solution peut se bloquer, puis corrige-la.

## Corrigé détaillé

```exercice Exercice 1 · Processus
? Combien de processus au total, et combien sont créés ?
reponse: 9
= À chaque tour, chaque processus P crée un fils F (fork renvoie 0 dans F), et F crée aussitôt un petit-fils : **P devient 3 processus**. Deux tours : 3 × 3 = **9 processus au total, dont 8 créés**. Vérifié en exécutant le fragment avec le compteur par tube du chapitre 2 : « 9 processus au total, dont 8 crees ».
```

```exercice Exercice 2 · Ordonnancement
? 1 et 2. Gantt Round-Robin q = 3 et tableau.
= File pas à pas : à t = 3, P2 (arrivé à 2) et P3 (arrivé **pile à 3**) passent devant P1 : [P2, P3, P1]. À t = 6 : [P3, P1, P4, P2]. À t = 9, P5 est arrivé à 8 pendant le quantum de P3 : [P1, P4, P2, P5, P3]. Ensuite chacun finit.
Gantt : P1 [0-3] | P2 [3-6] | P3 [6-9] | P1 [9-12] | P4 [12-14] | P2 [14-15] | P5 [15-18] | P3 [18-21] | P1 [21-22].
TMR = 14,4 ; TMA = 10.

? 3. TMA en SRTF ?
reponse: 4.6|4,6
= Gantt SRTF : P1 [0-2] | P2 [2-6] | P4 [6-8] | P5 [8-11] | P1 [11-16] | P3 [16-22]. À t = 3, P3 (6) ne prend pas le CPU à P2 (reste 3) ; à t = 5, P4 (2) ne prend pas le CPU à P2 (reste 1). TMA = (9 + 0 + 13 + 1 + 0) / 5 = **4,6**, contre 10 en Round-Robin : SRTF divise l'attente par plus de deux, au prix de la famine possible des longs processus (P3 attend 13).
```

Tableau Round-Robin attendu sur la copie :

| Processus | Arrivée | Exécution | Fin | Rotation | Attente | Rendement |
|---|---|---|---|---|---|---|
| P1 | 0 | 7 | 22 | 22 − 0 = 22 | 22 − 7 = 15 | 7/22 ≈ 0,32 |
| P2 | 2 | 4 | 15 | 15 − 2 = 13 | 13 − 4 = 9 | 4/13 ≈ 0,31 |
| P3 | 3 | 6 | 21 | 21 − 3 = 18 | 18 − 6 = 12 | 6/18 ≈ 0,33 |
| P4 | 5 | 2 | 14 | 14 − 5 = 9 | 9 − 2 = 7 | 2/9 ≈ 0,22 |
| P5 | 8 | 3 | 18 | 18 − 8 = 10 | 10 − 3 = 7 | 3/10 ≈ 0,3 |

```exercice Exercice 3 · Mémoire
? 1. Pages de 2 Ko : adresses 6000 et 12500 ?
= 2 Ko = 2048. 6000 = 2 × 2048 + 1904 : page **2**, déplacement **1904**. 12500 = 6 × 2048 + 212 : page **6**, déplacement **212**.

? 2. Adresses segmentées ?
= (0:599) : 599 < 600, adresse 2000 + 599 = **2599**. (1:300) : 300 n'est pas < 300 : **déroutement**. (2:1000) : 1000 < 1200, adresse 800 + 1000 = **1800**.

? 3. First-fit et next-fit ?
= Voir la trace ci-dessous : les deux stratégies divergent à la demande de 15 Ko (first-fit revient à Z1, next-fit reste sur Z2), puis à la demande de 200 Ko (Z2 pour first-fit, Z4 pour next-fit).
```

```python
def allouer(zones, requetes, strategie):
    zones = [list(z) for z in zones]
    pos = 0
    for r in requetes:
        ok = [i for i, z in enumerate(zones) if z[1] >= r]
        if not ok:
            print(f"{r:>4} : aucune zone (attente)"); continue
        i = ok[0] if strategie == "first" else next((j for j in ok if j >= pos), ok[0])
        zones[i][1] -= r
        pos = i
        print(f"{r:>4} -> {zones[i][0]} (reste {zones[i][1]})")

zones = [["Z1", 200], ["Z2", 500], ["Z3", 150], ["Z4", 350]]
for s in ("first", "next"):
    print(s)
    allouer(zones, [180, 300, 15, 200], s)
```

```sortie
first
 180 -> Z1 (reste 20)
 300 -> Z2 (reste 200)
  15 -> Z1 (reste 5)
 200 -> Z2 (reste 0)
next
 180 -> Z1 (reste 20)
 300 -> Z2 (reste 200)
  15 -> Z2 (reste 185)
 200 -> Z4 (reste 150)
```

```exercice Exercice 4 · Fichiers et disque
? 1. Déplacement total en FIFO ?
reponse: 2440
= 850 est **hors du disque** (0 à 799) : on le signale et on l'ignore. Trajet 300 → 120 → 520 → 40 → 610 → 290 → 780 : 180 + 400 + 480 + 570 + 320 + 490 = **2440** cylindres.

? 2. Blocs, bits et FAT ?
reponse: 3072
= 256 Go ÷ 16 Ko = 2³⁸ ÷ 2¹⁴ = **2²⁴** blocs, donc **24 bits** par adresse (3 octets). FAT = 2²⁴ × 3 = 48 Mo = 3 × 2²⁴ ÷ 2¹⁴ = **3072 blocs** de 16 Ko.

? 3. i-node : taille max et blocs d'un fichier de 1 Mo ?
reponse: 513
= 2048 ÷ 4 = 512 pointeurs par bloc d'index. Taille max = (12 + 512 + 512² + 512³) × 2 Ko ≈ **256,5 Go** (le terme 512³ × 2 Ko = 2²⁷ × 2¹¹ = 2³⁸ = 256 Go domine, 512² × 2 Ko ajoute 0,5 Go). Fichier de 1 Mo = 512 blocs de données : 12 directs + 500 par l'indirection simple (500 ≤ 512), donc **1** bloc d'index. Total **513** blocs.
```

```exercice Exercice 5 · Synchronisation
? Scénario de blocage et correction.
= Scénario : (1) le tampon est plein, Vide = 0. (2) Le producteur fait Mutex.P() (Mutex = 0), puis Vide.P() : il **s'endort en tenant le mutex**. (3) Le consommateur fait Plein.P() (il y a des messages), puis Mutex.P() : Mutex vaut 0, il **s'endort** aussi. (4) Personne ne fera jamais Vide.V() ni Mutex.V() : **interblocage**. Correction : inverser les deux premières lignes, `Vide.P(); Mutex.P(); deposer(m); Mutex.V(); Plein.V();`. On attend une place **avant** de prendre le mutex, et on ne garde le mutex que pendant le dépôt.
```

## Barème et auto-évaluation

| Exercice | Points | Tu as tous les points si… |
|---|---|---|
| 1 · Processus | 2 | 9 au total, 8 créés, avec l'arbre dessiné |
| 2 · Ordonnancement | 6 | file réécrite à chaque événement, P3 devant P1 à t = 3, tableau avec soustractions, deux moyennes, comparaison avec SRTF |
| 3 · Mémoire | 4 | divisions posées, « d < limite » écrit, flèche de next-fit |
| 4 · Disque | 5 | 850 signalé et ignoré, puissances de 2, entrée arrondie à 3 octets, 1 bloc d'index compté |
| 5 · Synchronisation | 3 | scénario numéroté avec les valeurs des sémaphores, puis correction |

> [!retenir] Moins de 12/20 : refais les chapitres 4 (Round-Robin) et 7 (disque), qui pèsent plus de la moitié des points. Entre 12 et 16 : relis les pièges du profil d'examen (chapitres 3 à 8). Au-dessus de 16 : refais l'exercice 2 en « SJF préemptif » au sens du cours (durées totales) et compare avec SRTF.

## Ce qui tombe à l'examen

> [!prof] Les deux sujets 2025 suivaient la même logique que cet examen blanc : surtout du calcul, presque pas de cours. Ce qui sépare un 14 d'un 18, c'est la **présentation des calculs** (soustractions écrites, puissances de 2, scénarios numérotés), pas la difficulté.

## Flashcards

```cartes
`for (i = 0; i < 2; i++) if (fork() == 0) fork();` :: 3 processus par tour et par processus : 3² = 9 au total, 8 créés.
Arrivée pile à la fin d'un quantum (Round-Robin) :: Le processus qui arrive passe devant le processus préempté.
Requête hors du disque :: La signaler et l'ignorer dans le calcul du trajet.
Entrée de FAT de 24 bits :: 3 octets ; au-delà de 24 bits, 4 octets.
Fichier de 1 Mo, blocs de 2 Ko :: 512 blocs : 12 directs + 500 en indirection simple = 1 bloc d'index, 513 blocs.
Producteur : ordre des P :: Vide.P() puis Mutex.P(), sinon interblocage quand le tampon est plein.
```

## QCM du chapitre

```qcm
? `for (i = 0; i < 2; i++) if (fork() == 0) fork();` : combien de processus au total ?
+ 9
- 8
- 4
- 6
= Chaque processus devient 3 à chaque tour : 3² = 9.

? Round-Robin q = 3 de l'examen blanc : qui s'exécute de 3 à 6 ?
- P1
+ P2
- P3
- P4
= P2 (arrivé à 2) et P3 (arrivé pile à 3) passent devant P1.

? Même exercice : à quelle date finit P1 ?
- 12
- 21
+ 22
- 16
= P1 s'exécute 0-3, 9-12 et 21-22.

? Même jeu en SRTF : TMA ?
- 10
- 14,4
- 9
+ 4,6
= Attentes 9, 0, 13, 1, 0 : 23 ÷ 5.

? Pages de 2 Ko : déplacement de l'adresse 12500 ?
+ 212
- 6
- 1904
- 500
= 12500 = 6 × 2048 + 212.

? Segment 1 (base 5000, limite 300) : (1:300) donne…
- 5300
+ Un déroutement
- 5299
- 300
= 300 n'est pas < 300.

? Disque de 800 cylindres : la requête 850 dans la liste FIFO…
- Coûte 550 cylindres depuis 300
- Est servie au cylindre 799
+ Est invalide et ignorée
- Est servie en dernier
= Le cylindre 850 n'existe pas.

? Producteur qui fait Mutex.P() avant Vide.P(), tampon plein : que se passe-t-il ?
- Le producteur écrase un message
- Le consommateur lit deux fois
- Rien de grave
+ Un interblocage
= Le producteur dort sur Vide en tenant le mutex.
```
