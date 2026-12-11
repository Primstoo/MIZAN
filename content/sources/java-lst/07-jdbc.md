---
id: jdbc
titre: Bases de données avec JDBC · connexion, Statement, ResultSet
seance: Chapitre 7
importance: 4
---

## Avant de commencer

Il faut savoir écrire une requête SQL simple (SELECT, INSERT, UPDATE, DELETE) et un `try / catch` (chapitre 4) : toutes les méthodes JDBC peuvent lever une `SQLException`.

```exercice Vérifie ton prérequis
? La table `etudiant` contient 6 lignes, dont 2 avec une moyenne inférieure à 10. Combien de lignes supprime `DELETE FROM etudiant WHERE moyenne < 10` ?
reponse: 2
= **2**. Retiens ce nombre : c'est exactement ce que renvoie `executeUpdate` en Java.
```

## Comment aborder ce chapitre

> [!astuce] **Trois objets, trois rôles.** `Connection` = le câble vers la base. `Statement` = l'enveloppe qui porte une requête SQL. `ResultSet` = la table reçue en réponse, qu'on lit **ligne par ligne** avec `next()`. Tout programme JDBC enchaîne : se connecter, envoyer des requêtes, fermer.

> [!piege] Juste après `executeQuery`, le curseur du `ResultSet` est placé **avant** la première ligne. Il faut appeler `next()` **avant** de lire la moindre colonne. Le cours dit le contraire (voir l'encadré plus bas).

À la fin, tu sais écrire le programme du TP 5 : connexion à MySQL, affichage de la table, insertion, mise à jour, suppression, fermeture.

## Idée 1 · Base, SGBD et rappel SQL

Une **base de données** est un ensemble structuré de données, interrogé et mis à jour par des utilisateurs. Un **SGBD** (Access, MySQL, Oracle…) est le logiciel qui l'ajoute, la modifie, la cherche et la supprime.

| Requête | Syntaxe | Méthode Java |
|---|---|---|
| Interroger | `SELECT col FROM table WHERE condition ORDER BY col` | `executeQuery` → `ResultSet` |
| Ajouter | `INSERT INTO table (c1, c2) VALUES (v1, v2)` | `executeUpdate` → nombre de lignes |
| Modifier | `UPDATE table SET col = valeur WHERE condition` | `executeUpdate` → nombre de lignes |
| Supprimer | `DELETE FROM table WHERE condition` | `executeUpdate` → nombre de lignes |
| Créer, détruire une table | `CREATE TABLE`, `DROP TABLE` | `executeUpdate` (ou `execute`) |

> [!attention] Petites erreurs dans les exemples SQL des diapos : `INSERT INTO client (id,nom,,ville,...)` contient deux virgules de suite ; `WHERE date_inscription < 2012-04-10` doit mettre la date entre apostrophes (`'2012-04-10'`), sinon SQL calcule 2012 − 4 − 10 = 1998 ; et la destruction d'une table se fait avec `DROP TABLE`, pas `DELETE` (qui vide les lignes).

## Idée 2 · De Java à la base : le pilote

```flux Le chemin d'une requête
Programme Java -> API JDBC (java.sql) -> pilote (driver) du SGBD -> base MySQL
```

**JDBC** (Java DataBase Connectivity) est l'interface commune de Java pour parler à n'importe quelle base. Chaque SGBD fournit son **pilote** : pour MySQL, le fichier `mysql-connector-j-….jar` à ajouter au projet (NetBeans : *Libraries > Add JAR*).

> [!attention] Le cours présente le pont **JDBC-ODBC** de Microsoft avec `Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")`. Cette classe a été **supprimée en Java 8** (2014) : le code ne fonctionne plus sur un JDK récent. Les corrections du TP 5 utilisent la bonne approche : le pilote MySQL `com.mysql.cj.jdbc.Driver`. Depuis JDBC 4, `Class.forName` est même facultatif : le pilote présent dans le projet est chargé automatiquement.

## Idée 3 · Le programme complet du TP 5

La table `etudiant` (CNE, NOM, PRENOM, DATE_NAIS, MOYENNE) est créée dans MySQL. Voici le programme, d'après la correction du TP 5, remis en ordre :

```java nontest
import java.sql.*;

public class GestionEtudiants {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/gestiondesetudiants?serverTimezone=UTC";
        Connection connexion = null;
        try {
            // 1. connexion
            Class.forName("com.mysql.cj.jdbc.Driver");
            connexion = DriverManager.getConnection(url, "root", "");
            Statement st = connexion.createStatement();

            // 2a. lister la table
            ResultSet rs = st.executeQuery("SELECT * FROM etudiant");
            while (rs.next()) {
                System.out.println(rs.getInt("CNE") + " " + rs.getString("NOM") + " "
                        + rs.getString("PRENOM") + " " + rs.getDouble("MOYENNE"));
            }

            // 2b. ajouter, modifier, supprimer
            int r = st.executeUpdate("INSERT INTO etudiant VALUES (55555, 'LLLLLL', 'mmmmmm', '2000-10-04', 15.9)");
            System.out.println(r + " ligne insérée");
            r = st.executeUpdate("UPDATE etudiant SET MOYENNE = 11.25 WHERE CNE = 44112233");
            System.out.println(r + " ligne modifiée");
            r = st.executeUpdate("DELETE FROM etudiant WHERE MOYENNE < 10");
            System.out.println(r + " ligne(s) supprimée(s)");
        } catch (ClassNotFoundException e) {
            System.out.println("Pilote introuvable : ajoute le .jar MySQL au projet");
        } catch (SQLException e) {
            System.out.println("Erreur SQL : " + e.getMessage());
        } finally {
            // 3. fermeture
            try { if (connexion != null) connexion.close(); } catch (SQLException e) { }
        }
    }
}
```

```etapes Les trois étapes du cours
1. Connexion :: `DriverManager.getConnection(url, login, motDePasse)` renvoie un objet **Connection**. L'URL a la forme `jdbc:nom_du_pilote:nom_de_la_source`, ici `jdbc:mysql://localhost:3306/gestiondesetudiants`.
2a. Créer un Statement :: `connexion.createStatement()` : l'objet qui portera le texte des requêtes, lié à cette connexion.
2b. Interroger :: `executeQuery("SELECT …")` renvoie un **ResultSet**, parcouru avec `while (rs.next())`.
2c. Mettre à jour :: `executeUpdate("INSERT / UPDATE / DELETE …")` renvoie un **int** : le nombre de lignes affectées.
3. Fermeture :: `connexion.close()`, de préférence dans un `finally` pour qu'elle ait lieu même après une erreur.
```

> [!piege] Dans la correction du TP 5, chaque requête a son propre `try/catch`, mais la connexion est faite dans un premier `try` séparé : si elle échoue, `connexion` reste `null` et **chaque** bloc suivant lève une `NullPointerException`. Mets tout dans un seul `try`, comme ci-dessus.

## Idée 4 · Lire un ResultSet

```grille Le curseur d'un ResultSet
#cols: | CNE | NOM | MOYENNE
~avant la 1re ligne (départ) | | |
next() → ligne 1 | *22334411 | *DDDDDD | *14.5
next() → ligne 2 | 44112233 | CCCCCC | 9.25
next() → … | | |
next() renvoie false | ~fin | |
```

| Méthode | Rôle |
|---|---|
| `boolean next()` | avance d'une ligne ; `false` quand il n'y en a plus |
| `getInt("CNE")`, `getString("NOM")`, `getDouble("MOYENNE")` | lit une colonne de la ligne courante, par nom… |
| `getString(2)` | … ou par numéro (en commençant à **1**) |

> [!attention] La diapo dit : « Lors de la création initiale du ResultSet, la ligne courante est la ligne n° 1 ». C'est **faux** : le curseur est **avant** la première ligne, et le premier `next()` le place sur la ligne 1. C'est d'ailleurs pour ça que la boucle `while (rs.next())` lit bien la première ligne. Appeler `rs.getString(...)` sans `next()` préalable lève une `SQLException`.

> [!retenir] On ne revient pas en arrière dans un ResultSet par défaut : une ligne quittée est perdue (le cours le précise).

## Idée 5 · execute, et la requête paramétrée

`boolean execute(String requête)` exécute n'importe quelle requête et renvoie `true` si elle a produit un ResultSet (récupéré par `getResultSet()`), `false` si c'était une mise à jour (nombre de lignes par `getUpdateCount()`).

Dans l'exercice « Interface + BDD » (formulaire AWT qui insère un étudiant), la requête est construite en **collant** le texte des champs :

```java nontest
requete = "insert into etudiant(Cne,Nom,Prenom,DateNais,Moyenne) values("
        + Cne + "," + Nom + "," + Prenom + "," + DateNai + "," + Moy + ")";
```

> [!piege] Si l'utilisateur tape un nom contenant une apostrophe (« Ait M'barek »), la requête est cassée. Pire, un texte malveillant peut modifier la requête (**injection SQL**). La bonne pratique, hors programme du cours mais attendue en entreprise et en mini-projet, est le **`PreparedStatement`** :

```java nontest
PreparedStatement ps = connexion.prepareStatement(
        "INSERT INTO etudiant (CNE, NOM, PRENOM, DATE_NAIS, MOYENNE) VALUES (?, ?, ?, ?, ?)");
ps.setInt(1, Integer.parseInt(t1.getText()));
ps.setString(2, t2.getText());
ps.setString(3, t3.getText());
ps.setString(4, t4.getText());
ps.setDouble(5, Double.parseDouble(t5.getText()));
int r = ps.executeUpdate();
```

## Ce qui tombe à l'examen

> [!prof] JDBC n'apparaît pas dans les trois contrôles disponibles ; il est travaillé en TP 5 et dans la correction « formulaire AWT + MySQL ». S'il tombe, on te demandera le squelette connexion, requête, parcours du `ResultSet`, fermeture.

> [!retenir] `executeQuery` pour un `SELECT` (renvoie un `ResultSet`), `executeUpdate` pour `INSERT`, `UPDATE`, `DELETE` (renvoie le **nombre de lignes** touchées). Les confondre est l'erreur classique.

> [!astuce] Sur ta copie, préfère `PreparedStatement` avec des `?` : c'est plus court qu'une chaîne concaténée et cela évite l'injection SQL. Le cours le présente comme la requête paramétrée.

## S'exercer

```exercice Applique
? La table contient 6 étudiants dont 2 ont une moyenne inférieure à 10. Que renvoie `st.executeUpdate("DELETE FROM etudiant WHERE MOYENNE < 10")` ?
reponse: 2
= `executeUpdate` renvoie le **nombre de lignes affectées** : 2.

? Sur la même table (6 lignes au départ), on fait l'INSERT puis le DELETE ci-dessus. Combien de fois la boucle `while (rs.next())` d'un `SELECT *` fait-elle un tour ?
reponse: 5
= 6 + 1 − 2 = 5 lignes, donc **5** tours (le 6e appel à `next()` renvoie false).

? `UPDATE etudiant SET MOYENNE = 12 WHERE CNE = 99999999` alors qu'aucun étudiant n'a ce CNE. Que renvoie `executeUpdate` ?
reponse: 0
= Aucune ligne ne correspond : **0**. Ce n'est pas une erreur, aucune exception n'est levée.

? Écris les lignes qui affichent le nom des étudiants triés par moyenne décroissante.
= `ResultSet rs = st.executeQuery("SELECT NOM, MOYENNE FROM etudiant ORDER BY MOYENNE DESC");`
`while (rs.next()) System.out.println(rs.getString("NOM") + " : " + rs.getDouble("MOYENNE"));`
```

## Flashcards

```cartes
Les 3 étapes d'un programme JDBC ? :: Connexion (DriverManager.getConnection), émission des requêtes (Statement), fermeture (close).
Forme d'une URL JDBC ? :: jdbc:nom_du_pilote:nom_de_la_source, par ex. jdbc:mysql://localhost:3306/mabase
executeQuery ou executeUpdate ? :: executeQuery pour SELECT (renvoie un ResultSet) ; executeUpdate pour INSERT, UPDATE, DELETE (renvoie le nombre de lignes).
Où est le curseur d'un ResultSet juste après executeQuery ? :: Avant la première ligne : il faut appeler next() d'abord.
Que renvoie next() ? :: true s'il a pu passer à la ligne suivante, false s'il n'y en a plus.
Paquetage des classes JDBC ? :: java.sql
Pourquoi JdbcOdbcDriver ne marche plus ? :: Le pont JDBC-ODBC a été supprimé en Java 8 ; on utilise le pilote du SGBD (com.mysql.cj.jdbc.Driver pour MySQL).
Que renvoie execute() ? :: true si la requête a produit un ResultSet (getResultSet), false si c'était une mise à jour (getUpdateCount).
```

## QCM du chapitre

```qcm
? Quelle méthode établit la connexion à la base ?
- `Connection.open(url, login, mdp)`
+ `DriverManager.getConnection(url, login, mdp)`
- `new Connection(url, login, mdp)`
= C'est une méthode de classe de `DriverManager`, qui renvoie un objet `Connection`.

? Quelle méthode exécute un `SELECT` ?
+ `executeQuery`
- `executeUpdate`
- `executeSelect`
= `executeQuery` renvoie un `ResultSet`.

? Que renvoie `executeUpdate` ?
- Un `ResultSet` vide
+ Le nombre de lignes affectées
- `true` ou `false`
= Un `int` : par exemple 1 après l'insertion d'une ligne.

? Juste après `ResultSet rs = st.executeQuery(...)`, où est le curseur ?
- Sur la première ligne
+ Avant la première ligne
- Sur la dernière ligne
= Il faut `rs.next()` pour atteindre la ligne 1 (contrairement à ce que dit la diapo).

? Comment parcourir toutes les lignes d'un ResultSet ?
- `for (int i = 0; i < rs.length; i++)`
+ `while (rs.next()) { ... }`
- `do { ... } while (rs.hasNext());`
= `next()` avance et renvoie false à la fin.

? Dans quel paquetage sont `Connection`, `Statement` et `ResultSet` ?
- `java.io`
+ `java.sql`
- `javax.jdbc`
= `import java.sql.*;`

? Quelle exception les méthodes JDBC peuvent-elles lever ?
- `IOException`
+ `SQLException`
- `JDBCException`
= `SQLException`, une exception contrôlée : `try/catch` ou `throws` obligatoire.

? Pourquoi `Class.forName("sun.jdbc.odbc.JdbcOdbcDriver")` échoue-t-il sur Java 17 ?
+ La classe a été supprimée en Java 8
- Il manque `throws SQLException`
- Le nom doit être écrit en majuscules
= Le pont JDBC-ODBC n'existe plus. On utilise le pilote du SGBD (MySQL : `com.mysql.cj.jdbc.Driver`).

? Où placer `connexion.close()` pour être sûr qu'elle s'exécute ?
- À la fin du `try`
+ Dans un bloc `finally`
- Dans chaque `catch`
= `finally` s'exécute avec ou sans erreur.

? Quel est le principal danger de construire une requête en collant le texte des champs de saisie ?
- La requête est plus lente, car la base doit la recompiler à chaque fois
+ Une apostrophe casse la requête, et un texte malveillant peut la modifier (injection SQL)
- Java refuse de compiler une concaténation qui contient des guillemets SQL
= D'où le `PreparedStatement` avec des `?` et `setString`, `setInt`…
```
