---
id: revision-examen
titre: Révision et examen blanc · les contrôles 2019 à 2023
seance: Contrôles 2019-2020, 2020-2021, 2022-2023
importance: 5
---

## Avant de commencer

Ce chapitre suppose tout le module, surtout les chapitres 3 (héritage) et 9 (classe de gestion).

```exercice Vérifie ton prérequis
? Une classe de gestion a `max = 50` et `nb = 3`. Jusqu'à quel indice (inclus) la boucle d'affichage doit-elle aller ?
reponse: 2
= Les objets sont dans les cases 0, 1 et 2 : on boucle `for (i = 0; i < nb; i++)`, dernier indice **2**.
```

## Comment aborder ce chapitre

> [!astuce] **Un contrôle, c'est toujours la même charpente.** Repère-la dès la lecture de l'énoncé : (1) une classe fille de `Personne` avec `super(...)`, `lire()` et `toString()` ; (2) une classe de gestion avec `max`, `nb`, un tableau, `ajouter` qui renvoie un `boolean`, `afficher(tab, d)` ; (3) des méthodes de calcul, de filtre et de tri ; (4) un `main` de test. Écris la charpente d'abord, les détails ensuite.

> [!piege] La correction officielle du contrôle 2019-2020 contient trois erreurs de logique (barème, suppression, tri). Si tu l'as apprise par cœur, relis l'idée 3 : recopier ces erreurs à l'examen coûte des points.

À la fin, tu connais le format des trois contrôles, tu sais écrire la classe de gestion sans erreur, et tu as fait un examen blanc complet.

## Idée 1 · Les trois contrôles côte à côte

| | 2019-2020 (2 h) | 2020-2021 (1 h 30) | 2022-2023 (1 h 30) |
|---|---|---|---|
| Thème | concours de techniciens | vaccination COVID-19 | plateforme « Estudiantine » de la FST |
| Classe fille | `Candidat extends Personne` (+ 2 `Diplome`) | `CitoyenVac extends Personne` (+ `Vaccin`, `DateVac`) | `Etudiant`, `Compte` |
| Gestion | `Concours` : max, nbe, `Candidat[]` | `GestionVac` : max, nb, `CitoyenVac[]` | `GestionFST` : `List<Compte>`, `List<Etudiant>` |
| Calculs | note de présélection (barème) | nombre de citoyens par type de vaccin, date de 2e dose | semestres validés, **chiffrement** du mot de passe |
| Tri / filtre | suppression hors profil, ordre de mérite | citoyens par type, total à une date | recherche par login et mot de passe, relevé dans un **fichier** |
| 2e exercice | course d'athlètes en **threads** (4 pts) | — | — |

> [!retenir] Ce qui revient chaque année : **héritage de Personne** (3 pts), **classe de gestion** (3 pts), méthodes à base de **boucles sur `nb`** (2 à 3 pts chacune), **test dans un main** (2 pts).

## Idée 2 · La charpente à savoir écrire en 10 minutes

```java
public class Concours {
    private int max, nbe;
    private Candidat[] table;

    Concours(int max) {
        this.max = max;
        table = new Candidat[max];
        nbe = 0;
    }

    public boolean ajouteCandidat(Candidat can) {
        if (nbe < max) { table[nbe] = can; nbe++; return true; }
        return false;
    }

    public void afficher(Candidat[] tab, int d) {
        for (int i = 0; i < d; i++) System.out.println(tab[i]);
    }

    public static void main(String[] args) {
        Concours c = new Concours(2);
        System.out.println(c.ajouteCandidat(new Candidat("Alami", "Sara", "IA1")));
        System.out.println(c.ajouteCandidat(new Candidat("Tazi", "Omar", "IB2")));
        System.out.println(c.ajouteCandidat(new Candidat("Naciri", "Hiba", "IC3")));
        c.afficher(c.table, c.nbe);
    }
}

class Personne {
    private String nom, prenom, cin;
    Personne(String n, String p, String c) { nom = n; prenom = p; cin = c; }
    public String toString() { return "Nom : " + nom + " Prénom : " + prenom + " CIN : " + cin; }
}

class Candidat extends Personne {
    Candidat(String n, String p, String c) { super(n, p, c); }
}
```

```sortie
true
true
false
Nom : Alami Prénom : Sara CIN : IA1
Nom : Tazi Prénom : Omar CIN : IB2
```

Le troisième ajout échoue (capacité 2) : `ajouteCandidat` renvoie `false` et l'affichage ne montre que deux candidats.

## Idée 3 · Les trois erreurs de la correction 2019-2020

**Erreur 1 : le barème.** La correction écrit :

```java nontest
if (noteBac >= 10 && noteBac < 12) b = 1;
else if (noteBac >= 12 && noteBac < 14) b = 2;
else if (noteBac >= 14 && noteBac < 16) b = 3;
else b = 4;                       // donne 4 points à un bac obtenu avec 9 !
```

Le `else` final attrape **aussi** les notes inférieures à 10. Il faut `else if (noteBac >= 16) b = 4;` (et b reste à 0 sinon).

**Erreur 2 : la suppression.** La correction décale les cases vers la gauche mais **ne décrémente jamais `nbe`** et n'empêche pas d'avancer `i` : le dernier candidat reste en double et le candidat qui glisse à la place de celui supprimé n'est jamais testé.

```etapes Supprimer correctement dans un tableau
Parcourir avec i de 0 à nbe − 1 :: On teste `table[i]`.
Si table[i] est hors profil :: On décale : `for (j = i; j < nbe - 1; j++) table[j] = table[j + 1];`
Puis :: `nbe--;` (un candidat de moins) **et** `i--;` (la case i contient maintenant le suivant, il faut la retester).
Sinon :: On passe simplement au suivant.
```

**Erreur 3 : le tri par ordre de mérite.** La correction (1) range l'indice du maximum dans **l'attribut `max`** de la classe, ce qui écrase la capacité du concours ; (2) fait l'échange **à l'intérieur** de la boucle j, au lieu d'après ; (3) affiche la liste à chaque tour de la boucle i. Le tri par sélection correct :

```java nontest
for (int i = 0; i < nbe - 1; i++) {
    int m = i;                                     // variable locale, pas l'attribut max
    for (int j = i + 1; j < nbe; j++)
        if (a[j] > a[m]) m = j;
    int y = a[i]; a[i] = a[m]; a[m] = y;           // échange APRÈS la boucle j
    Candidat x = table[i]; table[i] = table[m]; table[m] = x;
}
afficher(table, nbe);                              // un seul affichage, à la fin
```

Voici la version corrigée, exécutée sur 4 candidats :

```java
public class MeriteCorrige {
    public static void main(String[] args) {
        String[] noms = { "Alami", "Tazi", "Naciri", "Idrissi" };
        String[] specBac = { "sciences mathématiques", "lettres", "sciences expérimentales", "sciences mathématiques" };
        String[] specTs = { "développement informatique", "informatique de gestion", "réseaux informatiques", "électronique" };
        double[] bac = { 15.5, 17, 12.4, 16.2 };
        double[] ts = { 13, 16, 16.5, 15 };
        int nbe = 4;

        // suppression des candidats hors profil
        for (int i = 0; i < nbe; i++) {
            boolean b1 = specBac[i].equals("sciences mathématiques") || specBac[i].equals("sciences expérimentales");
            boolean t2 = specTs[i].indexOf("informatique") != -1;
            if (!b1 || !t2) {
                for (int j = i; j < nbe - 1; j++) {
                    noms[j] = noms[j + 1]; specBac[j] = specBac[j + 1]; specTs[j] = specTs[j + 1];
                    bac[j] = bac[j + 1]; ts[j] = ts[j + 1];
                }
                nbe--; i--;
            }
        }

        // notation : barème bac (1 à 4) + barème TS (2 à 8)
        int[] a = new int[nbe];
        for (int i = 0; i < nbe; i++) a[i] = points(bac[i], 1) + points(ts[i], 2);

        // tri par sélection, ordre décroissant
        for (int i = 0; i < nbe - 1; i++) {
            int m = i;
            for (int j = i + 1; j < nbe; j++) if (a[j] > a[m]) m = j;
            int y = a[i]; a[i] = a[m]; a[m] = y;
            String x = noms[i]; noms[i] = noms[m]; noms[m] = x;
        }
        for (int i = 0; i < nbe; i++) System.out.println((i + 1) + ". " + noms[i] + " : " + a[i] + " points");
    }

    static int points(double note, int coef) {
        int p = 0;
        if (note >= 10 && note < 12) p = 1;
        else if (note >= 12 && note < 14) p = 2;
        else if (note >= 14 && note < 16) p = 3;
        else if (note >= 16) p = 4;
        return p * coef;
    }
}
```

```sortie
1. Naciri : 10 points
2. Alami : 7 points
```

```etapes D'où viennent ces résultats
Tazi :: Bac « lettres » : hors profil, supprimé (malgré 17 au bac).
Idrissi :: TS « électronique » ne contient pas « informatique » : supprimé.
Alami :: Bac 15,5 → 3 points ; TS 13 → 2 × 2 = 4 points. Total **7**.
Naciri :: Bac 12,4 → 2 points ; TS 16,5 → 4 × 2 = 8 points. Total **10** : premier.
```

> [!attention] La correction écrit `equals("sciences experimentales")` sans accent alors que le test sur les maths a un accent : la comparaison avec `equals` est **exacte**, un accent manquant suffit à exclure un candidat. À l'examen, recopie la chaîne exactement comme dans l'énoncé.

## Idée 4 · Le chiffrement du contrôle 2022-2023

« Pour la chaîne FST et un pas de 3, le chiffrement à retourner est CPQ. » Chaque lettre est remplacée par celle qui se trouve **3 rangs avant** dans l'alphabet, en revenant à Z après A (décalage circulaire).

```grille L'alphabet décalé de 3
#cols: A | B | C | D | E | F | … | S | T
X | Y | Z | A | B | *C | … | *P | *Q
```

```java
public class Chiffrement {
    static String chiffrer(String ch, int pas) {
        char[] t = ch.toUpperCase().toCharArray();
        for (int i = 0; i < t.length; i++) {
            if (t[i] >= 'A' && t[i] <= 'Z')
                t[i] = (char) ('A' + (t[i] - 'A' - pas + 26) % 26);
        }
        return new String(t);
    }

    public static void main(String[] args) {
        System.out.println(chiffrer("FST", 3));
        System.out.println(chiffrer("ABC", 3));
        System.out.println(chiffrer("Java", 1));
    }
}
```

```sortie
CPQ
XYZ
IZUZ
```

```etapes Chiffrer la lettre F avec un pas de 3
t[i] - 'A' :: 'F' − 'A' = 5 : F est la 6e lettre, au rang 5 en partant de 0.
- pas + 26 :: 5 − 3 + 26 = 28. On ajoute 26 pour ne jamais tomber en négatif (pour A : 0 − 3 + 26 = 23).
% 26 :: 28 % 26 = 2 : le modulo fait « tourner » l'alphabet.
'A' + 2 :: On obtient **'C'**. Le cast `(char)` est obligatoire, car `'A' + 2` est un `int`.
```

> [!attention] L'énoncé parle de « décalage à droite », mais son exemple (F → C) décale chaque lettre de 3 rangs **vers la gauche** : c'est l'alphabet entier qui est décalé vers la droite dans le tableau. Fie-toi à l'exemple. L'énoncé indique aussi que `toString()` de `Character` convertit un `char[]` en `String` : c'est **faux** ; on écrit `new String(t)` ou `String.valueOf(t)`.

## Idée 5 · Écrire le relevé dans un fichier (2022-2023, dernière question)

```java nontest
void relevNotes(String login, String pwd) throws IOException {
    int cne = rechercherEtud(login, pwd);          // -1 si introuvable
    for (Etudiant e : GEtud) {
        if (e.getCne() == cne && e.valideSemestres()) {
            PrintWriter pw = new PrintWriter(new FileWriter("releve_" + cne + ".txt"));
            pw.println("Relevé de notes - CNE " + cne);
            pw.println(e.toString());
            pw.close();
        }
    }
}
```

> [!retenir] Un mot de passe se compare **après chiffrement** : on chiffre le mot de passe saisi avec le même pas, puis on le compare avec `equals` à celui qui est stocké.

## Examen blanc (1 h 30, sans document)

```exercice Examen blanc · gestion des inscriptions au Master
? **Question 1 (3 pts).** On donne `class Personne { private String nom, prenom, cin; Personne(String n, String p, String c) {…} public String toString() {…} static String clavier() {…} }`. Écris la classe `Postulant` qui hérite de `Personne`, avec une note de licence `moyLicence` (double), une `mention` (String), un constructeur qui initialise nom, prénom et cin, une méthode `lire()` qui saisit la moyenne au clavier, et `toString()`.
indice: super(n, p, c) en première ligne ; Double.parseDouble(clavier()) ; super.toString() + …
= `class Postulant extends Personne {`
`  private double moyLicence;`
`  Postulant(String n, String p, String c) { super(n, p, c); }`
`  void lire() { System.out.println("Moyenne de licence :"); moyLicence = Double.parseDouble(clavier()); }`
`  double getMoy() { return moyLicence; }`
`  public String toString() { return super.toString() + " Moyenne : " + moyLicence; }`
`}`
Barème : extends (0,5), super en première ligne (1), lire avec conversion (1), toString avec super.toString() (0,5).

? **Question 2 (3 pts).** Écris la classe `Master` : `max`, `nb`, `Postulant[] tab`, un constructeur `Master(int max)`, `boolean ajouter(Postulant p)` et `void afficher(Postulant[] t, int d)`.
= `class Master {`
`  private int max, nb; private Postulant[] tab;`
`  Master(int max) { this.max = max; tab = new Postulant[max]; nb = 0; }`
`  boolean ajouter(Postulant p) { if (nb < max) { tab[nb++] = p; return true; } return false; }`
`  void afficher(Postulant[] t, int d) { for (int i = 0; i < d; i++) System.out.println(t[i]); }`
`}`

? **Question 3 (2 pts).** Dans `Master`, écris `int nbAdmissibles(double seuil)` qui renvoie le nombre de postulants dont la moyenne est supérieure ou égale au seuil. Avec des moyennes 12,5 ; 14 ; 11 ; 15,75 et un seuil de 12, que renvoie la méthode ?
reponse: 3
= `int k = 0; for (int i = 0; i < nb; i++) if (tab[i].getMoy() >= seuil) k++; return k;` → 12,5, 14 et 15,75 : **3**.

? **Question 4 (2 pts).** Écris `Postulant[] admissibles(double seuil)` qui renvoie un tableau **de la bonne taille** contenant les admissibles.
indice: Réutilise nbAdmissibles pour connaître la taille.
= `Postulant[] r = new Postulant[nbAdmissibles(seuil)]; int k = 0;`
`for (int i = 0; i < nb; i++) if (tab[i].getMoy() >= seuil) r[k++] = tab[i];`
`return r;`

? **Question 5 (3 pts).** Écris `void classement()` qui trie les postulants par moyenne décroissante (tri par sélection) puis les affiche. Avec les moyennes 12,5 ; 14 ; 11 ; 15,75 (dans cet ordre), combien d'échanges effectifs (où m ≠ i) fait le tri ?
reponse: 2
indice: Fais les passages à la main : i = 0, puis 1, puis 2.
= i = 0 : le max est 15,75 (indice 3), échange → 15,75 ; 14 ; 11 ; 12,5. i = 1 : max 14 déjà en place. i = 2 : max 12,5 (indice 3), échange → 15,75 ; 14 ; 12,5 ; 11. **2** échanges effectifs.

? **Question 6 (2 pts).** Écris `void supprimer(String cin)` qui retire le postulant dont le CIN est donné (on suppose un accesseur `getCIN()` dans Personne).
= `for (int i = 0; i < nb; i++) if (tab[i].getCIN().equals(cin)) {`
`  for (int j = i; j < nb - 1; j++) tab[j] = tab[j + 1];`
`  nb--; tab[nb] = null; break; }`
Points perdus fréquents : `==` au lieu de `equals`, oubli de `nb--`.

? **Question 7 (4 pts, threads).** Simule le dépôt des dossiers : 5 postulants, chacun est un thread qui affiche « Postulant k : étape e » pour e de 1 à 3 en dormant un temps aléatoire, puis s'enregistre dans un tableau d'ordre d'arrivée. Le main affiche les 3 premiers. Quel mot clé protège la méthode d'enregistrement ?
= **`synchronized`** sur une méthode `static` qui écrit dans le tableau partagé et incrémente le compteur. Le main lance les 5 threads (`start`), puis attend les 5 (`join`), puis affiche les cases 0, 1 et 2. Voir la course d'athlètes, chapitre 8, idée 6.

? **Question 8 (1 pt).** Écris le `main` qui crée un Master de capacité 30, ajoute deux postulants saisis au clavier et les affiche.
= `Master m = new Master(30);`
`for (int i = 0; i < 2; i++) { Postulant p = new Postulant(Personne.clavier(), Personne.clavier(), Personne.clavier()); p.lire(); m.ajouter(p); }`
`m.afficher(m.tab, m.nb);` (ou un accesseur `getNb()` si les attributs sont privés).
```

## Flashcards

```cartes
Charpente d'un contrôle de Java ? :: Classe fille de Personne (super, lire, toString) ; classe de gestion (max, nb, tableau, ajouter, afficher) ; méthodes de calcul/filtre/tri ; main de test.
Supprimer la case i d'un tableau géré par nb ? :: Décaler table[j] = table[j+1] pour j de i à nb-2, puis nb-- (et i-- si on continue la boucle).
Erreur du barème de la correction 2019-2020 ? :: Le else final donne 4 points même aux notes < 10 ; il faut else if (note >= 16).
Tri par sélection : où se fait l'échange ? :: Après la boucle j, une fois l'indice du maximum (ou minimum) trouvé.
Chiffrer une majuscule c avec un pas p (décalage vers la gauche) ? :: (char) ('A' + (c - 'A' - p + 26) % 26)
Convertir un char[] t en String ? :: new String(t) ou String.valueOf(t).
Tester « la spécialité contient informatique » ? :: spec.indexOf("informatique") != -1 (ou spec.contains("informatique")).
```

## QCM du chapitre

```qcm
? Dans une classe de gestion, que renvoie `ajouter` quand le tableau est plein ?
- Elle lève toujours une exception
+ `false`
- `true`, mais l'objet n'est pas ajouté
= L'énoncé le précise chaque année : true si l'ajout s'est bien passé, false sinon.

? Que fait le `else b = 4;` de la correction du barème pour un bac obtenu avec 9 ?
- Il donne 0 point
+ Il donne 4 points
- Il provoque une erreur
= Le `else` attrape tout ce qui n'a pas été pris avant, y compris les notes < 10.

? Après avoir décalé les cases pour supprimer un élément, il faut…
+ décrémenter `nb`
- incrémenter `nb`
- remettre `max` à 0
= Il y a un élément de moins. Sans `nb--`, le dernier apparaît en double.

? Pourquoi écrire `max = i;` dans la méthode de tri de la classe `Concours` est-il grave ?
- Parce que `max` est une méthode de `Math`
+ Parce que `max` est l'attribut de capacité : on l'écrase
- Parce que `i` n'est pas déclaré
= Il faut une variable locale (`int m = i;`) pour l'indice du maximum.

? Que renvoie `chiffrer("FST", 3)` selon l'exemple du contrôle 2022-2023 ?
- `IVW`
+ `CPQ`
- `FST`
= Chaque lettre recule de 3 rangs : F → C, S → P, T → Q.

? Quel est le type de `'A' + 2` en Java ?
- `char`
+ `int`
- `String`
= Une opération sur des `char` donne un `int` : il faut caster `(char)`.

? Comment convertir le tableau `char[] t` en chaîne ?
- `t.toString()`
- `Character.toString(t)`
+ `new String(t)`
= `t.toString()` donne une adresse du type `[C@1b6d3586`. On écrit `new String(t)` ou `String.valueOf(t)`.

? Dans l'exemple corrigé, pourquoi Tazi (17 au bac) n'est-il pas classé ?
- Sa note de TS (16) ne rapporte aucun point
+ Sa spécialité de bac (lettres) est hors profil
- Le tableau était plein lors de son ajout
= Le profil exige un bac sciences mathématiques ou expérimentales.

? Quelle méthode vérifie que la spécialité contient le mot « informatique » ?
+ `spec.indexOf("informatique") != -1`
- `spec == "informatique"`
- `spec.equals("informatique")`
= `equals` teste l'égalité **complète** ; « développement informatique » n'est pas égal à « informatique ».

? Le contrôle 2022-2023 demande `List<Compte> GComptes`. Quelle classe instancier ?
- `new List<Compte>()`
+ `new ArrayList<Compte>()`
- `new Compte[]`
= `List` est une interface : on instancie une classe qui l'implémente, `ArrayList`.

? À l'examen, un bloc de 2 points demande « un main pour tester ». Que doit-il contenir au minimum ?
- La déclaration des classes et de leurs attributs, sans objet
+ La création de l'objet de gestion, des ajouts, et un appel à afficher
- Un try/catch autour de chaque ligne pour éviter les erreurs
= Créer, remplir, afficher : c'est ce que vérifie le correcteur.
```
