---
id: exceptions
titre: Exceptions · try, catch, finally, throws
seance: Chapitre 4
importance: 4
---

## Avant de commencer

Il faut connaître l'héritage (chapitre 3) : les exceptions sont des **objets**, rangés dans une hiérarchie de classes, et un `catch` sur une classe attrape aussi ses sous-classes.

```exercice Vérifie ton prérequis
? `Chien extends Animal`. Une variable `Animal a` peut-elle désigner un objet `Chien` ? (réponds 1 pour oui, 0 pour non)
reponse: 1
= Oui : un chien **est un** animal. De la même façon, un `catch (Exception e)` attrape une `ArithmeticException`, car c'est une sorte d'Exception.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « filet de sécurité ».** `try` = la zone où l'on marche sur la corde. `catch` = le filet qui rattrape une chute d'un certain type. `finally` = ce qu'on fait toujours en descendant, qu'on soit tombé ou non (fermer le fichier, la connexion).

> [!piege] Dès qu'une exception est levée dans le `try`, **les instructions suivantes du `try` ne s'exécutent pas**. On saute directement au `catch`. Beaucoup d'étudiants croient que le reste du `try` continue.

À la fin, tu sais nommer les exceptions courantes, écrire un `try / catch / finally`, prédire l'ordre des affichages, et choisir entre attraper (`catch`) et déclarer (`throws`).

## Idée 1 · Une exception est un objet

Une exception est une **interruption de l'exécution suite à une erreur**. Elle est représentée par un objet d'une sous-classe de `Throwable` :

```html
<svg viewBox="0 0 440 180" style="width:100%;max-width:520px;display:block;margin:10px auto" role="img" aria-label="Hiérarchie : Throwable se divise en Error et Exception ; Exception contient RuntimeException (ArithmeticException, ArrayIndexOutOfBoundsException, NumberFormatException) et IOException (FileNotFoundException)">
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<rect x="170" y="6" width="100" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="220" y="22" font-weight="700">Throwable</text>
<rect x="40" y="52" width="90" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="85" y="68">Error (grave)</text>
<rect x="270" y="52" width="100" height="24" rx="5" fill="none" stroke="#D9824F" stroke-width="3"/><text x="320" y="68" font-weight="700" fill="#D9824F">Exception</text>
<rect x="160" y="100" width="130" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="225" y="116">RuntimeException</text>
<rect x="330" y="100" width="100" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="380" y="116">IOException</text>
<text x="160" y="146">ArithmeticException</text><text x="160" y="160">ArrayIndexOutOfBounds…</text><text x="160" y="174">NumberFormatException</text>
<text x="380" y="150">FileNotFoundException</text>
</g>
<g stroke="currentColor" stroke-width="2" fill="none"><path d="M220 30V42H85V52M220 42H320V52M320 76V88H225V100M320 88H380V100M225 124V134M380 124V138"/></g>
</svg>
```

| Classe | Sens |
|---|---|
| `Error` | Erreur grave, qui conduit en général à l'arrêt du programme (mémoire épuisée : `OutOfMemoryError`). |
| `Exception` | Événement inattendu, qu'on traite pour que le programme **continue**. |

| Exception | Cause typique |
|---|---|
| `ArithmeticException` | division **entière** par zéro |
| `ArrayIndexOutOfBoundsException` | indice hors du tableau |
| `NumberFormatException` | `Integer.parseInt("abc")` ou `Integer.parseInt("14.5")` |
| `NullPointerException` | méthode appelée sur une référence `null` |
| `IOException`, `FileNotFoundException` | entrée/sortie, fichier introuvable |

> [!attention] La diapo appelle la dernière ligne `OutOfMemoryException` : la vraie classe est **`OutOfMemoryError`**, et c'est une `Error`, pas une `Exception`. La diapo écrit aussi `ArithmeticExcepetion`, `IOExcepetion` : l'orthographe exacte compte dans un `catch`.

## Idée 2 · Ce qui se passe sans try

```java
public class DepassementCapacite {
    public static void main(String[] args) {
        int[] tab = new int[5];
        for (int i = 0; i <= 5; i++) {
            tab[i] = 0;
            System.out.println("case " + i + " remplie");
        }
        System.out.println("fin");
    }
}
```

```sortie
case 0 remplie
case 1 remplie
case 2 remplie
case 3 remplie
case 4 remplie
```

La boucle va jusqu'à `i = 5` (à cause du `<=`), mais le tableau n'a que les indices 0 à 4. Au 6e tour, Java lève une `ArrayIndexOutOfBoundsException`, **le programme s'arrête** et « fin » ne s'affiche jamais. Le message d'erreur part sur la sortie d'erreur.

> [!retenir] Une exception non attrapée **arrête le programme**. C'est tout l'intérêt de `try / catch` : garder la main.

## Idée 3 · try et catch

```java
public class DivisionZero {
    public static void main(String[] args) {
        int a = 3, b = 0;
        try {
            System.out.println("avant la division");
            System.out.println("Résultat de la division : " + a / b);
            System.out.println("après la division");
        } catch (ArithmeticException e) {
            System.out.println("Une exception s'est produite : " + e.getMessage());
        }
        System.out.println("La suite du programme");
    }
}
```

```sortie
avant la division
Une exception s'est produite : / by zero
La suite du programme
```

```etapes Le chemin de l'exécution
try { :: On entre dans la zone surveillée. « avant la division » s'affiche.
a / b :: b vaut 0 : Java crée un objet ArithmeticException et **quitte le try immédiatement**.
« après la division » :: **Sautée** : on ne revient jamais dans le try.
catch (ArithmeticException e) :: Le type correspond : le bloc s'exécute. `e.getMessage()` vaut « / by zero ».
Après le catch :: Le programme **continue** normalement : « La suite du programme ».
```

> [!piege] `3.0 / 0` ne lève **pas** d'exception : la division **réelle** par zéro donne `Infinity`. Seule la division **entière** par zéro lève `ArithmeticException`.

On peut enchaîner plusieurs `catch`, du **plus précis au plus général** :

```java
public class PlusieursCatch {
    public static void main(String[] args) {
        String[] saisies = { "12", "abc", "0" };
        for (String s : saisies) {
            try {
                int n = Integer.parseInt(s);
                System.out.println("100 / " + n + " = " + 100 / n);
            } catch (NumberFormatException e) {
                System.out.println("\"" + s + "\" n'est pas un entier");
            } catch (ArithmeticException e) {
                System.out.println("division par zéro");
            }
        }
    }
}
```

```sortie
100 / 12 = 8
"abc" n'est pas un entier
division par zéro
```

## Idée 4 · finally : toujours exécuté

```java
public class TestFinally {
    static void diviser(int a, int b) {
        try {
            System.out.println("Résultat : " + a / b);
        } catch (ArithmeticException e) {
            System.out.println("Une exception s'est produite");
        } finally {
            System.out.println("Bloc finally");
        }
    }
    public static void main(String[] args) {
        diviser(6, 3);
        diviser(6, 0);
    }
}
```

```sortie
Résultat : 2
Bloc finally
Une exception s'est produite
Bloc finally
```

Avec ou sans exception, `finally` s'exécute. On y met la **fermeture des ressources** (fichier, connexion à la base).

> [!attention] Dans la diapo (exemple 6), le `catch` attrape `AxceptionException`, et dans l'exemple 4 `EXCeption` : ces classes n'existent pas. Il faut `ArithmeticException` (ou `Exception`). Dans l'exemple 4, la variable `ch` est aussi utilisée après le `try` sans avoir été initialisée : le compilateur refuse (`variable ch might not have been initialized`). Il faut écrire `String ch = "";`.

## Idée 5 · throws : déclarer au lieu d'attraper

Une méthode qui peut lever une exception **sans l'attraper** doit l'annoncer dans son en-tête avec **`throws`**.

```java nontest
import java.io.*;

public class IOExceptionTest {
    public static void main(String[] args) throws IOException {
        BufferedReader clav = new BufferedReader(new InputStreamReader(System.in));
        System.out.println("Entrer une information : ");
        String ch = clav.readLine();          // peut lever IOException
        System.out.println("L'information saisie : " + ch);
    }
}
```

| Exception | Obligation |
|---|---|
| `IOException`, `SQLException`, `InterruptedException` (exceptions **contrôlées**) | Il faut **soit** un `try/catch`, **soit** `throws` dans l'en-tête. Sinon : erreur de compilation. |
| `RuntimeException` et ses filles (`ArithmeticException`, `NullPointerException`…) | Aucune obligation : on peut les attraper si on veut. |

> [!retenir] C'est pour ça que les mains des TP 3 et 5 s'écrivent `public static void main(String[] args) throws IOException` (fichiers) ou `throws SQLException` (bases de données), et que la correction des threads écrit `throws InterruptedException` (à cause de `join()`).

On peut aussi **lever** soi-même une exception avec `throw` (sans s) :

```java
public class Lever {
    static void inscrire(int age) {
        if (age < 0) throw new IllegalArgumentException("âge négatif : " + age);
        System.out.println("inscrit, âge " + age);
    }
    public static void main(String[] args) {
        try {
            inscrire(20);
            inscrire(-3);
        } catch (IllegalArgumentException e) {
            System.out.println("Refusé : " + e.getMessage());
        }
    }
}
```

```sortie
inscrit, âge 20
Refusé : âge négatif : -3
```

## Niveau examen · suivre une exception à la trace

**1. Le chemin d'exécution avec `finally`.** Dès qu'une exception est levée, le reste du `try` est **sauté** ; on entre dans le `catch` qui correspond ; le `finally` s'exécute **dans tous les cas** ; puis le programme continue après le bloc.

```java
public class Main {
    public static void main(String[] args) {
        try {
            System.out.print("1");
            int z = 1 / 0;
            System.out.print("2");
        } catch (ArithmeticException e) {
            System.out.print("3");
        } finally {
            System.out.print("4");
        }
        System.out.println("5");
    }
}
```

```sortie
1345
```

**2. `finally` s'exécute même après un `return`.**

```java
public class Main {
    static int f() {
        try {
            return 1;
        } finally {
            System.out.print("F");
        }
    }
    public static void main(String[] args) {
        System.out.println(f());
    }
}
```

```sortie
F1
```

**3. Propagation : l'exception remonte les appels jusqu'au premier `catch` adapté.** Les instructions qui suivent l'appel fautif, dans chaque méthode traversée, ne s'exécutent pas.

```java
public class Main {
    static void c() { System.out.print("c "); int[] t = new int[2]; t[2] = 1; System.out.print("c2 "); }
    static void b() { System.out.print("b "); c(); System.out.print("b2 "); }
    public static void main(String[] args) {
        try { b(); } catch (ArrayIndexOutOfBoundsException e) { System.out.print("main "); }
        System.out.println("fin");
    }
}
```

```sortie
b c main fin
```

**4. Un cas d'examen réel : lire des notes au clavier sans planter.** `Integer.parseInt` lève `NumberFormatException` sur une saisie non numérique (ou vide). On met le `try` **dans** la boucle pour continuer après une erreur.

```java
public class Main {
    public static void main(String[] args) {
        String[] saisies = {"12", "12a", "", "7"};
        int somme = 0, erreurs = 0;
        for (String s : saisies) {
            try {
                somme += Integer.parseInt(s);
            } catch (NumberFormatException e) {
                erreurs++;
            }
        }
        System.out.println(somme + " " + erreurs);
    }
}
```

```sortie
19 2
```

**5. Exception personnalisée.** On hérite d'`Exception` (exception **contrôlée** : il faut la déclarer avec `throws` ou la capturer) ou de `RuntimeException` (non contrôlée).

```java
public class Main {
    static void retirer(double solde, double montant) throws SoldeInsuffisant {
        if (montant > solde) throw new SoldeInsuffisant("Il manque " + (montant - solde) + " DH");
        System.out.println("Retrait de " + montant + " DH");
    }
    public static void main(String[] args) {
        try {
            retirer(500, 200);
            retirer(500, 800);
            System.out.println("fin du try");
        } catch (SoldeInsuffisant e) {
            System.out.println("Erreur : " + e.getMessage());
        }
    }
}
class SoldeInsuffisant extends Exception {
    SoldeInsuffisant(String msg) { super(msg); }
}
```

```sortie
Retrait de 200.0 DH
Erreur : Il manque 300.0 DH
```

> [!piege] L'ordre des `catch` : du **plus précis** au **plus général**. Écrire `catch (Exception e)` avant `catch (NumberFormatException e)` ne compile pas : le second bloc serait inaccessible.

| | Contrôlée (checked) | Non contrôlée (unchecked) |
|---|---|---|
| Hérite de | `Exception` (hors RuntimeException) | `RuntimeException` |
| Exemples | `IOException`, `FileNotFoundException`, exception métier | `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException`, `NumberFormatException` |
| Obligation | `throws` ou `try/catch`, sinon erreur de compilation | Aucune |

## Ce qui tombe à l'examen

> [!prof] Les contrôles n'ont pas d'exercice dédié aux exceptions, mais `throws IOException` apparaît dès qu'on lit au clavier ou qu'on écrit un fichier (relevé dans un fichier en 2022-2023). Un `main` sans `throws` ni `try` ne compile pas : c'est un point perdu bêtement.

> [!retenir] Ordre des `catch` : du plus **précis** au plus **général** (`NumberFormatException` avant `Exception`). Dans l'autre sens, le compilateur refuse le second `catch`.

> [!astuce] Une saisie de nombre robuste en trois lignes : `try { return Integer.parseInt(s); } catch (NumberFormatException e) { return -1; }`. Le correcteur apprécie qu'une saisie fausse ne fasse pas planter le programme.

## S'exercer

```exercice Prédire
? Dans `DivisionZero`, on remplace `b = 0` par `b = 1`. Combien de lignes s'affichent ?
reponse: 4
= « avant la division », « Résultat de la division : 3 », « après la division », « La suite du programme » : **4** lignes. Le `catch` n'est pas exécuté.

? Dans `TestFinally`, on ajoute `diviser(9, 0);`. Combien de fois « Bloc finally » s'affiche-t-il en tout ?
reponse: 3
= Une fois par appel, avec ou sans exception : **3**.

? Dans `DepassementCapacite`, combien de lignes « case … remplie » s'affichent si on écrit `i < 5` ?
reponse: 5
= Les cases 0 à 4, puis « fin » s'affiche aussi : il n'y a plus d'exception.

? Écris une méthode `static int lireEntier(String s)` qui renvoie l'entier contenu dans s, ou −1 si s n'est pas un entier.
indice: Integer.parseInt lève NumberFormatException.
= `static int lireEntier(String s) {`
`  try { return Integer.parseInt(s); }`
`  catch (NumberFormatException e) { return -1; }`
`}`
```

## Flashcards

```cartes
Exception : définition ? :: Interruption de l'exécution d'un programme suite à une erreur ; c'est un objet d'une sous-classe de Throwable.
Error ou Exception ? :: Error : erreur grave, arrêt du programme. Exception : événement inattendu qu'on traite pour continuer.
Exception levée par 5 / 0 (entiers) ? :: ArithmeticException
Exception levée par Integer.parseInt("abc") ? :: NumberFormatException
Que se passe-t-il dans le try après l'instruction qui lève l'exception ? :: Rien : on saute directement au catch.
Quand s'exécute finally ? :: Toujours, avec ou sans exception.
throws ou throw ? :: throws dans l'en-tête (j'annonce que je laisse passer) ; throw dans le corps (je lève une exception).
Exceptions qui obligent à try/catch ou throws ? :: Les exceptions contrôlées : IOException, SQLException, InterruptedException…
```

## QCM du chapitre

```qcm
? Quelle exception lève `int x = 10 / 0;` ?
+ `ArithmeticException`
- `NumberFormatException`
- `NullPointerException`
= Division entière par zéro. En réel (`10.0 / 0`), on obtiendrait `Infinity` sans exception.

? `int[] t = new int[3]; t[3] = 1;` lève…
- `NullPointerException`
+ `ArrayIndexOutOfBoundsException`
- `ArithmeticException`
= Les indices valides sont 0, 1 et 2.

? Une instruction du `try` lève une exception attrapée par un `catch`. Les instructions suivantes du `try`…
- s'exécutent après le `catch`
+ ne s'exécutent pas
- s'exécutent avant le `catch`
= On quitte le `try` immédiatement pour le `catch`, et on n'y revient pas.

? Quand le bloc `finally` s'exécute-t-il ?
- Seulement si une exception a été levée
- Seulement si aucune exception n'a été levée
+ Dans tous les cas
= C'est sa raison d'être : fermer les ressources quoi qu'il arrive.

? Que signifie `void lire() throws IOException` ?
+ La méthode peut laisser passer une IOException sans l'attraper
- La méthode lève une IOException à chaque appel, quoi qu'il arrive
- La méthode attrape elle-même les IOException qui surviennent
= `throws` annonce que l'appelant devra gérer l'exception.

? Laquelle de ces exceptions oblige à écrire `try/catch` ou `throws` ?
- `ArithmeticException`
- `NullPointerException`
+ `IOException`
= `IOException` est une exception contrôlée. Les `RuntimeException` ne l'imposent pas.

? Dans quel ordre écrire deux `catch` pour `NumberFormatException` et `Exception` ?
+ `NumberFormatException` d'abord, `Exception` ensuite
- `Exception` d'abord, `NumberFormatException` ensuite
- L'ordre n'a pas d'importance
= Du plus précis au plus général. Dans l'autre ordre, le second `catch` est inatteignable et le code ne compile pas.

? `Integer.parseInt("14.5")` lève…
- rien, elle renvoie 14
+ `NumberFormatException`
- `ArithmeticException`
= « 14.5 » n'est pas l'écriture d'un entier. Il faut `Double.parseDouble`.

? Quelle est la mère commune d'`Error` et d'`Exception` ?
- `RuntimeException`
- `Object` directement
+ `Throwable`
= `Throwable` (qui hérite elle-même d'`Object`).

? Pourquoi la diapo nomme-t-elle à tort `OutOfMemoryException` ?
- Parce que cette classe s'appelle `MemoryException`
+ Parce que la vraie classe est `OutOfMemoryError`, une erreur grave
- Parce qu'elle n'existe qu'en C++
= La mémoire épuisée est une `Error` : on ne la traite pas, le programme s'arrête.

? `try {{ print(1); 1/0; print(2); }} catch (ArithmeticException) {{ print(3); }} finally {{ print(4); }} println(5);` Sortie ?
+ `1345`
- `12345`
- `1245`
- `135`
= L'instruction après 1/0 est sautée ; catch, finally, puis la suite.

? `static int f() {{ try {{ return 1; }} finally {{ print("F"); }} }}` Qu'affiche `println(f())` ?
- `1`
+ `F1`
- `1F`
- `F`
= finally s'exécute avant que la valeur ne soit rendue à l'appelant.

? main appelle b(), qui appelle c() ; c() déborde d'un tableau ; seul main capture. Sortie ?
- `b c c2 b2 main fin`
- `b c main`
+ `b c main fin`
- `b c b2 main fin`
= Les instructions après l'appel fautif, dans c() et dans b(), sont sautées.

? On additionne `parseInt` de "12", "12a", "" et "7" en ignorant les erreurs. Qu'affiche `somme + " " + erreurs` ?
- `19 1`
- `12 2`
- `Le programme s'arrête`
+ `19 2`
= "12a" et la chaîne vide lèvent NumberFormatException.

? `retirer(500, 200)` puis `retirer(500, 800)` dans un même try ; la 2e lève SoldeInsuffisant. Sortie ?
+ `Retrait de 200.0 DH / Erreur : Il manque 300.0 DH`
- `Retrait de 200.0 DH / Erreur : Il manque 300.0 DH / fin du try`
- `Erreur : Il manque 300.0 DH`
- `Retrait de 200.0 DH / fin du try`
= Après l'exception, « fin du try » n'est pas affiché.

? On écrit `catch (Exception e)` puis `catch (NumberFormatException e)`. Que se passe-t-il ?
- Le second catch prend le relais si le premier échoue
+ Erreur de compilation : le second catch est inaccessible
- Chaque catch s'exécute, dans l'ordre
- Le programme plante à l'exécution
= Les catch vont du plus précis au plus général.

? Une méthode lève une exception qui hérite d'`Exception` (pas de RuntimeException). Que faut-il ?
- Rien, Java la gère tout seul
- La faire hériter de Thread
+ La déclarer avec throws ou la capturer
- Ajouter un finally obligatoire
= C'est une exception contrôlée.

? Laquelle de ces exceptions est contrôlée (checked) ?
- `NullPointerException`
- `ArithmeticException`
- `NumberFormatException`
+ `FileNotFoundException`
= FileNotFoundException hérite d'IOException ; les trois autres héritent de RuntimeException.
```
