---
id: du-c-au-cpp
titre: Du C au C++ · prototypes, cout/cin, surdéfinition, arguments par défaut
seance: Partie I · Syntaxe du C++ (différences avec le C)
importance: 4
---

## Avant de commencer

Tu dois savoir écrire une fonction en C : en-tête, prototype, appel. Le C++ part de là et ajoute des règles plus strictes et quelques facilités.

```exercice Vérifie ton prérequis
? En C, quelle est la différence entre le **prototype** et la **définition** d'une fonction ?
indice: L'un se termine par un point-virgule, l'autre par un bloc { }.
= Le prototype annonce la fonction (type de retour, types des arguments) : `double Add(int, double);`. La définition donne son corps : `double Add(int u, double v) { return u + v; }`. Le compilateur a besoin du prototype pour vérifier un appel placé avant la définition.
```

## Comment aborder ce chapitre

> [!astuce] Le prof résume le langage par une formule : **C++ = C + E + S + P**. C, c'est le C ANSI. E, les **écarts** (règles plus strictes). S, les **spécificités** hors objet (références, surdéfinition, new/delete, inline…). P, la **programmation objet**. Ce chapitre couvre E et une partie de S.

> [!piege] Croire que tout programme C compile en C++. Faux : `fct(int, double);` sans type de retour, `float f(void)` mélangé, ou `int *p = malloc(...)` sans cast sont refusés ou interprétés autrement.

À la fin, tu sais repérer ce qu'un compilateur C++ refuse dans un code C, afficher et lire avec `cout`/`cin`, et prédire quelle version d'une fonction surdéfinie est appelée.

## Idée 1 · Les quatre piliers de la POO

```html
<svg viewBox="0 0 640 150" style="width:100%;max-width:640px;display:block;margin:10px auto" role="img" aria-label="Quatre notions : objet égale méthodes plus données, encapsulation, classe, héritage et polymorphisme">
<g font-family="sans-serif" font-size="13" text-anchor="middle" fill="currentColor">
<rect x="10" y="20" width="140" height="100" rx="10" fill="none" stroke="#D9824F" stroke-width="2"/>
<text x="80" y="50" font-weight="700">Objet</text><text x="80" y="75">méthodes</text><text x="80" y="95">+ données</text>
<rect x="170" y="20" width="140" height="100" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="240" y="50" font-weight="700">Encapsulation</text><text x="240" y="75">accès aux données</text><text x="240" y="95">par les méthodes</text>
<rect x="330" y="20" width="140" height="100" rx="10" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="400" y="50" font-weight="700">Classe</text><text x="400" y="75">un « type » ;</text><text x="400" y="95">objet = instance</text>
<rect x="490" y="20" width="140" height="100" rx="10" fill="none" stroke="#D9824F" stroke-width="2"/>
<text x="560" y="50" font-weight="700">Héritage</text><text x="560" y="75">+ polymorphisme :</text><text x="560" y="95">spécialiser, redéfinir</text>
</g></svg>
```

Un **objet** associe des données et les fonctions qui agissent dessus (Méthodes + Données = Objet). L'**encapsulation** interdit de toucher aux données directement : on passe par les méthodes. Une **classe** décrit un ensemble d'objets de même structure ; chaque objet est une **instance**. En C++, on dit « membres données » et « fonctions membres ».

## Idée 2 · Ce que le C++ refuse alors que le C l'acceptait

```grille Écarts C → C++
#cols: Situation | C ANSI | C++
En-tête ancienne forme | accepté | *refusé
Appel sans prototype | int supposé | *refusé
Fonction sans argument | f(void) | f()
Fonction sans retour | void conseillé | *void obligatoire
void* vers int* | implicite | *cast obligatoire
```

Trois règles à retenir :

- Un appel n'est accepté que si le compilateur connaît **le type des arguments et du retour** (prototype ou définition placée avant).
- Écrire `fct(int, double);` déclare une fonction qui **renvoie un int**. Pour « rien », écris `void`.
- `int* → void*` est implicite, mais `void* → int*` demande un cast : `adi = (int*) gen;`.

Au moment de l'appel, le compilateur convertit les arguments si besoin, même avec perte (`double → int`) : `Add(z, n)` convertit z en int et n en double.

## Idée 3 · Entrées-sorties avec cout et cin

```flux Le flot de sortie
valeurs -> opérateur << -> cout -> écran
```

`cout << "valeur : " << n;` remplace `printf`. `cin >> n >> x;` remplace `scanf`, sans `&` ni `%d`. Il faut `#include <iostream>` et `using namespace std;`.

```cpp
#include <iostream>
using namespace std;
int main() {
    int n = 25;
    float x = 12.3456789;
    double y = 12.3456789e16;
    char c = 'a';
    cout << "valeur de n : " << n << "\n";
    cout << "caractere c : " << c << "\n";
    cout << "valeur de x : " << x << "\n";
    cout << "valeur de y : " << y << "\n";
    return 0;
}
```

```sortie
valeur de n : 25
caractere c : a
valeur de x : 12.3457
valeur de y : 1.23457e+17
```

`cout` affiche par défaut 6 chiffres significatifs : 12.3456789 devient 12.3457.

> [!attention] Les diapos écrivent `main()` sans type. Un compilateur récent l'accepte parfois avec un avertissement, mais la forme correcte est `int main()`. Les diapos montrent aussi `1.23457e+017` : c'est l'affichage de l'ancien compilateur Windows. Avec g++ tu obtiens `1.23457e+17`.

En C++, tu peux aussi déclarer une variable **là où tu en as besoin**, y compris dans un `for` : `for (int i = 0; i < n; i++)`. Sa portée est limitée à la boucle. Et `//` commente jusqu'à la fin de la ligne.

## Idée 4 · Surdéfinition et arguments par défaut

**Surdéfinir** (surcharger), c'est donner le même nom à plusieurs fonctions. Le compilateur choisit d'après la **signature** : nombre et types des arguments. Le type de retour ne compte pas.

```cpp
#include <iostream>
using namespace std;
void test(int a)    { cout << "test numero I a = " << a << "\n"; }
void test(double a) { cout << "test numero II a = " << a << "\n"; }
void fct(int a, int b = 12) {          // b vaut 12 si on l'omet
    cout << "premier : " << a << " second : " << b << "\n";
}
int main() {
    int n = 5; double x = 2.5; char c = 'A'; float y = 1.5;
    test(n); test(x);
    test(c);   // char -> int : test I
    test(y);   // float -> double : test II
    fct(10, 20);
    fct(10);
    return 0;
}
```

```sortie
test numero I a = 5
test numero II a = 2.5
test numero I a = 65
test numero II a = 1.5
premier : 10 second : 20
premier : 10 second : 12
```

```etapes Choisir la fonction appelée
Correspondance exacte :: si un prototype a exactement les types des arguments, il gagne.
Promotions :: sinon char et short deviennent int, float devient double.
Conversions usuelles :: sinon on essaie les autres conversions (int ↔ double…).
Une seule gagnante ? :: si deux candidates sont aussi bonnes l'une que l'autre : erreur de compilation (ambiguïté).
```

Exemple d'ambiguïté du cours : avec `essai(int, double)` et `essai(double, int)`, l'appel `essai(n, p)` (deux int) est refusé. Il faudrait convertir un argument dans les deux cas : aucune n'est meilleure.

> [!retenir] Les arguments par défaut se mettent **dans le prototype**, de **droite à gauche** : `void f(int a, int b = 12);` est valide, `void f(int a = 0, int b);` ne l'est pas.

> [!piege] `void truc(int)` et `void truc(const int)` sont **la même** signature (erreur). En revanche `chose(int*)` et `chose(const int*)`, ou `chose(int&)` et `chose(const int&)`, sont **différentes** : la seconde est choisie pour une constante.

Une fonction **en ligne** (`inline`) demande au compilateur de recopier son corps à l'endroit de l'appel : plus rapide pour les fonctions courtes.

## Niveau examen · surdéfinition, arguments par défaut, entrées

Dans les sujets du Pr Farchane, ce chapitre sort rarement seul, mais ses règles servent partout : une question « quelle fonction est appelée ? » ou « ce programme compile-t-il ? » rapporte des points faciles à qui connaît **l'ordre de résolution**. Toutes les sorties ci-dessous viennent de l'exécution (g++ -std=c++17).

**1. Comment le compilateur choisit entre plusieurs f.** Il cherche dans cet ordre, et s'arrête au premier niveau où **un seul** candidat convient :

```etapes Résoudre un appel de fonction surdéfinie
Correspondance exacte :: même type (ou tableau → pointeur, ajout de const).
Promotion :: char, short, bool → int ; float → double.
Conversion standard :: int → double, double → int, unsigned → int…
Conversion définie par l'utilisateur :: constructeur à un argument, opérateur de cast (chapitre 6).
Ambiguïté :: deux candidats au même niveau : erreur de compilation.
```

```cpp
#include <iostream>
using namespace std;
void f(int n)    { cout << "f(int) "; }
void f(double x) { cout << "f(double) "; }
void f(char *s)  { cout << "f(char*) "; }

int main() {
    char c = 'a'; float r = 2.5f; short k = 3;
    f(c);        // char  -> int    : promotion
    f(r);        // float -> double : promotion
    f(k);        // short -> int    : promotion
    cout << endl;
    return 0;
}
```

```sortie
f(int) f(double) f(int) 
```

Avec l'appel `f(7u)` en plus, le programme **ne compile pas** : unsigned → int et unsigned → double sont deux conversions standard, au même niveau. g++ écrit « call of overloaded ‘f(unsigned int)’ is ambiguous ».

> [!piege] Croire que `f(7u)` va « au plus proche ». Il n'y a pas de plus proche entre deux conversions standard : c'est une erreur. Seules les **promotions** (char, short, float) gagnent contre les conversions.

**2. Arguments par défaut : toujours à droite.** Les valeurs par défaut se donnent dans la **déclaration** (le prototype), une seule fois, et uniquement pour les derniers paramètres.

```cpp
#include <iostream>
using namespace std;
void trace(int a, int b = 2, int c = 3) {
    cout << a << " " << b << " " << c << endl;
}
int main() {
    trace(1);
    trace(1, 5);
    trace(1, 5, 9);
    return 0;
}
```

```sortie
1 2 3
1 5 3
1 5 9
```

`void trace(int a = 1, int b, int c)` est refusé : après un paramètre par défaut, tous les suivants doivent en avoir un.

> [!attention] Surdéfinition + argument par défaut peut créer une ambiguïté. Avec `void g(int)` et `void g(int, int = 0)`, l'appel `g(3)` convient aux deux : erreur « call of overloaded ‘g(int)’ is ambiguous ».

**3. Le piège de getline après >>.** `>>` laisse le retour à la ligne dans le flux ; le `getline` suivant lit donc une ligne vide.

```cpp
#include <iostream>
using namespace std;
#include <sstream>
#include <string>
int main() {
    istringstream in("Ali Ben 19\nRue des Roses\n");
    string prenom, nom, adresse; int age;
    in >> prenom >> nom >> age;   // >> s'arrête aux espaces
    getline(in, adresse);         // lit la fin de la ligne 1 : vide !
    cout << "[" << adresse << "]" << endl;
    getline(in, adresse);         // ligne suivante
    cout << "[" << adresse << "]" << endl;
    return 0;
}
```

```sortie
[]
[Rue des Roses]
```

Correction : `in.ignore(1000, '\n');` (ou `cin.ignore(…)`) entre le `>>` et le `getline`.

> [!retenir] En C++, `const int N = 10;` peut dimensionner un tableau, une fonction doit être déclarée avant son appel, et `main` s'écrit `int main()`. Le correcteur relève `main()` sans type, même si les diapos l'écrivent ainsi.

```exercice Quelle fonction est appelée ?
? On a `void h(int)`, `void h(double)` et `void h(const char*)`. Pour chacun des appels `h('x')`, `h(3.5f)`, `h("ok")` et `h(2L)`, donne la fonction appelée ou l'erreur.
= `h('x')` → h(int) par promotion. `h(3.5f)` → h(double) par promotion. `h("ok")` → h(const char*), correspondance exacte. `h(2L)` : long → int et long → double sont deux conversions standard, donc **ambiguïté**, le programme ne compile pas.
```

## Ce qui tombe à l'examen

> [!prof] Les sujets de 2016 à 2023 ne posent pas de question isolée sur ce chapitre, mais ils l'utilisent partout : valeurs par défaut dans les constructeurs (Commande, Individu), surdéfinition, cout. Une erreur ici coûte des points dans chaque exercice.

> [!retenir] Les arguments par défaut se mettent **une seule fois**, dans la déclaration (le prototype), et **en partant de la droite** : `int somme(int a, int b = 2, int c = 3)` est valide, `int somme(int a = 1, int b, int c)` ne l'est pas.

> [!astuce] Pour savoir quelle version surdéfinie est appelée, cherche d'abord une correspondance exacte, puis une **promotion** (char → int, float → double), puis une conversion. `f('a')` choisit f(int), `f(2.5f)` choisit f(double).

> [!piege] Écrire `main()` sans `int` comme dans certaines diapos : g++ le refuse. Sur ta copie, écris `int main()`.

## S'exercer

```exercice Exercices du TD1
? {du-c-au-cpp} (TD1, ex. 1.1) Ce code C est compilé en C++ : `int main(){ int a=10,b=20,c; c=fct(a,b); printf(...); return 0; } fct(int x, int y){ return x*x + x*y + y*y; }`. Quelles erreurs ? Rends `fct` en ligne.
indice: Que sait le compilateur de fct au moment de l'appel ? Et quel est son type de retour ?
= 1) `fct` est appelée avant d'être déclarée : C++ exige un prototype. 2) L'en-tête `fct(int x, int y)` n'a pas de type de retour : écris `int`. 3) `printf` exige `#include <cstdio>`.
Correction : placer avant main `inline int fct(int x, int y) { return x*x + x*y + y*y; }` (définition en ligne placée avant l'appel).

? {du-c-au-cpp} (TD1, ex. 1.5) Prototypes : I `int fct(int)`, II `int fct(float)`, III `void fct(int,float)`, IV `void fct(float,int)`. Variables : int n,p ; float x ; char c ; double z. Quelle fonction pour `fct(n)`, `fct(c)`, `fct(n,x)`, `fct(n,p)`, `fct(z)`, `fct(n,z)` ?
indice: Correspondance exacte d'abord, puis promotions, puis conversions. Deux candidates équivalentes = erreur.
= `fct(n)` → I. `fct(c)` → I (promotion char → int). `fct(n,x)` → III. `fct(n,p)` → **erreur** : III et IV demandent chacune une conversion, ambiguïté. `fct(z)` → **erreur** : double → int et double → float sont deux conversions de même rang. `fct(n,z)` → III (z converti en float ; IV demanderait deux conversions).

? {du-c-au-cpp} (TD1, ex. 1.3) Réécris en C++ sans printf ni scanf : lire un entier n et un flottant x, puis afficher leur produit.
= `#include <iostream>` puis `using namespace std;`, et dans `int main()` : `int n; float x; cout << "donnez un entier et un flottant\n"; cin >> n >> x; cout << "le produit de " << n << " par " << x << "\nest : " << n*x << "\n";`
```

## Flashcards

```cartes
Formule du C++ selon le cours :: C++ = C + E + S + P (C ANSI, Écarts, Spécificités hors objet, POO).
Équation de la POO :: Méthodes + Données = Objet.
Encapsulation :: On n'agit sur les données d'un objet qu'à travers ses méthodes.
Que signifie `fct(int, double);` en C++ ? :: Une fonction qui renvoie un **int** (et non void).
Conversion void* → int* en C++ :: Interdite implicitement : il faut un cast `(int*)`.
Sur quoi se base le choix d'une fonction surdéfinie ? :: Sur la signature : nombre et types des arguments (pas le type de retour).
Où mettre les valeurs par défaut ? :: Dans le prototype, à partir de la droite.
truc(int) et truc(const int) :: Même signature : erreur de compilation.
```

## QCM du chapitre

```qcm
? Dans la formule C++ = C + E + S + P, que désigne P ?
- Les pointeurs et leur arithmétique
+ Les possibilités de la programmation objet
- Les prototypes obligatoires des fonctions
= E = écarts, S = spécificités hors objet, P = POO.

? En C++, une fonction sans argument se déclare plutôt :
- `float fct(void...);`
+ `float fct();`
- `fct float();`
= Le C++ accepte une liste vide ; `void` reste toléré mais n'est pas nécessaire.

? Que signifie la déclaration `fct(int, double);` en C++ ?
- fct ne renvoie rien
+ fct renvoie un int
- C'est une erreur de syntaxe toujours
= Sans type de retour, l'ancienne règle « int par défaut » s'applique dans le cours. Pour ne rien renvoyer, il faut `void`.

? Avec `void* gen; int* adi;`, laquelle est acceptée en C++ sans cast ?
+ `gen = adi;`
- `adi = gen;`
- `adi = (gen);`
= Seule la conversion vers void* est implicite.

? Quel fichier d'en-tête pour cout et cin ?
- stdio.h
+ iostream
- stdlib.h
= Les entrées-sorties du C++ sont déclarées dans `<iostream>`.

? `float x = 12.3456789; cout << x;` affiche :
- 12.3456789
+ 12.3457
- 12.34
= Par défaut, 6 chiffres significatifs.

? Avec `void test(int); void test(double); float y;`, l'appel `test(y)` appelle :
- test(int)
+ test(double)
- Erreur d'ambiguïté
= float → double est une promotion, meilleure qu'une conversion vers int.

? Avec `essai(int,double)` et `essai(double,int)`, l'appel `essai(n,p)` avec deux int :
- Appelle essai(int,double)
- Appelle essai(double,int)
+ Provoque une erreur d'ambiguïté
= Chaque candidate demande une conversion : aucune n'est meilleure.

? Quelle déclaration est correcte ?
+ `void f(int a, int b = 12);`
- `void f(int a = 0, int b);`
- `void f(int = 0, int);`
= Les valeurs par défaut partent de la droite.

? Quelles déclarations peuvent coexister ?
- `void truc(int);` et `void truc(const int);`
+ `void chose(int&);` et `void chose(const int&);`
- `int g(int);` et `double g(int);`
= Le const sur une valeur copiée ne change pas la signature, le type de retour non plus ; const sur une référence, si.

? Avec `void f(int)` et `void f(double)`, que fait `f('a'); f(2.5f);` (chaque f affiche son type) ?
+ `int double`
- `double double`
- `int int`
- `Erreur : ambiguïté`
= char → int et float → double sont des promotions : elles passent avant toute conversion.

? Avec seulement `void f(int)` et `void f(double)`, que se passe-t-il pour `f(7u)` (unsigned) ?
- f(int) est appelée
+ Erreur de compilation : appel ambigu
- f(double) est appelée
- Le compilateur choisit au hasard
= unsigned → int et unsigned → double sont deux conversions standard du même niveau.

? `void trace(int a, int b = 2, int c = 3)` affiche a b c. Qu'affiche `trace(1, 5);` ?
- `1 2 5`
- `1 5 5`
+ `1 5 3`
- `5 2 3`
= Les arguments remplissent les paramètres de gauche à droite ; c garde sa valeur par défaut.

? Quel prototype est **refusé** ?
- `void p(int a, int b = 0);`
- `void p(int a = 0, int b = 1);`
- `void p(int a, int b);`
+ `void p(int a = 0, int b);`
= Un paramètre sans valeur par défaut ne peut pas suivre un paramètre qui en a une.

? On a `void g(int)` et `void g(int, int = 0)`. Que donne `g(3)` ?
+ Erreur : appel ambigu
- g(int) est appelée
- g(int, int) est appelée avec 0
- Erreur : redéfinition de g
= Les deux déclarations sont légales, mais l'appel g(3) convient aux deux.

? Après `cin >> age;` suivi de `getline(cin, adresse);`, que contient souvent `adresse` ?
- La ligne suivante
+ Une chaîne vide
- L'âge sous forme de texte
- Le programme attend sans fin
= >> laisse le retour à la ligne dans le flux : getline lit la fin de la ligne courante, vide.

? Où écrire les valeurs par défaut d'une fonction déclarée dans un .h et définie dans un .cpp ?
- Dans la définition seulement
- Dans les deux
+ Dans le prototype seulement
- Nulle part : c'est interdit avec un .h
= Les répéter dans la définition provoque une erreur de redéfinition des arguments par défaut.

? Deux fonctions qui ne diffèrent **que** par le type de retour (`int f(int)` et `double f(int)`) :
- Sont une surdéfinition légale
- Sont choisies selon la variable qui reçoit le résultat
- Sont une redéfinition
+ Ne peuvent pas coexister
= La signature qui distingue les surdéfinitions ne comprend pas le type de retour.
```

## Pour viser 18+

```exercice Surdéfinition et arguments par défaut
? Avec int somme(int a, int b = 2, int c = 3), que vaut somme(1) ?
reponse: 6
= **6** = 1 + 2 + 3 : b et c prennent leur valeur par défaut.
? Et somme(1, 5) ?
reponse: 9
= **9** = 1 + 5 + 3 : les arguments fournis remplissent les paramètres de gauche à droite, c garde sa valeur par défaut.
? On a void f(int) et void f(double). Quel type de paramètre choisit l'appel f('a') (écris int ou double) ?
reponse: int
= **int** : char → int est une promotion, prioritaire sur la conversion char → double.
```
