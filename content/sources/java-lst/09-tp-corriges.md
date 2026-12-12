---
id: tp-corriges
titre: TP 1 à 5 corrigés · algorithmes, gestion d'étudiants, volailles
seance: TP 2020-2021
importance: 5
---

## Avant de commencer

Ce chapitre reprend les TP du module. Il faut les chapitres 1 à 3 (classes, tableaux, héritage). Les TP 4 (graphisme) et 5 (JDBC) sont corrigés dans les chapitres 6 et 7.

```exercice Vérifie ton prérequis
? Tri par sélection de `{5, 2, 9, 1}` : après le **premier** passage (on cherche le minimum et on l'échange avec la case 0), quel nombre est en case 1 ?
reponse: 2
= Le minimum 1 est échangé avec 5 : `{1, 2, 9, 5}`. La case 1 contient **2**.
```

## Comment aborder ce chapitre

> [!astuce] **Cherche d'abord, lis ensuite.** Pour chaque exercice, écris ta solution sur papier en 10 minutes, puis compare. Les contrôles reprennent exactement ces structures : une classe métier, une classe de gestion avec un tableau, un tri.

> [!piege] Un corrigé d'étudiant n'est pas forcément juste. Les corrections fournies (rédigées par une étudiante de la promotion) ont été **exécutées** : celle du TP 3 **ne compile pas**. Les erreurs sont signalées.

À la fin, tu sais refaire les TP 1, 2 et 3, et tu connais la structure « classe de gestion » qui tombe à chaque contrôle.

## TP 1 · Trois algorithmes

**Exercice 1 : PGCD par l'algorithme d'Euclide.** On divise A par B, on remplace A par B et B par le reste, jusqu'à un reste nul. Le dernier reste non nul est le PGCD.

**Exercice 2 : racine carrée** par la suite U(n+1) = 1/2 × (U(n) + A / U(n)), avec U0 = 1, arrêt quand deux termes consécutifs diffèrent de moins de 0,001.

**Exercice 3 : nombres d'Armstrong** : entiers supérieurs à 100 égaux à la somme des cubes de leurs chiffres (153 = 1 + 125 + 27).

```java
public class TP1 {
    static int pgcd(int a, int b) {
        int g = Math.max(a, b), p = Math.min(a, b), r;
        do { r = g % p; g = p; p = r; } while (r != 0);
        return g;
    }

    static double racine(double a) {
        double u = 1, v;
        do { v = u; u = 0.5 * (v + a / v); } while (Math.abs(v - u) >= 0.001);
        return u;
    }

    static boolean armstrong(int n) {
        int s = 0, x = n;
        while (x > 0) { int c = x % 10; s += c * c * c; x /= 10; }
        return s == n;
    }

    public static void main(String[] args) {
        System.out.println("PGCD(84, 36) = " + pgcd(84, 36));
        System.out.println("racine(2) = " + racine(2));
        for (int n = 100; n <= 999; n++)
            if (armstrong(n)) System.out.print(n + " ");
        System.out.println();
    }
}
```

```sortie
PGCD(84, 36) = 12
racine(2) = 1.4142135623746899
153 370 371 407 
```

```etapes Euclide sur 84 et 36
g = 84, p = 36 :: 84 % 36 = 12. On décale : g = 36, p = 12.
g = 36, p = 12 :: 36 % 12 = 0. On décale : g = 12, p = 0.
r = 0 :: La boucle s'arrête. Le PGCD est **g = 12**, le dernier reste non nul.
```

> [!retenir] Pour extraire les chiffres d'un entier : `x % 10` donne le dernier chiffre, `x / 10` le supprime. On répète tant que `x > 0`. Ce motif sert aussi pour la somme des chiffres, le nombre de chiffres, l'inversion d'un nombre.

## TP 2 · Exercice 1 : tri par sélection et recherche dichotomique

```java
public class Tableau {
    int[] tab;
    Tableau(int[] t) { tab = t; }

    void trierTableau() {                       // tri par sélection
        for (int i = 0; i < tab.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < tab.length; j++)
                if (tab[j] < tab[min]) min = j;
            int b = tab[i]; tab[i] = tab[min]; tab[min] = b;
        }
    }

    int rechercheDichotomique(int x) {          // le tableau doit être trié
        int min = 0, max = tab.length - 1;
        while (min <= max) {
            int moy = (min + max) / 2;
            if (x == tab[moy]) return moy;
            if (x < tab[moy]) max = moy - 1; else min = moy + 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        Tableau t = new Tableau(new int[] { 14, 3, 9, 21, 7, 12 });
        t.trierTableau();
        for (int v : t.tab) System.out.print(v + " ");
        System.out.println();
        System.out.println("12 est en position " + t.rechercheDichotomique(12));
        System.out.println("10 est en position " + t.rechercheDichotomique(10));
    }
}
```

```sortie
3 7 9 12 14 21 
12 est en position 3
10 est en position -1
```

```grille Recherche de 12 dans {3, 7, 9, 12, 14, 21}
#cols: 0 | 1 | 2 | 3 | 4 | 5
3 | 7 | !9 | 12 | 14 | 21
~3 | ~7 | ~9 | 12 | !14 | 21
~3 | ~7 | ~9 | *12 | ~14 | ~21
```

Ligne 1 : milieu = (0 + 5) / 2 = 2, on lit 9 < 12, on garde la droite. Ligne 2 : milieu = (3 + 5) / 2 = 4, on lit 14 > 12, on garde la gauche. Ligne 3 : milieu = 3, trouvé.

> [!piege] La dichotomie ne marche que sur un tableau **trié**. Le `main` de la correction trie bien avant de chercher : ne l'oublie pas.

## TP 2 · Exercices 2 à 4 : Etudiant et Etablissement

C'est **le** schéma des contrôles. Une classe métier (`Etudiant`) et une classe de gestion (`Etablissement`) qui range les objets dans un tableau.

```java
public class TestEtablissement {
    public static void main(String[] args) {
        Etablissement fst = new Etablissement(10);
        fst.ajoutetud(new Etudiant(1, "Alami", "Sara", new double[] { 14, 16, 12.5, 15 }));
        fst.ajoutetud(new Etudiant(2, "Tazi", "Omar", new double[] { 12, 6, 15, 13 }));
        fst.ajoutetud(new Etudiant(3, "Bennani", "Hiba", new double[] { 11, 10, 9, 12 }));
        fst.ajoutetud(new Etudiant(4, "Idrissi", "Anas", new double[] { 17, 16, 18, 15 }));
        System.out.println(fst.size() + " inscrits sur " + fst.capacite());
        fst.triAffiche();
    }
}

class Etudiant {
    private int ord;
    private String nom, prenom;
    private double[] notes;

    Etudiant(int ord, String nom, String prenom, double[] notes) {
        this.ord = ord; this.nom = nom; this.prenom = prenom; this.notes = notes;
    }
    public double moyenne() {
        double s = 0;
        for (double n : notes) s += n;
        return s / notes.length;
    }
    public boolean valide() {                    // moyenne >= 10 et aucune note < 7
        if (moyenne() < 10) return false;
        for (double n : notes) if (n < 7) return false;
        return true;
    }
    public String toString() { return nom + " " + prenom + " : " + moyenne(); }
}

class Etablissement {
    private int max, nb;
    private Etudiant[] tab;

    Etablissement(int max) { this.max = max; tab = new Etudiant[max]; nb = 0; }
    int capacite() { return max; }
    int size() { return nb; }

    void ajoutetud(Etudiant e) {
        if (nb < max) { tab[nb] = e; nb++; }
        else System.out.println("Établissement complet");
    }

    Etudiant[] etudValide() {
        int k = 0;
        for (int i = 0; i < nb; i++) if (tab[i].valide()) k++;
        Etudiant[] res = new Etudiant[k];
        k = 0;
        for (int i = 0; i < nb; i++) if (tab[i].valide()) res[k++] = tab[i];
        return res;
    }

    static String mention(double m) {
        if (m >= 16) return "Très bien";
        else if (m >= 14) return "Bien";
        else if (m >= 12) return "Assez bien";
        else return "Passable";
    }

    void triAffiche() {
        Etudiant[] v = etudValide();
        for (int i = 0; i < v.length - 1; i++) {          // tri par sélection, ordre décroissant
            int m = i;
            for (int j = i + 1; j < v.length; j++)
                if (v[j].moyenne() > v[m].moyenne()) m = j;
            Etudiant x = v[i]; v[i] = v[m]; v[m] = x;
        }
        for (Etudiant e : v) System.out.println(e + " (" + mention(e.moyenne()) + ")");
    }
}
```

```sortie
4 inscrits sur 10
Idrissi Anas : 16.5 (Très bien)
Alami Sara : 14.375 (Bien)
Bennani Hiba : 10.5 (Passable)
```

```etapes Pourquoi Tazi n'apparaît pas
Moyenne de Tazi :: (12 + 6 + 15 + 13) / 4 = **11,5** : supérieure à 10.
Mais une note vaut 6 :: La règle exige **aucune note strictement inférieure à 7**.
valide() renvoie false :: Tazi est exclu de `etudValide()`, donc du classement.
```

> [!retenir] Le motif « gestion » : attributs **`max`**, **`nb`** et **tableau** ; constructeur qui crée `new Etudiant[max]` et met `nb = 0` ; ajout `if (nb < max) { tab[nb] = e; nb++; }` ; **toutes les boucles vont jusqu'à `nb`**, jamais jusqu'à `max` (les cases au-delà valent `null`).

> [!piege] Pour renvoyer « un tableau des étudiants validés », il faut un tableau de la **bonne taille**. Deux méthodes : compter d'abord puis remplir (comme ci-dessus), ou créer un tableau de taille `nb` et ne parcourir ensuite que les k premières cases. Un tableau de taille `max` rempli à moitié renverra des `null` qui feront planter l'affichage.

**Exercices 3 et 4 (Joueur)** : même travail, mais l'équipe est rangée dans une **collection** au lieu d'un tableau. La classe `Vector` (`java.util`) grandit toute seule :

```java
import java.util.Vector;

public class Equipe {
    public static void main(String[] args) {
        Vector<String> joueurs = new Vector<>();
        joueurs.add("Hakimi");
        joueurs.add("Ziyech");
        joueurs.add("Bounou");
        System.out.println(joueurs.size() + " joueurs : " + joueurs);
        System.out.println("Ziyech en position " + joueurs.indexOf("Ziyech"));
        joueurs.remove("Ziyech");
        System.out.println("après suppression : " + joueurs);
    }
}
```

```sortie
3 joueurs : [Hakimi, Ziyech, Bounou]
Ziyech en position 1
après suppression : [Hakimi, Bounou]
```

> [!astuce] `Vector` est l'ancienne collection de Java ; aujourd'hui on utilise **`ArrayList`**, avec les mêmes méthodes (`add`, `get(i)`, `size()`, `remove`, `indexOf`). Le contrôle 2022-2023 demande d'ailleurs des `List<Compte>` et `List<Etudiant>`.

## TP 3 · Exercice 1 : l'éleveur de volailles

Une classe abstraite `Volaille` (poids, numéro), deux sous-classes `Poulet` et `Canard`. Le **prix du kilo** et le **poids d'abattage** sont les mêmes pour tous les animaux d'une espèce : ce sont des attributs **`static`** de chaque sous-classe.

```java
public class Elevage {
    public static void main(String[] args) {
        Poulet.prixAuKilo = 25; Poulet.poidsAbatt = 1.5;
        Canard.prixAuKilo = 40; Canard.poidsAbatt = 2.5;
        GestionVolaille gv = new GestionVolaille(10);
        gv.ajouter(new Poulet(1, 1.8));
        gv.ajouter(new Poulet(2, 1.2));
        gv.ajouter(new Canard(3, 2.7));
        gv.ajouter(new Canard(4, 2.0));
        gv.afficher();
        System.out.println("Prix total des volailles à abattre : " + gv.prixTotal() + " DH");
    }
}

abstract class Volaille {
    protected int num;
    protected double poids;
    Volaille(int num, double poids) { this.num = num; this.poids = poids; }
    abstract boolean aAbattre();
    abstract double prix();
    public String toString() { return "n°" + num + " poids " + poids + " kg"; }
}

class Poulet extends Volaille {
    static double prixAuKilo, poidsAbatt;
    Poulet(int num, double poids) { super(num, poids); }
    boolean aAbattre() { return poids >= poidsAbatt; }
    double prix() { return poids * prixAuKilo; }
    public String toString() { return "Poulet " + super.toString(); }
}

class Canard extends Volaille {
    static double prixAuKilo, poidsAbatt;
    Canard(int num, double poids) { super(num, poids); }
    boolean aAbattre() { return poids >= poidsAbatt; }
    double prix() { return poids * prixAuKilo; }
    public String toString() { return "Canard " + super.toString(); }
}

class GestionVolaille {
    private Volaille[] tab;
    private int nb;
    GestionVolaille(int max) { tab = new Volaille[max]; }
    void ajouter(Volaille v) { if (nb < tab.length) tab[nb++] = v; }
    void afficher() {
        for (int i = 0; i < nb; i++)
            System.out.println(tab[i] + (tab[i].aAbattre() ? " -> à abattre" : ""));
    }
    double prixTotal() {
        double s = 0;
        for (int i = 0; i < nb; i++) if (tab[i].aAbattre()) s += tab[i].prix();
        return s;
    }
}
```

```sortie
Poulet n°1 poids 1.8 kg -> à abattre
Poulet n°2 poids 1.2 kg
Canard n°3 poids 2.7 kg -> à abattre
Canard n°4 poids 2.0 kg
Prix total des volailles à abattre : 153.0 DH
```

1,8 × 25 = 45 DH pour le poulet n°1, 2,7 × 40 = 108 DH pour le canard n°3 : **153 DH**.

> [!attention] La correction fournie **ne compile pas** : la classe abstraite déclare `abstract boolean verifierPoidsAbatt();` mais les sous-classes définissent `verificationPoidsAbatt()`, un autre nom. Les sous-classes ne définissent donc pas la méthode abstraite et le compilateur refuse (« Poulet is not abstract and does not override abstract method verifierPoidsAbatt() »). Deux autres défauts : (1) le constructeur de `Poulet` reçoit le prix du kilo et le **réécrit** pour toute l'espèce à chaque nouvel animal ; (2) le compteur `nbv` de `volailleAbattre()` n'est jamais remis à 0 : appeler deux fois `calculerPrixTotal()` le fait déborder (`ArrayIndexOutOfBoundsException`).

> [!retenir] Grâce au **polymorphisme**, `tab[i].aAbattre()` appelle la bonne version (Poulet ou Canard) sans `instanceof` ni cast. La correction teste `if (v instanceof Poulet) { p = (Poulet) v; … }` pour chaque espèce : ça marche, mais c'est inutile dès que la méthode est déclarée dans la classe mère.

**TP 3, exercice 2 (fichier de personnes)** : voir le chapitre 5, idée 3. **TP 4** (formes et éditeur) : chapitre 6. **TP 5** (JDBC) : chapitre 7.

## Niveau examen · le calcul de date du contrôle 2020-2021

Le contrôle 2020-2021 (vaccination) demandait la **date de la 2e dose** à partir de la date de la 1re et d'un délai qui dépend du vaccin. C'est la question que la plupart des étudiants sautent. Voici une classe `DateVac` complète, sans bibliothèque (ce que le prof attend en LST), testée et comparée avec `java.time.LocalDate`.

> [!attention] Le sujet original n'est pas dans les supports reçus par ToumaiLearn : le délai (21 ou 28 jours) et les noms exacts des méthodes sont donc **reconstitués**. La méthode, elle, s'applique à toute question « date + n jours ».

```java
public class Main {
    public static void main(String[] args) {
        DateVac d1 = new DateVac(15, 2, 2021);
        System.out.println(d1 + " + 21 jours = " + d1.plusJours(21));
        DateVac d2 = new DateVac(20, 12, 2020);
        System.out.println(d2 + " + 28 jours = " + d2.plusJours(28));
        DateVac d3 = new DateVac(10, 2, 2024);
        System.out.println(d3 + " + 21 jours = " + d3.plusJours(21));
        System.out.println(d1.avant(d2) + " " + d2.avant(d1));
    }
}

class DateVac {
    private int j, m, a;
    DateVac(int j, int m, int a) { this.j = j; this.m = m; this.a = a; }

    static boolean bissextile(int a) {
        return (a % 4 == 0 && a % 100 != 0) || a % 400 == 0;
    }

    static int joursDuMois(int m, int a) {
        switch (m) {
            case 2: return bissextile(a) ? 29 : 28;
            case 4: case 6: case 9: case 11: return 30;
            default: return 31;
        }
    }

    DateVac plusJours(int n) {
        int jj = j, mm = m, aa = a;
        for (int k = 0; k < n; k++) {
            jj++;
            if (jj > joursDuMois(mm, aa)) {
                jj = 1;
                mm++;
                if (mm > 12) { mm = 1; aa++; }
            }
        }
        return new DateVac(jj, mm, aa);
    }

    boolean avant(DateVac d) {
        if (a != d.a) return a < d.a;
        if (m != d.m) return m < d.m;
        return j < d.j;
    }

    public String toString() {
        return (j < 10 ? "0" : "") + j + "/" + (m < 10 ? "0" : "") + m + "/" + a;
    }
}
```

```sortie
15/02/2021 + 21 jours = 08/03/2021
20/12/2020 + 28 jours = 17/01/2021
10/02/2024 + 21 jours = 02/03/2024
false true
```

Contrôle croisé avec la bibliothèque standard (`LocalDate.plusDays`) : `2021-03-08 2021-01-17 2024-03-02`. Les trois résultats sont identiques.

```etapes Écrire plusJours(n) sans se tromper
Copier la date :: On travaille sur des copies jj, mm, aa pour ne pas modifier l'objet d'origine.
Avancer jour par jour :: n tours de boucle, jj++ à chaque tour.
Gérer la fin du mois :: Si jj dépasse le nombre de jours du mois, jj = 1 et mm++.
Gérer la fin de l'année :: Si mm dépasse 12, mm = 1 et aa++.
Février :: 29 jours si l'année est bissextile : divisible par 4 et pas par 100, ou divisible par 400.
```

> [!piege] Écrire `if (a % 4 == 0)` seul pour l'année bissextile. 1900 n'était pas bissextile, 2000 l'était. Et oublier le passage à l'année suivante : le 20/12 + 28 jours tombe en **janvier de l'année d'après**.

> [!astuce] Comparer deux dates (pour « les citoyens vaccinés avant une date ») : compare d'abord les années, puis les mois, puis les jours, comme la méthode `avant` ci-dessus. Ne compare jamais les chaînes « 15/02/2021 » : l'ordre alphabétique est faux.

## Ce qui tombe à l'examen

> [!prof] Le TP 2 (Etudiant et Etablissement) est **la répétition générale des contrôles** : la classe de gestion avec `max`, `nb`, un tableau, `ajouter` qui renvoie un `boolean`, l'affichage, les filtres et le tri par sélection reviennent chaque année.

> [!retenir] Toutes les boucles d'une classe de gestion vont jusqu'à `nb`, jamais jusqu'à `max` : les cases au-delà de `nb` valent `null` et provoquent une `NullPointerException`.

> [!astuce] Pour un filtre (« les candidats admis »), crée un tableau résultat de taille `nb`, remplis-le avec un compteur `k`, et renvoie aussi `k` (ou affiche avec `afficher(tab, k)`), comme le fait la méthode `afficher(tab, d)` du prof.

## S'exercer

```exercice Refais sans regarder
? PGCD(126, 48) ?
reponse: 6
indice: 126 % 48 = 30, puis 48 % 30, puis…
= 126 % 48 = 30 ; 48 % 30 = 18 ; 30 % 18 = 12 ; 18 % 12 = 6 ; 12 % 6 = 0. PGCD = **6**.

? Un étudiant a les notes 13, 15, 6.5 et 14. Sa moyenne est 12,125. `valide()` renvoie-t-il true ? (1 pour oui, 0 pour non)
reponse: 0
= Une note (6,5) est inférieure à 7 : **non validé**, malgré la moyenne.

? Quelle mention pour une moyenne de 13,9 ?
reponse: Assez bien | assez bien
= 13,9 ≥ 12 mais < 14 : **Assez bien**.

? Prix du jour : poulet 30 DH/kg, poids d'abattage 1,5 kg. Trois poulets pèsent 1,6 kg, 1,4 kg et 2,0 kg. Quel est le prix total des poulets à abattre ?
reponse: 108 ~0.01
= Seuls 1,6 kg et 2,0 kg atteignent 1,5 kg : (1,6 + 2,0) × 30 = **108 DH**.

? Combien de comparaisons fait la recherche dichotomique pour trouver 21 dans `{3, 7, 9, 12, 14, 21}` ?
reponse: 3
= Milieu 2 (9 < 21), milieu 4 (14 < 21), milieu 5 (21 trouvé) : **3**.
```

## Flashcards

```cartes
Algorithme d'Euclide ? :: Tant que le reste n'est pas nul : r = a % b, a = b, b = r. Le PGCD est le dernier reste non nul.
Les 4 nombres d'Armstrong à 3 chiffres ? :: 153, 370, 371, 407.
Principe du tri par sélection ? :: Chercher le plus petit élément, l'échanger avec la case 0 ; recommencer à partir de la case 1, etc.
Condition de la recherche dichotomique ? :: Le tableau doit être trié.
Les 3 attributs d'une classe de gestion ? :: max (capacité), nb (nombre enregistré), le tableau d'objets.
Code d'ajout dans une classe de gestion ? :: if (nb < max) { tab[nb] = e; nb++; return true; } return false;
Jusqu'où vont les boucles d'une classe de gestion ? :: Jusqu'à nb, jamais jusqu'à max (cases null au-delà).
Validation du semestre (TP 2) ? :: Moyenne ≥ 10 et aucune note strictement inférieure à 7.
Mentions du TP 2 ? :: ≥ 16 Très bien ; ≥ 14 Bien ; ≥ 12 Assez bien ; sinon Passable.
Prix du jour commun à tous les poulets : quel modificateur ? :: static (un attribut de classe partagé par tous les poulets).
```

## QCM du chapitre

```qcm
? Que renvoie `pgcd(84, 36)` avec l'algorithme d'Euclide ?
- 6
+ 12
- 4
= 84 % 36 = 12, puis 36 % 12 = 0 : le PGCD est 12.

? Dans le tri par sélection, combien d'échanges au plus pour un tableau de 6 cases ?
- 6
+ 5
- 15
= Un échange par passage, et il y a n − 1 = 5 passages.

? Pourquoi la boucle d'affichage d'une classe de gestion s'arrête-t-elle à `nb` et pas à `max` ?
+ Parce que les cases d'indice ≥ nb valent `null`
- Parce que `max` n'est pas accessible
- Parce que `nb` est toujours plus grand que `max`
= Appeler une méthode sur une case `null` lève une `NullPointerException`.

? Quelle instruction ajoute correctement un étudiant e ?
- `if (nb <= max) { tab[max] = e; nb++; }`
+ `if (nb < max) { tab[nb] = e; nb++; }`
- `if (nb < max) { nb++; tab[nb] = e; }`
= On écrit dans la première case libre (indice nb), puis on incrémente, en vérifiant la capacité.

? Le prix du kilo est le même pour tous les poulets et change chaque jour. Comment le déclarer dans `Poulet` ?
- `private double prixAuKilo;`
+ `static double prixAuKilo;`
- `final double prixAuKilo;`
= `static` : une seule valeur partagée, modifiable par `Poulet.prixAuKilo = 25;`. `final` l'empêcherait de changer.

? Pourquoi la correction du TP 3 ne compile-t-elle pas ?
- Parce qu'une classe abstraite ne peut pas avoir de constructeur
+ Parce que les sous-classes ne définissent pas la méthode abstraite sous le même nom
- Parce que `instanceof` est interdit avec une classe abstraite
= `verifierPoidsAbatt` (déclarée) ≠ `verificationPoidsAbatt` (définie).

? `tab[i].aAbattre()` avec `tab` de type `Volaille[]` contenant un Canard : quelle version s'exécute ?
- Celle de Volaille, qui est abstraite
+ Celle de Canard
- Celle de Poulet, la première sous-classe déclarée
= Polymorphisme : c'est la classe de l'objet qui décide. Pas besoin de cast.

? Un étudiant a 10, 10, 10 et 7. Est-il validé ?
- Oui, aucune note n'est inférieure à 7
+ Non, sa moyenne est inférieure à 10
- Non, car une note vaut exactement 7
= (10 + 10 + 10 + 7) / 4 = 9,25 < 10 : **non validé**. La note de 7 seule ne l'aurait pas éliminé (la règle est « strictement inférieure à 7 »).

? Quelle collection grandit automatiquement et remplace le tableau dans l'exercice 4 du TP 2 ?
- `Array`
+ `Vector`
- `Scanner`
= `Vector` (ou aujourd'hui `ArrayList`) : `add`, `remove`, `size`, `indexOf`.

? Recherche dichotomique de 10 dans `{3, 7, 9, 12, 14, 21}` : que renvoie la méthode ?
- 2
- 3
+ −1
= 10 n'est pas dans le tableau. Par convention la méthode renvoie −1.

? Avec la classe DateVac, que donne `new DateVac(20, 12, 2020).plusJours(28)` ?
+ `17/01/2021`
- `17/12/2020`
- `48/12/2020`
- `17/01/2020`
= On passe la fin de décembre, donc à l'année suivante.

? Et `new DateVac(10, 2, 2024).plusJours(21)` (2024 est bissextile) ?
- `03/03/2024`
+ `02/03/2024`
- `31/02/2024`
- `01/03/2024`
= Février 2024 a 29 jours : 10 + 21 = 31, soit 31 − 29 = 2 mars.

? Que renvoie `bissextile(1900)` avec la règle complète ?
- `true true` (pour 1900, puis 2000)
- `true false` (pour 1900, puis 2000)
+ `false true` (pour 1900, puis 2000)
- `false false` (pour 1900, puis 2000)
= 1900 est divisible par 100 sans l'être par 400 ; 2000 est divisible par 400.

? Pourquoi ne pas comparer les dates sous forme de chaînes « jj/mm/aaaa » ?
- Les chaînes ne se comparent pas en Java
- compareTo n'existe pas pour String
- Les chaînes sont trop longues
+ L'ordre alphabétique ne suit pas l'ordre chronologique
= « 02/03/2021 » vient avant « 15/02/2021 » en alphabétique, alors que c'est après.
```
