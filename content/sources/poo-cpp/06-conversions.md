---
id: conversions
titre: Conversions de type définies par l'utilisateur
seance: Partie II · Les conversions de type
importance: 3
---

## Avant de commencer

Tu dois savoir surdéfinir un opérateur (chapitre 5) et connaître les conversions implicites du C (int → double…).

```exercice Vérifie ton prérequis
? Avec `int n; double z = 3.85; n = z;`, que vaut n ?
reponse: 3
= L'affectation convertit le double en int en tronquant : n vaut 3.
```

## Comment aborder ce chapitre

> [!astuce] Deux sens, deux outils. **Classe → type de base** : un opérateur de cast `operator int()`. **Type de base → classe** : un constructeur à un argument. Pour classe → classe, l'un ou l'autre.

> [!piege] Oublier que ces conversions sont **implicites** : `a = 12;` crée en douce un `point(12)`. Pratique, mais source de surprises. Le mot-clé `explicit` les interdit.

À la fin, tu sais écrire un opérateur de cast, prévoir quand un constructeur sert de conversion, et bloquer cette conversion avec explicit.

## Idée 1 · L'opérateur de cast : classe → type de base

```flux Deux sens de conversion
point -> operator int() -> int
int -> constructeur point(int) -> point
```

L'opérateur de cast est une **fonction membre**, sans argument, **sans type de retour écrit** (le type est dans le nom).

```cpp
#include <iostream>
using namespace std;
class point {
    int x, y;
public:
    point(int abs = 0, int ord = 0) { x = abs; y = ord; }
    operator int() { cout << "== appel int() pour " << x << " " << y << "\n"; return x; }
};
int main() {
    point a(3, 4), b(5, 7);
    int n1 = int(a);          // appel explicite
    cout << "n1 = " << n1 << "\n";
    int n2 = b;               // appel implicite
    cout << "n2 = " << n2 << "\n";
    int n3 = a + b;           // les deux points convertis en int, puis addition
    cout << "n3 = " << n3 << "\n";
    double z = a + 3.85;      // conversion en chaîne : point -> int -> double
    cout << "z = " << z << "\n";
    return 0;
}
```

```sortie
== appel int() pour 3 4
n1 = 3
== appel int() pour 5 7
n2 = 5
== appel int() pour 3 4
== appel int() pour 5 7
n3 = 8
== appel int() pour 3 4
z = 6.85
```

## Idée 2 · Le constructeur comme conversion : type de base → classe

Tout constructeur appelable avec **un seul argument** définit une conversion. Avec `point(int abs = 0, int ord = 0)` :

- `a = point(12);` : conversion explicite (objet temporaire, puis affectation) ;
- `a = 12;` : même chose, implicitement ;
- `fct(4);` avec `void fct(point)` : 4 devient `point(4, 0)`.

```cpp
#include <iostream>
using namespace std;
class point {
    int x, y;
public:
    point(int abs = 0, int ord = 0) { x = abs; y = ord; cout << "++ construction point " << x << " " << y << "\n"; }
};
void fct(point p) { cout << "** appel fct\n"; }
int main() {
    point a(3, 4);
    a = point(12);     // explicite
    a = 12;            // implicite
    fct(4);            // implicite
    return 0;
}
```

```sortie
++ construction point 3 4
++ construction point 12 0
++ construction point 12 0
++ construction point 4 0
** appel fct
```

```cpp nontest
class point {
    int x, y;
public:
    explicit point(int);            // plus de conversion implicite
};
point a(0), b(1);
a = 12;               // refusé
a = point(3);         // accepté : conversion explicite
```

> [!retenir] `explicit` devant un constructeur interdit les conversions implicites (simples ou en chaîne), mais laisse la conversion explicite `point(3)`.

> [!attention] Les diapos écrivent `friend operator + (point, point);` sans type de retour : il faut `friend point operator+(point, point);`.

## Idée 3 · Conversion entre deux classes

Pour convertir un `point` en `complexe`, deux possibilités : un cast `operator complexe()` dans **point**, ou un constructeur `complexe(point)` dans **complexe**. Le cours utilise le cast, déclaré ami de complexe pour remplir ses champs privés.

```cpp
#include <iostream>
using namespace std;
class complexe;
class point {
    int x, y;
public:
    point(int abs = 0, int ord = 0) { x = abs; y = ord; }
    operator complexe();               // point -> complexe
};
class complexe {
    double reel, imag;
public:
    complexe(double r = 0, double i = 0) { reel = r; imag = i; }
    friend point::operator complexe();
    void affiche() { cout << reel << " + " << imag << "i\n"; }
};
point::operator complexe() { complexe r; r.reel = x; r.imag = y; return r; }
int main() {
    point a(2, 5);
    complexe c;
    c = (complexe) a; c.affiche();   // explicite
    point b(9, 12);
    c = b;            c.affiche();   // implicite
    return 0;
}
```

```sortie
2 + 5i
9 + 12i
```

> [!piege] Ne définis pas **les deux** (cast dans A et constructeur dans B) pour la même conversion : le compilateur ne saura pas lequel choisir (ambiguïté).

## Niveau examen · quatre mécanismes, une seule question : qui est appelé ?

Le sujet 2016-2017 demandait déjà le cast `point` ↔ `pointcol`, et les sujets suivants reviennent sur complexe ↔ point. Il faut savoir **dans quelle classe** écrire chaque conversion et **prévoir les ambiguïtés**.

| Conversion | Outil | S'écrit dans |
|---|---|---|
| type de base → classe | constructeur à un argument | la classe cible |
| classe → type de base | `operator type() const` | la classe source |
| classe A → classe B | constructeur `B(const A &)` | la classe B |
| classe A → classe B | `operator B() const` | la classe A |

**1. Le constructeur à un argument est une conversion implicite.**

```cpp
#include <iostream>
using namespace std;
class point {
    int x, y;
public:
    point(int a = 0, int b = 0) : x(a), y(b) { cout << "C(" << a << "," << b << ") "; }
    friend void affiche(const point &p) { cout << "[" << p.x << "," << p.y << "] "; }
};
void f(point p) { affiche(p); }
int main() {
    point p = 3;       // int -> point par le constructeur
    p = 7;             // un temporaire point(7) est construit puis affecté
    f(5);              // conversion implicite à l'appel
    affiche(p);
    cout << endl;
    return 0;
}
```

```sortie
C(3,0) C(7,0) C(5,0) [5,0] [7,0] 
```

`p = 7;` construit un **temporaire** point(7, 0), puis l'affecte à p : on voit C(7,0). Pour interdire ces conversions silencieuses, on écrit `explicit point(int a = 0, int b = 0)` : alors `point p = 3;` et `f(5);` ne compilent plus (« conversion from ‘int’ to non-scalar type ‘point’ requested »), mais `point p(3);` reste permis.

**2. L'opérateur de cast : la classe devient un nombre.**

```cpp
#include <iostream>
using namespace std;
class duree {
    int h, m;
public:
    duree(int hh, int mm) : h(hh), m(mm) {}
    operator int() const { return 60 * h + m; }     // duree -> int (minutes)
};
int main() {
    duree d(2, 15);
    int t = d;            // appel implicite de operator int
    double r = d / 60.0;  // d -> int -> double
    cout << t << " " << r << " " << d + 5 << endl;
    return 0;
}
```

```sortie
135 2.25 140
```

> [!retenir] `operator int() const` n'a **pas de type de retour écrit** : le type est dans le nom. Oublier `const` empêche d'utiliser la conversion sur un objet const.

**3. Le piège : deux chemins pour la même expression.** Si la classe a à la fois un constructeur `frac(int)` et un `operator double()`, l'expression `a + 1` peut se lire « frac + frac » ou « double + int ». g++ refuse : « ambiguous overload for ‘operator+’ ». On lève l'ambiguïté en écrivant la conversion voulue :

```cpp
#include <iostream>
using namespace std;
class frac {
    int n, d;
public:
    frac(int a, int b = 1) : n(a), d(b) {}            // int  -> frac
    operator double() const { return double(n) / d; } // frac -> double
    friend frac operator+(const frac &a, const frac &b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }
};
int main() {
    frac a(1, 2);
    double x = a + frac(1);   // on choisit : frac + frac
    double y = double(a) + 1; // ou : double + int
    cout << x << " " << y << endl;
    return 0;
}
```

```sortie
1.5 1.5
```

> [!piege] Ajouter un opérateur de cast « pour faire plaisir » à une classe qui a déjà des opérateurs arithmétiques amis : toutes les expressions mixtes deviennent ambiguës. Sur ta copie, si tu fais les deux, montre que tu le sais.

**4. Entre deux classes.** Le constructeur va dans la classe **cible**, l'opérateur de cast dans la classe **source**. Ne fais pas les deux pour le même sens : `point → complexe` à la fois par `complexe(const point &)` et `point::operator complexe()` rend la conversion ambiguë.

```cpp
#include <iostream>
using namespace std;
class point {
public:
    int x, y;
    point(int a = 0, int b = 0) : x(a), y(b) {}
};
class complexe {
    double re, im;
public:
    complexe(double r = 0, double i = 0) : re(r), im(i) {}
    complexe(const point &p) : re(p.x), im(p.y) { cout << "point->complexe "; }   // dans la classe CIBLE
    operator point() const { cout << "complexe->point "; return point(int(re), int(im)); }
    void affiche() const { cout << re << "+" << im << "i "; }
};
int main() {
    point p(3, 4);
    complexe z = p;           // constructeur de complexe
    z.affiche();
    point q = complexe(2.7, -1.2);   // opérateur de cast de complexe
    cout << q.x << " " << q.y << endl;
    return 0;
}
```

```sortie
point->complexe 3+4i complexe->point 2 -1
```

La partie décimale est tronquée par `int(re)` : 2.7 donne 2 et -1.2 donne -1.

```exercice Conversion à écrire
? On veut que `heure h(1, 30); int m = h;` donne 90, et que `heure k = 125;` donne 2 h 05. Écris les deux membres de la classe heure (membres int h, mn) qui le permettent.
= `operator int() const {{ return 60 * h + mn; }}` pour heure → int, et `heure(int minutes) : h(minutes / 60), mn(minutes % 60) {{}}` pour int → heure. Attention : avec ces deux conversions, une expression comme `h + 5` devient ambiguë dès qu'on surdéfinit `operator+(heure, heure)`.
```

## Ce qui tombe à l'examen

> [!prof] Le sujet 2016-2017 (normale) pose une question de cast entre point et pointcol, et le rattrapage 2016-2017 une conversion complexe ↔ point. On attend de savoir **quelle fonction** réalise la conversion.

> [!retenir] Deux outils, deux sens : un **constructeur à un argument** dans la classe cible convertit vers cette classe (`point(int)` : int → point) ; un **opérateur de cast** dans la classe source convertit depuis elle (`operator double()` dans point : point → double).

> [!astuce] `explicit` devant un constructeur à un argument interdit la conversion implicite. Si l'énoncé te demande d'empêcher `a = 12;`, c'est le mot à écrire.

## S'exercer

```exercice S'entraîner
? {conversions} Avec la classe point de l'idée 1 (cast vers int renvoyant x), que vaut `n = a + b;` pour `point a(3,4), b(5,7);` ?
reponse: 8
= a → 3 et b → 5 par operator int(), puis 3 + 5 = 8.

? {conversions} Combien de « ++ construction » affiche le programme de l'idée 2 ?
reponse: 4
= a(3,4), point(12), le temporaire de `a = 12`, et le point(4) de `fct(4)`.

? {conversions} Comment empêcher `a = 12;` tout en gardant `a = point(12);` ?
= Déclarer le constructeur `explicit point(int abs = 0, int ord = 0);`.
```

## Flashcards

```cartes
Conversion classe → int :: Fonction membre `operator int()`, sans argument ni type de retour écrit.
Conversion int → classe :: Un constructeur appelable avec un seul argument.
`a = 12;` avec point(int) :: Crée un point temporaire point(12) puis l'affecte à a.
Rôle de explicit :: Interdit l'usage implicite du constructeur comme conversion.
Conversion en chaîne :: Ex. point → int (cast) → double (conversion standard).
Classe A → classe B, deux solutions :: `operator B()` dans A, ou constructeur `B(A)` dans B.
```

## QCM du chapitre

```qcm
? Comment s'écrit l'opérateur de cast point → int ?
- `int operator int();`
+ `operator int();`
- `friend int operator(point);`
= Pas de type de retour écrit : il est dans le nom.

? Un opérateur de cast doit être :
+ Une fonction membre
- Une fonction amie
- Une fonction statique
= Le cours l'impose : fonction membre.

? Avec `point(int abs=0, int ord=0)`, l'instruction `a = 12;` :
- Est refusée par le compilateur
+ Crée un point(12, 0) temporaire, affecté à a
- Met x et y à 12 tous les deux
= Le constructeur sert de conversion implicite.

? Avec `explicit point(int);`, laquelle est acceptée ?
- `a = 12;`
- `a = b + 5;`
+ `a = point(3);`
= explicit n'interdit que l'usage implicite.

? `double z = a + 3.85;` avec `operator int()` renvoyant x = 3 donne :
- 3
+ 6.85
- 7
= a → 3 (int), puis 3 + 3.85 en double.

? `fct(4);` avec `void fct(point)` et point(int) :
+ Construit point(4) puis appelle fct
- Erreur de type
- Appelle fct avec un int
= Conversion implicite par le constructeur.

? Pour convertir un point en complexe, on peut :
- Surdéfinir = dans complexe, rien d'autre
+ `operator complexe()` dans point, ou `complexe(point)`
- Écrire `operator point()` dans la classe complexe
= Un cast dans la classe source ou un constructeur dans la classe cible.

? Pourquoi `point::operator complexe()` est-il déclaré ami de complexe ?
- Pour pouvoir être virtuel
+ Pour accéder aux membres privés reel et imag
- C'est obligatoire pour tout cast
= Il remplit directement les champs privés de complexe.

? Quel risque si on définit à la fois `operator complexe()` dans point et `complexe(point)` dans complexe ?
+ Ambiguïté à la compilation
- Double appel à l'exécution
- Aucun
= Deux chemins équivalents : le compilateur refuse.

? `int n1 = int(a);` est :
+ Un appel explicite de operator int()
- Un appel du constructeur de recopie
- Une erreur
= Notation fonctionnelle du cast, comme `(int) a`.

? Classe point avec constructeur `point(int a = 0, int b = 0)` qui affiche C(a,b). Qu'affiche `point p = 3; p = 7;` ?
+ `C(3,0) C(7,0)`
- `C(3,0)`
- `C(3,0) C(0,0)`
- `C(7,0)`
= p = 7 construit un temporaire point(7,0) puis l'affecte à p.

? Que change le mot-clé `explicit` devant le constructeur `point(int)` ?
- `point p(3);` ne compile plus
+ `point p = 3;` et `f(5)` ne compilent plus
- Le constructeur ne peut plus avoir de valeurs par défaut
- Rien, c'est un commentaire
= explicit interdit seulement les conversions implicites ; l'appel direct reste permis.

? `duree d(2, 15);` avec `operator int() const { return 60 * h + m; }`. Qu'affiche `cout << t << " " << r << " " << d + 5;` (t = d, r = d / 60.0) ?
- `2 2 7`
- `135 2 140`
+ `135 2.25 140`
- `135 2.25 135`
= d vaut 135 minutes ; 135/60.0 = 2.25 ; 135 + 5 = 140.

? Quelle est la bonne déclaration d'un opérateur de cast vers double ?
- `double operator() const;`
- `double operator double() const;`
- `operator(double) const;`
+ `operator double() const;`
= Le type de retour est le nom de l'opérateur ; on ne l'écrit pas devant.

? frac a un constructeur `frac(int)` et un `operator double()`, et un `operator+(frac, frac)` ami. Que donne `a + 1` ?
+ Erreur : surcharge ambiguë
- frac + frac
- double + int
- Erreur : pas d'opérateur +
= Deux suites de conversions de même rang sont possibles.

? Pour convertir un point en complexe par un constructeur, on écrit ce constructeur :
- Dans la classe point
+ Dans la classe complexe
- Dans les deux classes
- Hors des deux classes
= Le constructeur appartient toujours à la classe qu'il construit.

? `point q = complexe(2.7, -1.2);` avec `operator point() const { ... return point(int(re), int(im)); }`. Que valent q.x et q.y ?
- `complexe->point 3 -2`
- `2.7 -1.2`
+ `complexe->point 2 -1`
- `complexe->point 3 -1`
= La conversion en int tronque vers zéro : 2 et -1.

? Une conversion point → complexe écrite **à la fois** par `complexe(const point &)` et par `point::operator complexe()` :
- Est choisie par le constructeur, prioritaire
- Est choisie par le cast, prioritaire
- Est obligatoire pour la conversion
+ Rend `complexe z = p;` ambigu
= Deux conversions définies par l'utilisateur au même niveau : le compilateur refuse.

? Combien de conversions définies par l'utilisateur le compilateur enchaîne-t-il au maximum pour un argument ?
+ Une seule
- Deux
- Autant que nécessaire
- Zéro : il faut toujours un cast
= Il peut ajouter des conversions standard autour, mais une seule conversion utilisateur.
```
