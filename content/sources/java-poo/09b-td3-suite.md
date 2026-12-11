---
id: td3-suite
titre: TD 3 corrigé (suite) · UtilTab et inscriptions au congrès
seance: TD 3 (exercices 3 et 4)
importance: 4
---

## Avant de commencer

Il te faut les méthodes `static` (chapitre 8) et les tableaux d'objets (chapitre précédent) : l'exercice 3 n'utilise que des méthodes statiques, l'exercice 4 un tableau de participants.

```exercice Vérifie ton prérequis
? Pour appeler une méthode statique `genere` de la classe UtilTab, faut-il créer un objet UtilTab ?
= Non. On écrit `UtilTab.genere(5)`. Une méthode statique appartient à la classe, pas à un objet. C'est tout le principe d'une « classe utilitaire » comme `Math`.
```

## Comment aborder ce chapitre

> [!astuce] **Traduis l'énoncé en attributs avant d'écrire une ligne de code.** Pour le congrès : « s'inscrire au déjeuner et/ou au dîner » = deux `boolean` ; « 2 ou 3 étoiles ou pas d'hôtel » = un `int` (0, 2 ou 3) ; « venir avec son conjoint » = un `boolean`. Le calcul du montant découle de ces quatre champs.

> [!piege] Doubler aussi l'hôtel quand le participant vient avec son conjoint. L'énoncé dit que la réservation d'hôtel est **identique** (une chambre) ; seuls les **repas** comptent deux fois.

À la fin, tu sais écrire une classe utilitaire à méthodes statiques qui crée et renvoie des tableaux, et une petite application avec une classe métier (Participant) et une classe qui gère un tableau de ces objets (TabPart).

> [!attention] Le corrigé distribué pour le TD 3 est marqué « incomplet » et s'arrête aux exercices 1 et 2 (corrigés au chapitre « TD 2 et TD 3 corrigés »). Les corrigés des exercices 3 et 4 ci-dessous sont **rédigés par nous**, puis compilés et exécutés. D'autres choix de modélisation sont possibles et justes.

## Idée 1 · Exercice 3 : une classe utilitaire UtilTab

Énoncé en bref : `genere(n)` renvoie le tableau des n premiers nombres impairs ; `somme(a, b)` renvoie la somme de deux vecteurs de même taille ; une méthode d'affichage aide à tester.

```grille somme de deux vecteurs (case par case)
#cols: 0 1 2 3
#rows: a b a+b
1 3 5 7
2 2 2 2
*3 *5 *7 *9
```

```java
class UtilTab {
    public static int[] genere(int n) {
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = 2 * i + 1;   // 1, 3, 5, 7...
        return t;
    }
    public static int[] somme(int[] a, int[] b) {
        int[] s = new int[a.length];
        for (int i = 0; i < a.length; i++) s[i] = a[i] + b[i];
        return s;
    }
    public static void affiche(int[] t) {
        for (int v : t) System.out.print(v + " ");
        System.out.println();
    }
}
```

```java
int[] a = UtilTab.genere(4);
int[] b = { 2, 2, 2, 2 };
UtilTab.affiche(a);
UtilTab.affiche(UtilTab.somme(a, b));
UtilTab.affiche(UtilTab.genere(7));
```

```sortie
1 3 5 7 
3 5 7 9 
1 3 5 7 9 11 13 
```

```etapes Pourquoi 2i + 1 ?
Observer :: i = 0, 1, 2, 3 doit donner 1, 3, 5, 7.
Chercher le pas :: on ajoute 2 à chaque fois, donc la formule est 2 × i + quelque chose.
Caler le départ :: pour i = 0 on veut 1, donc 2 × 0 + 1. Formule : 2i + 1.
```

> [!piege] Une méthode peut **renvoyer** un tableau : le type de retour s'écrit `int[]`. On crée le nouveau tableau **dans** la méthode avec `new`, sinon on modifierait celui de l'appelant.

> [!prof] L'énoncé parle d'une méthode d'affichage « d'un tableau de réels » alors que les vecteurs sont d'entiers. On a écrit `affiche(int[] t)`. Pour des réels, il suffit d'une surcharge `affiche(double[] t)` avec le même corps : c'est un bon exemple de surcharge à citer.

## Idée 2 · Exercice 4 : modéliser un participant

Tarifs de l'énoncé : déjeuner 15 €, dîner 35 €, hôtel 2 étoiles 75 €, 3 étoiles 100 €. Avec conjoint : repas comptés deux fois, hôtel identique.

```html
<svg viewBox="0 0 460 150" style="width:100%;max-width:540px;display:block;margin:10px auto" role="img" aria-label="Diagramme : TabPart contient un tableau de Participant (multiplicité 0..*). Participant a nom, prenom, dejeuner, diner, hotel et conjoint.">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="10" y="20" width="150" height="80" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="85" y="38" text-anchor="middle" font-weight="700">TabPart</text><line x1="10" y1="44" x2="160" y2="44" stroke="currentColor"/>
<text x="18" y="60">- t : Participant[]</text><text x="18" y="76" fill="#D9824F">+ nb2Etoiles()</text><text x="18" y="92" fill="#D9824F">+ nbDejeuners()</text>
<line x1="160" y1="60" x2="268" y2="60" stroke="currentColor" stroke-width="1.6"/>
<polygon points="160,60 172,54 184,60 172,66" fill="currentColor"/>
<text x="250" y="54" text-anchor="end">0..*</text>
<rect x="270" y="8" width="180" height="132" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
<text x="360" y="26" text-anchor="middle" font-weight="700">Participant</text><line x1="270" y1="32" x2="450" y2="32" stroke="currentColor"/>
<text x="278" y="48">- nom, prenom : String</text><text x="278" y="64">- dejeuner, diner : boolean</text><text x="278" y="80">- hotel : int (0, 2 ou 3)</text><text x="278" y="96">- conjoint : boolean</text>
<text x="278" y="116" fill="#D9824F">+ montant() : double</text>
</g>
</svg>
```

```java
class Participant {
    private String nom, prenom;
    private boolean dejeuner, diner, conjoint;
    private int hotel;                       // 0 = pas d'hôtel, 2 ou 3 étoiles

    public Participant(String nom, String prenom, boolean dejeuner, boolean diner, int hotel, boolean conjoint) {
        this.nom = nom; this.prenom = prenom;
        this.dejeuner = dejeuner; this.diner = diner;
        this.hotel = hotel; this.conjoint = conjoint;
    }
    public String getNom() { return nom; }
    public String getPrenom() { return prenom; }
    public int getHotel() { return hotel; }
    public boolean prendDejeuner() { return dejeuner; }
    public boolean aConjoint() { return conjoint; }

    public double montant() {
        int personnes = conjoint ? 2 : 1;
        double repas = (dejeuner ? 15 : 0) + (diner ? 35 : 0);
        double chambre = hotel == 2 ? 75 : (hotel == 3 ? 100 : 0);
        return repas * personnes + chambre;   // l'hôtel n'est pas doublé
    }
}
```

## Idée 3 · Exercice 4 : la classe TabPart

`TabPart` contient le tableau et répond aux trois questions de l'énoncé.

```java
class TabPart {
    private Participant[] t;
    public TabPart(Participant[] t) { this.t = t; }

    public void nb2Etoiles() {
        for (Participant p : t)
            if (p.getHotel() == 2) System.out.println(p.getNom() + " " + p.getPrenom());
    }
    public int nbDejeuners() {
        int n = 0;
        for (Participant p : t)
            if (p.prendDejeuner()) n += p.aConjoint() ? 2 : 1;
        return n;
    }
    public static double montant(Participant p) { return p.montant(); }
}
```

```java
Participant[] inscrits = {
    new Participant("Alaoui", "Salma", true, true, 3, false),
    new Participant("Bennani", "Youssef", true, false, 2, true),
    new Participant("Chraibi", "Imane", false, true, 0, true),
    new Participant("Doukkali", "Omar", true, true, 2, false) };
TabPart congres = new TabPart(inscrits);
congres.nb2Etoiles();
System.out.println("Déjeuners à prévoir : " + congres.nbDejeuners());
for (Participant p : inscrits)
    System.out.println(p.getNom() + " : " + TabPart.montant(p) + " euros");
```

```sortie
Bennani Youssef
Doukkali Omar
Déjeuners à prévoir : 4
Alaoui : 150.0 euros
Bennani : 105.0 euros
Chraibi : 70.0 euros
Doukkali : 125.0 euros
```

```etapes Vérifier Bennani à la main (déjeuner seul, 2 étoiles, avec conjoint)
Repas d'une personne :: déjeuner seulement = 15 €.
Avec conjoint :: 15 × 2 = 30 €.
Hôtel :: 2 étoiles = 75 €, pas doublé.
Total :: 30 + 75 = 105 €.
```

> [!retenir] Le nombre de déjeuners compte des **personnes**, pas des inscriptions : Bennani avec son conjoint compte pour 2. 1 (Alaoui) + 2 (Bennani) + 1 (Doukkali) = 4.

> [!prof] L'énoncé demande « une méthode Montant qui calcule, pour un Participant donné en argument, le montant ». On a donc une méthode `montant(Participant p)` dans TabPart, qui délègue à `p.montant()`. Écrire le calcul directement dans TabPart serait juste aussi, mais le ranger dans Participant respecte l'encapsulation : c'est lui qui connaît ses choix.

## Ce qui tombe à l'examen

**Probable :** une classe utilitaire à méthodes `static` (comme `UtilTab`) et une classe qui gère un tableau d'objets (comme `TabPart`) : ajouter, chercher, afficher, compter.

```etapes Une classe qui gère un tableau d'objets
Deux attributs :: le tableau (`Participant[] tab`) et le nombre de cases remplies (`int nb`). Le compteur est la clé de tout l'exercice.
Constructeur :: `tab = new Participant[max]; nb = 0;`
Ajouter :: vérifier `nb < tab.length`, puis `tab[nb] = p; nb++;`
Parcourir :: `for (int i = 0; i < nb; i++)`, jusqu'à `nb` et **pas** jusqu'à `tab.length` : les cases au-delà sont `null`.
Chercher :: comparer les chaînes avec `equals`, renvoyer l'objet trouvé ou `null`.
```

> [!astuce] **Le piège qui fait planter 1 copie sur 2 :** boucler jusqu'à `tab.length` au lieu de `nb`. Les cases vides sont `null`, et le premier `tab[i].getNom()` sur une case vide lève une `NullPointerException`. Retiens : « je parcours ce que j'ai **rempli**, pas ce que j'ai **réservé** ».

> [!retenir] Une méthode utilitaire (`genere`, `somme`, `affiche`) est `static` et reçoit le tableau en paramètre. Une méthode qui travaille sur **le** tableau d'un objet (`ajouter`, `chercher` dans `TabPart`) n'est pas `static`.

## S'exercer

```exercice TD 3, exercices 3 et 4
? Que renvoie `UtilTab.genere(5)` ?
= Le tableau {1, 3, 5, 7, 9}.

? Que renvoie `UtilTab.somme(new int[]{1, 2}, new int[]{10, 20})` ?
= Le tableau {11, 22}.

? Écris la surcharge `affiche(double[] t)` demandée pour un tableau de réels.
= `public static void affiche(double[] t) { for (double v : t) System.out.print(v + " "); System.out.println(); }`

? Un participant prend le déjeuner et le dîner, un hôtel 3 étoiles, et vient avec son conjoint. Montant en euros ?
reponse: 200
indice: Repas doublés, hôtel non.
= Repas : (15 + 35) × 2 = 100. Hôtel : 100. Total **200 €**.

? Un participant seul, dîner uniquement, sans hôtel. Montant ?
reponse: 35
= Seulement le dîner : 35 €.

? Que faudrait-il ajouter à `somme` pour respecter « deux vecteurs de même taille » ?
= Un test au début : `if (a.length != b.length) { System.out.println("Tailles différentes"); return null; }` (ou lever une exception, vu plus tard).
```

## Flashcards

```cartes
Classe utilitaire :: Classe dont toutes les méthodes sont statiques (comme Math) : on l'appelle sans créer d'objet.
Type de retour d'une méthode qui renvoie un tableau d'entiers :: int[]
n-ième nombre impair (i à partir de 0) :: 2i + 1.
Somme de deux vecteurs :: Nouveau tableau s de même taille, s[i] = a[i] + b[i].
Congrès : ce qui est doublé avec conjoint :: Les repas seulement. L'hôtel est identique.
Tarifs du congrès :: Déjeuner 15 €, dîner 35 €, hôtel 2 étoiles 75 €, 3 étoiles 100 €.
Rôle de TabPart :: Contenir le tableau de Participant et répondre aux questions sur l'ensemble des inscrits.
```

## QCM du chapitre

```qcm
? Pour appeler `genere` de UtilTab, on écrit :
+ `UtilTab.genere(4)`
- `new UtilTab().genere(4)` obligatoirement
- `genere.UtilTab(4)`
= Méthode statique : appel par le nom de la classe.

? `UtilTab.genere(3)` renvoie :
- {0, 1, 2}
+ {1, 3, 5}
- {2, 4, 6}
= Les 3 premiers impairs.

? Le type de retour d'une méthode qui renvoie un tableau d'entiers :
- int
+ int[]
- Array
= `public static int[] genere(int n)`.

? Dans `somme(a, b)`, la taille du tableau résultat est :
+ a.length
- a.length + b.length
- 2 × a.length
= Somme case par case.

? Quel type convient le mieux pour « déjeuner : oui ou non » ?
- int
+ boolean
- String
= Deux valeurs possibles.

? Avec conjoint, l'hôtel compte :
+ une fois
- deux fois
- zéro fois
= La réservation est identique.

? Déjeuner seul, hôtel 2 étoiles, avec conjoint. Montant ?
- 90 €
+ 105 €
- 180 €
= 15 × 2 + 75.

? Déjeuner + dîner, 3 étoiles, seul. Montant ?
+ 150 €
- 100 €
- 200 €
= 15 + 35 + 100.

? Inscrits : A (déjeuner, seul), B (déjeuner, avec conjoint), C (dîner seul). Déjeuners à prévoir ?
- 2
+ 3
- 4
= 1 + 2 = 3 ; C ne prend pas le déjeuner.

? Pourquoi placer le calcul du montant dans Participant ?
- C'est obligatoire en Java
+ Il connaît ses propres choix : encapsulation
- Pour pouvoir le rendre statique
= TabPart lui délègue le calcul.
```

## Pour viser 18+

```exercice Pour viser 18+
? `UtilTab.genere(n)` renvoie un tableau de n cases où la case i vaut 2i + 1. Que vaut la dernière case de `genere(4)` ?
reponse: 7
= Le tableau est `[1, 3, 5, 7]` : la dernière case (indice 3) vaut 2 × 3 + 1 = **7**.
? Que renvoie `UtilTab.somme(UtilTab.genere(4))` ?
reponse: 16
= 1 + 3 + 5 + 7 = **16**. Astuce : la somme des n premiers nombres impairs vaut toujours n², ici 4² = 16. C'est un excellent moyen de vérifier ton code.
? Un `TabPart` créé avec une capacité de 10 contient 3 participants. Combien de tours doit faire la boucle d'affichage ?
reponse: 3
= **3** : on parcourt jusqu'à `nb` (3), pas jusqu'à `tab.length` (10). Les 7 autres cases sont `null`.
```
