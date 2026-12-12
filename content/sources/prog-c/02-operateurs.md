---
id: operateurs
titre: Opérateurs et expressions
seance: Chapitre 2 · Opérateurs et expressions
importance: 5
---

## Avant de commencer

Il te faut les types du chapitre 1 (`int`, `double`, `char`) et l'idée qu'en C **vrai = tout sauf 0**, **faux = 0**.

```exercice Vérifie ton prérequis
? En C, l'expression `7 / 2` entre deux int vaut combien ?
reponse: 3
= Division entière : la partie décimale est jetée. Il faut un double (7.0 / 2) pour obtenir 3.5.
```

## Comment aborder ce chapitre

> [!astuce] Évalue **une étape à la fois** et note après chaque étape la valeur rendue **et** les variables modifiées. C'est exactement ce que demande l'exercice IV du TD 1.

> [!piege] `=` affecte, `==` compare. `if (a = 5)` met 5 dans `a` puis teste 5 (vrai) : toujours vrai, sans erreur de compilation.

À la fin, tu sais évaluer à la main n'importe quelle expression du TD 1 (priorité, `++`, affectations composées, logique).

## Idée 1 · Arithmétique : le type décide

`+ - * / %`. Le résultat a le type des opérandes : deux `int` → division **entière** ; un `double` → division réelle. `%` (modulo, reste) n'accepte que des entiers.

```c
#include <stdio.h>
int main(void)
{
    int x = 14, a;
    double y = 14, b;
    a = (x / 4) * 4;     /* 14/4 = 3, puis 3*4 */
    b = (y / 4) * 4;     /* 3.5 * 4 */
    printf("a=%d b=%.1f reste=%d\n", a, b, 14 % 4);
    return 0;
}
```

```sortie
a=12 b=14.0 reste=2
```

## Idée 2 · `++` avant ou après

```etapes x = ++n contre x = n++ (n vaut 10)
Pré-incrément `x = ++n;` :: n passe d'abord à 11, puis x reçoit 11.
Post-incrément `x = n++;` :: x reçoit d'abord 10, puis n passe à 11.
Bilan :: dans les deux cas n finit à 11 ; seule la valeur **utilisée** change.
```

```c
#include <stdio.h>
int main(void)
{
    int x, n = 10;
    x = ++n;
    printf("x=%d n=%d\n", x, n);
    n = 10;
    x = n++;
    printf("x=%d n=%d\n", x, n);
    return 0;
}
```

```sortie
x=11 n=11
x=10 n=11
```

## Idée 3 · Priorité et sens d'évaluation

```flux Du plus prioritaire au moins prioritaire (simplifié)
() [] -> . -> ! ++ -- - unaire * & sizeof -> * / % -> + - -> << >> -> < <= > >= -> == != -> & -> ^ -> | -> && -> || -> ?: -> = += -= *= /=
```

- `a = b - c - d` se lit `(b - c) - d` (gauche → droite).
- `a -= b -= c` se lit `a -= (b -= c)` (affectations : droite → gauche).
- `&&` passe **avant** `||`.

> [!prof] Le Pr Safi conseille : « mettez des parenthèses plutôt que de vous fier au tableau de priorité ». À l'examen, une parenthèse en trop ne coûte rien.

> [!attention] Dans le tableau du cours, l'opérateur `^` est imprimé « ∧ » et `||` est imprimé « k » (défaut de police). Il faut lire `^` (ou exclusif bit à bit) et `||` (ou logique).

## Idée 4 · Comparaison et logique rendent 0 ou 1

```c
#include <stdio.h>
int main(void)
{
    int n = 0, m = 10, x, y;
    x = (n < 20) && m;              /* 1 && 10 -> 1 */
    y = !((n > 20) || (m == 10));   /* !(0 || 1) -> 0 */
    printf("x=%d y=%d\n", x, y);
    printf("%d\n", (3 * 4) < (4 * 5));
    return 0;
}
```

```sortie
x=1 y=0
1
```

`&&` et `||` s'arrêtent dès que le résultat est connu (évaluation paresseuse) : dans `0 && f()`, `f` n'est jamais appelée.

## Idée 5 · Bits, décalages, affectation composée, ternaire, cast

```grille n = 13 en binaire, puis n & 12 et n >> 2
#cols: b3, b2, b1, b0, valeur
*1, *1, 0, 1, 13
1, 1, 0, 0, 12 (masque)
*1, *1, 0, 0, 13 & 12 = 12
~0, ~0, 1, 1, 13 >> 2 = 3
```

```c
#include <stdio.h>
int main(void)
{
    int n = 13, a = 5, b;
    printf("%d %d %d %d\n", n & 12, n | 2, n ^ 1, n >> 2);
    printf("%d\n", 3 << 1);          /* *2 */
    a *= 2 + 10;                     /* a = a * (2 + 10) */
    b = 2 * (a = 10);                /* une affectation a une valeur */
    printf("a=%d b=%d\n", a, b);
    double y = 100, r;
    r = (y < 200) ? 3.14 : 25;
    printf("%.2f\n", r);
    double p = 10, q = 3;
    printf("%.1f %.4f\n", (double)((int)p / (int)q), p / q);
    return 0;
}
```

```sortie
12 15 12 3
6
a=10 b=20
3.14
3.0 3.3333
```

Conversions implicites : `char` et `short` deviennent `int` ; si un opérande est `double`, l'autre devient `double`. Le **cast** `(type)` force une conversion.

> [!retenir] Méthode pour évaluer : 1) remplace les variables par leur valeur ; 2) applique la priorité ; 3) note la valeur rendue ; 4) note les variables modifiées (`=`, `+=`, `++`).

## Niveau examen · évaluer une expression sans se tromper

**1. Division et reste avec des négatifs.** Depuis C99, la division entière **tronque vers zéro**, et le reste a le **signe du dividende**.

```c
#include <stdio.h>
int main(void) {
    printf("%d %d %d %d\n", 7 / 2, 7 % 2, -7 / 2, -7 % 2);
    printf("%d %d\n", 7 / -2, 7 % -2);
    return 0;
}
```

```sortie
3 1 -3 -1
-3 1
```

**2. ++ avant ou après : trace ligne par ligne.**

```c
#include <stdio.h>
int main(void) {
    int a = 5, b, c;
    b = a++ * 2;      /* b = 5 * 2, puis a = 6 */
    c = ++a * 2;      /* a = 7, puis c = 7 * 2 */
    printf("a=%d b=%d c=%d\n", a, b, c);
    int x = 3, y = 4;
    x += y *= 2;      /* y = 8, puis x = 3 + 8 */
    printf("x=%d y=%d\n", x, y);
    return 0;
}
```

```sortie
a=7 b=10 c=14
x=11 y=8
```

> [!piege] `i = i++ + ++i` ou `printf("%d %d", i++, i++)` modifient **deux fois** la même variable sans point de séquence : comportement **indéfini**. Si une question d'examen te le montre, la bonne réponse est « résultat imprévisible ».

**3. Logique : 0 ou 1, et l'évaluation court-circuitée.**

```c
#include <stdio.h>
int main(void) {
    int a = 5, b = 0, n = 0;
    printf("%d %d %d\n", a > 3, a == 4, !a);
    if (b != 0 && a / b > 1) printf("jamais\n");   /* a / b n'est pas calculé */
    if (a > 3 || ++n) printf("n=%d\n", n);          /* ++n n'est pas exécuté */
    printf("%d\n", a > 3 ? a : b);
    return 0;
}
```

```sortie
1 0 0
n=0
5
```

**4. Bits, décalages et cast.**

```c
#include <stdio.h>
int main(void) {
    int a = 5, b = 2;
    printf("%d %d %d %d %d\n", 6 & 3, 6 | 3, 6 ^ 3, 1 << 4, 13 >> 1);
    printf("%.2f %.2f\n", (float)a / b, (float)(a / b));
    return 0;
}
```

```sortie
2 7 5 16 6
2.50 2.00
```

| Opération | Binaire | Résultat |
|---|---|---|
| `6 & 3` | 110 & 011 | 010 = 2 |
| `6 ^ 3` | 110 ^ 011 | 101 = 5 |
| `1 << 4` | 1 décalé de 4 | 16 (× 2⁴) |
| `13 >> 1` | 1101 → 110 | 6 (÷ 2, entier) |

Le OU bit à bit, `6 | 3`, donne 110 OU 011 = 111, soit 7.

> [!retenir] `(float)a / b` convertit **avant** la division (2.50) ; `(float)(a / b)` convertit **après** une division déjà entière (2.00). Pour une moyenne de deux int, écris `(a + b) / 2.0`.

```exercice Trace
? int a = 4 ; int b = a++ + 3 ; int c = --a * b ; Que vaut c ?
reponse: 28
= b = 4 + 3 = 7, puis a = 5. --a ramène a à 4, donc c = 4 × 7 = 28.
```

## Ce qui tombe à l'examen

> [!prof] L'exercice d'évaluation est le plus sûr de l'examen blanc (exercice A, avec A = 4, B = 7, X = 3) et reprend le TD 1 (exercice IV, 14 expressions). Pour chaque expression : la valeur rendue **et** les variables modifiées.

```etapes
Priorité :: placer les parenthèses implicites (`*` `/` `%` avant `+` `-`, comparaisons avant `&&`, `&&` avant `||`)
Effets de bord :: `x++` fournit l'ancienne valeur puis augmente, `++x` augmente d'abord
Logique :: une comparaison ou un `&&` rend 0 ou 1, jamais autre chose
Réponse :: écrire la valeur rendue puis l'état de chaque variable modifiée
```

> [!astuce] Le Pr Safi conseille les parenthèses : une parenthèse de trop ne coûte rien, une priorité mal lue coûte toute la question. Écris aussi chaque étape intermédiaire, le correcteur donne des points partiels.

> [!attention] Ce qui coûte des points : oublier qu'une variable a changé à la ligne précédente, et écrire deux `++` sur la même variable dans une seule expression (comportement indéfini, aucune valeur juste n'existe).

## S'exercer

```exercice TD 1 · Exercice IV (A=20, B=5, C=-10, D=2, X=12, Y=15, valeurs remises à chaque ligne)
? Évalue : (1) `(5*X)+2*((3*B)+4)` (2) `A == (B=5)` (3) `A += (X+5)` (4) `A != (C *= (-D))` (5) `A %= D++` (6) `(X++)*(A+C)` (7) `A&&B||!0&&C&&!D`
= (1) 60 + 2×19 = **98**.
(2) B reçoit 5 (inchangé), 20 == 5 → **0**.
(3) A = 20 + 17 = **37**.
(4) C devient −10 × −2 = 20 ; 20 != 20 → **0** ; C = 20.
(5) D++ donne 2 puis D = 3 ; A = 20 % 2 = **0**.
(6) X++ donne 12 puis X = 13 ; 12 × 10 = **120**.
(7) `&&` d'abord : (A&&B) = 1, donc `1 || ...` = **1**.
Le programme du chapitre « TD et TP corrigés » vérifie les 14 expressions.
```

```exercice Division
? Que vaut `c` après `double a = 10, b = 3, c; c = ((int)a) / ((int)b);` ?
reponse: 3
= Les deux opérandes sont convertis en int : division entière 10/3 = 3, puis 3 est rangé dans c (3.0).
```

```exercice Décalage
? Que vaut `5 << 3` ?
reponse: 40
= Décaler de 3 bits à gauche = multiplier par 2³ = 8 : 5 × 8 = 40.
```

## Flashcards

```cartes
`x = n++` avec n = 10 ? :: x = 10, n = 11 (on utilise puis on incrémente)
`x = ++n` avec n = 10 ? :: x = 11, n = 11
Qui passe en premier : `&&` ou `||` ? :: `&&`
Valeur de `(3 < 5)` ? :: 1 (vrai) ; une comparaison rend 0 ou 1
`a *= b + 10` équivaut à ? :: `a = a * (b + 10)`
Décalage à gauche d'un bit ? :: Multiplie par 2 ; à droite : division entière par 2
Seul opérateur ternaire du C ? :: `condition ? valeur_si_vrai : valeur_si_faux`
`%` s'applique à quels types ? :: Aux entiers seulement
```

## QCM du chapitre

```qcm
? `int x = 14; (x / 4) * 4` vaut :
+ 12
- 14
- 14.0
= 14/4 = 3 en division entière, puis 3×4 = 12.

? Après `int n = 10, x; x = n++;` :
- x=11, n=11
+ x=10, n=11
- x=10, n=10
= Post-incrément : la valeur 10 est utilisée, puis n devient 11.

? Que vaut `!0` ?
- 0
+ 1
- -1
= La négation de faux (0) est vrai, représenté par 1.

? `A && B || !0 && C && !D` avec A=20, B=5, C=-10, D=2 :
- 0
+ 1
- -10
= `&&` avant `||` : (A&&B)=1, donc 1 || ... = 1.

? `a -= b -= c` équivaut à :
- `(a -= b) -= c`
+ `a -= (b -= c)`
- `a = a - b - c`
= Les affectations s'évaluent de droite à gauche.

? Que vaut `13 & 12` ?
- 13
+ 12
- 1
= 1101 & 1100 = 1100 = 12.

? `int A = 20; A == (B = 5)` rend :
- 5
+ 0
- 20
= B reçoit 5, puis 20 == 5 est faux : 0.

? `(y < 200) ? 3.14 : 25` avec y = 100 vaut :
+ 3.14
- 25
- 1
= Condition vraie : on prend la première valeur.

? Type de `i + f` avec i int et f float ?
- int
+ float
- char
= Conversion implicite de i vers float.

? Que fait `if (a = 0)` ?
- Compare a à 0 sans le modifier
+ Met 0 dans a et le test est toujours faux
- Une erreur de compilation, = est interdit
= `=` affecte ; la valeur de l'affectation (0) est fausse.

? -7 / 2 en C99 vaut :
+ -3
- -4
- -3.5
- 3
= La division entière tronque vers zéro.

? -7 % 2 vaut :
- 1
+ -1
- 0
- -2
= Le reste a le signe du dividende : -7 = 2 × (-3) - 1.

? int a = 5 ; b = a++ * 2 ; b vaut :
- 12
- 11
+ 10
- 6
= a++ fournit 5, puis a passe à 6.

? x = 3, y = 4 ; x += y *= 2 ; x vaut :
- 14
- 7
- 10
+ 11
= y *= 2 d'abord (8), puis x = 3 + 8.

? if (b != 0 && a / b > 1) avec b = 0 :
+ ne calcule pas a / b
- provoque une division par zéro
- est une erreur de compilation
- vaut toujours vrai
= && s'arrête dès que la gauche est fausse.

? 6 ^ 3 vaut :
- 216
+ 5
- 9
- 7
= ^ est le OU exclusif bit à bit, pas une puissance.

? 1 << 4 vaut :
- 4
- 5
+ 16
- 8
= Décaler de 4 à gauche multiplie par 2⁴.

? Avec a = 5 et b = 2, (float)(a / b) vaut :
- 2.5
- 3.0
- 2.25
+ 2.0
= La division entière a lieu avant la conversion.

? printf("%d %d", i++, i++) :
+ a un comportement indéfini
- affiche toujours i et i+1
- affiche toujours i+1 et i
- ne compile pas
= Deux modifications de i sans point de séquence entre elles.
```

## Pour viser 18+

```exercice Priorité arithmétique
? Que vaut `7 % 3 * 2 + 1` ?
reponse: 3
= `%` et `*` ont la même priorité et se lisent de gauche à droite : `(7 % 3) * 2 + 1 = 1 * 2 + 1 = 3`.
```

```exercice Logique
? Qu'affiche `printf("%d", 5 > 3 && 2 > 4 || 1);` ?
reponse: 1
= `&&` avant `||` : `(1 && 0) || 1 = 0 || 1 = 1`.
```

```exercice Décalage
? Que vaut `13 >> 2` ?
reponse: 3
= 13 = 1101 en binaire ; deux décalages à droite donnent 11, soit 3 (c'est aussi 13 / 4 tronqué).
```

```exercice Ou exclusif
? Que vaut `6 ^ 3` ?
reponse: 5
= 110 XOR 011 = 101, soit 5.
```

```exercice Post-incrémentation
? `int a = 5; int b = a++ * 2;` Que vaut b ?
reponse: 10
= `a++` fournit 5 (ancienne valeur), donc b = 10, puis a passe à 6.
```

```exercice Affectations composées
? `int x = 10; x -= 3; x *= 2;` Que vaut x ?
reponse: 14
= x = 7 puis x = 14.
```
