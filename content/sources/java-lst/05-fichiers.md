---
id: fichiers
titre: Fichiers · File, flux binaires, flux de caractères
seance: Chapitre 5
importance: 4
---

## Avant de commencer

Il faut savoir écrire un `try / catch` et connaître `throws IOException` (chapitre 4) : presque toutes les opérations sur les fichiers peuvent échouer (fichier absent, disque plein).

```exercice Vérifie ton prérequis
? Une méthode appelle `readLine()`, qui peut lever une `IOException`, sans `try/catch`. Que doit-elle écrire dans son en-tête ?
= **`throws IOException`**. Sinon le code ne compile pas, car `IOException` est une exception contrôlée.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « tuyau ».** Un flux (stream) est un tuyau à sens unique entre le programme et un fichier. On l'**ouvre**, on fait passer les données (**traitement**), on le **ferme**. Le choix de la classe dépend de deux questions : lire ou écrire ? texte ou binaire ?

> [!piege] Un fichier binaire se relit **dans le même ordre** et **avec les mêmes types** qu'à l'écriture. Écrire `writeUTF`, `writeInt`, `writeChar` puis relire avec `readChar` en premier donne des valeurs absurdes. L'exemple 3 de la diapo fait exactement cette erreur.

À la fin, tu sais choisir la bonne classe de flux, écrire puis relire un fichier texte ligne par ligne, et un fichier binaire.

## Idée 1 · Deux familles de flux

```html
<svg viewBox="0 0 460 170" style="width:100%;max-width:540px;display:block;margin:10px auto" role="img" aria-label="Les flux se divisent en flux binaires (InputStream, OutputStream) et flux de caractères (Reader, Writer), chacun avec ses classes de lecture et d'écriture">
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<rect x="190" y="5" width="80" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="230" y="21" font-weight="700">Fichier</text>
<rect x="40" y="50" width="160" height="24" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><text x="120" y="66" font-weight="700">flux binaires</text>
<rect x="260" y="50" width="160" height="24" rx="5" fill="none" stroke="#D9824F" stroke-width="3"/><text x="340" y="66" font-weight="700" fill="#D9824F">flux de caractères (texte)</text>
<text x="75" y="96" font-weight="700">InputStream</text><text x="75" y="112">DataInputStream</text><text x="75" y="126">BufferedInputStream</text>
<text x="170" y="96" font-weight="700">OutputStream</text><text x="170" y="112">DataOutputStream</text><text x="170" y="126">BufferedOutputStream</text>
<text x="295" y="96" font-weight="700">Reader</text><text x="295" y="112">FileReader</text><text x="295" y="126">BufferedReader</text>
<text x="395" y="96" font-weight="700">Writer</text><text x="395" y="112">FileWriter</text><text x="395" y="126">PrintWriter</text><text x="395" y="140">BufferedWriter</text>
<text x="75" y="160" font-size="10">lecture</text><text x="170" y="160" font-size="10">écriture</text><text x="295" y="160" font-size="10">lecture</text><text x="395" y="160" font-size="10">écriture</text>
</g>
<g stroke="currentColor" stroke-width="2" fill="none"><path d="M230 29V40H120V50M230 40H340V50M120 74V82M340 74V82"/></g>
</svg>
```

Toutes ces classes sont dans **`java.io`** : on commence par `import java.io.*;`.

| Question | Réponse | Classes |
|---|---|---|
| Je lis/écris du **texte** (lignes, noms, nombres en clair) | flux de caractères | `FileReader` + `BufferedReader` ; `PrintWriter`, `FileWriter` |
| Je lis/écris des **valeurs typées** (int, double…) en binaire | flux binaires | `DataInputStream`, `DataOutputStream` |

Le cycle est toujours le même : **ouverture → traitement → fermeture** (`close()`).

## Idée 2 · La classe File : décrire un fichier

`File` représente un fichier ou un dossier **sans l'ouvrir**. Elle sert à interroger ou manipuler le système de fichiers.

| Méthode | Rôle |
|---|---|
| `getName()` | nom du fichier |
| `getParent()` | dossier parent |
| `exists()` | le fichier existe-t-il ? |
| `isFile()`, `isDirectory()` | fichier ou dossier ? |
| `canRead()`, `canWrite()` | droits |
| `length()` | taille en octets |
| `mkdir()` | crée un dossier |
| `createNewFile()` | crée un fichier vide |
| `delete()`, `renameTo(f)` | supprime, renomme |

```java
import java.io.File;
import java.io.IOException;

public class TestFile {
    public static void main(String[] args) throws IOException {
        File f = new File("test.txt");
        System.out.println("Nom : " + f.getName());
        System.out.println("Existe ? " + f.exists());
        System.out.println("Créé ? " + f.createNewFile());
        System.out.println("Existe ? " + f.exists() + ", fichier ? " + f.isFile() + ", taille " + f.length());
        f.delete();
    }
}
```

```sortie
Nom : test.txt
Existe ? false
Créé ? true
Existe ? true, fichier ? true, taille 0
```

> [!attention] La diapo écrit `CreateNewFile()` avec une majuscule : la méthode s'appelle **`createNewFile()`** (et elle déclare `throws IOException`).

## Idée 3 · Écrire puis lire un fichier texte

C'est ce que demande l'exercice 2 du **TP 3** : enregistrer des personnes, puis relister le fichier.

```java
import java.io.*;

public class FichierTexte {
    public static void main(String[] args) throws IOException {
        // 1. écriture
        PrintWriter ecrivain = new PrintWriter(new FileWriter("personnes.txt"));
        ecrivain.println("Tazi Omar 2001");
        ecrivain.println("Alami Sara 2002");
        ecrivain.println("Bennani Yassine 2000");
        ecrivain.close();

        // 2. lecture ligne par ligne
        BufferedReader lecteur = new BufferedReader(new FileReader("personnes.txt"));
        String ligne;
        int n = 0;
        while ((ligne = lecteur.readLine()) != null) {
            String[] champs = ligne.split(" ");
            n++;
            System.out.println(n + ". " + champs[1] + " " + champs[0] + ", né(e) en " + champs[2]);
        }
        lecteur.close();
    }
}
```

```sortie
1. Omar Tazi, né(e) en 2001
2. Sara Alami, né(e) en 2002
3. Yassine Bennani, né(e) en 2000
```

```etapes La boucle de lecture
new BufferedReader(new FileReader(...)) :: On ouvre le fichier en lecture. `FileReader` lit des caractères, `BufferedReader` ajoute un tampon et la méthode `readLine()`.
ligne = lecteur.readLine() :: Lit **une ligne entière**, sans le retour à la ligne.
!= null :: À la fin du fichier, `readLine()` renvoie **null** : c'est le signal d'arrêt.
ligne.split(" ") :: Découpe la ligne en champs : nom, prénom, année.
lecteur.close() :: On ferme le flux.
```

> [!retenir] Le motif `while ((ligne = br.readLine()) != null)` est à connaître par cœur. Les parenthèses autour de l'affectation sont obligatoires.

> [!piege] Avec `PrintWriter`, **oublier `close()`** peut laisser le fichier **vide** : les lignes restent dans le tampon et ne sont jamais écrites sur le disque.

Pour le TP 3, il reste à **trier par nom** avant d'afficher : on range les personnes dans un tableau et on compare les noms avec `compareTo`. La correction utilise un tri à bulles :

```java nontest
for (int k = 0; k < i; k++)
    for (int j = 0; j < i - 1; j++)
        if (tab[j].nom.compareTo(tab[j + 1].nom) > 0) {
            Personne p = tab[j]; tab[j] = tab[j + 1]; tab[j + 1] = p;
        }
```

## Idée 4 · Les fichiers binaires : DataOutputStream et DataInputStream

```java
import java.io.*;

public class FichierBinaire {
    public static void main(String[] arg) throws IOException {
        DataOutputStream ecrivain = new DataOutputStream(new FileOutputStream("test.bin"));
        ecrivain.writeUTF("Bonjour");
        ecrivain.writeInt(5);
        ecrivain.writeChar('a');
        ecrivain.writeBoolean(false);
        System.out.println(ecrivain.size() + " octets écrits");
        ecrivain.close();

        DataInputStream lecture = new DataInputStream(new FileInputStream("test.bin"));
        System.out.println(lecture.readUTF());
        System.out.println(lecture.readInt());
        System.out.println(lecture.readChar());
        System.out.println(lecture.readBoolean());
        lecture.close();
    }
}
```

```sortie
16 octets écrits
Bonjour
5
a
false
```

```grille Les 16 octets de test.bin
#cols: Écrit par | Octets
writeUTF("Bonjour") | *9 (2 pour la longueur + 7 lettres)
writeInt(5) | !4
writeChar('a') | 2
writeBoolean(false) | 1
```

> [!attention] L'exemple 3 de la diapo relit le fichier avec `readChar()` en premier, puis `readInt()`, puis `readBoolean()` : l'ordre ne correspond pas à l'écriture (`writeUTF`, `writeInt`, `writeChar`, `writeBoolean`), donc les valeurs lues sont fausses. De plus, le fichier est ouvert sous le nom `" test,txt"` (virgule et espace) au lieu de `"test.txt"` : le fichier n'est pas trouvé (`FileNotFoundException`). Et un fichier binaire porte plutôt l'extension `.bin` ou `.dat` : on ne peut pas le lire dans un éditeur de texte.

## Idée 5 · Copier un fichier caractère par caractère

L'exemple 8 du cours copie `original.txt` dans `copie.txt` avec `FileReader` / `FileWriter`. `read()` renvoie le code du caractère lu, ou **−1** en fin de fichier.

```java
import java.io.*;

public class CopieTxt {
    public static void main(String[] arg) throws IOException {
        FileWriter w = new FileWriter("original.txt");
        w.write("FST Beni Mellal\nLST Info\n");
        w.close();

        FileReader entree = new FileReader("original.txt");
        FileWriter sortie = new FileWriter("copie.txt");
        int c, nb = 0;
        while ((c = entree.read()) != -1) {
            sortie.write(c);
            nb++;
        }
        entree.close();
        sortie.close();
        System.out.println(nb + " caractères copiés");
    }
}
```

```sortie
25 caractères copiés
```

> [!attention] La diapo importe `javax.io.*` : ce paquetage n'existe pas, c'est **`java.io.*`**. L'exemple 6 mélange trois noms pour la même variable (`LectureAvecBuffer`, `lectureAvecBuffer`, `lectureAvecBuffered`) et écrit `FileNotFounfException` : Java distingue les majuscules, le code ne compile pas tel quel.

> [!astuce] Pour lire des **nombres** dans un fichier texte (exemple 7 : faire la somme des entiers d'un fichier), le cours utilise `StreamTokenizer`. Une solution plus simple et plus courante aujourd'hui : `Scanner sc = new Scanner(new File("nombres.txt")); while (sc.hasNextInt()) somme += sc.nextInt();`.

## Niveau examen · écrire puis relire un fichier sans perdre de données

La dernière question du contrôle 2022-2023 demande d'**écrire un relevé dans un fichier**. Trois détails coûtent des points : écraser au lieu d'ajouter, oublier de fermer, mal découper la ligne relue.

**1. Écrire, ajouter, relire et calculer.** `new FileWriter(f)` **écrase** le fichier ; `new FileWriter(f, true)` **ajoute** à la fin. `readLine()` renvoie `null` à la fin du fichier. `split(";")` découpe une ligne en champs.

```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        File f = File.createTempFile("releve", ".txt");
        try (PrintWriter pw = new PrintWriter(new FileWriter(f))) {
            pw.println("Alami;15.5");
            pw.println("Tazi;9.75");
        }
        try (PrintWriter pw = new PrintWriter(new FileWriter(f, true))) {
            pw.println("Naciri;12");
        }
        int n = 0;
        double somme = 0;
        try (BufferedReader br = new BufferedReader(new FileReader(f))) {
            String ligne;
            while ((ligne = br.readLine()) != null) {
                String[] champs = ligne.split(";");
                somme += Double.parseDouble(champs[1]);
                n++;
            }
        }
        System.out.println(n + " lignes, moyenne " + somme / n);
        f.delete();
    }
}
```

```sortie
3 lignes, moyenne 12.416666666666666
```

**2. Le piège de l'écrasement.** Ouvrir le fichier sans `true` à chaque tour de boucle ne garde que la dernière écriture.

```java
import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        File f = File.createTempFile("t", ".txt");
        for (int i = 1; i <= 3; i++) {
            try (PrintWriter pw = new PrintWriter(new FileWriter(f))) { pw.println("ligne " + i); }
        }
        try (BufferedReader br = new BufferedReader(new FileReader(f))) {
            String l;
            while ((l = br.readLine()) != null) System.out.println(l);
        }
        f.delete();
    }
}
```

```sortie

```

> [!retenir] Le `try (...)` avec ressources ferme le fichier tout seul, même en cas d'exception. Sans lui, il faut appeler `close()` dans un `finally` : un `PrintWriter` non fermé peut laisser le fichier **vide**, car les données restent dans le tampon.

> [!piege] `while (br.readLine() != null) System.out.println(br.readLine());` lit **deux** lignes par tour et en saute une sur deux. On range la ligne lue dans une variable, comme ci-dessus.

| Besoin | Classe à citer |
|---|---|
| Écrire du texte ligne par ligne | `PrintWriter` sur `FileWriter` |
| Ajouter à la fin | `new FileWriter(nom, true)` |
| Lire ligne par ligne | `BufferedReader` sur `FileReader`, `readLine()` |
| Exception à gérer | `IOException` (contrôlée) : `throws` ou `try/catch` |

## Ce qui tombe à l'examen

> [!prof] Contrôle 2022-2023, dernière question : écrire le relevé d'un étudiant dans un **fichier texte**. Les fichiers peuvent aussi remplacer les threads comme second exercice.

```etapes Écrire puis relire un fichier texte
Écrire :: `PrintWriter pw = new PrintWriter(new FileWriter("releve.txt"));` puis `pw.println(...)` pour chaque ligne.
Fermer :: `pw.close();` : sans lui, le fichier peut rester vide.
Lire :: `BufferedReader br = new BufferedReader(new FileReader("releve.txt"));` puis la boucle `while ((ligne = br.readLine()) != null)`.
Découper :: `String[] champs = ligne.split(" ");` puis `Double.parseDouble(champs[2])`.
```

> [!piege] Relire un fichier binaire dans un autre ordre que celui de l'écriture (`writeUTF` puis `writeInt`, relu avec `readInt` puis `readUTF`) : les octets sont mal interprétés. On relit **dans le même ordre**.

## S'exercer

```exercice Applique
? Combien d'octets occupe un fichier dans lequel on a écrit uniquement `writeInt(7)` puis `writeInt(8)` ?
reponse: 8
= Un `int` occupe 4 octets : 4 + 4 = **8**.

? Combien d'octets écrit `writeUTF("FST")` ?
reponse: 5
= 2 octets pour la longueur + 3 lettres = **5**.

? Un fichier texte contient 3 lignes. Combien de fois `readLine()` est-il appelé dans la boucle `while ((ligne = br.readLine()) != null)` ?
reponse: 4
= 3 appels renvoient une ligne, le 4e renvoie `null` et arrête la boucle : **4** appels.

? Écris une méthode `static int compterLignes(String nom) throws IOException` qui renvoie le nombre de lignes d'un fichier texte.
= `BufferedReader br = new BufferedReader(new FileReader(nom));`
`int n = 0;`
`while (br.readLine() != null) n++;`
`br.close();`
`return n;`
```

## Flashcards

```cartes
Les trois étapes d'utilisation d'un flux ? :: Ouverture, traitement (lecture ou écriture), fermeture (close).
Classes mères des flux binaires ? :: InputStream (lecture) et OutputStream (écriture).
Classes mères des flux de caractères ? :: Reader (lecture) et Writer (écriture).
Lire un fichier texte ligne par ligne ? :: BufferedReader br = new BufferedReader(new FileReader(nom)); while ((l = br.readLine()) != null) ...
Que renvoie readLine() en fin de fichier ? :: null
Que renvoie read() en fin de fichier ? :: -1
Règle d'or des fichiers binaires ? :: Relire dans le même ordre et avec les mêmes types qu'à l'écriture.
Taille de writeInt, writeChar, writeBoolean ? :: 4, 2 et 1 octet(s).
La classe File ouvre-t-elle le fichier ? :: Non : elle le décrit (nom, existence, taille, droits) et permet de créer, supprimer, renommer.
```

## QCM du chapitre

```qcm
? Dans quel paquetage se trouvent les classes de flux ?
- `java.util`
+ `java.io`
- `javax.io`
= `java.io`. Le paquetage `javax.io` de la diapo n'existe pas.

? Quelle classe ajoute la méthode `readLine()` ?
- `FileReader`
+ `BufferedReader`
- `DataInputStream`
= `BufferedReader` lit par lignes grâce à son tampon. On l'enveloppe autour d'un `FileReader`.

? Que renvoie `readLine()` quand le fichier est terminé ?
- Une chaîne vide `""`
+ `null`
- −1
= `null`. C'est `read()` (un caractère) qui renvoie −1.

? Pour enregistrer un `int` et un `double` en binaire, on utilise…
+ `DataOutputStream` avec `writeInt` et `writeDouble`
- `PrintWriter` avec `println` pour chaque valeur
- `FileReader` avec `read` puis un cast en `int`
= `PrintWriter` écrit du **texte**. Les valeurs binaires typées passent par `DataOutputStream`.

? On écrit `writeUTF`, puis `writeInt`. On relit avec `readInt`, puis `readUTF`. Que se passe-t-il ?
- Les valeurs sont relues correctement, l'ordre n'a pas d'importance
+ Les valeurs lues sont fausses (ou une exception est levée)
- Java réordonne automatiquement les lectures selon les types
= Un fichier binaire ne contient pas d'étiquettes : il faut relire dans le même ordre.

? Que se passe-t-il si on oublie `close()` sur un `PrintWriter` ?
- Rien, le fichier est fermé à la fin de `main`
+ Le fichier peut rester vide : les données restent dans le tampon
- Le programme ne compile pas
= `close()` vide le tampon sur le disque. Sans lui, on peut perdre les écritures.

? Quelle méthode de `File` teste si le fichier est présent sur le disque ?
- `isFile()`
+ `exists()`
- `canRead()`
= `exists()`. `isFile()` teste en plus que c'est un fichier et pas un dossier.

? Combien d'octets écrit `writeChar('a')` ?
- 1
+ 2
- 4
= Un `char` Java fait 16 bits, soit 2 octets.

? Pourquoi un `main` qui lit un fichier s'écrit-il souvent `throws IOException` ?
- Pour accélérer la lecture
+ Parce que `IOException` est contrôlée : il faut l'attraper ou la déclarer
- Parce que `main` doit toujours déclarer une exception
= Sans `try/catch` ni `throws`, le compilateur refuse.

? Pour découper la ligne `"Alami Sara 2002"` en trois champs, on écrit…
- `ligne.substring(" ")`
+ `ligne.split(" ")`
- `ligne.charAt(" ")`
= `split` renvoie un tableau de chaînes : `{"Alami", "Sara", "2002"}`.

? On écrit 2 lignes (FileWriter normal), puis on en ajoute 1 avec `new FileWriter(f, true)`, notes 15.5, 9.75 et 12. Sortie du calcul ?
+ `3 lignes, moyenne 12.416666666666666`
- `1 lignes, moyenne 12.0`
- `2 lignes, moyenne 12.625`
- `3 lignes, moyenne 12.0`
= Le mode ajout garde les deux premières lignes : (15.5 + 9.75 + 12) / 3.

? Dans une boucle de 3 tours, on ouvre `new FileWriter(f)` et on écrit « ligne i ». Que contient le fichier à la fin ?
- `ligne 1 / ligne 2 / ligne 3`
+ ``
- `ligne 1`
- `Rien, il est vide`
= Chaque ouverture sans true écrase le contenu précédent.

? Que renvoie `readLine()` quand la fin du fichier est atteinte ?
- `""` (chaîne vide)
- `-1`
+ `null`
- Elle lève EOFException
= C'est le test de la boucle : `(ligne = br.readLine()) != null`.

? Un PrintWriter n'est jamais fermé. Quel risque ?
- Le fichier est supprimé
- Le programme ne compile pas
- Les lignes sont doublées
+ Le fichier reste vide ou incomplet
= Les données restent dans le tampon tant qu'on ne ferme pas (ou ne vide pas) le flux.

? `while (br.readLine() != null) System.out.println(br.readLine());` Quel est le défaut ?
+ Une ligne sur deux est sautée
- La dernière ligne est lue deux fois
- La boucle ne s'arrête jamais
- Le fichier est écrasé
= Chaque tour appelle readLine() deux fois.

? Que donne `"Alami;15.5".split(";")[1]` ?
- `Alami`
+ `15.5`
- `15`
- `Alami;15.5`
= split découpe autour du séparateur ; l'indice 1 est le second champ.
```
