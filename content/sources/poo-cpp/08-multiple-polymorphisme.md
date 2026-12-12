---
id: multiple-polymorphisme
titre: Héritage multiple, fonctions virtuelles et classes abstraites
seance: Partie III · Héritage multiple et polymorphisme
importance: 5
---

## Avant de commencer

Il faut maîtriser l'héritage simple, en particulier la conversion `pointcol*` → `point*` (chapitre 7).

```exercice Vérifie ton prérequis
? `point *adp = &pc;` où pc est un pointcol, sans mot-clé virtual. Quelle version d'affiche est appelée par `adp->affiche()` ?
= point::affiche : le compilateur choisit d'après le type du pointeur (point*). Ce chapitre montre comment obtenir pointcol::affiche.
```

## Comment aborder ce chapitre

> [!astuce] Pose toujours deux questions : quel est le **type déclaré** (du pointeur ou de la référence) ? quel est le **type réel** de l'objet ? Sans `virtual`, c'est le type déclaré qui décide. Avec `virtual`, c'est le type réel.

> [!piege] Oublier le **destructeur virtuel**. Avec `Graphic *og = new Fenetre; delete og;`, seul ~Graphic est appelé si le destructeur n'est pas virtuel : la partie Fenetre n'est jamais détruite.

À la fin, tu sais écrire une classe à deux bases, éviter la duplication avec l'héritage virtuel, prédire l'effet de virtual, et définir une classe abstraite.

## Idée 1 · Héritage multiple

`class pointcoul : public point, public coul { ... };`. Les constructeurs des bases s'appellent **dans l'ordre de déclaration des bases**, les destructeurs dans l'ordre inverse.

```cpp
#include <iostream>
using namespace std;
class point {
    int x, y;
public:
    point(int abs, int ord) { cout << "++ Constr. point\n"; x = abs; y = ord; }
    ~point() { cout << "-- Destr. point\n"; }
    void affiche() { cout << "Coordonnees : " << x << " " << y << "\n"; }
};
class coul {
    short couleur;
public:
    coul(int cl) { cout << "++ Constr. coul\n"; couleur = cl; }
    ~coul() { cout << "-- Destr. coul\n"; }
    void affiche() { cout << "Couleur : " << couleur << "\n"; }
};
class pointcoul : public point, public coul {
public:
    pointcoul(int abs, int ord, int cl) : point(abs, ord), coul(cl) { cout << "++++ Constr. pointcoul\n"; }
    ~pointcoul() { cout << "---- Destr. pointcoul\n"; }
    void affiche() { point::affiche(); coul::affiche(); }
};
int main() {
    pointcoul p(3, 9, 2);
    p.affiche();
    p.coul::affiche();         // on force la version de coul
    return 0;
}
```

```sortie
++ Constr. point
++ Constr. coul
++++ Constr. pointcoul
Coordonnees : 3 9
Couleur : 2
Couleur : 2
---- Destr. pointcoul
-- Destr. coul
-- Destr. point
```

Les deux bases ont une méthode `affiche` : il faut lever l'ambiguïté avec `point::` ou `coul::`.

## Idée 2 · Le losange et l'héritage virtuel

```html
<svg viewBox="0 0 640 200" style="width:100%;max-width:640px;display:block;margin:10px auto" role="img" aria-label="Losange : B et C héritent de A, D hérite de B et C. Sans virtual, D contient deux copies de A ; avec virtual, une seule">
<g font-family="sans-serif" font-size="14" fill="currentColor" text-anchor="middle">
<rect x="270" y="10" width="100" height="34" rx="6" fill="none" stroke="#D9824F" stroke-width="3"/><text x="320" y="32">A (x, y)</text>
<rect x="150" y="80" width="100" height="34" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="200" y="102">B</text>
<rect x="390" y="80" width="100" height="34" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="440" y="102">C</text>
<rect x="270" y="150" width="100" height="34" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="320" y="172">D</text>
<line x1="200" y1="80" x2="290" y2="44" stroke="currentColor" stroke-width="2"/><line x1="440" y1="80" x2="350" y2="44" stroke="currentColor" stroke-width="2"/>
<line x1="290" y1="150" x2="200" y2="114" stroke="currentColor" stroke-width="2"/><line x1="350" y1="150" x2="440" y2="114" stroke="currentColor" stroke-width="2"/>
<text x="140" y="60" font-size="12" fill="#D9824F">virtual</text><text x="500" y="60" font-size="12" fill="#D9824F">virtual</text>
<text x="560" y="170" font-size="12">un seul A dans D</text>
</g></svg>
```

Sans précaution, D hérite **deux fois** de A (via B et via C) : deux x, deux y, à distinguer par `B::x` et `C::x`. Avec `class B : public virtual A` et `class C : public virtual A`, A n'est incorporée qu'**une fois**.

> [!retenir] Avec une base virtuelle, c'est la classe **la plus dérivée** (D) qui appelle le constructeur de A ; les arguments que B et C transmettraient à A sont ignorés. Sans indication, A doit avoir un constructeur **par défaut**.

```cpp
#include <iostream>
#include <string>
using namespace std;
class Personne {
protected:
    string nom;
public:
    Personne(string n = "?") : nom(n) { cout << "++ Personne " << nom << "\n"; }
    virtual ~Personne() {}
};
class Etudiant : public virtual Personne {
public:
    Etudiant(string n = "?") : Personne(n) { cout << "++ Etudiant\n"; }
};
class Employe : public virtual Personne {
public:
    Employe(string n = "?") : Personne(n) { cout << "++ Employe\n"; }
};
class EmployeEtudiant : public Employe, public Etudiant {
public:
    EmployeEtudiant(string n) : Personne(n), Employe(n), Etudiant(n) { cout << "++ EmployeEtudiant\n"; }
    void qui() { cout << "Je suis " << nom << "\n"; }   // nom non ambigu : un seul Personne
};
int main() {
    EmployeEtudiant ee("Amine");
    ee.qui();
    return 0;
}
```

```sortie
++ Personne Amine
++ Employe
++ Etudiant
++ EmployeEtudiant
Je suis Amine
```

Une seule ligne « ++ Personne » : la base virtuelle n'est construite qu'une fois, et en premier.

> [!attention] Dans l'exemple pointcolmasse des diapos, `<< abs + " " <<` additionne un entier et une chaîne (arithmétique de pointeur) : l'affichage montré « 2 5 10 20 » ne correspond pas à ce code. Il faut `<< abs << " " <<`.

## Idée 3 · Fonctions virtuelles : le polymorphisme

```cpp
#include <iostream>
using namespace std;
class Graphic {
public:
    void print() const { cout << "Graphic::print()\n"; }            // NON virtuelle
    virtual void printV() const { cout << "Graphic::printV()\n"; }  // virtuelle
    virtual ~Graphic() { cout << "fin de Graphic\n"; }
};
class Bouton : public Graphic {
public:
    void print() const { cout << "Bouton::print()\n"; }
    void printV() const { cout << "Bouton::printV()\n"; }
};
class Fenetre : public Graphic {
public:
    void print() const { cout << "Fenetre::print()\n"; }
    void printV() const { cout << "Fenetre::printV()\n"; }
    ~Fenetre() { cout << "fin de Fenetre\n"; }
};
void traitement(const Graphic &og) { og.print(); og.printV(); }
int main() {
    Bouton OK; Fenetre Window;
    traitement(OK);
    traitement(Window);
    Graphic *og = new Fenetre;
    delete og;                  // destructeur virtuel : Fenetre puis Graphic
    cout << "--- fin de main\n";
    return 0;
}
```

```sortie
Graphic::print()
Bouton::printV()
Graphic::print()
Fenetre::printV()
fin de Fenetre
fin de Graphic
--- fin de main
fin de Fenetre
fin de Graphic
fin de Graphic
```

Les trois dernières lignes viennent de la destruction automatique de Window (Fenetre puis Graphic) et de OK (Graphic seul, Bouton n'ayant pas de destructeur propre) à la fin de main.

```etapes Quelle méthode est appelée ?
Appel par objet :: `OK.print()` : le type de OK décide, virtuel ou non.
Appel par pointeur/référence, méthode non virtuelle :: le type **déclaré** décide (liaison statique, à la compilation).
Appel par pointeur/référence, méthode virtuelle :: le type **réel** de l'objet décide (liaison dynamique, à l'exécution).
Redéfinition :: une méthode virtuelle dans la base reste virtuelle dans les dérivées, même sans réécrire virtual.
```

Règles du cours : un **constructeur** ne peut pas être virtuel ; une méthode **statique** non plus ; le statut d'accès d'une méthode virtuelle est celui de la **base**.

> [!attention] Les diapos utilisent `void main()` : ce n'est pas du C++ standard, écris `int main()`. Et le commentaire « fin de Fenêtre fin de Graphic » suppose un destructeur ~Fenetre que la diapo ne montre pas : on l'a ajouté ici.

## Idée 4 · Classes abstraites

Une **fonction virtuelle pure** se déclare `virtual void affiche() = 0;`. Une classe qui en contient au moins une est **abstraite** : on ne peut pas créer d'objet de ce type, seulement des pointeurs ou références. Toute dérivée concrète doit définir les fonctions pures.

```cpp
#include <iostream>
using namespace std;
class Forme {                          // abstraite
public:
    virtual double surface() const = 0;
    virtual ~Forme() {}
};
class Rectangle : public Forme {
    double l, h;
public:
    Rectangle(double a, double b) : l(a), h(b) {}
    double surface() const { return l * h; }
};
class Cercle : public Forme {
    double r;
public:
    Cercle(double a) : r(a) {}
    double surface() const { return 3.14 * r * r; }
};
int main() {
    Forme *t[2] = { new Rectangle(3, 4), new Cercle(1) };   // Forme f; serait refusé
    for (int i = 0; i < 2; i++) cout << "surface : " << t[i]->surface() << "\n";
    for (int i = 0; i < 2; i++) delete t[i];
    return 0;
}
```

```sortie
surface : 12
surface : 3.14
```

> [!retenir] Tableau de pointeurs vers la base + méthode virtuelle = **polymorphisme** : la même boucle traite des objets de classes différentes. C'est l'exercice type du TD4 (Personne, Etudiant, Employe).

## Niveau examen · virtual, ce qu'il change et ce qu'il ne change pas

Le prof aime les traces qui mélangent méthodes **virtuelles et non virtuelles**, appels **par pointeur, par référence et par valeur**. Une règle les résout toutes : **un appel virtuel suit le type réel de l'objet, mais seulement à travers un pointeur ou une référence**.

```cpp
#include <iostream>
using namespace std;
class A {
public:
    A() { cout << "A() "; qui(); }                 // appel virtuel DANS le constructeur
    virtual void qui() const { cout << "[A] "; }
    void nonv() const { cout << "nonv-A "; }
    virtual ~A() {}
};
class B : public A {
public:
    B() { cout << "B() "; qui(); }
    void qui() const override { cout << "[B] "; }
    void nonv() const { cout << "nonv-B "; }
};
void parRef(const A &a)  { a.qui(); }
void parVal(A a)         { a.qui(); }
int main() {
    B b;                   cout << "| ";
    A *p = &b;
    p->qui(); p->nonv();   cout << "| ";
    parRef(b); parVal(b);  cout << endl;
    return 0;
}
```

```sortie
A() [A] B() [B] | [B] nonv-A | [B] [A] 
```

Ligne par ligne :

| Appel | Résultat | Raison |
|---|---|---|
| construction de b | A() [A] B() [B] | pendant le constructeur de A, l'objet n'est encore qu'un A |
| `p->qui()` | [B] | virtuelle, objet réel B |
| `p->nonv()` | nonv-A | non virtuelle : type du pointeur |
| `parRef(b)` | [B] | référence : polymorphisme |
| `parVal(b)` | [A] | copie tronquée : il ne reste qu'un A |

> [!piege] Le constructeur de A qui appelle `qui()` affiche [A], pas [B]. C'est voulu : la partie B n'existe pas encore. Même chose dans un destructeur. C'est la question « pour viser 18+ » préférée des correcteurs.

**2. Classe abstraite et tableau de pointeurs : le cœur des exercices d'héritage.**

```cpp
#include <iostream>
using namespace std;
#include <cmath>
class forme {
public:
    virtual double aire() const = 0;               // virtuelle pure : classe abstraite
    virtual void affiche() const { cout << "aire " << aire() << endl; }
    virtual ~forme() { cout << "~forme "; }
};
class rect : public forme {
    double l, h;
public:
    rect(double a, double b) : l(a), h(b) {}
    double aire() const override { return l * h; }
    ~rect() { cout << "~rect "; }
};
class cercle : public forme {
    double r;
public:
    cercle(double x) : r(x) {}
    double aire() const override { return 3.14 * r * r; }
    void affiche() const override { cout << "cercle, "; forme::affiche(); }
    ~cercle() { cout << "~cercle "; }
};
int main() {
    forme *t[3] = { new rect(2, 3), new cercle(1), new rect(1, 5) };
    double tot = 0;
    for (int i = 0; i < 3; i++) { t[i]->affiche(); tot += t[i]->aire(); }
    cout << "total " << tot << endl;
    for (int i = 0; i < 3; i++) delete t[i];
    cout << endl;
    return 0;
}
```

```sortie
aire 6
cercle, aire 3.14
aire 5
total 14.14
~rect ~forme ~cercle ~forme ~rect ~forme 
```

`forme f;` ne compile pas (« cannot declare variable ‘f’ to be of abstract type ‘forme’ »). Le destructeur virtuel garantit que `delete t[i]` appelle d'abord ~rect ou ~cercle, puis ~forme.

> [!retenir] Dès qu'une classe a une méthode virtuelle et qu'on fait `delete` à travers un pointeur de base, son destructeur **doit** être virtuel. Sans lui, seul ~forme est appelé, et c'est un comportement indéfini (la partie dérivée n'est pas libérée).

**3. Le losange : l'héritage virtuel et qui construit la base commune.**

```cpp
#include <iostream>
using namespace std;
class personne {
public:
    personne(string n) { cout << "P(" << n << ") "; }
};
class etudiant : virtual public personne {
public:
    etudiant(string n) : personne("via etudiant") { cout << "Et "; }
};
class employe : virtual public personne {
public:
    employe(string n) : personne("via employe") { cout << "Em "; }
};
class etudEmp : public etudiant, public employe {
public:
    etudEmp(string n) : personne(n), etudiant(n), employe(n) { cout << "EE "; }
};
int main() { etudEmp x("Ali"); cout << endl; return 0; }
```

```sortie
P(Ali) Et Em EE 
```

Avec l'héritage **virtuel**, la base commune existe **une seule fois** et c'est la classe la plus dérivée (etudEmp) qui l'initialise : les appels `personne("via …")` d'etudiant et d'employe sont ignorés. Sans `virtual`, il y a deux sous-objets personne :

```cpp
#include <iostream>
using namespace std;
class personne {
public:
    personne(string n) { cout << "P(" << n << ") "; }
};
class etudiant : public personne {
public:
    etudiant(string n) : personne("via etudiant") { cout << "Et "; }
};
class employe : public personne {
public:
    employe(string n) : personne("via employe") { cout << "Em "; }
};
class etudEmp : public etudiant, public employe {
public:
    etudEmp(string n) : etudiant(n), employe(n) { cout << "EE "; }
};
int main() { etudEmp x("Ali"); cout << endl; return 0; }
```

```sortie
P(via etudiant) Et P(via employe) Em EE 
```

et l'accès à un membre de personne depuis un etudEmp devient ambigu (il faut écrire `x.etudiant::nom`).

**4. Pour viser 18+ : les arguments par défaut ne sont pas virtuels.**

```cpp
#include <iostream>
using namespace std;
class A { public: virtual void f(int n = 1) const { cout << "A" << n << " "; } virtual ~A() {} };
class B : public A { public: void f(int n = 2) const override { cout << "B" << n << " "; } };
int main() {
    B b; A *p = &b;
    p->f(); b.f();
    cout << endl;
    return 0;
}
```

```sortie
B1 B2 
```

`p->f()` exécute bien B::f (virtuelle) mais avec la valeur par défaut **de A**, choisie à la compilation d'après le type du pointeur.

```exercice Combien de personne ?
? Dans le losange etudEmp, combien de fois le constructeur de personne est-il appelé quand l'héritage est virtuel ?
reponse: 1
= Avec virtual : **une** fois, par etudEmp. Sans virtual : **deux** fois, une par etudiant et une par employe.
```

## Ce qui tombe à l'examen

> [!prof] Dans les sujets à hiérarchie (2017-2018, 2018-2019, 2020-2021, 2021-2022), on range des objets dérivés dans un **tableau de pointeurs vers la base** et on les affiche dans une boucle. Sans `virtual`, c'est l'affichage de la base qui s'exécute : le correcteur le vérifie toujours.

> [!retenir] Trois mots-clés, trois effets :
> - `virtual` sur une méthode → la version du **type réel** de l'objet est appelée via un pointeur ou une référence de base ;
> - `= 0` → méthode virtuelle **pure**, la classe devient **abstraite** et ne peut pas être instanciée ;
> - destructeur `virtual` dans la base → `delete` sur un pointeur de base détruit tout l'objet.

> [!astuce] Losange (D hérite de B et C, qui héritent tous deux de A) : sans `virtual`, D contient **deux** copies de A et `d.v` est ambigu. Avec `class B : virtual public A`, il n'en reste qu'une, et c'est D qui appelle le constructeur de A.

> [!piege] Croire qu'un tableau `Employe t[10]` peut contenir des Responsable : il ne garde que la partie Employe (découpage). Il faut `Employe* t[10]` (ou `Employe**`).

## S'exercer

```exercice Exercices du TD4
? {multiple-polymorphisme} (TD4, ex. 4.1) Donne la déclaration des quatre classes : Personne (nom, prenom, `virtual afficher()`), Etudiant et Employe (héritage virtuel, numeroApogee / numeroSomme), EmployeEtudiant.
= `class Personne { protected: string nom, prenom; public: Personne(string n="", string p=""); virtual ~Personne(); virtual void afficher() const; };`
`class Etudiant : virtual public Personne { protected: int numeroApogee; public: Etudiant(string n="", string p="", int a=0) : Personne(n,p), numeroApogee(a) {} void afficher() const; };` (Employe idem avec numeroSomme.)
`class EmployeEtudiant : public Employe, public Etudiant { public: EmployeEtudiant(string n, string p, int s, int a) : Personne(n,p), Employe(n,p,s), Etudiant(n,p,a) {} void afficher() const; };`
Dans main : `Personne *tab[3] = { new Etudiant(...), new Employe(...), new EmployeEtudiant(...) };` puis `tab[i]->afficher();` et `delete tab[i];`.

? {multiple-polymorphisme} Pourquoi faut-il `: Personne(n,p)` dans le constructeur de EmployeEtudiant ?
= Personne est une base virtuelle : c'est la classe la plus dérivée qui la construit. Sans cela, le constructeur par défaut de Personne serait appelé et nom/prénom resteraient vides.

? {multiple-polymorphisme} `class X { virtual void affiche() = 0; };` puis `X a;` dans main. Que se passe-t-il ?
= Erreur de compilation : X est abstraite (fonction virtuelle pure), on ne peut pas l'instancier. On peut seulement déclarer `X *p;` ou `X &r = ...;` vers une dérivée concrète.
```

## Flashcards

```cartes
Syntaxe de l'héritage multiple :: `class pointcoul : public point, public coul { ... };`
Ordre des constructeurs en héritage multiple :: Ordre de déclaration des bases, puis la classe dérivée.
Problème du losange :: D hérite deux fois de A via B et C : membres de A en double.
Solution au losange :: `class B : public virtual A` et `class C : public virtual A`.
Qui construit une base virtuelle ? :: La classe la plus dérivée.
Effet de virtual :: L'appel via pointeur/référence choisit la méthode du type réel de l'objet.
Pourquoi un destructeur virtuel ? :: Pour que `delete` sur un pointeur de base appelle aussi le destructeur de la dérivée.
Fonction virtuelle pure :: `virtual void f() = 0;` ; rend la classe abstraite.
Peut-on déclarer un constructeur virtuel ? :: Non (ni une méthode statique).
```

## QCM du chapitre

```qcm
? Pour `class D : public B, public C`, quel constructeur s'exécute en premier ?
+ Celui de B
- Celui de C
- Celui de D
= Les bases sont construites dans l'ordre de déclaration.

? Sans héritage virtuel, dans le losange A → B, C → D, combien de copies de A contient D ?
- 1
+ 2
- 0
= Une via B, une via C.

? Où écrit-on virtual pour éviter la duplication de A ?
- Dans la déclaration de D
+ Dans les déclarations de B et de C
- Dans la classe A
= `class B : public virtual A` et `class C : public virtual A`.

? Sans virtual, `Graphic &og = OK; og.print();` (OK est un Bouton) appelle :
+ Graphic::print
- Bouton::print
- Une erreur
= Liaison statique : type déclaré.

? Avec `virtual void print() const` dans Graphic, le même appel donne :
- Graphic::print
+ Bouton::print
- Graphic::print puis Bouton::print
= Liaison dynamique : type réel.

? `Graphic *og = new Fenetre; delete og;` sans destructeur virtuel :
- Appelle ~Fenetre puis ~Graphic
+ N'appelle que ~Graphic
- Ne compile pas
= Il faut un destructeur virtuel dans la base.

? Lequel ne peut pas être virtuel ?
+ Un constructeur
- Un destructeur
- Une méthode const
= Le cours le précise ; une méthode statique non plus.

? Une classe est abstraite si :
- Elle n'a que des méthodes virtuelles
+ Elle contient au moins une fonction virtuelle pure
- Elle n'a pas de constructeur
= Une seule `= 0` suffit.

? Avec `class X { public: virtual void f() = 0; };`, laquelle est correcte ?
- `X a;`
+ `X *p;`
- `X t[3];`
= On ne peut pas instancier X, mais on peut déclarer des pointeurs.

? Une méthode déclarée virtual dans la base et redéfinie sans le mot virtual dans la dérivée :
+ Reste virtuelle
- Devient non virtuelle
- Provoque une erreur
= Le caractère virtuel se transmet.

? Dans le constructeur de A, l'appel virtuel `qui()` pendant la construction d'un B affiche :
+ [A]
- [B]
- Rien : erreur à l'exécution
- [A] puis [B]
= Pendant le constructeur de A, l'objet n'est encore qu'un A.

? `A *p = &b;` (b est un B). `qui` est virtuelle, `nonv` ne l'est pas. Que donnent `p->qui(); p->nonv();` ?
- `[A] nonv-A`
+ `[B] nonv-A`
- `[B] nonv-B`
- `[A] nonv-B`
= Virtuelle : type réel ; non virtuelle : type du pointeur.

? `void parVal(A a) { a.qui(); }` appelée avec un B affiche :
- [B]
- Erreur de compilation
+ [A]
- [A] puis [B]
= Le passage par valeur copie seulement la partie A : l'objet n'est plus un B.

? Tableau de formes {rect(2,3), cercle(1), rect(1,5)} avec aire virtuelle (cercle : 3.14 r²) : quelle est la ligne « total » ?
- `total 11`
- `total 6`
- `total 0`
+ `total 14.14`
= 6 + 3.14 + 5 = 14.14 : chaque appel aire() suit le type réel de l'objet.

? `forme f;` quand forme a `virtual double aire() const = 0;` :
+ Ne compile pas
- Crée une forme d'aire 0
- Compile mais plante à l'appel de aire
- Compile si forme a un constructeur
= On ne peut pas instancier une classe abstraite ; seulement des pointeurs ou références.

? Sans destructeur virtuel dans forme, `delete t[i]` sur un rect :
- Appelle ~rect puis ~forme
+ N'appelle que ~forme
- N'appelle que ~rect
- Ne compile pas
= Liaison statique : seul ~forme est appelé, et c'est un comportement indéfini.

? Dans le losange avec héritage **virtuel**, qui appelle le constructeur de personne ?
- etudiant, car il est cité en premier
- employe, car il est cité en dernier
+ La classe la plus dérivée, etudEmp
- etudiant et employe, chacun une fois
= La base virtuelle est construite une seule fois, par la classe finale.

? Sans `virtual` dans le losange, que donne l'accès à un membre `nom` de personne depuis un etudEmp ?
- Le nom de la partie etudiant
- Le nom de la partie employe
- Le nom de la première personne construite
+ Une erreur : accès ambigu
= Il y a deux sous-objets personne ; il faut préciser x.etudiant::nom.

? A::f(int n = 1) et B::f(int n = 2) virtuelles affichent leur classe et n. `A *p = &b; p->f(); b.f();` affiche…
+ `B1 B2`
- `B2 B2`
- `A1 B2`
- `B1 B1`
= La méthode est choisie à l'exécution, la valeur par défaut à la compilation (type du pointeur).

? Que garantit le mot-clé `override` ?
- La méthode devient virtuelle pure
+ Qu'elle redéfinit bien une virtuelle de la base
- La méthode ne peut plus être redéfinie
- La méthode masque toutes les surdéfinitions
= Une faute de signature (const oublié, int au lieu de double) devient une erreur au lieu d'une nouvelle méthode.
```

## Pour viser 18+

```exercice Liaison dynamique et losange
? Graphic* g = new Bouton; print() est redéfinie dans Bouton mais n'est pas virtual dans Graphic. Quelle classe affiche g->print() ?
reponse: Graphic
= **Graphic** : sans virtual, le choix se fait sur le type du pointeur, à la compilation.
? Même situation avec virtual void print() const dans Graphic. Quelle classe s'affiche ?
reponse: Bouton
= **Bouton** : avec virtual, le choix se fait à l'exécution, sur le type réel de l'objet.
? struct A { int v; }; struct B : A {}; struct C : A {}; struct D : B, C {}; Combien de membres v contient un objet D ?
reponse: 2
= **2** : un par chemin (D::B::A::v et D::C::A::v). Avec `virtual A` dans B et C, il n'y en aurait plus qu'un.
? Peut-on écrire `Forme f;` si Forme a une méthode virtual double aire() const = 0 ? (oui ou non)
reponse: non
= **Non** : une classe qui a une méthode virtuelle pure est abstraite. On peut en revanche déclarer `Forme* p = new Cercle(2);`.
```
