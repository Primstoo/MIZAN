---
id: programmes-pieges
titre: Qu'affiche ce programme ? · les programmes pièges
seance: Révision finale · décembre 2026
importance: 5
---

À l'examen de Java, une bonne partie des points se gagne sur des questions « Qu'affiche ce programme ? ». Elles ne demandent aucune idée nouvelle : elles vérifient que tu lis le code **comme la machine**, pas comme le programmeur l'aurait voulu. Ce chapitre rassemble les six familles de pièges qui reviennent, avec une méthode de traçage qui marche à chaque fois. Toutes les sorties ont été obtenues en exécutant les programmes avec Java 21.

## Avant de commencer

Il faut avoir fait les chapitres 4 à 8d (bases, tableaux, classes, héritage, ArrayList).

```exercice Vérifie ton prérequis
? `int a = 7, b = 2;` Que vaut `a / b + a % b` ?
reponse: 4
indice: Entre deux int, la division est entière.
= 7 / 2 = 3 (division entière) et 7 % 2 = 1, donc **4**. Si tu as trouvé 4.5, relis le chapitre 4 avant de continuer.
```

## Comment aborder ce chapitre

> [!astuce] **Sois la machine.** Une colonne par variable, une ligne par instruction exécutée, et une zone « écran » où tu recopies exactement ce qui s'affiche, espaces compris. Ne saute aucune ligne, même celles qui « ne font rien ».

> [!piege] L'erreur de presque tout le monde : lire ce que le programme **devrait** faire. `s.toUpperCase();` seul ne change pas `s`, `b = new Boite()` dans une méthode ne change pas l'objet de l'appelant. Le code fait ce qui est écrit, rien de plus.

À la fin, tu sais tracer n'importe quel programme du niveau de l'examen, et tu reconnais en quelques secondes les six pièges qui coûtent des points.

## Idée 1 · Tracer une boucle avec un tableau de valeurs

```java
int s = 0;
for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;
    if (i > 7) break;
    s += i;
}
System.out.println(s);
```

```sortie
19
```

```html
<table>
<thead><tr><th>i</th><th>i % 3 == 0 ?</th><th>i &gt; 7 ?</th><th>s après</th></tr></thead>
<tbody>
<tr><td>1</td><td>non</td><td>non</td><td>1</td></tr>
<tr><td>2</td><td>non</td><td>non</td><td>3</td></tr>
<tr><td>3</td><td>oui → continue</td><td>–</td><td>3</td></tr>
<tr><td>4</td><td>non</td><td>non</td><td>7</td></tr>
<tr><td>5</td><td>non</td><td>non</td><td>12</td></tr>
<tr><td>6</td><td>oui → continue</td><td>–</td><td>12</td></tr>
<tr><td>7</td><td>non</td><td>non</td><td>19</td></tr>
<tr><td>8</td><td>non</td><td>oui → break</td><td>19</td></tr>
</tbody>
</table>
```

`continue` saute à l'itération suivante (le `i++` est quand même fait) ; `break` sort de la boucle. L'ordre des deux `if` compte : à i = 9, on ne serait jamais arrivé au `continue`.

Deux boucles imbriquées, l'autre grand classique :

```java
for (int i = 0; i < 3; i++)
    for (int j = i; j < 3; j++)
        System.out.print(i + "" + j + " ");
System.out.println();
```

```sortie
00 01 02 11 12 22 
```

Pour chaque i, j **repart de i**. Le nombre de lignes affichées est 3 + 2 + 1 = 6.

```etapes Tracer un programme sur ta copie
Les variables :: Écris une colonne par variable avec sa valeur de départ et son type (int ou double change tout).
Une ligne par passage :: Pour une boucle, une ligne par itération, avec la condition testée.
L'écran :: Recopie chaque affichage au fur et à mesure. print reste sur la ligne, println passe à la ligne.
La relecture :: Vérifie la dernière itération et la sortie de boucle : c'est là que se cachent les erreurs d'un.
```

## Idée 2 · Les chaînes : immuables et pleines de pièges

```java
String s = "java";
s.toUpperCase();
System.out.println(s);
s = s.toUpperCase();
System.out.println(s);
System.out.println(1 + 2 + "3" + 4 + 5);
System.out.println('a' + 1);
System.out.println((char) ('a' + 1));
System.out.println("abc".compareTo("abd"));
System.out.println("Bonjour".substring(3) + "Bonjour".charAt(1));
```

```sortie
java
JAVA
3345
98
b
-1
jouro
```

| Ligne | Règle |
|---|---|
| `s.toUpperCase();` seul | une String ne change jamais : la méthode **renvoie** une nouvelle chaîne, perdue si on ne l'affecte pas |
| `1 + 2 + "3" + 4 + 5` | lecture de gauche à droite : 1 + 2 = 3 (nombres), puis tout devient texte : "33", "334", "3345" |
| `'a' + 1` | un char dans un calcul devient son code : 97 + 1 = 98 |
| `(char) ('a' + 1)` | le cast ramène le code 98 en caractère : b |
| `compareTo` | différence des premiers caractères différents : 'c' − 'd' = −1 |
| `substring(3)` | du caractère d'indice 3 jusqu'à la fin : "jour" ; `charAt(1)` = 'o' |

> [!retenir] Les indices d'une chaîne commencent à 0. `substring(a, b)` prend de a **inclus** à b **exclu**, donc b − a caractères.

## Idée 3 · Ce qu'une méthode peut changer, et ce qu'elle ne peut pas

```html
<svg viewBox="0 0 360 150" role="img" aria-label="La variable a du main et le paramètre b pointent vers le même objet ; b = new Boite crée un second objet sans toucher a" width="100%" style="max-width:380px">
<rect x="10" y="20" width="70" height="30" fill="none" stroke="currentColor"/><text x="45" y="40" text-anchor="middle" fill="currentColor" font-size="13">a (main)</text>
<rect x="10" y="95" width="70" height="30" fill="none" stroke="currentColor"/><text x="45" y="115" text-anchor="middle" fill="currentColor" font-size="13">b (méthode)</text>
<rect x="170" y="50" width="80" height="40" fill="#D9824F" opacity="0.35" stroke="currentColor"/><text x="210" y="75" text-anchor="middle" fill="currentColor" font-size="13">v = 10</text>
<rect x="280" y="100" width="70" height="40" fill="none" stroke="#D9824F" stroke-dasharray="4"/><text x="315" y="125" text-anchor="middle" fill="currentColor" font-size="12">new (20)</text>
<line x1="80" y1="35" x2="170" y2="65" stroke="currentColor"/><line x1="80" y1="110" x2="170" y2="78" stroke="currentColor" stroke-dasharray="3"/>
<line x1="80" y1="115" x2="280" y2="120" stroke="#D9824F"/>
</svg>
```

```java
public class Main {
    static void modifier(Boite b) { b.v = 10; }
    static void remplacer(Boite b) { b = new Boite(20); b.v = 30; }
    static void echanger(Boite x, Boite y) { Boite t = x; x = y; y = t; }
    public static void main(String[] args) {
        Boite a = new Boite(1), c = new Boite(2);
        modifier(a); System.out.print(a.v + " ");
        remplacer(a); System.out.print(a.v + " ");
        echanger(a, c); System.out.println(a.v + " " + c.v);
    }
}
class Boite { int v; Boite(int v) { this.v = v; } }
```

```sortie
10 10 10 2
```

Java passe **toujours** une copie de ce que contient la variable. Pour un objet, cette copie est une référence : la méthode peut donc **modifier l'objet** (`b.v = 10` se voit dans le main), mais **réaffecter son paramètre** (`b = new Boite(20)`) ne change que sa copie locale. C'est pour ça qu'un `echanger` écrit ainsi n'échange rien.

> [!prof] Phrase attendue à l'examen : « En Java, le passage des paramètres se fait par valeur ; pour un objet, c'est la valeur de la référence qui est copiée. »

## Idée 4 · Héritage : la méthode suit l'objet, l'attribut suit la variable

```java
public class Main {
    public static void main(String[] args) {
        A a = new B();
        System.out.println(a.x + " " + a.f() + " " + a.g());
        B b = (B) a;
        System.out.println(b.x + " " + b.f());
    }
}
class A {
    int x = 1;
    String f() { return "A.f"; }
    String g() { return "A.g>" + f(); }
}
class B extends A {
    int x = 2;
    String f() { return "B.f"; }
}
```

```sortie
1 B.f A.g>B.f
2 B.f
```

| Écrit | Décidé par | Résultat |
|---|---|---|
| `a.f()` | le type **réel** de l'objet (B), à l'exécution | B.f |
| `a.x` | le type **déclaré** de la variable (A), à la compilation | 1 |
| `a.g()` | g n'existe que dans A, mais le `f()` à l'intérieur est un appel sur `this`, qui est un B | A.g>B.f |

> [!piege] Un attribut redéclaré dans la fille **masque** celui de la mère : l'objet B contient deux x. Seules les méthodes (non static) sont redéfinies. Une méthode `static` redéclarée dans la fille est masquée elle aussi, jamais redéfinie.

## Idée 5 · Le constructeur qui appelle une méthode redéfinie

```java
public class Main {
    public static void main(String[] args) { new Fille(); }
}
class Mere {
    Mere() { System.out.println("Mere"); afficher(); }
    void afficher() { System.out.println("Mere.afficher"); }
}
class Fille extends Mere {
    int n = 5;
    String nom = "F";
    Fille() { super(); System.out.println("Fille " + n); }
    void afficher() { System.out.println("Fille.afficher " + n + " " + nom); }
}
```

```sortie
Mere
Fille.afficher 0 null
Fille 5
```

```etapes Ce qui se passe dans new Fille()
Allocation :: L'objet est créé avec tous ses attributs à leur valeur par défaut : n = 0, nom = null.
super() :: Le constructeur de Mere s'exécute d'abord et affiche Mere.
Liaison dynamique :: afficher() est appelée sur un objet Fille : c'est la version de Fille qui tourne, alors que n et nom ne sont pas encore initialisés.
Initialisations de Fille :: Après super(), Java fait n = 5 et nom = "F", puis la suite du constructeur affiche Fille 5.
```

> [!retenir] Ordre de construction : valeurs par défaut → constructeur de la mère → initialisations des attributs de la fille → corps du constructeur de la fille.

## Idée 6 · Integer, == et ArrayList.remove

```java
import java.util.*;
Integer a = 127, b = 127, c = 128, d = 128;
System.out.println((a == b) + " " + (c == d) + " " + c.equals(d));
ArrayList<Integer> l = new ArrayList<>(List.of(5, 1, 7, 1));
l.remove(1);
System.out.println(l);
l.remove(Integer.valueOf(1));
System.out.println(l);
```

```sortie
true false true
[5, 7, 1]
[5, 7]
```

- `==` entre deux `Integer` compare des **références**. Java garde en réserve les Integer de −128 à 127, d'où `true` pour 127 et `false` pour 128. Avec `equals`, c'est toujours juste.
- `l.remove(1)` avec un int retire **l'élément d'indice 1** (le 1 en deuxième position). `remove(Integer.valueOf(1))` retire **la première valeur 1**.

> [!astuce] Le cache des Integer dépasse un peu le cours ; retiens surtout la règle qui le rend inutile : **pour comparer deux objets, toujours equals**, jamais ==.

## Ce qui tombe à l'examen

> [!attention] Aucun sujet du Pr Mouncif n'a encore été vu. Les familles ci-dessous viennent des TD 2 et 3 et des pièges du polycopié ; leur poids à l'examen est supposé.

| Famille | Ce qui coûte des points |
|---|---|
| Boucles avec break, continue, imbriquées | l'itération de trop ou de moins, oublier que continue fait quand même i++ |
| Calculs int, ++, casts | 7 / 2 = 3, x++ renvoie l'ancienne valeur |
| Chaînes | String immuable, concaténation lue de gauche à droite |
| Passage de paramètres | réaffecter un paramètre ne change rien chez l'appelant |
| Héritage | méthode = type réel, attribut = type déclaré, ordre des constructeurs |
| ArrayList et Integer | remove(int) contre remove(Object), == contre equals |

```etapes Répondre à un « qu'affiche » pour avoir tous les points
Recopier la sortie exacte :: Une ligne d'écran par println, avec les espaces entre les valeurs.
Justifier en une phrase :: Le prof note souvent la justification : « x++ renvoie 5 puis x vaut 6 ».
Signaler une erreur :: Si le code ne compile pas ou lève une exception, dis laquelle et à quelle ligne : c'est une réponse, pas un piège à éviter.
```

## S'exercer

```exercice
? Que vaut x à la fin ? `int x = 5; x = x++ + ++x;`
reponse: 12
indice: Note la valeur renvoyée et la valeur de x après chaque opération.
= x++ renvoie 5 (x passe à 6), puis ++x fait passer x à 7 et renvoie 7. x = 5 + 7 = **12**.
? Combien de tours fait `for (int i = 10; i > 0; i /= 2)` ?
reponse: 4
= i vaut 10, 5, 2, 1, puis 0 (division entière) : **4** tours.
? `int[] t = {3, 1, 4, 1, 5, 9};` Que vaut la somme des t[i] pour i impair ?
reponse: 11
= Indices 1, 3, 5 : 1 + 1 + 9 = **11**. Attention, « impair » parle des indices, pas des valeurs.
? Combien de caractères compte `"a" + 1 + 2` ?
reponse: 3
= "a" + 1 donne "a1", puis "a12" : **3** caractères.
```

## Flashcards

```cartes
continue dans un for :: Saute la fin du corps, mais l'incrémentation i++ est quand même faite.
s.toUpperCase(); seul :: Ne change pas s : une String est immuable, il faut écrire s = s.toUpperCase();
1 + 2 + "3" :: "33" : les deux nombres sont additionnés avant de rencontrer la chaîne.
Paramètre objet réaffecté :: b = new ... dans une méthode ne change pas la variable de l'appelant.
a.f() et a.x avec A a = new B() :: La méthode vient de B (type réel), l'attribut vient de A (type déclaré).
Méthode redéfinie appelée dans le constructeur de la mère :: C'est la version de la fille, avec ses attributs encore à 0 ou null.
list.remove(1) sur une ArrayList<Integer> :: Retire l'élément d'indice 1, pas la valeur 1.
```

## QCM du chapitre

```qcm
? Qu'affiche ce code ? `int k = 0; for (int i = 0; i < 5; i++) { if (i == 2) continue; k += i; }` puis `print(k)`
- `10`
+ `8`
- `1`
- `6`
= 0 + 1 + 3 + 4 = 8 : seul i = 2 est sauté, la boucle continue ensuite.

? Même boucle avec `break` à la place de `continue` :
- `8`
- `3`
- `0`
+ `1`
= La boucle s'arrête à i = 2 : k = 0 + 1 = 1.

? Combien de fois `*` est-il affiché ? `for (int i = 0; i < 4; i++) for (int j = 0; j < i; j++) print("*")`
- 16
+ 6
- 10
- 4
= 0 + 1 + 2 + 3 = 6 : j va de 0 à i − 1.

? Qu'affiche `System.out.print("" + 1 + 2 + (3 + 4));` ?
- `10`
- `1234`
- `37`
+ `127`
= La chaîne vide transforme tout en texte : "1", "12", puis les parenthèses calculent 7 : "127".

? Qu'affiche `String s = "poo"; s.concat("java"); System.out.print(s);` ?
- `poojava`
- `java`
+ `poo`
- `javapoo`
= concat renvoie une nouvelle chaîne, ignorée ici. s reste "poo".

? Qu'affiche `System.out.print((int) 'A' + 2);` ?
- `C`
- `A2`
+ `67`
- `65`
= Le code de 'A' est 65, plus 2 : 67. Pour obtenir C, il faut (char) ('A' + 2).

? Qu'affiche `System.out.print("Informatique".substring(2, 5));` ?
- `form`
- `nfo`
+ `for`
- `forma`
= Indices 2, 3, 4 (5 exclu) : f, o, r.

? Qu'affiche ce programme ? `static void f(int[] t, int n) { t[0] = 9; n = 9; t = new int[]{7}; }` appelée avec `int[] t = {1, 2}; int n = 1;`, puis `print(t[0] + " " + n + " " + t.length)`
+ `9 1 2`
- `7 9 1`
- `9 9 2`
- `1 1 2`
= t[0] = 9 modifie le tableau partagé ; n = 9 et t = new … ne touchent que les copies locales.

? `class A { int x = 1; String f() { return "A" + x; } }` et `class B extends A { int x = 2; String f() { return "B" + x; } }`. Qu'affiche `A a = new B(); print(a.x + " " + a.f());` ?
- `2 B2`
- `1 A1`
+ `1 B2`
- `1 B1`
= a.x suit le type déclaré (A) : 1. a.f() suit l'objet (B), et dans B, x désigne le x de B : B2.

? `class X { X() { print("X "); m(); } void m() { print("mX "); } }` et `class Y extends X { int v = 3; Y() { print("Y" + v); } void m() { print("mY" + v + " "); } }`. Qu'affiche `new Y();` ?
- `X mX Y3`
+ `X mY0 Y3`
- `X mY3 Y3`
- `Y3 X mY3`
= Le constructeur de X tourne d'abord et appelle la version de Y, alors que v vaut encore 0. Ensuite v = 3, puis Y3.

? `Integer a = 200, b = 200;` Que vaut `a == b` ?
- `true`
- Erreur de compilation
- Cela dépend du système
+ `false`
= == compare les références et 200 est hors de la réserve −128 à 127 : deux objets distincts. a.equals(b) donne true.

? `ArrayList<Integer> l` contient `[4, 2, 0]`. Après `l.remove(0);`, la liste vaut :
+ `[2, 0]`
- `[4, 2]`
- `[4, 0]`
- `[0]`
= Avec un int, remove retire l'élément d'indice 0, c'est-à-dire 4.

? Qu'affiche `int[] t = new int[3]; System.out.print(t[3]);` ?
- `0`
- `null`
+ Une exception à l'exécution
- Une erreur de compilation
= Les indices valides sont 0, 1, 2. Le compilateur ne vérifie pas les indices : l'erreur arrive à l'exécution.

? Qu'affiche `int i = 0; while (i < 3); { i++; }` ?
- Il affiche 3
+ Rien : le programme boucle sans fin
- Il affiche 0
- Erreur de compilation
= Le point-virgule après le while est une instruction vide : la boucle ne fait rien et i reste 0. Le bloc { i++; } n'en fait pas partie.
```

## Pour viser 18+

```exercice Pour viser 18+
? Qu'affiche ce programme ? Écris la sortie exacte. `class C { static int n = 0; int id; C() { n++; id = n; } }` puis dans le main : `C a = new C(); C b = new C(); a = b; C c = new C();` et `print(a.id + " " + b.id + " " + c.id + " " + C.n)`
= Trois objets sont créés : leurs id valent 1, 2, 3 et C.n vaut 3. Après `a = b`, a désigne le deuxième objet. Sortie : **2 2 3 3**. L'objet n°1 n'est plus référencé, mais le compteur static, partagé, l'a bien compté.
? Qu'affiche ce programme ? `String s = ""; for (int i = 0; i < 4; i++) { if (i % 2 == 0) s = s + i; else s = i + s; }` puis `print(s)`
= i = 0 : s = "0" ; i = 1 : s = "10" ; i = 2 : s = "102" ; i = 3 : s = "3102". Sortie : **3102**. Les impairs s'ajoutent devant, les pairs derrière.
```
