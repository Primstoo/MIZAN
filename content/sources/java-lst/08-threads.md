---
id: threads
titre: Threads · Thread, Runnable, sleep, join, synchronized
seance: Chapitre 8
importance: 4
---

## Avant de commencer

Il faut savoir hériter d'une classe et redéfinir une méthode (chapitre 3), implémenter une interface, et connaître `throws InterruptedException` (chapitre 4).

```exercice Vérifie ton prérequis
? `class Coureur extends Thread` redéfinit la méthode `run()`. Quand on appelle `c.run()` sur un objet `Coureur`, quelle version s'exécute : celle de Thread ou celle de Coureur ?
= Celle de **Coureur** : c'est la classe de l'objet qui décide (redéfinition). Tout ce chapitre repose sur ce mécanisme.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « plusieurs cuisiniers dans une même cuisine ».** Chaque thread est un cuisinier qui suit sa recette (`run()`). Ils travaillent en même temps et **partagent** les ustensiles (les données). Tant qu'ils ne touchent pas aux mêmes ustensiles, tout va bien ; sinon, il faut un tour de rôle (`synchronized`).

> [!piege] On lance un thread avec **`start()`**, jamais en appelant `run()` directement. `t.run()` exécute la méthode dans le thread courant, comme une méthode ordinaire : il n'y a **aucun** parallélisme.

À la fin, tu sais créer un thread de deux façons, attendre sa fin avec `join()`, protéger une donnée partagée et écrire la course d'athlètes du contrôle 2019-2020.

## Idée 1 · Un thread, c'est un processus léger

La JVM peut exécuter plusieurs traitements en parallèle. Chacun est un **thread** : un **processus léger** qui partage le code, les données et les ressources du programme (le processus lourd qui l'héberge).

| Avantages | Inconvénient |
|---|---|
| Lancer un traitement long sans bloquer le reste (une interface graphique qui reste réactive) | Problèmes de **synchronisation** quand plusieurs threads modifient les mêmes données |
| Exécuter le même code sur des données différentes en même temps | |
| Simuler le parallélisme (une course, une simulation) | |

```html
<svg viewBox="0 0 440 120" style="width:100%;max-width:520px;display:block;margin:10px auto" role="img" aria-label="Sur un seul processeur, l'ordonnanceur alterne des tranches de temps entre le thread main, le thread T1 et le thread T2">
<g font-family="sans-serif" font-size="11" fill="currentColor">
<text x="5" y="30">main</text><text x="5" y="60">T1</text><text x="5" y="90">T2</text>
<rect x="50" y="18" width="50" height="16" fill="currentColor" opacity="0.35"/><rect x="200" y="18" width="40" height="16" fill="currentColor" opacity="0.35"/><rect x="360" y="18" width="60" height="16" fill="currentColor" opacity="0.35"/>
<rect x="100" y="48" width="50" height="16" fill="#D9824F"/><rect x="240" y="48" width="60" height="16" fill="#D9824F"/>
<rect x="150" y="78" width="50" height="16" fill="#D9824F" opacity="0.6"/><rect x="300" y="78" width="60" height="16" fill="#D9824F" opacity="0.6"/>
<line x1="50" y1="105" x2="425" y2="105" stroke="currentColor" stroke-width="1.5"/><text x="400" y="118">temps</text>
</g>
</svg>
```

Sur un seul processeur, l'**ordonnanceur** donne la main à tour de rôle à chaque thread, par petites tranches de temps. **L'ordre exact n'est pas prévisible** : deux exécutions du même programme peuvent afficher les lignes dans un ordre différent.

## Idée 2 · Deux façons de créer un thread

Un thread est un objet de la classe **`Thread`**, qui implémente l'interface **`Runnable`** ; le travail à faire est décrit dans la méthode **`run()`**.

```java
public class DeuxFacons {
    public static void main(String[] args) throws InterruptedException {
        Somme t1 = new Somme(1, 50);                 // façon 1 : extends Thread
        Thread t2 = new Thread(new Produit(5));      // façon 2 : implements Runnable
        t1.start();
        t2.start();
        t1.join();                                   // attendre la fin de t1
        t2.join();                                   // attendre la fin de t2
        System.out.println("somme de 1 à 50 = " + t1.resultat);
        System.out.println("--Fin--");
    }
}

class Somme extends Thread {
    int debut, fin, resultat;
    Somme(int d, int f) { debut = d; fin = f; }
    public void run() {
        for (int i = debut; i <= fin; i++) resultat += i;
    }
}

class Produit implements Runnable {
    int n;
    Produit(int n) { this.n = n; }
    public void run() {
        long f = 1;
        for (int i = 2; i <= n; i++) f *= i;
        System.out.println(n + "! = " + f);
    }
}
```

```sortie
5! = 120
somme de 1 à 50 = 1275
--Fin--
```

| | `extends Thread` | `implements Runnable` |
|---|---|---|
| Création | `new Somme(...)` | `new Thread(new Produit(...))` |
| Avantage | plus court | la classe peut encore hériter d'une autre (pas d'héritage multiple) |
| Lancement | `t.start()` | `t.start()` |

> [!retenir] `start()` crée le thread et appelle **`run()`** dans ce nouveau thread. `start()` **n'est pas bloquant** : le `main` continue aussitôt. Le thread meurt quand `run()` se termine.

## Idée 3 · sleep, join, et l'affichage de « --Fin-- »

| Méthode | Rôle |
|---|---|
| `Thread.sleep(ms)` | méthode de classe : met **le thread courant** en sommeil pendant ms millisecondes (lève `InterruptedException`) |
| `t.join()` | le thread courant **attend la fin** de t (synchronisation sur terminaison) |
| `t.isAlive()` | vrai si t est démarré et pas encore terminé |
| `t.getState()` | état : NEW, RUNNABLE, TIMED_WAITING, TERMINATED… |
| `t.interrupt()` | demande l'interruption ; lève `InterruptedException` si t dort ou attend |
| `setPriority(i)` / `getPriority()` | priorité d'accès au processeur (1 à 10, 5 par défaut) |
| `Thread.yield()` | le thread courant cède la main |
| `setDaemon(true)` | avant `start()` : thread démon, de fond, qui n'empêche pas le programme de se terminer |

L'exemple 2 du cours compare deux cas :

```etapes Cas 1 et cas 2 de l'exemple du cours
Cas 1 : t1.start(); t2.start(); puis println("--Fin--") :: Le main n'attend pas : « --Fin-- » s'affiche en général **avant** le travail des deux threads.
Cas 2 : t1.start(); t2.start(); t1.join(); t2.join(); puis println("--Fin--") :: Le main attend la fin de t1, puis de t2 : « --Fin--» s'affiche **après** les deux threads.
```

```java
public class EtatThread {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            try { Thread.sleep(200); } catch (InterruptedException e) { }
        });
        System.out.println("avant start : " + t.getState());
        t.start();
        Thread.sleep(50);
        System.out.println("pendant sleep : " + t.getState() + ", vivant ? " + t.isAlive());
        t.join();
        System.out.println("après join : " + t.getState() + ", vivant ? " + t.isAlive());
    }
}
```

```sortie
avant start : NEW
pendant sleep : TIMED_WAITING, vivant ? true
après join : TERMINATED, vivant ? false
```

> [!astuce] `() -> { ... }` est une **lambda** (Java 8) : une façon courte d'écrire un `Runnable` sans créer de classe. Hors programme du cours, mais pratique en TP.

> [!attention] Le cours cite `destroy`, `resume`, `suspend` et `stop` comme **désapprouvées** (dépréciées) : elles peuvent bloquer le programme ou laisser des données incohérentes. Pour arrêter un thread proprement, on le laisse finir son `run()` (ou on utilise `interrupt()`).

## Idée 4 · La synchronisation : synchronized

Quand deux threads modifient **la même donnée**, leurs opérations peuvent s'entremêler. `compteur++` se fait en trois temps (lire, ajouter 1, écrire) : si deux threads lisent la même valeur, une incrémentation est perdue.

```java nontest
// SANS synchronized : le résultat varie d'une exécution à l'autre
class Compteur {
    int valeur = 0;
    void incrementer() { valeur++; }
}
// deux threads × 100000 incrémentations → par exemple 137502, puis 162311…
```

Le mot clé **`synchronized`** sur une méthode garantit qu'**un seul thread à la fois** l'exécute sur un objet donné :

```java
public class Synchro {
    public static void main(String[] args) throws InterruptedException {
        Compteur c = new Compteur();
        Thread a = new Thread(() -> { for (int i = 0; i < 100000; i++) c.incrementer(); });
        Thread b = new Thread(() -> { for (int i = 0; i < 100000; i++) c.incrementer(); });
        a.start(); b.start();
        a.join(); b.join();
        System.out.println("valeur = " + c.valeur);
    }
}

class Compteur {
    int valeur = 0;
    synchronized void incrementer() { valeur++; }
}
```

```sortie
valeur = 200000
```

> [!retenir] Donnée partagée modifiée par plusieurs threads → méthode **`synchronized`**. Attente de la fin d'un thread → **`join()`**.

**Timer** : la classe `java.util.Timer` lance une tâche (`TimerTask`, qui implémente `Runnable`) une fois ou à intervalles réguliers :

```java nontest
import java.util.*;

Timer timer = new Timer();
timer.schedule(new TimerTask() {
    public void run() { System.out.println("tic"); }
}, 0, 1000);          // tout de suite, puis toutes les 1000 ms
```

## Idée 5 · La correction « multiplication de matrices par threads »

L'exercice : calculer P = N × M en lançant **un thread par case** P[i][j]. Avec N rempli de 1 et M rempli de 2 (4 × 4), chaque case vaut 1×2 + 1×2 + 1×2 + 1×2 = **8**.

```java
public class MultiplThreadPrincipale {
    public static void main(String[] args) throws InterruptedException {
        int L = 4, C = 4, LC = 4;
        int[][] N = new int[L][LC], M = new int[LC][C], P = new int[L][C];
        for (int i = 0; i < L; i++) for (int j = 0; j < LC; j++) N[i][j] = 1;
        for (int i = 0; i < LC; i++) for (int j = 0; j < C; j++) M[i][j] = 2;

        MultiplicationThread[][] t = new MultiplicationThread[L][C];
        for (int i = 0; i < L; i++)
            for (int j = 0; j < C; j++) {
                t[i][j] = new MultiplicationThread(i, j, N, M, P, LC);
                t[i][j].start();                 // on lance tout…
            }
        for (int i = 0; i < L; i++)
            for (int j = 0; j < C; j++) t[i][j].join();   // … puis on attend tout

        for (int i = 0; i < L; i++) {
            for (int j = 0; j < C; j++) System.out.print(P[i][j] + " ");
            System.out.println();
        }
    }
}

class MultiplicationThread extends Thread {
    private int i, j, lc;
    private int[][] A, B, P;
    MultiplicationThread(int i, int j, int[][] A, int[][] B, int[][] P, int lc) {
        this.i = i; this.j = j; this.A = A; this.B = B; this.P = P; this.lc = lc;
    }
    public void run() {
        int s = 0;
        for (int k = 0; k < lc; k++) s += A[i][k] * B[k][j];
        P[i][j] = s;
    }
}
```

```sortie
8 8 8 8 
8 8 8 8 
8 8 8 8 
8 8 8 8 
```

> [!attention] La correction fournie contient deux erreurs. (1) Dans `run()`, la somme démarre à **`s = 3`** au lieu de 0 : toutes les cases valent 11 au lieu de 8. (2) Elle écrit `t.start(); t.join();` **dans la même boucle** : chaque thread est attendu avant de lancer le suivant, donc les 16 calculs se font **l'un après l'autre**, sans aucun parallélisme. Il faut deux boucles : tout lancer, puis tout attendre. Ici chaque thread écrit dans **sa propre case**, donc pas besoin de `synchronized`.

## Idée 6 · La course d'athlètes du contrôle 2019-2020

8 athlètes, 10 tours : chaque athlète est un thread qui affiche son numéro, son pays et son tour. À la fin, on affiche les 3 premiers. Le point délicat : l'ordre d'arrivée est une **donnée partagée**, donc la méthode qui l'enregistre doit être `synchronized`.

```java nontest
class Athlete extends Thread {
    int num; String nm, pm, sym; int ag;
    static int[] arrivee = new int[8];
    static int nbArrives = 0;

    Athlete(int num, String nm, String pm, int ag, String sym) {
        this.num = num; this.nm = nm; this.pm = pm; this.ag = ag; this.sym = sym;
    }

    static synchronized void arriver(int num) {     // un seul thread à la fois
        arrivee[nbArrives] = num;
        nbArrives++;
    }

    public void run() {
        for (int tour = 1; tour <= 10; tour++) {
            System.out.println("Athlète " + num + " (" + sym + ") : tour " + tour);
            try { Thread.sleep((int) (Math.random() * 100)); } catch (InterruptedException e) { }
        }
        arriver(num);
    }
}

public class Course {
    public static void main(String[] args) throws InterruptedException {
        String[] pays = { "MAR", "KEN", "ETH", "FRA", "ESP", "USA", "JAM", "ALG" };
        Athlete[] a = new Athlete[8];
        for (int i = 0; i < 8; i++) { a[i] = new Athlete(i + 1, "Nom" + i, "Prenom" + i, 25, pays[i]); a[i].start(); }
        for (int i = 0; i < 8; i++) a[i].join();
        System.out.println("Podium : " + Athlete.arrivee[0] + ", " + Athlete.arrivee[1] + ", " + Athlete.arrivee[2]);
    }
}
```

> [!retenir] Le `Math.random()` dans `sleep` simule des vitesses différentes : à chaque exécution, le podium change. C'est normal, et c'est ce que l'énoncé attend.

## Niveau examen · les trois erreurs qui cassent le parallélisme

L'exercice de threads (course d'athlètes en 2019-2020, multiplication de matrices dans les TP) vaut environ **4 points**. Le correcteur vérifie trois choses : on appelle bien `start()`, on attend **après** avoir tout lancé, et les données partagées sont protégées.

**1. `run()` n'est pas `start()`.** Appeler `run()` exécute le code **dans le thread courant**, comme une méthode ordinaire : aucun parallélisme. Seul `start()` crée un nouveau fil d'exécution.

```java
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Runnable r = () -> System.out.println("je tourne dans " + Thread.currentThread().getName());
        Thread t = new Thread(r, "Coureur");
        t.run();
        t.start();
        t.join();
        System.out.println("fin de " + Thread.currentThread().getName());
    }
}
```

```sortie
je tourne dans main
je tourne dans Coureur
fin de main
```

**2. Lancer tout, puis attendre tout.** `join()` bloque jusqu'à la fin du thread. Le placer dans la même boucle que `start()` fait attendre chaque thread avant de lancer le suivant : le programme redevient séquentiel. C'est l'erreur relevée dans la correction des matrices.

Bonne version (deux boucles) :

```java
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread[] t = new Thread[3];
        long debut = System.currentTimeMillis();
        for (int i = 0; i < 3; i++) {
            t[i] = new Thread(() -> { try { Thread.sleep(300); } catch (InterruptedException e) { } });
            t[i].start();
        }
        for (int i = 0; i < 3; i++) t[i].join();
        long duree = System.currentTimeMillis() - debut;
        System.out.println(duree < 600 ? "en parallèle (environ 300 ms)" : "en séquence (environ 900 ms)");
    }
}
```

```sortie
en parallèle (environ 300 ms)
```

Mauvaise version (`join` juste après `start`) :

```java
public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread[] t = new Thread[3];
        long debut = System.currentTimeMillis();
        for (int i = 0; i < 3; i++) {
            t[i] = new Thread(() -> { try { Thread.sleep(300); } catch (InterruptedException e) { } });
            t[i].start();
            t[i].join();
        }
        long duree = System.currentTimeMillis() - debut;
        System.out.println(duree < 600 ? "en parallèle (environ 300 ms)" : "en séquence (environ 900 ms)");
    }
}
```

```sortie
en séquence (environ 900 ms)
```

**3. Protéger la donnée partagée avec `synchronized`.** `compteur++` se fait en trois temps (lire, ajouter, écrire). Deux threads peuvent lire la même valeur et perdre un incrément. Avec une méthode `synchronized`, un seul thread à la fois l'exécute : le résultat est exact.

```java
public class Main {
    static int compteur = 0;
    static synchronized void incrementer() { compteur++; }
    public static void main(String[] args) throws InterruptedException {
        Runnable r = () -> { for (int i = 0; i < 100000; i++) incrementer(); };
        Thread t1 = new Thread(r), t2 = new Thread(r);
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(compteur);
    }
}
```

```sortie
200000
```

> [!astuce] Sans `synchronized`, ce même programme affiche le plus souvent **moins** de 200000, et une valeur différente à chaque exécution : c'est une **condition de course**. Dans la course d'athlètes, la méthode qui enregistre l'arrivée dans le tableau du classement doit être `synchronized` pour la même raison.

| Méthode | Rôle | Piège |
|---|---|---|
| `start()` | Lance un nouveau thread qui exécute `run()` | L'appeler deux fois sur le même thread lève `IllegalThreadStateException` |
| `run()` | Le code du thread | L'appeler directement ne crée pas de thread |
| `join()` | Attend la fin du thread | Juste après `start()`, tue le parallélisme |
| `sleep(ms)` | Met le thread courant en pause | Lève `InterruptedException` (contrôlée) : try/catch obligatoire |
| `synchronized` | Un seul thread à la fois dans la méthode ou le bloc | L'oublier sur la donnée partagée |

## Ce qui tombe à l'examen

> [!prof] Contrôle 2019-2020 : second exercice sur 4 points, une **course d'athlètes** en threads (chaque athlète est un thread, le main affiche le classement). La correction du prof sur la multiplication de matrices par threads est aussi à connaître.

```etapes Le squelette d'une simulation en threads
Classe :: `class Athlete extends Thread` avec un constructeur qui reçoit le nom.
run :: une boucle avec `Thread.sleep(...)` dans un `try/catch (InterruptedException e)`.
Lancer :: une boucle de `start()` sur tous les threads.
Attendre :: une **seconde** boucle de `join()`, puis l'affichage final.
```

> [!retenir] `start()` lance un nouveau thread ; `run()` appelé directement s'exécute dans le thread courant, sans parallélisme.

> [!piege] `t.start(); t.join();` dans la **même** boucle : chaque thread attend la fin du précédent, l'exécution redevient séquentielle. C'est l'erreur de la correction des matrices.

## S'exercer

```exercice Applique
? Dans la correction des matrices **avec** le bug `s = 3`, que vaut chaque case de P ?
reponse: 11
= 3 + 8 = **11** au lieu de 8.

? Avec un thread par case, combien de threads sont créés pour un produit de matrices 4 × 4 ?
reponse: 16
= Un par case de P : 4 × 4 = **16**.

? Trois threads appellent chacun 1000 fois une méthode `synchronized` qui fait `valeur++` sur le même objet (valeur part de 0). Que vaut valeur après trois `join()` ?
reponse: 3000
= Avec `synchronized`, aucune incrémentation n'est perdue : **3000**.

? Quelle priorité a un thread qu'on n'a pas modifié ?
reponse: 5
= La priorité normale `Thread.NORM_PRIORITY` vaut **5** (de 1 à 10).
```

## Flashcards

```cartes
Thread : définition du cours ? :: Un processus léger qui partage le code, les données et les ressources du processus qui l'héberge.
Deux façons de créer un thread ? :: Hériter de Thread et redéfinir run() ; ou implémenter Runnable et passer l'objet à new Thread(...).
start() ou run() ? :: start() lance un nouveau thread qui exécute run(). Appeler run() directement n'en crée aucun.
Rôle de join() ? :: Le thread courant attend la fin du thread sur lequel on l'appelle.
Thread.sleep(ms) endort quel thread ? :: Le thread courant (celui qui exécute l'instruction).
À quoi sert synchronized ? :: Un seul thread à la fois exécute la méthode sur un objet : protège les données partagées.
Méthodes désapprouvées ? :: stop, suspend, resume, destroy (risques de blocage ou de données incohérentes).
Thread démon ? :: Thread de fond, déclaré par setDaemon(true) avant start(), qui n'empêche pas le programme de se terminer.
```

## QCM du chapitre

```qcm
? Quelle méthode lance réellement un nouveau thread ?
- `run()`
+ `start()`
- `begin()`
= `start()` crée le thread puis appelle `run()` dedans. `run()` seul s'exécute dans le thread courant.

? Quelle méthode contient le travail à faire par le thread ?
+ `run()`
- `main()`
- `execute()`
= On redéfinit `run()` (dans une sous-classe de Thread ou une classe qui implémente Runnable).

? Pourquoi préférer `implements Runnable` à `extends Thread` dans certains cas ?
- Parce que c'est plus rapide à l'exécution
+ Parce que la classe peut alors hériter d'une autre classe
- Parce que `Runnable` gère automatiquement la synchronisation
= Java n'a pas d'héritage multiple : si la classe hérite déjà d'une autre, il reste l'interface.

? Le main fait `t1.start(); t2.start(); System.out.println("--Fin--");`. Quand s'affiche « --Fin-- » ?
+ En général avant la fin des deux threads
- Après la fin des deux threads, car start() attend
- Pas du tout, car le main est bloqué par start()
= `start()` n'est pas bloquant. Pour attendre, il faut `join()`.

? Que fait `t.join()` ?
- Il fusionne t avec le thread courant en un seul
+ Il fait attendre le thread courant jusqu'à la fin de t
- Il redémarre t depuis le début de sa méthode run()
= C'est la synchronisation « sur terminaison » du cours.

? Quelle exception oblige à écrire `throws InterruptedException` ?
- Celle de `start()`
+ Celle de `sleep()` et de `join()`
- Celle de `run()`
= `sleep` et `join` peuvent être interrompus : `InterruptedException` est contrôlée.

? Deux threads font 100 000 fois `valeur++` sur le même objet, sans `synchronized`. Le résultat est…
- exactement 200 000 à chaque exécution
+ souvent inférieur à 200 000, et variable
- exactement 100 000, un seul thread compte
= Des incrémentations se chevauchent et sont perdues.

? Dans la correction des matrices, pourquoi `t.start(); t.join();` dans la même boucle est-il une erreur ?
- Parce que `join()` doit être appelé avant `start()`, sinon le thread ne démarre pas
+ Parce que chaque thread est attendu avant de lancer le suivant : aucun parallélisme
- Parce que deux threads écrivent dans la même case de P en même temps
= On lance tout dans une boucle, on attend tout dans une seconde boucle.

? Quelle méthode est déconseillée (désapprouvée) pour arrêter un thread ?
- `interrupt()`
+ `stop()`
- `join()`
= `stop`, `suspend`, `resume` et `destroy` sont désapprouvées.

? Que fait `Thread.sleep(500)` ?
+ Il endort le thread courant pendant 500 ms
- Il endort tous les threads du programme
- Il endort le thread pendant 500 secondes
= C'est une méthode de classe qui agit sur le thread qui l'exécute, en millisecondes.

? `t.run()` puis `t.start(); t.join();` avec un thread nommé « Coureur » qui affiche le nom du thread courant. Sortie ?
+ `je tourne dans main / je tourne dans Coureur / fin de main`
- `je tourne dans Coureur / je tourne dans Coureur / fin de main`
- `je tourne dans main / je tourne dans main / fin de main`
- `je tourne dans Coureur / fin de main`
= run() s'exécute dans main ; seul start() crée le thread Coureur.

? Deux threads appellent 100000 fois une méthode `synchronized` qui fait `compteur++`. Valeur finale ?
- `100000`
+ `200000`
- `Une valeur au hasard sous 200000`
- `0`
= synchronized empêche les incréments perdus.

? Trois threads dorment 300 ms ; on lance les 3 dans une boucle, puis on fait les 3 `join()` dans une autre. Durée ?
- en séquence (environ 900 ms)
- environ 100 ms
+ en parallèle (environ 300 ms)
- le programme ne s'arrête pas
= Les trois sommeils se déroulent en même temps.

? Même programme, mais `t[i].join()` est placé juste après `t[i].start()` dans la même boucle. Durée ?
- en parallèle (environ 300 ms)
- environ 100 ms
- le programme ne s'arrête pas
+ en séquence (environ 900 ms)
= Chaque thread est attendu avant de lancer le suivant.

? Pourquoi `Thread.sleep(500)` doit-il être dans un try/catch ?
+ Il lève InterruptedException, une exception contrôlée
- Il lève ArithmeticException
- Il peut arrêter le programme principal
- C'est une règle de style sans effet
= Une exception contrôlée doit être capturée ou déclarée.

? Dans la course d'athlètes, quelle méthode doit être `synchronized` ?
- La méthode main
+ Celle qui enregistre l'arrivée dans le classement partagé
- Le constructeur de chaque athlète
- La méthode qui affiche le numéro de l'étape
= C'est la seule qui modifie une donnée partagée entre les threads.

? On appelle `start()` deux fois sur le même objet Thread. Résultat ?
- Le thread s'exécute deux fois
- Le second appel est ignoré
+ Une IllegalThreadStateException
- Le thread redémarre depuis le début
= Un thread ne peut être lancé qu'une fois.
```
