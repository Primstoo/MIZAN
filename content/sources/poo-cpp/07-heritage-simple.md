---
id: heritage-simple
titre: Héritage simple · dérivation, redéfinition, protected, constructeurs
seance: Partie III · Héritage
importance: 5
---

## Avant de commencer

Il faut savoir écrire une classe avec constructeur et liste d'initialisation (chapitres 3 et 4).

```exercice Vérifie ton prérequis
? Comment le constructeur de `cercle` transmet-il (abs, ord) à son objet membre `centre` ?
= Dans la liste d'initialisation : `cercle(int abs, int ord, int r) : centre(abs, ord) { rayon = r; }`. L'héritage utilise exactement la même syntaxe, avec le nom de la classe de base.
```

## Comment aborder ce chapitre

> [!astuce] L'héritage traduit « **est un** » : un point coloré **est un** point. La classe dérivée reçoit tout ce qu'a la base et y ajoute ses propres membres. Un objet membre traduit plutôt « **a un** » : un cercle **a un** centre.

> [!piege] Croire que la classe dérivée voit les membres **privés** de sa base. Non : ils existent dans l'objet, mais seules les méthodes de la base y accèdent. Pour les ouvrir aux dérivées, il faut `protected`.

À la fin, tu sais dériver une classe, redéfinir une méthode en appelant celle de la base, transmettre des arguments au constructeur de base et lire le tableau des modes de dérivation.

## Idée 1 · Dériver et redéfinir

```html
<svg viewBox="0 0 640 190" style="width:100%;max-width:640px;display:block;margin:10px auto" role="img" aria-label="pointcol hérite de point : il garde x, y, deplace et affiche, et ajoute couleur et colore">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="220" y="10" width="200" height="70" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="320" y="30" text-anchor="middle" font-weight="700">point</text>
<text x="235" y="52">x, y</text><text x="235" y="70">initialise, deplace, affiche</text>
<line x1="320" y1="115" x2="320" y2="80" stroke="currentColor" stroke-width="2"/>
<polygon points="320,80 312,95 328,95" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="220" y="115" width="200" height="70" rx="6" fill="none" stroke="#D9824F" stroke-width="2"/>
<text x="320" y="135" text-anchor="middle" font-weight="700">pointcol : public point</text>
<text x="235" y="157" fill="#D9824F">+ couleur</text><text x="235" y="175" fill="#D9824F">+ colore ; affiche redéfinie</text>
<text x="440" y="100">« est un »</text>
</g></svg>
```

```cpp
#include <iostream>
using namespace std;
class point {
    int x, y;
public:
    void initialise(int abs, int ord) { x = abs; y = ord; }
    void deplace(int dx, int dy) { x += dx; y += dy; }
    void affiche() { cout << "Je suis en " << x << " " << y << "\n"; }
};
class pointcol : public point {
    short couleur;
public:
    void colore(short cl) { couleur = cl; }
    void affiche() {                       // redéfinition
        point::affiche();                  // appel de la version de la base
        cout << "  et ma couleur est : " << couleur << "\n";
    }
    void initialise(int abs, int ord, short cl) { point::initialise(abs, ord); couleur = cl; }
};
int main() {
    pointcol p;
    p.initialise(10, 20, 5);
    p.affiche();
    p.point::affiche();        // on force la version de point
    p.deplace(2, 4);
    p.colore(2);
    p.affiche();
    return 0;
}
```

```sortie
Je suis en 10 20
  et ma couleur est : 5
Je suis en 10 20
Je suis en 12 24
  et ma couleur est : 2
```

> [!retenir] **Surdéfinition** (overloading) : même nom, signatures **différentes**, dans la même portée. **Redéfinition** (overriding) : même signature, dans une classe **dérivée**, pour remplacer la méthode de la base. `classe::methode()` permet d'appeler la version de la base.

Si une dérivée redéfinit un **membre donnée** (`float a` dans B, `int a` dans A), `p.a` désigne celui de B et `p.A::a` celui de A.

## Idée 2 · Constructeurs et destructeurs dans une hiérarchie

```etapes Ordre d'appel
Construction :: d'abord le constructeur de la **base**, puis celui de la **dérivée**.
Arguments :: `pointcol(int abs, int ord, char cl) : point(abs, ord) { ... }` ; sans liste, c'est le constructeur par défaut de la base qui est appelé (il doit exister).
Destruction :: ordre inverse : la **dérivée**, puis la **base**.
Non hérités :: constructeurs, destructeur et opérateur = de la base ne sont pas hérités.
```

```cpp
#include <iostream>
using namespace std;
class point {
protected:
    int x, y;                  // visibles dans les dérivées
public:
    point(int abs = 0, int ord = 0) : x(abs), y(ord) { cout << "++ point " << x << " " << y << "\n"; }
    ~point() { cout << "-- point\n"; }
};
class pointcol : public point {
    int coul;
public:
    pointcol(int abs = 0, int ord = 0, int cl = 1) : point(abs, ord) { coul = cl; cout << "++ pointcol " << coul << "\n"; }
    ~pointcol() { cout << "-- pointcol\n"; }
    void affiche() { cout << "Je suis en " << x << " " << y << " couleur " << coul << "\n"; }  // x, y protected
};
int main() {
    pointcol a(2, 3, 4);
    a.affiche();
    return 0;
}
```

```sortie
++ point 2 3
++ pointcol 4
Je suis en 2 3 couleur 4
-- pointcol
-- point
```

> [!attention] Dans l'exemple de recopie des diapos, la couleur est un `char` et s'affiche avec `cout << coul` : on obtient le **caractère** de code 4, pas le chiffre 4. Il faut `int(coul)`, comme le fait d'ailleurs le constructeur usuel de la même diapo.

## Idée 3 · Modes de dérivation

```grille Statut d'un membre hérité
#cols: Dans la base | dérivation public | dérivation protected | dérivation private
public | public | *protected | *private
protected | protected | protected | *private
private | ~inaccessible | ~inaccessible | ~inaccessible
```

- **public** (le cas courant) : l'utilisateur de pointcol peut encore appeler `p.affiche()` de point.
- **private** : `p.deplace(...)` est refusé, même écrit `p.point::deplace(...)`.
- **protected** : intermédiaire ; les membres publics de la base deviennent protégés pour les dérivations suivantes.

## Idée 4 · Conversions entre base et dérivée

```flux Ce qui est permis
pointcol -> point (a = b : on garde la partie point)
pointcol* -> point* (adp = adpc)
```

L'inverse (`b = a;`, `adpc = adp;`) est refusé : un point n'a pas de couleur.

> [!piege] Avec `point *adp = &pc;` (pc est un pointcol), `adp->affiche()` appelle **point::affiche()**. Le choix est fait à la compilation d'après le type du **pointeur** (typage statique). Pour obtenir pointcol::affiche, il faudra une fonction **virtuelle** (chapitre 8).

Recopie et affectation : si la dérivée **ne définit pas** son constructeur de recopie (ou son =), la version par défaut appelle celle de la base pour la partie héritée. Si elle **en définit un**, c'est à elle de traiter la partie base : `pointcol(const pointcol &p) : point(p) {...}`.

## Niveau examen · construire, recopier, affecter une classe dérivée

L'héritage pèse environ un tiers des points dans les sujets (Personne / Employé, Individu / Étudiant, point / pointcol). Le correcteur regarde surtout **la liste d'initialisation du constructeur dérivé**, la **recopie** et l'**affectation**.

**1. Ordre de construction : base, membres, corps.** Destruction dans l'ordre exactement inverse.

```cpp
#include <iostream>
using namespace std;
class membre { public: membre() { cout << "M "; } ~membre() { cout << "~M "; } };
class base {
public:
    base(int v) { cout << "B" << v << " "; }
    ~base() { cout << "~B "; }
};
class derivee : public base {
    membre m;
public:
    derivee(int v) : base(v * 10) { cout << "D" << v << " "; }
    ~derivee() { cout << "~D "; }
};
int main() { derivee d(2); cout << "| "; return 0; }
```

```sortie
B20 M D2 | ~D ~M ~B 
```

```etapes Ordre de construction d'un objet dérivé
Classe de base :: son constructeur, appelé par la liste : base(v * 10).
Membres de la dérivée :: dans l'ordre de déclaration (ici m).
Corps du constructeur dérivé :: D2.
À la destruction :: ~D, puis ~M, puis ~B.
```

**2. La recopie d'une classe dérivée : ne pas oublier la base.** Si le constructeur de recopie dérivé ne cite pas la base, c'est le constructeur **par défaut** de la base qui est appelé : les coordonnées sont perdues.

```cpp
#include <iostream>
using namespace std;
class point {
protected:
    int x, y;
public:
    point(int a = 0, int b = 0) : x(a), y(b) {}
    point(const point &p) : x(p.x), y(p.y) {}
};
class pointcol : public point {
    int coul;
public:
    pointcol(int a, int b, int c) : point(a, b), coul(c) {}
    pointcol(const pointcol &p) : coul(p.coul) {}          // OUBLI de : point(p)
    void affiche() const { cout << "(" << x << "," << y << ") couleur " << coul << endl; }
};
int main() {
    pointcol a(3, 4, 7);
    pointcol b = a;
    b.affiche();
    return 0;
}
```

```sortie
(0,0) couleur 7
```

La correction tient en deux mots : `: point(p)`. Une référence à un pointcol se convertit en référence à un point, donc on passe p directement.

```cpp
#include <iostream>
using namespace std;
class point {
protected:
    int x, y;
public:
    point(int a = 0, int b = 0) : x(a), y(b) {}
    point(const point &p) : x(p.x), y(p.y) {}
};
class pointcol : public point {
    int coul;
public:
    pointcol(int a, int b, int c) : point(a, b), coul(c) {}
    pointcol(const pointcol &p) : point(p), coul(p.coul) {}  // point(p) : p est aussi un point
    void affiche() const { cout << "(" << x << "," << y << ") couleur " << coul << endl; }
};
int main() {
    pointcol a(3, 4, 7);
    pointcol b = a;
    b.affiche();
    return 0;
}
```

```sortie
(3,4) couleur 7
```

> [!retenir] Si tu n'écris **pas** de constructeur de recopie dans la dérivée, celui par défaut fait bien la chose : il recopie la base puis chaque membre. Le piège n'existe que si tu en écris un — ce qui est obligatoire dès que la dérivée a un pointeur.

**3. Affectation : appeler celle de la base.** Même logique pour operator= : `personne::operator=(e);` puis les membres propres.

```cpp
#include <iostream>
using namespace std;
class personne {
protected:
    string nom;
public:
    personne(string n = "") : nom(n) {}
    personne &operator=(const personne &p) { nom = p.nom; return *this; }
};
class etudiant : public personne {
    double moy;
public:
    etudiant(string n = "", double m = 0) : personne(n), moy(m) {}
    etudiant &operator=(const etudiant &e) {
        if (this != &e) {
            personne::operator=(e);   // la partie personne
            moy = e.moy;              // puis la partie propre
        }
        return *this;
    }
    void affiche() const { cout << nom << " " << moy << endl; }
};
int main() {
    etudiant a("Sara", 15.5), b;
    b = a;
    b.affiche();
    return 0;
}
```

```sortie
Sara 15.5
```

**4. Redéfinir masque toutes les surdéfinitions.** Une méthode f de la dérivée cache **toutes** les f de la base, même avec d'autres paramètres.

```cpp
#include <iostream>
using namespace std;
class base {
public:
    void f(int n)    { cout << "base::f(int) "; }
    void f(double x) { cout << "base::f(double) "; }
};
class derivee : public base {
public:
    void f(int n) { cout << "derivee::f(int " << n << ") "; }   // masque LES DEUX f de base
};
int main() {
    derivee d;
    d.f(2.5);          // 2.5 converti en int !
    d.base::f(2.5);    // on force la version de base
    cout << endl;
    return 0;
}
```

```sortie
derivee::f(int 2) base::f(double) 
```

> [!piege] Croire que `d.f(2.5)` appellera `base::f(double)`. La recherche s'arrête dans la première classe qui contient un f ; 2.5 est alors converti en 2. Pour garder les versions de la base, on ajoute `using base::f;` dans la dérivée.

**5. Modes de dérivation : la règle du « minimum ».** L'accès dans la dérivée est le plus restrictif entre l'accès dans la base et le mode de dérivation ; les membres private de la base restent inaccessibles dans tous les cas.

| Dans la base | dérivation public | protected | private |
|---|---|---|---|
| public | public | protected | private |
| protected | protected | protected | private |
| private | inaccessible | inaccessible | inaccessible |

Avec `class B : protected A`, `b.pu = 1;` dans main ne compile pas (« pu is inaccessible within this context »).

```exercice Constructeur d'une dérivée
? personne(string nom, int age) existe. Écris le constructeur `employe(string nom, int age, double salaire)` de `class employe : public personne`, puis le constructeur de recopie si employe contient en plus `char *service`.
= `employe(string n, int a, double s) : personne(n, a), salaire(s) {{}}`. Recopie : `employe(const employe &e) : personne(e), salaire(e.salaire) {{ service = new char[strlen(e.service) + 1]; strcpy(service, e.service); }}`. Les deux points notés : l'appel `personne(e)` et la nouvelle zone pour service.
```

## Ce qui tombe à l'examen

> [!prof] L'héritage est dans la moitié des sujets : Personne et Employé (2018-2019), Personnel et Patron (2017-2018), Employe, Responsable et Commercial (2020-2021), Individu, Etudiant et Enseignant (2021-2022). Toujours le même schéma : constructeur dérivé, redéfinition de l'affichage, attributs protected.

> [!retenir] Ordre des appels : constructeur de la **base** d'abord, puis celui de la dérivée ; destructeurs dans l'ordre **inverse**. Le constructeur dérivé appelle celui de la base dans sa liste d'initialisation : `Etudiant(...) : Individu(n, p, m), promo(pr) {}`.

> [!astuce] Pour réutiliser l'affichage de la base dans la redéfinition, écris `Individu::Affiche();` puis ajoute les attributs propres. Moins de code, et le correcteur voit que tu maîtrises la portée.

> [!piege] Dans le constructeur de recopie d'une dérivée, oublier `: Personne(e)` : la partie base est construite par le constructeur **par défaut**, et le nom de l'employé copié est perdu (sujet 2018-2019).

## S'exercer

```exercice Exercices du TD3
? {heritage-simple} (TD3, ex. 1) À partir de `class point { float x, y; public: point(float abs=0.0, float ord=0.0); void affiche(); void deplace(float, float); };`, écris pointcol avec un membre `int cl`, `affiche` redéfinie, `colore(int)` et un constructeur (non en ligne).
= `class pointcol : public point { int cl; public: pointcol(float = 0.0, float = 0.0, int = 0); void affiche(); void colore(int c) { cl = c; } };` puis hors classe : `pointcol::pointcol(float a, float o, int c) : point(a, o) { cl = c; }` et `void pointcol::affiche() { point::affiche(); cout << " couleur : " << cl << "\n"; }`.

? {heritage-simple} Avec `class B : private A`, l'utilisateur peut-il appeler une méthode publique de A sur un objet B ?
reponse: non
= Non : en dérivation privée, les membres publics de A deviennent privés dans B.

? {heritage-simple} Écris l'operator= de pointcol qui affecte aussi la partie point, en réutilisant l'operator= de point.
= `pointcol & operator=(const pointcol &b) { point::operator=(b); coul = b.coul; return *this; }`. Le cours obtient le même effet avec deux pointeurs : `point *ad1 = this, *ad2 = (point*)&b; *ad1 = *ad2;`.
```

## Flashcards

```cartes
Syntaxe de dérivation publique :: `class pointcol : public point { ... };`
Surdéfinition vs redéfinition :: Surdéfinition : signatures différentes. Redéfinition : même signature dans une classe dérivée.
Appeler la méthode de la base depuis la redéfinition :: `point::affiche();`
protected :: Inaccessible à l'utilisateur, accessible aux classes dérivées.
Ordre des constructeurs :: Base puis dérivée. Destructeurs : dérivée puis base.
Passer des arguments au constructeur de base :: `pointcol(int a, int o, char c) : point(a, o) { ... }`
Ce qui n'est pas hérité :: Constructeurs, destructeur, opérateur =.
`point *adp = &pc; adp->affiche();` sans virtual :: Appelle point::affiche (typage statique).
```

## QCM du chapitre

```qcm
? Quelle relation traduit l'héritage public ?
+ « est un »
- « a un »
- « utilise un »
= Un pointcol est un point.

? Une méthode de pointcol peut-elle lire x si x est private dans point ?
- Oui, toujours
+ Non
- Oui si la dérivation est publique
= Il faut que x soit protected (ou public).

? Ordre d'exécution pour `pointcol a(2,3,4);` ?
+ Constructeur de point, puis de pointcol
- Constructeur de pointcol, puis de point
- Seulement le constructeur de pointcol
= La base est construite d'abord.

? Ordre de destruction de a ?
- point puis pointcol
+ pointcol puis point
- Seulement point
= Inverse de la construction.

? Redéfinir une méthode signifie :
- Lui donner une autre signature dans la même classe
+ La réécrire avec la même signature dans une classe dérivée
- La déclarer static
= Avec une autre signature, ce serait une surdéfinition.

? En dérivation publique, un membre protected de la base devient :
- public
+ protected
- private
= Le statut est conservé.

? En dérivation privée, un membre public de la base devient :
- public
- protected
+ private
= Il n'est plus accessible à l'utilisateur de la dérivée.

? Avec `point a; pointcol b;`, quelle affectation est légale ?
+ `a = b;`
- `b = a;`
- `b = (pointcol) a;` sans constructeur adapté
= Conversion dérivée → base seulement.

? `point *adp = &pc;` (pc est un pointcol), sans virtual, `adp->affiche()` appelle :
+ point::affiche
- pointcol::affiche
- Une erreur de compilation
= Le choix suit le type du pointeur.

? Qu'est-ce qui est hérité par la classe dérivée ?
- Le constructeur de la classe de base
- L'opérateur = de la classe de base
+ Les fonctions membres ordinaires
= Constructeurs, destructeur et = ne sont pas hérités.

? `derivee(int v) : base(v * 10)` avec un membre `membre m;`. Qu'affiche `derivee d(2);` (constructions seulement) ?
+ `B20 M D2`
- `M B20 D2`
- `D2 B20 M`
- `B2 M D2`
= Base d'abord, puis les membres, puis le corps du constructeur dérivé.

? Dans quel ordre l'objet `derivee d(2)` est-il détruit ?
- `~B ~M ~D`
+ `~D ~M ~B`
- `~M ~D ~B`
- `~D ~B ~M`
= Exactement l'inverse de la construction.

? Recopie de pointcol écrite `pointcol(const pointcol &p) : coul(p.coul) {}` (sans `point(p)`). Qu'affiche `b.affiche()` après `pointcol b = a;` avec a(3, 4, 7) ?
- `(3,4) couleur 7`
- `Erreur de compilation`
+ `(0,0) couleur 7`
- `(3,4) couleur 0`
= Sans point(p), c'est le constructeur par défaut de point qui est appelé.

? Comment appeler la recopie de la base dans `pointcol(const pointcol &p)` ?
- `: point(p.x, p.y)` uniquement
- `point::point(p);` dans le corps
- C'est automatique
+ `: point(p)`
= p est aussi un point : la conversion pointcol& → point& est implicite.

? `base` a `f(int)` et `f(double)` ; `derivee` redéfinit seulement `f(int)`. Qu'affiche `d.f(2.5);` ?
+ `derivee::f(int 2)`
- `base::f(double)`
- `Erreur : appel ambigu`
- `derivee::f(int 2.5)`
= La f de derivee masque toutes les f de base ; 2.5 est converti en int.

? Quelle ligne, dans la dérivée, rend à nouveau visibles les f de la base ?
- `virtual void f(double);`
+ `using base::f;`
- `friend class base;`
- `base::f;` dans le constructeur
= La déclaration using réintroduit les surdéfinitions de la base dans la portée de la dérivée.

? operator= de etudiant appelle `personne::operator=(e);` puis copie moy. Qu'affiche `b = a; b.affiche();` avec a("Sara", 15.5) ?
- ` 15.5`
- `Sara 0`
+ `Sara 15.5`
- ` 0`
= Les deux parties (nom hérité, moyenne propre) sont copiées.

? `class B : protected A` et pu est public dans A. Dans main, `b.pu = 1;` :
- Compile
- Compile avec un avertissement
- Compile si pu est static
+ Ne compile pas
= pu devient protected dans B : inaccessible depuis l'extérieur.

? Un membre **private** de la base, dans une dérivée publique :
+ Existe dans l'objet mais n'est pas accessible
- N'existe pas dans l'objet
- Devient protected
- Est accessible en lecture seule
= Il occupe de la place mais seules les méthodes de la base y accèdent.

? Pourquoi déclarer x et y `protected` plutôt que `private` dans point ?
- Pour que main puisse les lire
+ Pour que pointcol y accède
- Pour que la recopie fonctionne
- Pour les rendre constants
= protected : accessible aux dérivées, caché au reste du programme.
```

## Pour viser 18+

```exercice Ordre de construction
? pointcol hérite de point, et chaque constructeur affiche son nom. Dans `pointcol c;`, quel constructeur s'affiche en premier (point ou pointcol) ?
reponse: point
= **point** : la partie base est construite avant la partie dérivée. À la destruction, ~pointcol passe avant ~point.
? point compte ses objets dans un static ctr (+1 par constructeur). On déclare pointcol t[3]; Combien de fois le constructeur de point est-il appelé ?
reponse: 3
= **3** : chaque pointcol du tableau construit d'abord sa partie point.
```
