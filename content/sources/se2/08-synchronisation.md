---
id: synchronisation-semaphores
titre: Synchronisation · section critique, sémaphores et problèmes classiques
seance: Chapitre 5 · Communication et synchronisation (1) · TD5
importance: 5
---

## Avant de commencer

Il te faut deux choses : un processus peut être **interrompu entre deux instructions** (chapitres 1 et 4), et l'état **bloqué** (un processus qui attend un événement).

```exercice Vérifie ton prérequis
? L'instruction `V = V - 1` est-elle exécutée « d'un seul coup » par le processeur ?
= Non. Elle se décompose en au moins trois étapes : **lire** V dans un registre, **calculer** V − 1, **écrire** le résultat dans V. L'ordonnanceur peut couper le processus entre deux de ces étapes : c'est la source de tous les problèmes du chapitre.
```

## Comment aborder ce chapitre

> [!astuce] Lis chaque solution à sémaphores en jouant **l'ordonnanceur méchant** : coupe le processus au pire moment et regarde si quelque chose casse. Une solution est bonne seulement si aucun entrelacement ne la casse.

> [!piege] Écrire `V()` sans le `P()` correspondant (ou l'inverse). Un sémaphore de synchronisation se lit par paires : celui qui doit **attendre** fait `P(s)`, celui qui **autorise** fait `V(s)`. Un `V()` que personne n'attend ne bloque rien.

À la fin, tu sais repérer une section critique, la protéger par un mutex, imposer un ordre d'exécution avec des sémaphores, et écrire producteur/consommateur et lecteurs/rédacteurs.

## Idée 1 · Pourquoi synchroniser : l'exemple du cours

Deux processus P1 et P2 décrémentent la même variable partagée V (valeur initiale v0). Chacun exécute : `1. x = V - 1;  2. V = x;`

```etapes Un entrelacement qui perd une décrémentation
P1.1 :: P1 lit v0 et calcule x = v0 − 1. Il est interrompu avant d'écrire.
P2.1 :: P2 lit V, qui vaut encore v0, et calcule x = v0 − 1.
P2.2 :: P2 écrit V = v0 − 1.
P1.2 :: P1 reprend et écrit SON x : V = v0 − 1.
Bilan :: V vaut v0 − 1 au lieu de v0 − 2. Le résultat dépend de l'ordre d'exécution : c'est le non-déterminisme.
```

Les relations entre processus sont soit **conflictuelles** (ils partagent des ressources), soit de **coopération** (ils participent à un même traitement).

| Mot | Définition du cours |
|---|---|
| **Ressource critique** | ressource utilisable par un seul processus à la fois (des accès concurrents mènent à un état incohérent) |
| **Section critique** | portion de code qui manipule une ressource critique |
| **Exclusion mutuelle** | garantir qu'un seul processus à la fois est dans sa section critique |
| **Interblocage** | chaque processus d'un groupe attend une ressource tenue par un autre du groupe : attente **infinie** |
| **Famine** | des processus monopolisent les ressources au détriment d'autres : attente **indéfinie** |

```flux Structure d'un processus qui utilise une section critique
Partie non conflictuelle -> Protocole d'acquisition -> Section critique -> Protocole de libération -> Partie non conflictuelle
```

## Idée 2 · Le sémaphore : un compteur et une file

Un **sémaphore** est un compteur entier (≥ 0) associé à une **file de processus bloqués**. On n'y touche que par trois opérations : l'initialisation, **P** (*Puis-je ?*, wait, prise) et **V** (*Vas-y !*, signal, libération).

```html
<svg viewBox="0 0 640 170" style="width:100%;max-width:620px;display:block;margin:10px auto" role="img" aria-label="Sémaphore : P décrémente le compteur s'il est positif, sinon bloque le processus dans la file ; V réveille un processus de la file s'il y en a, sinon incrémente le compteur">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="250" y="40" width="140" height="90" rx="10" fill="none" stroke="#D9824F" stroke-width="3"/>
<text x="320" y="68" text-anchor="middle" font-weight="700">sémaphore S</text>
<text x="320" y="92" text-anchor="middle">compteur</text>
<text x="320" y="116" text-anchor="middle">file des bloqués</text>
<text x="20" y="60" font-weight="700">P(S)</text>
<text x="20" y="80">si compteur &gt; 0 : compteur − 1</text>
<text x="20" y="100">sinon : je me bloque</text>
<text x="410" y="60" font-weight="700">V(S)</text>
<text x="410" y="80">si quelqu'un attend : le réveiller</text>
<text x="410" y="100">sinon : compteur + 1</text>
</g>
<g stroke="currentColor" stroke-width="2" fill="none"><line x1="200" y1="110" x2="246" y2="90"/><line x1="394" y1="90" x2="408" y2="110"/></g>
</svg>
```

> [!attention] La diapo écrit `V()` ainsi : « compteur = compteur + 1 ; si (compteur > 0) alors extraire un processus de la file ». Avec un compteur qui ne descend jamais sous 0 (comme dans le `P()` de la diapo), cela réveillerait un processus **et** laisserait un jeton en trop. Version cohérente : **si la file n'est pas vide, réveiller un processus ; sinon compteur + 1.** (Dans la variante où le compteur peut devenir négatif, on teste « si compteur ≤ 0 après l'incrément ».)

> [!retenir] **Analogie du cours** : un parking de N places avec un feu. P = entrer (s'il reste une place, sinon attendre au feu). V = sortir (on libère une place ou on laisse entrer le premier qui attend).

**Deux usages :**

- **Exclusion mutuelle** : sémaphore **binaire** `mutex` initialisé à **1**. `P(mutex)` avant la section critique, `V(mutex)` après.
- **Synchronisation (ordre)** : sémaphore initialisé à **0**. Celui qui doit attendre fait `P(s)`, celui qui donne le signal fait `V(s)`.

Le même principe en C, avec deux threads POSIX qui incrémentent 100 000 fois chacun un compteur commun :

```c
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>

int compteur = 0;
sem_t mutex;

void *travail(void *arg) {
    for (int i = 0; i < 100000; i++) {
        sem_wait(&mutex);      /* P(mutex) */
        compteur++;            /* section critique */
        sem_post(&mutex);      /* V(mutex) */
    }
    return NULL;
}

int main(void) {
    sem_init(&mutex, 0, 1);    /* semaphore binaire initialise a 1 */
    pthread_t t1, t2;
    pthread_create(&t1, NULL, travail, NULL);
    pthread_create(&t2, NULL, travail, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("compteur = %d\n", compteur);
    return 0;
}
```

```sortie
compteur = 200000
```

Sans `sem_wait` / `sem_post`, le résultat est **variable et souvent inférieur** à 200 000 (des incrémentations se perdent comme dans l'exemple de V). Compile avec `gcc prog.c -o prog -pthread`.

> [!attention] `sem_wait`, `sem_post` et les threads POSIX ne sont pas dans les diapos : c'est l'implémentation Linux des opérations P et V du cours. Le cours cite aussi la mémoire partagée (`shmget`, `shmat`, `shmdt`, `shmctl`).

## Idée 3 · Imposer un ordre : le graphe de préséance (TD5, ex. 1)

```html
<svg viewBox="0 0 640 230" style="width:100%;max-width:520px;display:block;margin:10px auto" role="img" aria-label="Graphe de préséance : S1 vers S2, S3 et S4 ; S2 et S3 vers S5 ; S5 et S4 vers S6">
<defs><marker id="se2fl8" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>
<g font-family="sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">
<circle cx="320" cy="30" r="20" fill="none" stroke="#D9824F" stroke-width="3"/><text x="320" y="35">S1</text>
<circle cx="200" cy="100" r="20" fill="none" stroke="currentColor" stroke-width="2"/><text x="200" y="105">S2</text>
<circle cx="300" cy="100" r="20" fill="none" stroke="currentColor" stroke-width="2"/><text x="300" y="105">S3</text>
<circle cx="440" cy="100" r="20" fill="none" stroke="currentColor" stroke-width="2"/><text x="440" y="105">S4</text>
<circle cx="250" cy="160" r="20" fill="none" stroke="currentColor" stroke-width="2"/><text x="250" y="165">S5</text>
<circle cx="340" cy="205" r="20" fill="none" stroke="#D9824F" stroke-width="3"/><text x="340" y="210">S6</text>
</g>
<g stroke="currentColor" stroke-width="1.8" marker-end="url(#se2fl8)">
<line x1="305" y1="44" x2="216" y2="88"/><line x1="317" y1="50" x2="304" y2="79"/><line x1="337" y1="42" x2="422" y2="88"/>
<line x1="210" y1="118" x2="238" y2="143"/><line x1="292" y1="119" x2="262" y2="143"/>
<line x1="268" y1="170" x2="321" y2="196"/><line x1="433" y1="119" x2="356" y2="191"/>
</g>
</svg>
```

```etapes Méthode : un sémaphore à 0 par flèche
Compter les flèches :: S1→S2, S1→S3, S1→S4, S2→S5, S3→S5, S5→S6, S4→S6 : 7 sémaphores, tous initialisés à 0.
Au départ d'une flèche :: Le processus d'origine fait V(sémaphore) APRÈS son bloc d'instructions.
À l'arrivée d'une flèche :: Le processus de destination fait P(sémaphore) AVANT son bloc.
Plusieurs flèches entrantes :: Autant de P() que de flèches : S5 attend S2 ET S3.
```

```c nontest
Semaphore a = 0, b = 0, c = 0, d = 0, e = 0, f = 0, g = 0;
/* a: S1->S2  b: S1->S3  c: S1->S4  d: S2->S5  e: S3->S5  f: S5->S6  g: S4->S6 */
Process P1 { S1; a.V(); b.V(); c.V(); }
Process P2 { a.P(); S2; d.V(); }
Process P3 { b.P(); S3; e.V(); }
Process P4 { c.P(); S4; g.V(); }
Process P5 { d.P(); e.P(); S5; f.V(); }
Process P6 { f.P(); g.P(); S6; }
```

> [!attention] Le corrigé « Rapports TD » de cet exercice ne met **que des V()** : sans les P(), aucun processus n'attend personne et les contraintes ne sont pas respectées.

## Idée 4 · Producteurs / consommateurs

Des **producteurs** déposent des messages dans un **tampon** de N cases ; des **consommateurs** les retirent (exemple : la file d'impression). Contraintes : pas de message perdu (on ne dépose pas dans un tampon plein), chaque message retiré une seule fois, et une opération impossible **bloque** le processus.

```c nontest
Semaphore Mutex  = 1;      /* exclusion mutuelle sur le tampon     */
Semaphore Plein  = 0;      /* nombre de messages disponibles       */
Semaphore Vide   = N;      /* nombre de cases libres               */

Producteur() {                       Consommateur() {
  Tantque Vrai faire                   Tantque Vrai faire
    m = creermessage();                  Plein.P();     /* attend un message */
    Vide.P();      /* attend une case */  Mutex.P();
    Mutex.P();                            m = LectureTampon();
    EcritureTampon(m);                    Mutex.V();
    Mutex.V();                            Vide.V();      /* une case de plus */
    Plein.V();     /* un message de plus */ consommer(m);
  FinTantque                           FinTantque
}                                    }
```

> [!piege] L'ordre compte : il faut faire `Vide.P()` **avant** `Mutex.P()`. Dans l'autre sens, un producteur qui trouve le tampon plein s'endort **en tenant le mutex** ; plus aucun consommateur ne peut entrer pour vider : **interblocage**.

Avec un tampon **illimité** (TD5 ex. 3, question 1), on garde seulement `Mutex` et `Plein` : les producteurs ne bloquent jamais.

## Idée 5 · Lecteurs / rédacteurs

Un fichier partagé : **plusieurs lecteurs** peuvent lire ensemble ; un **rédacteur** doit être **seul** (ni autre rédacteur, ni lecteur).

```grille Accès simultanés autorisés
#cols: | Lecture | Écriture
Lecture | *possible | !interdit
Écriture | !interdit | !interdit
```

```c nontest
Semaphore Mutex = 1;    /* protège nb_lecteurs     */
Semaphore Acces = 1;    /* accès exclusif au fichier */
int nb_lecteurs = 0;

Lecteur() {                          Redacteur() {
  Mutex.P();                           Acces.P();
  nb_lecteurs++;                       EcrireRessource();
  if (nb_lecteurs == 1) Acces.P();     Acces.V();
  Mutex.V();                         }
  LireRessource();
  Mutex.P();
  nb_lecteurs--;
  if (nb_lecteurs == 0) Acces.V();
  Mutex.V();
}
```

> [!retenir] Le **premier** lecteur ferme la porte aux rédacteurs, le **dernier** la rouvre. Les lecteurs suivants entrent sans attendre : conforme au cours (« si le fichier est déjà en lecture, toute nouvelle lecture est honorée, même si des rédacteurs attendent »). Revers : les rédacteurs peuvent subir une **famine**.

## Niveau examen · tracer un sémaphore, analyser une solution fausse

Le sujet 2025 demandait d'**analyser** une solution lecteurs/rédacteurs, puis de la **corriger** (3 points). Le correcteur veut un **scénario précis** (« L1 entre, puis R1… ») qui montre le problème, pas une phrase vague.

**1. Tracer un sémaphore à la main.** S initialisé à 2. Les processus font, dans cet ordre : A.P(), B.P(), C.P(), D.P(), A.V(), B.V(), C.V().

| Opération | Compteur | File des bloqués | Effet |
|---|---|---|---|
| départ | 2 | vide | |
| A.P() | 1 | vide | A entre |
| B.P() | 0 | vide | B entre |
| C.P() | 0 | C | C se bloque |
| D.P() | 0 | C, D | D se bloque |
| A.V() | 0 | D | C est réveillé et entre (le compteur ne bouge pas) |
| B.V() | 0 | vide | D est réveillé et entre |
| C.V() | 1 | vide | personne n'attend : le compteur remonte |

> [!retenir] Invariant à vérifier sur ta copie : **compteur + nombre de processus dans la zone protégée = valeur initiale**, tant que personne n'attend. À la fin, D est encore dans la zone : 1 + 1 = 2.

**2. Imposer un ordre avec des sémaphores à 0.** Graphe : S1 avant S2 et S3 ; S2 et S3 avant S4. Un sémaphore à 0 par arc (ou un seul sémaphore pour S4, pris deux fois).

```c nontest
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>
sem_t s12, s13, s4;                  /* S1 -> S2, S1 -> S3, (S2 et S3) -> S4 */

void *T4(void *x) { sem_wait(&s4); sem_wait(&s4); printf("S4 (apres S2 et S3)\n"); return NULL; }
void *T2(void *x) { sem_wait(&s12); printf("S2 (apres S1)\n"); fflush(stdout); sem_post(&s4); return NULL; }
void *T3(void *x) { sem_wait(&s13); printf("S3 (apres S1)\n"); fflush(stdout); sem_post(&s4); return NULL; }
void *T1(void *x) { printf("S1\n"); fflush(stdout); sem_post(&s12); sem_post(&s13); return NULL; }

int main(void) {
    sem_init(&s12, 0, 0); sem_init(&s13, 0, 0); sem_init(&s4, 0, 0);
    pthread_t t[4];
    pthread_create(&t[3], NULL, T4, NULL);        /* lancés dans le désordre exprès */
    pthread_create(&t[1], NULL, T2, NULL);
    pthread_create(&t[2], NULL, T3, NULL);
    pthread_create(&t[0], NULL, T1, NULL);
    for (int i = 0; i < 4; i++) pthread_join(t[i], NULL);
    return 0;
}
```

```sortie
S1
S2 (apres S1)
S3 (apres S1)
S4 (apres S2 et S3)
```

Les threads sont créés dans le désordre, et pourtant S1 sort toujours en premier et S4 en dernier. L'ordre entre S2 et S3 peut varier d'une exécution à l'autre : le graphe ne l'impose pas.

**3. Analyser une solution lecteurs/rédacteurs fausse.** Voici une version où le lecteur ne protège pas le compteur :

```c nontest
Semaphore Acces = 1;  int nb = 0;
Lecteur() {                          Redacteur() {
  nb++;                                 Acces.P();
  if (nb == 1) Acces.P();               Ecrire();
  Lire();                               Acces.V();
  nb--;                               }
  if (nb == 0) Acces.V();
}
```

```etapes Scénario qui casse la solution
Départ :: nb = 0, Acces = 1.
L1 :: exécute nb++ (nb = 1) et est préempté avant le test.
L2 :: exécute nb++ (nb = 2), teste nb == 1 : faux. Il lit **sans** avoir pris Acces.
R1 :: fait Acces.P() : Acces vaut 1, il entre et écrit **pendant que L2 lit**. L'exclusion est violée.
Correction :: entourer chaque mise à jour et chaque test de nb par Mutex.P() / Mutex.V(), avec Mutex = 1 (la solution du cours).
```

> [!piege] Répondre « il manque un mutex » sans scénario. Le barème donne la moitié des points à l'**exemple d'exécution** qui montre l'erreur. Numérote les étapes, donne les valeurs des variables à chaque étape.

> [!astuce] Une solution lecteurs/rédacteurs correcte peut encore **affamer les rédacteurs** : tant qu'un lecteur est dedans, les nouveaux lecteurs entrent. Si l'énoncé demande « priorité aux rédacteurs », il faut un sémaphore de plus qui bloque les nouveaux lecteurs dès qu'un rédacteur attend.

```exercice Sémaphore
? S est initialisé à 3. Cinq processus font P(S), puis deux d'entre eux font V(S). Combien de processus sont encore bloqués ?
reponse: 0
= Les 3 premiers entrent, les 2 suivants se bloquent. Chaque V réveille un bloqué (le compteur reste à 0). Il reste **0** processus bloqué, et 3 processus dans la zone.
```

## Ce qui tombe à l'examen

> [!prof] Rattrapage 2025 : un exercice lecteurs/rédacteurs (3 points) avec une solution fausse à analyser puis à corriger. La session normale 2025 n'avait pas de synchronisation.

```etapes Analyser une solution avec sémaphores
Rôle :: pour chaque sémaphore, écris ce qu'il protège ou ce qu'il compte, et vérifie sa valeur initiale.
Scénario :: fais tourner deux processus en entrelaçant leurs instructions ligne par ligne.
Défaut :: cherche les trois pannes classiques : deux processus en section critique, interblocage, famine.
Correction :: propose la modification minimale et dis pourquoi elle répare le scénario.
```

> [!retenir] Valeurs initiales : 1 pour un mutex, 0 pour « attendre un signal », N pour compter des places libres. L'ordre compte : on fait `Vide.P()` **avant** `Mutex.P()`, jamais l'inverse.

> [!astuce] Dans un graphe de préséance : un `P()` par flèche **entrante** au début du processus, un `V()` par flèche **sortante** à la fin.

## S'exercer

```exercice TD5 et rattrapage 2025
? TD5 ex. 2 : `mutex1 = mutex2 = 1`. P1 : `mutex1.P(); mutex2.P(); out = out + 1; n = n - 1; mutex2.V(); mutex1.V();` ; P2 : `mutex2.P(); out = out - 1; mutex2.V();` ; P3 : `mutex1.P(); n = n + 1; mutex1.V();`. La proposition est-elle valide ?
indice: Un interblocage demande une attente circulaire : P1 attend un sémaphore tenu par X, qui attend un sémaphore tenu par P1.
= **Oui, elle est valide.** `out` est toujours modifiée sous `mutex2` (P1, P2) et `n` sous `mutex1` (P1, P3) : exclusion mutuelle respectée. Pas d'interblocage possible : seul P1 prend deux sémaphores, et P2, P3 n'en prennent qu'un, donc aucune attente circulaire. Défaut mineur : P1 garde `mutex1` pendant qu'il touche `out`, ce qui retarde P3 sans nécessité. Amélioration : `mutex2.P(); out = out + 1; mutex2.V(); mutex1.P(); n = n - 1; mutex1.V();`.
  Attention : le corrigé « Rapports TD » conclut à un interblocage, ce qui est faux pour ce code.

? Rattrapage 2025 : dans la solution `Mutex.P(); nb_lecteurs++; Mutex.V(); LireRessource(donnees); Mutex.P(); nb_lecteurs--; Mutex.V();`, quel est le problème ?
= `Mutex` protège seulement le **compteur** : rien n'empêche un rédacteur d'écrire **pendant** qu'un lecteur lit. Il faut un second sémaphore `Acces` : le premier lecteur fait `Acces.P()`, le dernier `Acces.V()`, et le rédacteur encadre son écriture par `Acces.P()` / `Acces.V()` (code de l'idée 5).

? TD5 ex. 3 : tampon illimité. Adapte la solution pour bloquer les consommateurs quand le tampon est vide.
= Ajouter `Semaphore Plein = 0`. Producteur : après `Mutex.V()`, faire `Plein.V()`. Consommateur : faire `Plein.P()` **avant** `Mutex.P()`. Pour un tampon de taille Max, ajouter `Vide = Max` (producteur : `Vide.P()` avant `Mutex.P()` ; consommateur : `Vide.V()` après `Mutex.V()`).

? Laquelle est exacte ? A. Un processus peut se bloquer en libérant un sémaphore. B. Un processus peut se bloquer en demandant un sémaphore « vide » (compteur à 0). C. Un processus peut se bloquer en créant un sémaphore.
= **B.** Seul `P()` peut bloquer, quand le compteur est à 0. `V()` ne bloque jamais.
```

## Flashcards

```cartes
Section critique :: Portion de code qui manipule une ressource critique (utilisable par un seul processus à la fois).
Exclusion mutuelle :: Un seul processus à la fois dans sa section critique.
Interblocage vs famine :: Interblocage : attente circulaire, infinie. Famine : un processus est toujours doublé, attente indéfinie.
Opération P(S) :: Si compteur > 0 : compteur − 1. Sinon le processus se bloque dans la file de S.
Opération V(S) :: Si un processus attend : le réveiller. Sinon compteur + 1. Ne bloque jamais.
Mutex :: Sémaphore binaire initialisé à 1 : P(mutex) avant la section critique, V(mutex) après.
Sémaphore de synchronisation :: Initialisé à 0 : celui qui attend fait P, celui qui autorise fait V.
Producteur/consommateur, sémaphores :: Mutex = 1, Plein = 0 (messages), Vide = N (cases libres).
Ordre P dans le producteur :: Vide.P() puis Mutex.P(), sinon interblocage quand le tampon est plein.
Lecteurs/rédacteurs :: Le premier lecteur fait Acces.P(), le dernier Acces.V() ; le rédacteur encadre son écriture par Acces.P()/V().
Les 3 problèmes classiques du cours :: Section critique (exclusion mutuelle), lecteurs/rédacteurs, producteurs/consommateurs.
```

## QCM du chapitre

```qcm
? Deux processus font chacun `x = V - 1; V = x;` sur V = 10. Quelles valeurs finales sont possibles sans synchronisation ?
- 8 seulement
+ 8 ou 9
- 9 seulement
- 10
= 8 si les exécutions ne se chevauchent pas, 9 si l'un est coupé entre lecture et écriture.

? Un mutex est un sémaphore initialisé à :
- 0
+ 1
- N
= Un seul processus peut franchir P(mutex).

? Pour obliger S2 à s'exécuter après S1, on utilise un sémaphore s initialisé à 0 et :
+ P1 : S1; s.V();  P2 : s.P(); S2;
- P1 : s.P(); S1;  P2 : S2; s.V();
- P1 : S1; s.P();  P2 : s.V(); S2;
= S2 attend le signal donné après S1.

? Quelle opération peut bloquer un processus ?
+ P()
- V()
- l'initialisation
= V ne bloque jamais.

? Dans producteur/consommateur avec un tampon de N cases, Vide est initialisé à :
- 0
- 1
+ N
= Au départ, toutes les cases sont libres.

? Un producteur fait `Mutex.P(); Vide.P();` et le tampon est plein. Que se passe-t-il ?
- Rien de grave, il attend une case libre
+ Interblocage : il dort en tenant le mutex
- Le message est perdu, le tampon déborde
= Les consommateurs ne peuvent plus prendre le mutex pour libérer une case.

? Lecteurs/rédacteurs : qui peut accéder en même temps ?
+ Plusieurs lecteurs
- Un lecteur et un rédacteur
- Plusieurs rédacteurs
= Seule la lecture est partageable.

? Une attente infinie due à une attente circulaire de ressources s'appelle :
- famine
+ interblocage
- section critique
= L'attente indéfinie (on est toujours doublé) est la famine.

? Dans un graphe de préséance, S5 dépend de S2 et de S3. Le processus P5 commence par :
- un seul P(), pour le dernier arrivé
+ deux P(), un par flèche entrante
- un V() pour prévenir S2 et S3
= Il doit attendre les deux signaux.

? Laquelle n'est pas un mécanisme de synchronisation ou de communication du cours ?
- Les sémaphores
- Les tubes
- Les files de messages
+ La pagination
= La pagination relève de la gestion mémoire.

? S = 2. A.P(), B.P(), C.P() : que vaut le compteur et qui est bloqué ?
+ 0, et C est bloqué
- −1, et C est bloqué
- 0, personne n'est bloqué
- 1, et C est bloqué
= Dans le modèle du cours, le compteur ne descend pas sous 0.

? S = 0, un processus bloqué dans la file. Un autre fait V(S). Le compteur vaut ensuite :
- 1
+ 0
- −1
- 2
= V réveille le bloqué au lieu d'incrémenter.

? Pour qu'une instruction S2 attende la fin de S1, on initialise le sémaphore à…
- 1
- N
+ 0
- −1
= Celui qui attend fait P, celui qui donne le signal fait V.

? Dans le producteur, faire Mutex.P() avant Vide.P() peut provoquer…
- Une famine des consommateurs seulement
- Un débordement du tampon
- Rien : l'ordre est indifférent
+ Un interblocage quand le tampon est plein
= Le producteur dort en tenant le mutex ; le consommateur ne peut plus entrer.

? Dans la solution du cours, quel lecteur fait Acces.P() ?
+ Le premier lecteur
- Chaque lecteur
- Le dernier lecteur
- Aucun lecteur
= Le premier ferme aux rédacteurs, le dernier rouvre.

? Solution lecteurs/rédacteurs sans mutex sur nb : quel est le risque ?
- Deux lecteurs en même temps
+ Lecture et écriture simultanées
- Un interblocage certain dès le départ
- Aucun risque
= Deux lecteurs peuvent sauter le test nb == 1.

? La solution lecteurs/rédacteurs du cours peut affamer…
- Les lecteurs
- Le mutex
+ Les rédacteurs
- Personne
= Tant que des lecteurs arrivent, le dernier lecteur ne sort jamais.

? Valeur initiale d'un sémaphore qui compte N cases libres ?
- 0
- 1
- N − 1
+ N
= C'est Vide dans le producteur/consommateur.

? S = 3 et 2 processus dans la zone, personne n'attend : le compteur vaut…
+ 1
- 2
- 3
- 0
= Invariant : compteur + processus dans la zone = valeur initiale.
```

## Pour viser 18+

```exercice Sémaphores
? Un sémaphore S est initialisé à 3. Cinq processus exécutent P(S) l'un après l'autre, sans V(). Combien sont bloqués ?
reponse: 2
= Les trois premiers passent (compteur 3 → 0), les deux suivants se bloquent : **2**. C'est le parking de 3 places du cours.
? Producteurs / consommateurs avec un tampon de 5 cases. Valeur initiale du sémaphore Vide ?
reponse: 5
= **5** : Vide compte les cases libres, toutes libres au départ. Plein vaut 0 et Mutex 1.
? Graphe de préséance du TD5 : S1 → S2, S3, S4 ; S2, S3 → S5 ; S5, S4 → S6. Combien de V() fait le processus de S1 ?
reponse: 3
= Un V() par flèche sortante : S1 en a **3** (vers S2, S3 et S4).
? Dans ce graphe, combien de P() fait le processus de S6 avant de commencer ?
reponse: 2
= Deux flèches entrantes (de S5 et de S4) : **2** P().
```
