---
id: examen-blanc-2
titre: Examen blanc n°2 · club de sport, corrigé complet testé
seance: Révision finale · décembre 2026
importance: 5
---

Un second examen blanc au format exact des contrôles 2019 à 2023 : une classe fille de `Personne`, une classe de gestion avec `max`, `nb` et un tableau, des méthodes à boucles, un tri, une suppression, un fichier et un exercice de threads. Il ajoute ce que le premier n'avait pas : **un calcul de date** (comme en 2020-2021) et **une question piège sur l'inégalité stricte**. Fais-le **en 1 h 30, sans document, sur papier**. Le corrigé complet a été **compilé et exécuté** (Java 21) : la sortie affichée est la vraie.

## Avant de commencer

Il faut avoir travaillé les chapitres 2, 3, 4, 5, 8 et 9, en particulier la partie « Niveau examen » du chapitre 9 (calcul de date).

```exercice Vérifie ton prérequis
? Un abonnement annuel coûte 2200 DH ; un étudiant a 20 % de remise. Combien paie-t-il (en DH) ?
reponse: 1760
= 2200 × 0,8 = <b>1760</b>. Si tu as hésité, revois les calculs de barème du chapitre Révision.
```

## Comment aborder ce chapitre

> [!astuce] Écris d'abord la **charpente** (Personne, Adherent, Club avec max, nb, tab, ajouter, afficher) : c'est 7 points sur 20 que tu dois pouvoir écrire en 15 minutes. Garde les threads pour la fin.

> [!piege] Parcourir le tableau jusqu'à `max` au lieu de `nb` : les cases vides valent `null` et `tab[i].getType()` lève une `NullPointerException`. Dans **toutes** les boucles de la classe de gestion, la borne est `nb`.

À la fin, tu sais écrire un contrôle complet du Pr El Ayachi sans oublier les détails qui coûtent des points.

## Idée 1 · Le sujet (1 h 30, sans document, 20 points)

On donne la classe `Personne` (nom, prénom, cin, constructeur à trois paramètres, `getCin()`, `toString()`) et une classe `DateS` (jour, mois, année) qui possède `DateS plusJours(int n)` et `boolean avant(DateS d)` (strictement avant).

**Exercice 1 (17 pts).** Un club de sport gère ses adhérents.

1. **(4 pts)** Écrire la classe `Adherent` qui hérite de `Personne`, avec le type d'abonnement `type` (char : 'M' mensuel, 'T' trimestriel, 'A' annuel), la date de début `debut` (DateS) et un booléen `etudiant`. Écrire le constructeur, `int duree()` (30, 90 ou 365 jours), `double prix()` (250, 650 ou 2200 DH, avec 20 % de remise pour un étudiant), `DateS dateFin()` et `toString()`.
2. **(3 pts)** Écrire la classe `Club` : `max`, `nb`, `Adherent[] tab`, un constructeur `Club(int max)`, `boolean ajouter(Adherent a)` et `void afficher(Adherent[] t, int d)`.
3. **(1,5 pt)** Écrire `int nbParType(char type)`.
4. **(2,5 pts)** Écrire `Adherent[] expires(DateS d)` qui renvoie, dans un tableau **de la bonne taille**, les adhérents dont l'abonnement se termine **strictement avant** la date d.
5. **(2 pts)** Écrire `boolean supprimer(String cin)`.
6. **(2 pts)** Écrire `void classerParPrix()` : tri par sélection, prix décroissant.
7. **(1,5 pt)** Écrire `void ecrireReleve(String nomFichier)` qui écrit une ligne `cin;prix;dateFin` par adhérent.
8. **(0,5 pt)** Écrire un `main` de test.

**Exercice 2 (3 pts).** Trois tourniquets (Nord, Sud, Est) comptent les entrées dans un compteur commun : 1200, 800 et 1000 passages. Écrire la classe `Tourniquet` (un thread) et la simulation qui affiche le total. Quel mot clé garantit un total exact ?

## Idée 2 · Le barème

| Question | Points | Ce qui rapporte | Ce qui fait perdre |
|---|---|---|---|
| 1 | 4 | extends (0,5), super en première ligne (1), duree et prix avec if / else if (1,5), dateFin et toString avec super.toString() (1) | remise appliquée avant le choix du prix, toString qui réécrit nom et prénom |
| 2 | 3 | attributs (0,5), constructeur qui crée le tableau (1), ajouter avec test nb < max (1), afficher (0,5) | oublier `nb++`, `new Adherent[max]` oublié |
| 3 | 1,5 | boucle jusqu'à nb, comparaison de char avec `==` | `equals` sur un char (ne compile pas) |
| 4 | 2,5 | comptage puis remplissage (1,5), taille exacte (0,5), inégalité stricte (0,5) | tableau de taille max avec des null |
| 5 | 2 | equals (0,5), décalage (1), nb-- (0,5) | `==` sur des String, oublier nb-- |
| 6 | 2 | double boucle (1), indice du max (0,5), échange (0,5) | trier sur max au lieu de nb |
| 7 | 1,5 | FileWriter et PrintWriter (0,5), boucle (0,5), fermeture et IOException (0,5) | fichier jamais fermé |
| 8 | 0,5 | création, ajouts, appels | |
| Ex. 2 | 3 | extends Thread et run (1), synchronized sur la méthode partagée (1), start puis join dans deux boucles (1) | join dans la boucle des start |

## Idée 3 · Le corrigé complet, compilé et exécuté

```java
import java.io.*;

public class Club {
    private int max, nb;
    private Adherent[] tab;

    Club(int max) { this.max = max; tab = new Adherent[max]; nb = 0; }

    boolean ajouter(Adherent a) {
        if (nb < max) { tab[nb] = a; nb++; return true; }
        return false;
    }

    void afficher(Adherent[] t, int d) {
        for (int i = 0; i < d; i++) System.out.println(t[i]);
    }

    int nbParType(char type) {
        int k = 0;
        for (int i = 0; i < nb; i++) if (tab[i].getType() == type) k++;
        return k;
    }

    Adherent[] expires(DateS d) {
        int k = 0;
        for (int i = 0; i < nb; i++) if (tab[i].dateFin().avant(d)) k++;
        Adherent[] r = new Adherent[k];
        k = 0;
        for (int i = 0; i < nb; i++) if (tab[i].dateFin().avant(d)) r[k++] = tab[i];
        return r;
    }

    boolean supprimer(String cin) {
        for (int i = 0; i < nb; i++) {
            if (tab[i].getCin().equals(cin)) {
                for (int j = i; j < nb - 1; j++) tab[j] = tab[j + 1];
                nb--;
                tab[nb] = null;
                return true;
            }
        }
        return false;
    }

    void classerParPrix() {
        for (int i = 0; i < nb - 1; i++) {
            int m = i;
            for (int j = i + 1; j < nb; j++) if (tab[j].prix() > tab[m].prix()) m = j;
            if (m != i) { Adherent x = tab[i]; tab[i] = tab[m]; tab[m] = x; }
        }
    }

    void ecrireReleve(String nomFichier) throws IOException {
        try (PrintWriter pw = new PrintWriter(new FileWriter(nomFichier))) {
            for (int i = 0; i < nb; i++) pw.println(tab[i].getCin() + ";" + tab[i].prix() + ";" + tab[i].dateFin());
        }
    }

    public static void main(String[] args) throws Exception {
        Club c = new Club(4);
        System.out.println(c.ajouter(new Adherent("Alami", "Sara", "IA1", 'A', new DateS(1, 3, 2026), true)));
        System.out.println(c.ajouter(new Adherent("Tazi", "Omar", "IB2", 'M', new DateS(20, 11, 2026), false)));
        System.out.println(c.ajouter(new Adherent("Naciri", "Hiba", "IC3", 'T', new DateS(15, 9, 2026), false)));
        System.out.println(c.ajouter(new Adherent("Idrissi", "Anas", "ID4", 'M', new DateS(5, 12, 2026), true)));
        System.out.println(c.ajouter(new Adherent("Berrada", "Lina", "IE5", 'T', new DateS(1, 1, 2027), false)));
        c.afficher(c.tab, c.nb);
        System.out.println("Mensuels : " + c.nbParType('M'));
        Adherent[] ex = c.expires(new DateS(20, 12, 2026));
        System.out.println("Expirés au 20/12/2026 : " + ex.length);
        c.afficher(ex, ex.length);
        System.out.println("Suppression IB2 : " + c.supprimer("IB2") + ", reste " + c.nb);
        c.classerParPrix();
        c.afficher(c.tab, c.nb);
        File f = File.createTempFile("releve", ".txt");
        c.ecrireReleve(f.getPath());
        try (BufferedReader br = new BufferedReader(new FileReader(f))) {
            String l;
            while ((l = br.readLine()) != null) System.out.println("fichier > " + l);
        }
        f.delete();
        Tourniquet.simuler();
    }
}

class Personne {
    private String nom, prenom, cin;
    Personne(String n, String p, String c) { nom = n; prenom = p; cin = c; }
    String getCin() { return cin; }
    public String toString() { return nom + " " + prenom + " (" + cin + ")"; }
}

class Adherent extends Personne {
    private char type;
    private DateS debut;
    private boolean etudiant;

    Adherent(String n, String p, String c, char type, DateS debut, boolean etudiant) {
        super(n, p, c);
        this.type = type;
        this.debut = debut;
        this.etudiant = etudiant;
    }

    char getType() { return type; }

    int duree() {
        if (type == 'M') return 30;
        else if (type == 'T') return 90;
        else return 365;
    }

    double prix() {
        double p;
        if (type == 'M') p = 250;
        else if (type == 'T') p = 650;
        else p = 2200;
        if (etudiant) p = p * 0.8;
        return p;
    }

    DateS dateFin() { return debut.plusJours(duree()); }

    public String toString() {
        return super.toString() + " " + type + " " + prix() + " DH, fin " + dateFin();
    }
}

class DateS {
    private int j, m, a;
    DateS(int j, int m, int a) { this.j = j; this.m = m; this.a = a; }
    static boolean bissextile(int a) { return (a % 4 == 0 && a % 100 != 0) || a % 400 == 0; }
    static int joursDuMois(int m, int a) {
        switch (m) {
            case 2: return bissextile(a) ? 29 : 28;
            case 4: case 6: case 9: case 11: return 30;
            default: return 31;
        }
    }
    DateS plusJours(int n) {
        int jj = j, mm = m, aa = a;
        for (int k = 0; k < n; k++) {
            jj++;
            if (jj > joursDuMois(mm, aa)) { jj = 1; mm++; if (mm > 12) { mm = 1; aa++; } }
        }
        return new DateS(jj, mm, aa);
    }
    boolean avant(DateS d) {
        if (a != d.a) return a < d.a;
        if (m != d.m) return m < d.m;
        return j < d.j;
    }
    public String toString() { return (j < 10 ? "0" : "") + j + "/" + (m < 10 ? "0" : "") + m + "/" + a; }
}

class Tourniquet extends Thread {
    static int entrees = 0;
    private int passages;
    Tourniquet(String nom, int passages) { super(nom); this.passages = passages; }
    static synchronized void compter() { entrees++; }
    public void run() {
        for (int i = 0; i < passages; i++) compter();
    }
    static void simuler() throws InterruptedException {
        Tourniquet[] t = { new Tourniquet("Nord", 1200), new Tourniquet("Sud", 800), new Tourniquet("Est", 1000) };
        for (Tourniquet x : t) x.start();
        for (Tourniquet x : t) x.join();
        System.out.println("Entrées du jour : " + entrees);
    }
}
```

```sortie
true
true
true
true
false
Alami Sara (IA1) A 1760.0 DH, fin 01/03/2027
Tazi Omar (IB2) M 250.0 DH, fin 20/12/2026
Naciri Hiba (IC3) T 650.0 DH, fin 14/12/2026
Idrissi Anas (ID4) M 200.0 DH, fin 04/01/2027
Mensuels : 2
Expirés au 20/12/2026 : 1
Naciri Hiba (IC3) T 650.0 DH, fin 14/12/2026
Suppression IB2 : true, reste 3
Alami Sara (IA1) A 1760.0 DH, fin 01/03/2027
Naciri Hiba (IC3) T 650.0 DH, fin 14/12/2026
Idrissi Anas (ID4) M 200.0 DH, fin 04/01/2027
fichier > IA1;1760.0;01/03/2027
fichier > IC3;650.0;14/12/2026
fichier > ID4;200.0;04/01/2027
Entrées du jour : 3000
```

Lecture de la sortie, point par point :

- Le 5e ajout renvoie **false** : le club a une capacité de 4.
- Tazi termine le **20/12/2026** : il n'est **pas** « strictement avant » le 20/12/2026. Seule Naciri (fin le 14/12) est expirée : **1** adhérent. Avec `<=`, on en trouverait 2 : c'est la question piège.
- Idrissi, étudiant mensuel, paie 250 × 0,8 = **200** DH ; son abonnement du 05/12/2026 finit le **04/01/2027** (passage à l'année suivante).
- Après la suppression d'IB2, le tri par prix décroissant ne fait **aucun** échange : le tableau est déjà dans l'ordre 1760, 650, 200.
- Le total des tourniquets vaut exactement **3000** grâce à `synchronized`.

## Ce qui tombe à l'examen

> [!prof] Les trois contrôles disponibles (2019-2020, 2020-2021, 2022-2023) suivent tous cette structure. Ce sujet en reprend les questions récurrentes et ajoute les deux points où les copies perdent le plus : la borne `nb` et le calcul de date.

> [!retenir] Les cinq réflexes qui valent des points sûrs : `super(...)` en **première** ligne ; **`nb`** comme borne de boucle ; **`equals`** pour les String, **`==`** pour les char et les nombres ; **compter puis remplir** pour un tableau de la bonne taille ; **`nb--`** après une suppression.

## S'exercer

```exercice Questions de contrôle sur le corrigé
? Avec les données du main, que renvoie `c.nbParType('M')` avant la suppression ?
reponse: 2
= Tazi et Idrissi sont mensuels : <b>2</b>. Le 5e adhérent (Berrada, trimestriel) n'a jamais été ajouté.
? Combien d'adhérents renvoie `expires(new DateS(20, 12, 2026))` ?
reponse: 1
indice: « Strictement avant » : un abonnement qui finit le 20/12 n'est pas expiré au 20/12.
= <b>1</b> (Naciri, fin le 14/12/2026). Tazi finit exactement le 20/12 : avant() renvoie false.
? Quel prix (en DH) affiche Idrissi, étudiant, abonnement mensuel ?
reponse: 200
= 250 × 0,8 = <b>200</b>.
? Combien d'échanges effectifs fait `classerParPrix()` après la suppression d'IB2 ?
reponse: 0
= Le tableau est déjà trié (1760, 650, 200) : à chaque tour, le maximum est déjà en place, <b>0</b> échange.
? Quel total affiche la simulation des tourniquets ?
reponse: 3000
= 1200 + 800 + 1000 = <b>3000</b>, exact grâce à la méthode `synchronized`.
? Pourquoi `if (type.equals('M'))` ne compile-t-il pas ?
= `type` est un <b>char</b>, un type primitif : il n'a pas de méthodes. On compare un char avec <b>==</b> : `type == 'M'`.
```

## Flashcards

```cartes
Borne de toutes les boucles de la classe de gestion :: nb, jamais max (les cases au-delà valent null).
Tableau de la bonne taille :: Compter d'abord (k), créer new T[k], puis remplir avec un second indice.
Comparer un char / une String :: char : == ; String : equals.
« Strictement avant » une date :: Comparer année, puis mois, puis jour, avec < (pas <=).
Remise étudiant de 20 % :: Choisir le prix d'abord, puis multiplier par 0,8.
Compteur partagé entre threads :: Méthode static synchronized, puis start de tous, puis join de tous.
```

## QCM du chapitre

```qcm
? Dans `expires`, pourquoi parcourir le tableau deux fois ?
+ Pour compter, puis remplir un tableau de la bonne taille
- Pour trier puis afficher
- Parce qu'une seule boucle ne compile pas
- Pour vérifier deux fois chaque date
= La taille du tableau résultat doit être connue avant de le créer.
? Un abonnement finit le 20/12/2026. Est-il dans `expires(new DateS(20, 12, 2026))` ?
- Oui, il finit ce jour-là
+ Non, avant() teste « strictement avant »
- Oui, si l'adhérent est étudiant
- Cela dépend du type d'abonnement
= Le jour même n'est pas strictement avant.
? Que se passe-t-il si `nbParType` boucle jusqu'à `max` alors que nb < max ?
- Le résultat ne change pas
+ Une NullPointerException
- Une erreur de compilation
- Le compte est doublé
= Les cases d'indice nb à max − 1 valent null.
? Comment comparer le type d'abonnement (char) à 'M' ?
+ `type == 'M'`
- `type.equals('M')`
- `type.equals("M")`
- `type = 'M'`
= Un char est primitif : ==. Avec un seul =, c'est une affectation.
? Quel est le prix d'un abonnement annuel pour un étudiant ?
- 2200.0 DH
+ 1760.0 DH
- 440.0 DH
- 1980.0 DH
= 2200 × 0,8.
? Après `supprimer("IB2")`, que vaut nb dans le corrigé ?
- 4
+ 3
- 2
- 5
= 4 adhérents ajoutés, un supprimé.
? Dans la simulation, où placer les join() ?
- Juste après chaque start(), dans la même boucle
+ Dans une seconde boucle, après tous les start()
- Avant les start()
- Dans la méthode run()
= Sinon les tourniquets tournent l'un après l'autre.
? Que garantit `synchronized` sur `compter()` ?
+ Un seul thread à la fois incrémente le compteur
- Les threads se terminent dans l'ordre Nord, Sud, Est
- Le compteur est remis à zéro
- Le programme tourne plus vite
= Aucun incrément n'est perdu : le total vaut exactement 3000.
```

## Pour viser 18+

> [!astuce] Une copie à 18+ factorise : `expires` utilise `dateFin()` de l'adhérent au lieu de recalculer la date dans Club, et `toString()` réutilise `super.toString()`. Le correcteur voit que tu as compris l'encapsulation et l'héritage, pas seulement la syntaxe.

```exercice Pour viser 18+
? On veut aussi `double recetteParType(char type)` qui additionne les prix d'un type. Écris-la et donne la recette des mensuels avant la suppression.
reponse: 450
= `double s = 0; for (int i = 0; i < nb; i++) if (tab[i].getType() == type) s += tab[i].prix(); return s;` Mensuels : Tazi 250 + Idrissi 200 = <b>450</b> DH.
```
