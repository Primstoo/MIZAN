---
id: examen-blanc-2
titre: Examen blanc n°2 (format FSABM, 1 h 30)
seance: Révision · Examen blanc
importance: 4
---

## Avant de commencer

Cet examen reprend les quatre types d'exercices qui tombent presque chaque année dans les sujets de 2016 à 2023 : une trace de constructeurs, une classe à pointeur complète, une hiérarchie avec un tableau de pointeurs, et une question sur les patrons et les exceptions. Il est noté sur 20, sans documents, en 1 h 30.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Cite les trois situations qui appellent le constructeur de recopie.</summary><p>L'initialisation d'un objet par un autre (<code>X b = a;</code>), le passage par valeur à une fonction, et le retour par valeur (que le compilateur peut supprimer pour un temporaire). Tu en auras besoin dès l'exercice 1.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Commence par l'exercice 1 (trace) pendant que tu es frais : c'est là qu'une seule étourderie coûte le plus. Écris chaque appel sur une ligne à part, avec le numéro de l'objet, puis recopie la sortie au propre.

> [!piege] Dans une classe à pointeur, écrire le constructeur et le destructeur puis oublier la recopie ou `operator=`. Le correcteur compte les cinq éléments (constructeurs, recopie, destructeur, operator=, affichage const) : chacun manquant coûte des points, même si main « marche ».

À la fin, tu sais traiter un sujet complet en temps limité, et tu sais où tu perds des points.

## Le sujet

> [!prof] Gestion du temps conseillée : exercice 1 en 15 minutes, exercice 2 en 25 minutes, exercice 3 en 30 minutes, exercice 4 en 15 minutes, 5 minutes de relecture.

**Exercice 1 · Trace (4 points).** Quels résultats fournit ce programme ? Justifie chaque appel.

```cpp
#include <iostream>
using namespace std;
class X {
    static int nb;
    int id;
public:
    X() : id(++nb) { cout << "C" << id << " "; }
    X(const X &x) : id(++nb) { cout << "R" << x.id << ">" << id << " "; }
    X &operator=(const X &x) { cout << "=" << x.id << ">" << id << " "; return *this; }
    ~X() { cout << "D" << id << " "; }
};
int X::nb = 0;
X f(X a) { cout << "f "; return a; }
int main() {
    X x, y;          cout << "| ";
    y = f(x);        cout << "| ";
    X z = y;         cout << "| ";
    return 0;
}
```

**Exercice 2 · Classe Chaine (6 points).** Écris une classe `Chaine` qui gère une chaîne de caractères allouée dynamiquement (`char *s` et sa longueur `n`) :

1. un constructeur `Chaine(const char *c = "")` (1 pt) ;
2. le constructeur de recopie, le destructeur et `operator=` (2 pts) ;
3. `int longueur() const` et `char &operator[](int)` (0,5 pt) ;
4. `operator+` (concaténation) utilisable comme `"FS" + Chaine("ABM")` (1,5 pt) ;
5. `operator==` et l'affichage par `<<` (1 pt).

**Exercice 3 · Hiérarchie d'employés (6 points).**

1. Écris une classe abstraite `Employe` (nom, `salaire()` virtuelle pure, `affiche()` virtuelle, destructeur virtuel) (1,5 pt).
2. Écris `Permanent` (salaire fixe) et `Vacataire` (heures × taux, affiche « (vacataire) » devant) (1,5 pt).
3. Écris `Service`, qui gère un tableau dynamique d'au plus `max` pointeurs `Employe*` : `ajouter` (refuse si plein), `enlever(i)` avec décalage, `masseSalariale`, `affiche`, et un destructeur qui libère tout (3 pts).

**Exercice 4 · Patron et exceptions (4 points).** Écris un patron `Pile<T, N>` (tableau de N éléments de type T) avec `empiler`, `depiler` et `vide`. Empiler sur une pile pleine lance `overflow_error`, dépiler une pile vide lance `underflow_error`. Donne ensuite l'affichage du programme de test du corrigé.

## Corrigé

### Exercice 1

```cpp
#include <iostream>
using namespace std;
class X {
    static int nb;
    int id;
public:
    X() : id(++nb) { cout << "C" << id << " "; }
    X(const X &x) : id(++nb) { cout << "R" << x.id << ">" << id << " "; }
    X &operator=(const X &x) { cout << "=" << x.id << ">" << id << " "; return *this; }
    ~X() { cout << "D" << id << " "; }
};
int X::nb = 0;
X f(X a) { cout << "f "; return a; }
int main() {
    X x, y;          cout << "| ";
    y = f(x);        cout << "| ";
    X z = y;         cout << "| ";
    return 0;
}
```

```sortie
C1 C2 | R1>3 f R3>4 =4>2 D4 D3 | R2>5 | D5 D2 D1 
```

> [!attention] La norme laisse au compilateur le choix du moment où meurt le paramètre a : à la sortie de f, ou à la fin de l'instruction qui a appelé f. g++ choisit la fin de l'instruction (d'où « D4 D3 ») ; Visual C++ le détruit à la sortie de f (« D3 » juste après « R3>4 »). Sur ta copie, les deux ordres sont acceptés si tu les justifies.

| Instruction | Affichage | Explication |
|---|---|---|
| `X x, y;` | C1 C2 | deux constructions |
| entrée dans f | R1>3 | x est passé **par valeur** : copie n°3 |
| `return a;` | f R3>4 | on retourne un paramètre : recopie dans le résultat n°4 |
| `y = …` | =4>2 | y existe : operator= |
| fin de l'instruction | D4 D3 | le temporaire résultat meurt, puis le paramètre a |
| `X z = y;` | R2>5 | initialisation : recopie |
| fin de main | D5 D2 D1 | ordre inverse : z, y, x |

```exercice Exercice 1 · auto-correction
? Combien de fois le constructeur de recopie est-il appelé dans ce programme ?
reponse: 3
= R1>3 (passage par valeur), R3>4 (retour d'un paramètre), R2>5 (X z = y). Barème : 1 pt par bloc de la trace juste (création, appel de f, affectation, fin), dont 0,5 pt pour la justification.
```

### Exercice 2

```cpp
#include <iostream>
using namespace std;
#include <cstring>
class Chaine {
    char *s;
    int n;
public:
    Chaine(const char *c = "") : n(strlen(c)) { s = new char[n + 1]; strcpy(s, c); }
    Chaine(const Chaine &x) : n(x.n) { s = new char[n + 1]; strcpy(s, x.s); }
    ~Chaine() { delete[] s; }
    Chaine &operator=(const Chaine &x) {
        if (this != &x) {
            delete[] s;
            n = x.n;
            s = new char[n + 1];
            strcpy(s, x.s);
        }
        return *this;
    }
    int longueur() const { return n; }
    friend Chaine operator+(const Chaine &a, const Chaine &b) {
        char *t = new char[a.n + b.n + 1];
        strcpy(t, a.s); strcat(t, b.s);
        Chaine r(t);
        delete[] t;
        return r;
    }
    bool operator==(const Chaine &x) const { return strcmp(s, x.s) == 0; }
    char &operator[](int i) { return s[i]; }
    friend ostream &operator<<(ostream &os, const Chaine &c) { return os << c.s; }
};
int main() {
    Chaine a("Beni"), b(" Mellal"), c;
    c = a + b;
    Chaine d = c;
    d[0] = 'b';
    cout << c << " | " << d << " | " << c.longueur() << endl;
    cout << (a + b == c) << (c == d) << endl;
    c = c;
    Chaine e = "FS" + Chaine("ABM");      // "FS" converti en Chaine
    cout << e << endl;
    return 0;
}
```

```sortie
Beni Mellal | beni Mellal | 11
10
FSABM
```

> [!retenir] Les points du barème : le +1 pour le caractère nul dans chaque `new char[n + 1]`, le test `this != &x` et le `return *this` dans operator=, `delete[]` (pas `delete`), et `const` sur `longueur`, `operator==` et le paramètre de `<<`.

```exercice Exercice 2 · auto-correction
? Que vaut c.longueur() après `c = a + b;` avec a("Beni") et b(" Mellal") ?
reponse: 11
= « Beni » (4) + « Mellal » avec son espace (7) = 11 caractères. Modifier d[0] ne touche pas c : la recopie est profonde, donc c == d vaut 0.
```

### Exercice 3

```cpp
#include <iostream>
using namespace std;
class Employe {
protected:
    string nom;
public:
    Employe(string n) : nom(n) {}
    virtual double salaire() const = 0;
    virtual void affiche() const { cout << nom << " : " << salaire() << " DH" << endl; }
    virtual ~Employe() {}
};
class Permanent : public Employe {
    double fixe;
public:
    Permanent(string n, double f) : Employe(n), fixe(f) {}
    double salaire() const override { return fixe; }
};
class Vacataire : public Employe {
    int heures; double taux;
public:
    Vacataire(string n, int h, double t) : Employe(n), heures(h), taux(t) {}
    double salaire() const override { return heures * taux; }
    void affiche() const override { cout << "(vacataire) "; Employe::affiche(); }
};
class Service {
    Employe **t;          // tableau de pointeurs
    int nb, max;
public:
    Service(int m = 10) : t(new Employe*[m]), nb(0), max(m) {}
    Service(const Service &) = delete;              // pas de copie pour cet exercice
    Service &operator=(const Service &) = delete;
    ~Service() { for (int i = 0; i < nb; i++) delete t[i]; delete[] t; }
    bool ajouter(Employe *e) { if (nb == max) return false; t[nb++] = e; return true; }
    bool enlever(int i) {                           // décalage vers la gauche
        if (i < 0 || i >= nb) return false;
        delete t[i];
        for (int k = i; k < nb - 1; k++) t[k] = t[k + 1];
        nb--;
        return true;
    }
    double masseSalariale() const { double s = 0; for (int i = 0; i < nb; i++) s += t[i]->salaire(); return s; }
    void affiche() const { for (int i = 0; i < nb; i++) t[i]->affiche(); }
};
int main() {
    Service s(3);
    s.ajouter(new Permanent("Amina", 9000));
    s.ajouter(new Vacataire("Yassine", 40, 150));
    s.ajouter(new Permanent("Karim", 7500));
    cout << s.ajouter(new Permanent("Nora", 8000)) << endl;   // service plein
    s.affiche();
    cout << "Masse : " << s.masseSalariale() << endl;
    s.enlever(0);
    s.affiche();
    return 0;
}
```

```sortie
0
Amina : 9000 DH
(vacataire) Yassine : 6000 DH
Karim : 7500 DH
Masse : 22500
(vacataire) Yassine : 6000 DH
Karim : 7500 DH
```

```etapes Écrire enlever(i) sans fuite ni trou
Vérifier l'indice :: 0 ≤ i < nb, sinon false.
Libérer l'objet :: delete t[i] (destructeur virtuel).
Décaler :: t[k] = t[k + 1] pour k de i à nb − 2.
Mettre à jour :: nb--.
```

> [!piege] Écrire `delete[] t;` seul dans le destructeur de Service : le tableau de pointeurs est libéré, mais pas les employés. Il faut d'abord `delete t[i]` pour chaque i. Et sans destructeur virtuel dans Employe, ces delete ne libéreraient que la partie Employe.

```exercice Exercice 3 · auto-correction
? Quelle est la masse salariale avant `enlever(0)` (Amina 9000, Yassine 40 h à 150, Karim 7500) ?
reponse: 22500
= 9000 + 40 × 150 + 7500 = 22500. Nora n'est pas ajoutée (service plein, ajouter renvoie 0).
```

### Exercice 4

```cpp
#include <iostream>
using namespace std;
#include <stdexcept>
template <class T, int N> class Pile {
    T t[N];
    int sommet = 0;
public:
    void empiler(const T &x) {
        if (sommet == N) throw overflow_error("pile pleine");
        t[sommet++] = x;
    }
    T depiler() {
        if (sommet == 0) throw underflow_error("pile vide");
        return t[--sommet];
    }
    bool vide() const { return sommet == 0; }
};
int main() {
    Pile<int, 2> p;
    try {
        p.empiler(4); p.empiler(9);
        cout << p.depiler() << " ";
        p.empiler(1); p.empiler(7);
        cout << "jamais ";
    }
    catch (const overflow_error &e) { cout << "[" << e.what() << "] "; }
    try {
        while (true) cout << p.depiler() << " ";
    }
    catch (const exception &e) { cout << "[" << e.what() << "]"; }
    cout << endl;
    Pile<string, 3> q;
    q.empiler("C"); q.empiler("++");
    string r = q.depiler(); r = q.depiler() + r;
    cout << r << " " << q.vide() << endl;
    return 0;
}
```

```sortie
9 [pile pleine] 1 4 [pile vide]
C++ 1
```

Premier bloc : on empile 4 et 9, on dépile 9 (affiché), on empile 1 : la pile contient 4 et 1. Empiler 7 dépasse N = 2 : overflow_error, « jamais » n'est pas affiché. Second bloc : la boucle dépile 1 puis 4 (dernier entré, premier sorti), puis la pile vide lance underflow_error, attrapée par `catch (const exception &)` car underflow_error dérive de runtime_error, qui dérive de exception. Pour la pile de chaînes : r = "++", puis r = "C" + "++".

```exercice Exercice 4 · auto-correction
? Combien d'éléments la boucle `while (true)` affiche-t-elle avant l'exception ?
reponse: 2
= 1 et 4. Barème : 1,5 pt pour le patron (template, T t[N], sommet), 1,5 pt pour les deux throw, 1 pt pour la trace.
```

## Barème et auto-évaluation

| Exercice | Points | Ce qui rapporte |
|---|---|---|
| 1 · Trace | 4 | ordre exact, recopies du passage et du retour, operator= distingué de la recopie |
| 2 · Chaine | 6 | recopie profonde, operator= en cinq lignes, + ami, const partout |
| 3 · Employés | 6 | virtuelle pure, destructeur virtuel, constructeurs dérivés avec Employe(n), décalage dans enlever |
| 4 · Pile | 4 | syntaxe du patron, throw au bon endroit, ordre des catch |

> [!astuce] Si tu as moins de 12 : reprends le chapitre de la partie où tu as perdu le plus (4 pour la trace et la recopie, 5 pour operator=, 8 pour le polymorphisme, 9 pour les patrons). Au-dessus de 16, refais l'examen blanc n°1 en 1 h 15.

## Ce qui tombe à l'examen

> [!prof] Les quatre exercices de cet examen blanc reproduisent les types les plus fréquents des sujets 2016-2023 : la classe à pointeur (presque chaque année), la hiérarchie avec tableau de pointeurs (Commande, Departement, Personnel), la trace et les opérateurs.

## Flashcards

```cartes
Retourner un paramètre par valeur :: Appelle la recopie : seule la copie d'un temporaire est supprimée de façon garantie.
Les cinq lignes d'operator= :: Test this != &x, delete[] ancien, new, copie, return *this.
Destructeur d'une classe qui gère des Employe* :: delete t[i] pour chaque i, puis delete[] t.
Pourquoi operator+ ami dans Chaine :: Pour accepter "FS" + Chaine("ABM") : conversion à gauche.
Patron avec paramètre expression :: template <class T, int N> class Pile { T t[N]; … };
```

## QCM du chapitre

```qcm
? `X z = y;` (y existe déjà) appelle :
+ Le constructeur de recopie
- operator=
- Le constructeur par défaut puis operator=
- Aucun constructeur
= Un = dans une déclaration est une initialisation.

? `X f(X a) { return a; }` : pourquoi la recopie du retour n'est-elle pas supprimée, contrairement à `return X();` ?
- Parce que a est const
+ a est un paramètre, pas un temporaire
- Parce que X a un destructeur
- Elle est toujours supprimée en C++17
= La copie d'un paramètre retourné ne peut pas être supprimée ; seul un temporaire (prvalue) l'est de façon garantie.

? Classe Chaine : pourquoi `"FS" + Chaine("ABM")` compile-t-il ?
- Parce que const char* a un opérateur +
- Parce que operator+ est membre
+ operator+ est amie et Chaine(const char*) convertit "FS"
- Il ne compile pas
= Une fonction amie accepte une conversion sur l'opérande gauche.

? Dans operator+ de Chaine, pourquoi faire `delete[] t;` avant `return r;` ?
- Pour vider r
- Parce que r pointe sur t
- C'est une erreur : r serait invalide
+ r a sa propre copie : t ne sert plus et fuirait sinon
= Le constructeur Chaine(const char*) a recopié t dans une zone neuve.

? Service plein (max 3) : que renvoie `ajouter(new Permanent("Nora", 8000))` et que devient l'objet Nora ?
+ false ; Nora n'est jamais libéré
- true, Nora remplace le dernier
- false, et Service le libère
- Une exception est lancée par ajouter
= ajouter refuse sans delete : l'appelant devrait libérer, ou ajouter devrait le faire.

? Pourquoi le destructeur d'Employe est-il virtuel ?
- Pour pouvoir instancier Employe
+ Pour détruire aussi la partie dérivée
- Pour que salaire soit virtuelle
- Parce qu'Employe est abstraite
= La destruction à travers un pointeur de base exige un destructeur virtuel.

? Pile<int, 2> : après empiler 4, 9, dépiler, empiler 1, que fait `empiler(7)` ?
- Écrase le sommet
- Ne fait rien
+ Lance overflow_error
- Agrandit la pile
= La pile contient déjà 4 et 1 : sommet == N.

? Dans la boucle `while (true) cout << p.depiler() << " ";`, qu'est-ce qui l'arrête ?
- Le test vide()
- Le break implicite de while(true)
- Rien : boucle infinie
+ L'exception underflow_error
= underflow_error dérive de runtime_error, qui dérive de exception.

```
