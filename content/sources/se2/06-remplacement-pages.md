---
id: remplacement-pages
titre: Mémoire (2) · défauts de page et algorithmes de remplacement
seance: Chapitre 3 · Gestion de la mémoire (suite)
importance: 4
---

## Avant de commencer

Il te faut la pagination (chapitre précédent) : une page virtuelle est soit dans un **cadre** de la RAM (bit de présence à 1), soit sur le disque (bit à 0).

```exercice Vérifie ton prérequis
? Le processus accède à une page dont le bit de présence vaut 0. Que se passe-t-il ?
= Un **défaut de page** : le SE interrompt le processus, va chercher la page sur le disque et la charge dans un cadre. Si aucun cadre n'est libre, il doit d'abord **choisir une victime** : c'est l'objet de ce chapitre.
```

## Comment aborder ce chapitre

> [!astuce] Fais un **tableau** : une colonne par page demandée, une ligne par cadre, une dernière ligne « défaut ». Pour chaque demande : la page est-elle déjà là ? Oui → rien ne bouge. Non → F, et tu remplaces selon la règle.

> [!piege] En FIFO, la victime est la page **entrée** en mémoire le plus tôt, même si on vient de s'en servir. Une page « réutilisée » ne rajeunit pas en FIFO ; elle rajeunit en LRU.

À la fin, tu sais remplir le tableau OPT, FIFO, LRU et MRU d'une suite de références et compter les défauts.

## Idée 1 · Que fait le SE lors d'un défaut de page ?

```etapes Traitement d'un défaut de page
Défaut :: La page demandée n'est pas en RAM (bit de présence à 0) : déroutement vers le SE.
Place libre ? :: S'il y a un cadre libre, on y charge la page. Sinon, on passe au remplacement.
Victime :: On choisit une page à retirer selon l'algorithme de remplacement.
Bit M :: Si la victime a été modifiée (bit M à 1), on la réécrit sur le disque d'abord.
Chargement :: On charge la page demandée dans le cadre libéré (placement).
Mise à jour :: On met à jour les bits de présence dans la table des pages, puis le processus reprend.
```

> [!retenir] Objectif d'un algorithme de remplacement : **minimiser le nombre de défauts de page**. Le cours cite deux problèmes à traiter : le **remplacement** des pages et l'**allocation** des cadres entre processus.

## Idée 2 · Les quatre algorithmes du cours

| Algorithme | Victime | Remarque |
|---|---|---|
| **OPT** (Belady, optimal) | la page qui sera utilisée **le plus tard dans le futur** (ou jamais) | impossible en vrai (on ne connaît pas le futur) ; sert de **référence** |
| **FIFO** | la page la plus **ancienne en mémoire** | simple, ignore l'usage ; beaucoup de défauts |
| **LRU** (*Least Recently Used*) | la page **utilisée il y a le plus longtemps** | efficace mais coûteux à réaliser |
| **MRU** (*Most Recently Used*) | la page **utilisée le plus récemment** | facile : il suffit de retenir la dernière page référencée |

L'exemple du cours : suite 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1, avec **3 cadres**. Case orange = page qui vient d'entrer ; F = défaut.

```grille OPT (Belady) : 9 défauts
#cols: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1
#rows: cadre1 cadre2 cadre3 défaut
*7 7 7 *2 2 2 2 2 2 2 2 2 2 2 2 2 2 *7 7 7
~ *0 0 0 0 0 0 *4 4 4 *0 0 0 0 0 0 0 0 0 0
~ ~ *1 1 1 *3 3 3 3 3 3 3 3 *1 1 1 1 1 1 1
!F !F !F !F ~ !F ~ !F ~ ~ !F ~ ~ !F ~ ~ ~ !F ~ ~
```

À la 4e demande (page 2), les cadres contiennent 7, 0, 1. Dans le futur, 0 revient tout de suite, 1 un peu plus tard, 7 en tout dernier : on retire **7**.

```grille FIFO : 15 défauts
#cols: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1
#rows: cadre1 cadre2 cadre3 défaut
*7 7 7 *2 2 2 2 *4 4 4 *0 0 0 0 0 0 0 *7 7 7
~ *0 0 0 0 *3 3 3 *2 2 2 2 2 *1 1 1 1 1 *0 0
~ ~ *1 1 1 1 *0 0 0 *3 3 3 3 3 *2 2 2 2 2 *1
!F !F !F !F ~ !F !F !F !F !F !F ~ ~ !F !F ~ ~ !F !F !F
```

En FIFO, les cadres sont remplacés **à tour de rôle** (1, 2, 3, 1, 2, 3…) : c'est un bon moyen de vérifier ton tableau.

```grille LRU : 12 défauts
#cols: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1
#rows: cadre1 cadre2 cadre3 défaut
*7 7 7 *2 2 2 2 *4 4 4 *0 0 0 *1 1 1 1 1 1 1
~ *0 0 0 0 0 0 0 0 *3 3 3 3 3 3 *0 0 0 0 0
~ ~ *1 1 1 *3 3 3 *2 2 2 2 2 2 2 2 2 *7 7 7
!F !F !F !F ~ !F ~ !F !F !F !F ~ ~ !F ~ !F ~ !F ~ ~
```

Pour LRU, **regarde en arrière** : parmi les pages présentes, laquelle a été demandée il y a le plus longtemps ? Pour OPT, **regarde en avant**.

```grille MRU : 16 défauts
#cols: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1
#rows: cadre1 cadre2 cadre3 défaut
*7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 7 *0 0
~ *0 0 0 0 *3 *0 *4 4 4 4 4 4 4 4 4 4 4 4 4
~ ~ *1 *2 2 2 2 2 2 *3 *0 *3 *2 *1 *2 *0 *1 1 1 1
!F !F !F !F ~ !F !F !F ~ !F !F !F !F !F !F !F !F ~ !F ~
```

## Idée 3 · Vérifier ses comptes par programme

```python
def remplacer(refs, n, algo):
    cadres, defauts, dernier = [], 0, {}
    for i, p in enumerate(refs):
        if p not in cadres:
            defauts += 1
            if len(cadres) == n:                      # plus de place : une victime
                if algo == "FIFO":
                    victime = cadres[0]               # cadres garde l'ordre d'entrée
                elif algo == "LRU":
                    victime = min(cadres, key=lambda c: dernier[c])
                elif algo == "MRU":
                    victime = max(cadres, key=lambda c: dernier[c])
                else:                                 # OPT
                    futur = refs[i + 1:]
                    victime = max(cadres, key=lambda c: futur.index(c) if c in futur else len(refs))
                cadres.remove(victime)
            cadres.append(p)
        dernier[p] = i
    return defauts

refs = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]
for algo in ("OPT", "FIFO", "LRU", "MRU"):
    print(algo, remplacer(refs, 3, algo))
```

```sortie
OPT 9
FIFO 15
LRU 12
MRU 16
```

> [!attention] La ligne « Def » du tableau LRU, telle qu'on la lit dans le support PDF, semble compter 11 F. Le décompte correct pour cette suite est **12** défauts (le tableau des cadres du cours, lui, est juste). Recompte toujours la ligne F à partir des colonnes.

> [!attention] Ajout ToumaiLearn, hors support : avec FIFO, **ajouter des cadres peut augmenter** le nombre de défauts (anomalie de Belady). Exemple classique : 1 2 3 4 1 2 5 1 2 3 4 5 donne 9 défauts avec 3 cadres et 10 avec 4. LRU et OPT n'ont jamais ce défaut.

```python
r = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
print("FIFO 3 cadres :", remplacer(r, 3, "FIFO"), "/ 4 cadres :", remplacer(r, 4, "FIFO"))
print("LRU  3 cadres :", remplacer(r, 3, "LRU"), "/ 4 cadres :", remplacer(r, 4, "LRU"))
```

```sortie
FIFO 3 cadres : 9 / 4 cadres : 10
LRU  3 cadres : 10 / 4 cadres : 8
```

## Niveau examen · remplir le tableau sans erreur, et l'anomalie de Belady

L'exercice type donne une suite de références et un nombre de cadres, et demande le tableau et le nombre de défauts pour un ou plusieurs algorithmes. Les erreurs viennent toujours du **choix de la victime** : écris à côté de chaque défaut le critère qui l'a désignée.

**1. La suite classique de 12 références (2 3 2 1 5 2 4 5 3 2 5 2, 3 cadres).**

```grille LRU : 7 défauts
#cols: 2 3 2 1 5 2 4 5 3 2 5 2
#rows: cadre1 cadre2 cadre3 défaut
*2 2 2 2 2 2 2 2 *3 3 3 3
~ *3 3 3 *5 5 5 5 5 5 5 5
~ ~ ~ *1 1 1 *4 4 4 *2 2 2
!F !F ~ !F !F ~ !F ~ !F !F ~ ~
```

Au 5e accès (page 5), les cadres contiennent 2, 3, 1 ; la page utilisée **il y a le plus longtemps** est 3 (accès n° 2), pas 2 (accès n° 3) : on retire 3. Au 7e accès (page 4), on retire 1 (accès n° 4).

| Algorithme | Défauts | Victime choisie |
|---|---|---|
| OPT | 6 | utilisée le plus tard dans le futur |
| LRU | 7 | utilisée il y a le plus longtemps |
| FIFO | 9 | entrée en mémoire il y a le plus longtemps |
| MRU | 6 | utilisée le plus récemment |

**2. Vérifier ses comptes, et l'anomalie de Belady.**

```python
def defauts(suite, k, algo):
    cadres, dernier, n = [], {}, 0
    for i, p in enumerate(suite):
        if p not in cadres:
            n += 1
            if len(cadres) == k:
                if algo == "FIFO":
                    victime = cadres[0]
                elif algo == "LRU":
                    victime = min(cadres, key=lambda c: dernier[c])
                else:  # OPT : la page utilisée le plus tard (ou jamais)
                    futur = lambda c: suite.index(c, i + 1) if c in suite[i + 1:] else 10**9
                    victime = max(cadres, key=futur)
                cadres.remove(victime)
            cadres.append(p)
        dernier[p] = i
    return n

belady = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for k in (3, 4):
    print(k, "cadres :", {a: defauts(belady, k, a) for a in ("FIFO", "LRU", "OPT")})
s = [2, 3, 2, 1, 5, 2, 4, 5, 3, 2, 5, 2]
print("suite d'examen, 3 cadres :", {a: defauts(s, 3, a) for a in ("FIFO", "LRU", "OPT")})
```

```sortie
3 cadres : {'FIFO': 9, 'LRU': 10, 'OPT': 7}
4 cadres : {'FIFO': 10, 'LRU': 8, 'OPT': 6}
suite d'examen, 3 cadres : {'FIFO': 9, 'LRU': 7, 'OPT': 6}
```

Avec FIFO, passer de 3 à 4 cadres fait **augmenter** les défauts (9 → 10) sur la suite 1 2 3 4 1 2 5 1 2 3 4 5 : c'est **l'anomalie de Belady**. LRU et OPT n'en souffrent jamais (ce sont des algorithmes « à pile » : les pages en mémoire avec k cadres sont toujours incluses dans celles avec k + 1 cadres).

> [!piege] Confondre FIFO et LRU quand une page **déjà présente** est réutilisée. En LRU, la réutilisation met à jour sa date ; en FIFO, **rien ne change** : la page garde sa date d'entrée en mémoire.

**3. Le coût réel d'un défaut : le temps d'accès effectif.** Accès mémoire 100 ns, traitement d'un défaut 8 ms (8 000 000 ns), probabilité de défaut p :

TAE = (1 − p) × 100 + p × 8 000 000 ns.

Avec p = 0,001 (un défaut pour 1000 accès) : TAE = 99,9 + 8000 ≈ **8100 ns**, soit 81 fois plus lent qu'un accès sans défaut. Pour rester à moins de 10 % de ralentissement (110 ns), il faut p < 10 ÷ 7 999 900, soit **moins d'un défaut pour 800 000 accès**.

> [!retenir] Le nombre de défauts compte plus que tout le reste : c'est pourquoi on mesure un algorithme de remplacement à son nombre de défauts, et pourquoi on parle d'**écroulement** (thrashing) quand un processus n'a pas assez de cadres pour ses pages actives.

```exercice Défauts LRU
? Suite 1 2 3 1 4 1 2 5 2 1, 3 cadres, LRU. Combien de défauts de page ?
reponse: 6
= 1, 2, 3 : 3 défauts. 1 : présent. 4 : défaut, victime 2 (le moins récemment utilisé). 1 : présent. 2 : défaut, victime 3. 5 : défaut, victime 4. 2 : présent. 1 : présent. Total **6**.
```

## Ce qui tombe à l'examen

> [!prof] Les sujets 2025 n'ont pas d'exercice de remplacement de pages. Le chapitre fait partie du cours et des TD : s'il tombe, c'est sous la forme « suite de références, n cadres, nombre de défauts en FIFO, LRU et OPT ».

> [!retenir] Pour vérifier tes trois comptes : OPT donne toujours le moins de défauts, et LRU est entre OPT et FIFO sur la plupart des suites. Si LRU fait moins qu'OPT, recompte.

> [!astuce] Présente ta réponse en tableau : une colonne par référence, une ligne par cadre, et une dernière ligne avec F pour chaque défaut. Le correcteur compte les F d'un coup d'œil.

> [!piege] En FIFO, une page redemandée alors qu'elle est en mémoire **ne rajeunit pas**. En LRU, elle rajeunit. C'est la seule différence entre les deux.

## S'exercer

```exercice Exercices types
? Suite 1 2 3 1 4 1 2 5, 3 cadres, **FIFO**. Nombre de défauts ?
indice: Le « 1 » redemandé en 4e position ne rajeunit pas.
reponse: 7
= 1 F, 2 F, 3 F, 1 (présent), 4 F → retire 1 (le plus ancien), 1 F → retire 2, 2 F → retire 3, 5 F → retire 4. Total **7** défauts.

? Même suite en **LRU**.
reponse: 6
= 1 F, 2 F, 3 F, 1, 4 F → retire 2 (le moins récemment utilisé : 1 a servi juste avant), 1 présent, 2 F → retire 3, 5 F → retire 4 (1 et 2 ont servi après). Total **6** défauts.

? Même suite en **OPT**.
reponse: 5
= 1 F, 2 F, 3 F, 1, 4 F → retire 3 (jamais redemandé), 1, 2 présents, 5 F → retire n'importe laquelle des pages non redemandées. Total **5** défauts.

? Pourquoi OPT n'est-il pas utilisé dans un vrai système ?
= Il faut connaître les **références futures**, ce qui est impossible. Il sert de **borne inférieure** pour juger les autres algorithmes.
```

## Flashcards

```cartes
Défaut de page :: Accès à une page dont le bit de présence vaut 0 : le SE doit la charger depuis le disque.
Rôle du bit M lors d'un remplacement :: Si la victime a été modifiée, il faut la réécrire sur le disque avant de la remplacer.
OPT (Belady) :: Remplace la page utilisée le plus tard dans le futur. Optimal mais irréalisable : sert de référence.
FIFO (remplacement) :: Remplace la page entrée en mémoire le plus tôt, sans tenir compte de son usage.
LRU :: Remplace la page utilisée il y a le plus longtemps. Efficace mais coûteux.
MRU :: Remplace la page utilisée le plus récemment. Facile : on retient la dernière page référencée.
Défauts pour 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 avec 3 cadres :: OPT 9, LRU 12, FIFO 15, MRU 16.
Objectif d'un algorithme de remplacement :: Minimiser le nombre de défauts de page.
```

## QCM du chapitre

```qcm
? Un défaut de page se produit quand :
- une page présente en mémoire est modifiée
+ la page demandée n'est pas en mémoire physique
- la table des pages n'a plus d'entrée libre
- le quantum du processus est épuisé
= Bit de présence à 0.

? Quel algorithme est optimal ?
- LRU
+ OPT (Belady)
- FIFO
- MRU
= Il retire la page utilisée le plus tard dans le futur.

? Pourquoi OPT est-il irréalisable ?
+ Il faut connaître les références futures
- Il demande trop de cadres
- Il ne gère pas le bit M
= On ne connaît pas l'avenir ; OPT sert de référence.

? LRU retire la page :
- entrée en premier en mémoire
+ utilisée il y a le plus longtemps
- utilisée le plus récemment
= Least Recently Used.

? Cadres : 4, 0, 3 (entrés dans cet ordre) ; on vient d'utiliser 4. En FIFO, quelle page est retirée au prochain défaut ?
+ 4
- 0
- 3
= FIFO regarde l'ordre d'entrée, pas l'usage.

? Pour la suite du cours avec 3 cadres, combien de défauts en FIFO ?
- 9
- 12
+ 15
- 16
= OPT 9, LRU 12, FIFO 15, MRU 16.

? Avant de remplacer une victime dont le bit M vaut 1, le SE :
+ la réécrit sur le disque
- la supprime sans rien faire
- l'envoie dans la file des prêts
= Sinon les modifications seraient perdues.

? Quel algorithme ne demande que de retenir la dernière page référencée ?
- LRU
+ MRU
- OPT
= C'est l'argument du cours en faveur de MRU.

? En FIFO, les cadres sont remplacés :
+ à tour de rôle, dans l'ordre où ils ont été remplis
- selon la dernière utilisation de chaque page
- au hasard parmi les cadres occupés
= Pratique pour vérifier un tableau FIFO.

? Avec 3 cadres vides au départ, les 3 premières pages différentes provoquent :
- 0 défaut
- 1 défaut
+ 3 défauts
= Chaque page absente provoque un défaut, même sans remplacement.

? Suite 2 3 2 1 5 2 4 5 3 2 5 2, 3 cadres : défauts en LRU ?
+ 7
- 6
- 9
- 12
= OPT en donne 6, FIFO 9.

? Même suite : défauts en FIFO ?
- 7
+ 9
- 6
- 8
= FIFO ignore la réutilisation des pages présentes.

? Au 5e accès de cette suite (page 5, cadres 2, 3, 1), LRU retire :
- 2
- 1
+ 3
- 5
= 3 a été utilisée en dernier au 2e accès, 2 au 3e, 1 au 4e.

? L'anomalie de Belady, c'est…
- Plus de cadres et moins de défauts avec LRU
- Un défaut à chaque accès avec MRU
- OPT qui fait plus de défauts que FIFO
+ Plus de cadres et plus de défauts avec FIFO
= Exemple : 1 2 3 4 1 2 5 1 2 3 4 5, 9 défauts avec 3 cadres, 10 avec 4.

? Quels algorithmes ne souffrent jamais de l'anomalie de Belady ?
+ LRU et OPT
- FIFO et LRU
- FIFO seulement
- MRU et FIFO
= Ce sont des algorithmes à pile.

? En FIFO, une page déjà présente est réutilisée. Sa position dans la file :
- Passe en fin de file
+ Ne change pas
- Passe en tête de file
- Elle est retirée
= FIFO ne regarde que la date d'entrée en mémoire.

? Accès mémoire 100 ns, défaut 8 ms, p = 0,001 : temps d'accès effectif ?
- Environ 108 ns
- Environ 800 ns
+ Environ 8100 ns
- Environ 100 ns
= 0,999 × 100 + 0,001 × 8 000 000.

? Pourquoi OPT n'est-il pas utilisé en pratique ?
- Il fait trop de défauts
- Il souffre de l'anomalie de Belady
- Il ne marche qu'avec 3 cadres
+ Il exige de connaître les références futures
= Il sert de référence pour juger les autres.

? L'écroulement (thrashing) se produit quand…
+ Les défauts de page dominent tout
- Le disque est plein
- La table des pages dépasse 4 Mo
- Un processus est zombie
= Ils n'ont pas assez de cadres pour leurs pages actives.
```

## Pour viser 18+

```exercice La suite classique et l'anomalie de Belady
? Suite 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1, 3 cadres. Nombre de défauts en FIFO ?
reponse: 15
= **15** défauts. Sur la même suite, LRU en fait 12 et OPT 9 : l'ordre OPT ≤ LRU ≤ FIFO est respecté.
? Même suite en LRU ?
reponse: 12
= **12** défauts : LRU garde les pages 0 et 3, très demandées, que FIFO jette parce qu'elles sont anciennes.
? Suite 1 2 3 4 1 2 5 1 2 3 4 5 en FIFO avec 4 cadres. Nombre de défauts ?
reponse: 10
= **10** défauts, alors qu'avec 3 cadres on n'en a que 9. Plus de mémoire, plus de défauts : c'est l'**anomalie de Belady**, propre à FIFO (LRU et OPT n'en souffrent pas).
```
