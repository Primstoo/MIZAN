---
id: interfaces-graphiques
titre: Interfaces graphiques · AWT, mises en page, événements, Swing
seance: Chapitre 6
importance: 3
---

## Avant de commencer

Ce chapitre utilise l'héritage (`class Fenetre extends Frame`) et les interfaces (`implements ActionListener`) du chapitre 3.

```exercice Vérifie ton prérequis
? Une classe écrit `implements ActionListener`. L'interface déclare une seule méthode, `actionPerformed`. Que doit faire la classe ?
= Elle doit **définir** `public void actionPerformed(ActionEvent e)`, en `public`. Sinon elle ne compile pas (ou doit être abstraite).
```

## Comment aborder ce chapitre

> [!astuce] **Suis toujours les 5 étapes du cours, dans l'ordre.** Créer un cadre (`Frame`), créer les composants (`Button`, `Label`, `TextField`…), choisir une mise en page (`setLayout`), ajouter les composants (`add`), puis répondre aux actions (un **Listener**). Tous les exercices (calculatrice, éditeur, formulaire) suivent ce plan.

> [!piege] Une fenêtre AWT **ne se ferme pas** quand on clique sur la croix, tant qu'on n'a pas traité l'événement `windowClosing` (avec `System.exit(0)`). C'est pour ça que les corrections implémentent `WindowListener` et ses 7 méthodes, dont 6 vides.

À la fin, tu sais construire une fenêtre avec des composants, choisir entre FlowLayout, BorderLayout et GridLayout, et brancher un bouton sur une action.

## Idée 1 · Une fenêtre qui dessine : Frame et paint

On hérite de `Frame` et on **redéfinit** `paint(Graphics g)`, appelée automatiquement quand la fenêtre doit être dessinée.

```java nontest
import java.awt.*;

class Forme extends Frame {
    Forme(String titre) { super(titre); }

    public void paint(Graphics g) {
        g.setColor(Color.BLUE);
        g.setFont(new Font("Calibri", Font.BOLD, 25));
        g.drawString("Rectangle", 30, 50);
        g.setColor(Color.RED);
        g.fillRect(70, 120, 170, 170);
    }
}

public class TestForme {
    public static void main(String[] args) {
        Forme f = new Forme("Tracer les formes");
        f.setSize(400, 400);
        f.setVisible(true);
    }
}
```

| Méthode de `Graphics` | Dessine |
|---|---|
| `drawLine(x1, y1, x2, y2)` | un segment |
| `drawString(texte, x, y)` | du texte |
| `drawRect` / `fillRect(x, y, larg, haut)` | un rectangle vide / plein |
| `drawOval` / `fillOval(x, y, larg, haut)` | une ellipse (un cercle si larg = haut) |
| `drawPolygon` / `fillPolygon(xs, ys, n)` | un polygone (le triangle du TP 4) |
| `setColor(c)`, `setFont(f)` | change la couleur, la police |

Couleurs : `Color.RED`, `new Color(150, 200, 250)` (trois entiers de 0 à 255) ou `new Color(1.0f, 0.5f, 0.7f)` (trois réels de 0 à 1). Police : `new Font(nom, style, taille)` avec `Font.PLAIN`, `Font.BOLD`, `Font.ITALIC`.

> [!attention] Le code de la diapo ne compile pas tel quel : `Class Forme` (majuscule), `Color.Blue` (c'est `Color.BLUE` ou `Color.blue`), `f.size(400, 400)` (la méthode est **`setSize`**), et dans le texte `drawRectangle` / `fillRectangle` (ce sont **`drawRect`** / **`fillRect`**). Le code ci-dessus est corrigé et compile.

> [!retenir] L'origine (0, 0) est le coin **en haut à gauche**. Les y **descendent**.

## Idée 2 · Les composants AWT

| Composant | Classe | Méthodes utiles |
|---|---|---|
| Bouton | `Button` | `new Button("OK")` |
| Étiquette | `Label` | `setText(...)`, `getText()` |
| Case à cocher | `Checkbox` | `getState()`, `setState(b)` |
| Boutons radio | `Checkbox` + `CheckboxGroup` | une seule case cochée par groupe |
| Liste à choix unique | `Choice` | `add(...)`, `getSelectedItem()`, `getSelectedIndex()` |
| Liste à choix multiple | `List` | `new List(nbLignes, multiple)` |
| Zone de saisie (1 ligne) | `TextField` | `getText()`, `setText(...)`, `setEchoChar('*')` (mot de passe) |
| Zone de texte (plusieurs lignes) | `TextArea` | `new TextArea(lignes, colonnes)` |

Tous dérivent de `Component`. Les conteneurs (`Frame`, `Panel`) dérivent de `Container`, lui-même un `Component` : on y ajoute les composants avec **`add(...)`**.

> [!attention] Plusieurs méthodes citées par le cours sont **dépréciées** depuis Java 1.1 : `addItem` (on écrit `add`), `countItems` (`getItemCount`), `delItem` (`remove`). Elles compilent encore avec un avertissement. De même, la méthode `public boolean action(Event e, Object arg)` des exemples 4 et 5 est l'**ancien** modèle d'événements de Java 1.0 : le modèle actuel, utilisé dans toutes les corrections de TP, passe par les **Listeners** (idée 4).

## Idée 3 · Les gestionnaires de mise en page

```html
<svg viewBox="0 0 480 150" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Trois mises en page : FlowLayout aligne les boutons ligne par ligne, BorderLayout place cinq zones nord sud est ouest centre, GridLayout 3 lignes 2 colonnes range cinq boutons en grille">
<g font-family="sans-serif" font-size="10" text-anchor="middle" fill="currentColor">
<text x="75" y="14" font-weight="700">FlowLayout</text>
<rect x="5" y="20" width="140" height="110" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="12" y="30" width="38" height="18" fill="none" stroke="#D9824F" stroke-width="2"/><text x="31" y="43">B1</text>
<rect x="56" y="30" width="38" height="18" fill="none" stroke="#D9824F" stroke-width="2"/><text x="75" y="43">B2</text>
<rect x="100" y="30" width="38" height="18" fill="none" stroke="#D9824F" stroke-width="2"/><text x="119" y="43">B3</text>
<rect x="34" y="54" width="38" height="18" fill="none" stroke="#D9824F" stroke-width="2"/><text x="53" y="67">B4</text>
<rect x="78" y="54" width="38" height="18" fill="none" stroke="#D9824F" stroke-width="2"/><text x="97" y="67">B5</text>
<text x="240" y="14" font-weight="700">BorderLayout</text>
<rect x="170" y="20" width="140" height="110" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="172" y="22" width="136" height="20" fill="none" stroke="#D9824F" stroke-width="2"/><text x="240" y="36">NORTH (B1)</text>
<rect x="172" y="108" width="136" height="20" fill="none" stroke="#D9824F" stroke-width="2"/><text x="240" y="122">SOUTH (B3)</text>
<rect x="172" y="44" width="34" height="62" fill="none" stroke="#D9824F" stroke-width="2"/><text x="189" y="79">W</text>
<rect x="274" y="44" width="34" height="62" fill="none" stroke="#D9824F" stroke-width="2"/><text x="291" y="79">E</text>
<rect x="208" y="44" width="64" height="62" fill="none" stroke="#D9824F" stroke-width="2"/><text x="240" y="79">CENTER</text>
<text x="405" y="14" font-weight="700">GridLayout(3, 2)</text>
<rect x="335" y="20" width="140" height="110" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="337" y="22" width="67" height="34" fill="none" stroke="#D9824F" stroke-width="2"/><text x="370" y="43">B1</text>
<rect x="406" y="22" width="67" height="34" fill="none" stroke="#D9824F" stroke-width="2"/><text x="439" y="43">B2</text>
<rect x="337" y="58" width="67" height="34" fill="none" stroke="#D9824F" stroke-width="2"/><text x="370" y="79">B3</text>
<rect x="406" y="58" width="67" height="34" fill="none" stroke="#D9824F" stroke-width="2"/><text x="439" y="79">B4</text>
<rect x="337" y="94" width="67" height="34" fill="none" stroke="#D9824F" stroke-width="2"/><text x="370" y="115">B5</text>
</g>
</svg>
```

| Gestionnaire | Disposition | Création |
|---|---|---|
| `FlowLayout` | ligne par ligne, de gauche à droite, retour à la ligne si plus de place | `new FlowLayout()`, `new FlowLayout(FlowLayout.LEFT)` |
| `BorderLayout` | 5 zones : NORTH, SOUTH, EAST, WEST, CENTER | `add(b, BorderLayout.NORTH)` |
| `GridLayout` | grille, **toutes les cases de même taille**, remplie de gauche à droite et de haut en bas | `new GridLayout(lignes, colonnes)` |
| `GridBagLayout` | grille souple, un composant peut occuper plusieurs cellules (`GridBagConstraints`) | le plus puissant, le plus difficile |

On choisit avec `setLayout(...)`. Un **`Panel`** est un conteneur intermédiaire : on peut imbriquer des panneaux, chacun avec sa mise en page.

> [!attention] Le cours dit que FlowLayout est « la disposition par défaut ». C'est vrai pour un **`Panel`** (et les applets), **pas pour une `Frame`**, dont la mise en page par défaut est **`BorderLayout`**. Sans `setLayout(new FlowLayout())`, chaque `add(b)` sur une Frame place le bouton au CENTER, par-dessus le précédent : on ne voit que le dernier. D'où le `setLayout(f)` présent dans tous les exemples.

## Idée 4 · Répondre à un clic : les Listeners

Le modèle des événements suit trois étapes :

```flux Le trajet d'un clic
L'utilisateur clique sur b2 -> b2 crée un ActionEvent -> le Listener inscrit par b2.addActionListener(this) reçoit l'événement -> actionPerformed(e) s'exécute -> e.getSource() == b2 ? alors on calcule
```

Voici la **calculatrice** demandée en exercice du chapitre (deux nombres, un bouton « La Somme », un bouton « Effacer »), d'après la correction fournie :

```java nontest
import java.awt.*;
import java.awt.event.*;

public class ExFenetre extends Frame implements ActionListener {
    Button b1, b2;
    TextField t1, t2, t3;

    ExFenetre(String titre) {
        super(titre);
        setLayout(new FlowLayout());
        b1 = new Button("Effacer");
        b2 = new Button("La Somme");
        t1 = new TextField(20); t2 = new TextField(20); t3 = new TextField(30);
        add(new Label("Opérande 1 :")); add(t1);
        add(new Label("Opérande 2 :")); add(t2);
        add(new Label("Résultat :")); add(t3);
        add(b1); add(b2);
        b1.addActionListener(this);          // inscription
        b2.addActionListener(this);
        addWindowListener(new WindowAdapter() {
            public void windowClosing(WindowEvent e) { System.exit(0); }
        });
    }

    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == b1) {
            t1.setText(""); t2.setText(""); t3.setText("");
        }
        if (e.getSource() == b2) {
            double res = Double.parseDouble(t1.getText()) + Double.parseDouble(t2.getText());
            t3.setText("" + res);
        }
    }

    public static void main(String[] args) {
        ExFenetre f = new ExFenetre("Exemple d'application");
        f.setSize(600, 200);
        f.setVisible(true);
    }
}
```

```html
<svg viewBox="0 0 420 120" style="width:100%;max-width:520px;display:block;margin:10px auto" role="img" aria-label="Aperçu de la fenêtre calculatrice : opérande 1 vaut 12, opérande 2 vaut 7.5, résultat 19.5, boutons Effacer et La Somme">
<g font-family="sans-serif" font-size="11" fill="currentColor">
<rect x="5" y="5" width="410" height="110" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
<rect x="5" y="5" width="410" height="20" fill="#D9824F" opacity="0.25"/><text x="14" y="19">Exemple d'application</text><text x="398" y="19">×</text>
<text x="14" y="48">Opérande 1 :</text><rect x="90" y="36" width="90" height="18" fill="none" stroke="currentColor"/><text x="95" y="49">12</text>
<text x="195" y="48">Opérande 2 :</text><rect x="272" y="36" width="90" height="18" fill="none" stroke="currentColor"/><text x="277" y="49">7.5</text>
<text x="60" y="80">Résultat :</text><rect x="122" y="68" width="120" height="18" fill="none" stroke="currentColor"/><text x="127" y="81">19.5</text>
<rect x="252" y="66" width="60" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="260" y="81">Effacer</text>
<rect x="318" y="66" width="72" height="22" rx="3" fill="none" stroke="#D9824F" stroke-width="2"/><text x="325" y="81">La Somme</text>
</g>
</svg>
```

> [!retenir] Les trois gestes : `implements ActionListener`, `bouton.addActionListener(this)`, et dans `actionPerformed`, **`e.getSource() == bouton`** pour savoir quel bouton a été cliqué.

> [!astuce] Pour fermer la fenêtre, la correction implémente `WindowListener` et écrit ses 7 méthodes (6 vides). La classe **`WindowAdapter`** (citée dans le tableau du cours) fournit déjà les 7 méthodes vides : on ne redéfinit que `windowClosing`, comme ci-dessus.

| Événement | Listener | Méthode(s) | Source typique |
|---|---|---|---|
| `ActionEvent` | `ActionListener` | `actionPerformed` | `Button`, `TextField` (Entrée), `MenuItem` |
| `ItemEvent` | `ItemListener` | `itemStateChanged` | `Checkbox`, `Choice`, `List` |
| `WindowEvent` | `WindowListener` / `WindowAdapter` | `windowClosing`… | `Frame`, `Dialog` |
| `MouseEvent` | `MouseListener` / `MouseAdapter` | `mousePressed`, `mouseReleased`… | tout composant |
| `KeyEvent` | `KeyListener` / `KeyAdapter` | `keyPressed`, `keyReleased`, `keyTyped` | composant actif |
| `TextEvent` | `TextListener` | `textValueChanged` | `TextField`, `TextArea` |

## Idée 5 · Swing : la nouvelle génération

**Swing** (`javax.swing`, depuis Java 1.2) ne remplace pas AWT : il réutilise `Color`, `Font`, `Graphics`, les mises en page et les événements, mais fournit ses **propres composants**, tous préfixés par **J** et dessinés de la même façon sur tous les systèmes.

| AWT | Swing |
|---|---|
| `Frame` | `JFrame` |
| `Button` | `JButton` |
| `Label` | `JLabel` |
| `TextField` / `TextArea` | `JTextField`, `JPasswordField` / `JTextArea` |
| `Checkbox` | `JCheckBox`, `JRadioButton` |
| `Choice` / `List` | `JComboBox` / `JList` |
| — | `JTable`, `JTree`, `JSlider`, `JProgressBar`, `JFileChooser`… |

```java nontest
import javax.swing.*;
import java.awt.*;

class TestJFrame extends JFrame {
    TestJFrame() {
        super("Une application");
        Container cp = getContentPane();
        cp.add(new JLabel("Hello", SwingConstants.CENTER), BorderLayout.CENTER);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);   // la croix ferme l'application
    }
    public static void main(String[] arg) {
        JFrame f = new TestJFrame();
        f.setBounds(200, 200, 150, 100);
        f.setVisible(true);
    }
}
```

Décoration : `ImageIcon` pour une image dans un `JLabel`, et des cadres créés par `BorderFactory` (`createLineBorder(Color.black)`) puis posés avec `setBorder(...)`.

> [!retenir] Le **mini-projet** du module demande une application **Swing** (NetBeans ou Eclipse) reliée à une base **MySQL** d'une seule table, avec recherche, ajout, mise à jour et suppression : c'est la réunion de ce chapitre et du chapitre 7.

## Ce qui tombe à l'examen

> [!prof] Les trois contrôles disponibles n'ont pas d'exercice d'interface graphique. Le chapitre compte pour les TP (calculatrice, formulaire AWT relié à MySQL). Révise-le après les classes, l'héritage et les threads.

> [!retenir] Les trois lignes d'un bouton qui réagit : `Button b = new Button("Valider");`, `add(b);`, `b.addActionListener(this);`, et la classe écrit `implements ActionListener` avec la méthode `actionPerformed`.

> [!astuce] Pour savoir quel bouton a été cliqué, compare `e.getSource()` au bouton. C'est la forme la plus courte, et celle des corrections du prof.

## S'exercer

```exercice Applique
? Avec `setLayout(new GridLayout(3, 2))`, combien de boutons au maximum peut-on placer sans ajouter de ligne ?
reponse: 6
= 3 lignes × 2 colonnes = **6** cases.

? On ajoute 5 boutons à une `Frame` **sans** appeler `setLayout`. Combien de boutons voit-on ?
reponse: 1
= La Frame utilise BorderLayout : chaque `add(b)` va au CENTER et remplace le précédent. On voit **1** bouton (le dernier).

? Dans l'éditeur du TP 4, le bouton Bold applique `new Font(police, style + Font.BOLD, taille)`. Sachant que `Font.BOLD` vaut 1 et `Font.ITALIC` vaut 2, quel style obtient-on après **deux** clics sur Bold en partant de PLAIN (0) ?
reponse: 2
= 0 + 1 = 1 (gras), puis 1 + 1 = **2**, c'est-à-dire ITALIC ! Le corrigé a un bug : il faut combiner avec `style | Font.BOLD` (« ou » bit à bit), qui laisse 1 inchangé.

? Écris les lignes qui créent un bouton « Valider », l'ajoutent à la fenêtre et le relient à la fenêtre elle-même comme écouteur.
= `Button bv = new Button("Valider");`
`add(bv);`
`bv.addActionListener(this);` (et la classe doit écrire `implements ActionListener`).
```

## Flashcards

```cartes
Les 5 étapes d'une interface AWT ? :: Créer un cadre, créer les composants, choisir une mise en page, ajouter les composants (add), répondre aux actions (Listener).
Mise en page par défaut d'une Frame ? :: BorderLayout (FlowLayout est celle d'un Panel).
Les 5 zones de BorderLayout ? :: NORTH, SOUTH, EAST, WEST, CENTER.
GridLayout(3, 2) ? :: 3 lignes, 2 colonnes, toutes les cases de même taille.
Les 3 gestes pour réagir à un bouton ? :: implements ActionListener ; b.addActionListener(this) ; dans actionPerformed, tester e.getSource() == b.
Fermer une Frame avec la croix ? :: Traiter windowClosing (WindowListener ou WindowAdapter) avec System.exit(0).
Lire le contenu d'un TextField ? :: t.getText() (une String, à convertir avec Double.parseDouble si c'est un nombre).
Différence AWT / Swing ? :: Swing (javax.swing) fournit ses propres composants préfixés par J, indépendants du système ; il réutilise couleurs, polices, layouts et événements d'AWT.
```

## QCM du chapitre

```qcm
? Quelle méthode faut-il redéfinir pour dessiner dans une `Frame` ?
- `draw(Graphics g)`
+ `paint(Graphics g)`
- `init()`
= `paint` est appelée automatiquement chaque fois que la fenêtre doit être redessinée.

? Quelle instruction dessine un disque plein de diamètre 90 ?
- `g.drawOval(550, 90, 90, 90)`
+ `g.fillOval(550, 90, 90, 90)`
- `g.fillCircle(550, 90, 90)`
= `fill` remplit, `draw` trace le contour. Largeur = hauteur donne un cercle.

? Quelle est la mise en page par défaut d'une `Frame` ?
- `FlowLayout`
+ `BorderLayout`
- `GridLayout`
= C'est pour ça que tous les exemples appellent `setLayout(new FlowLayout())`.

? Quelle mise en page donne la même taille à tous les composants ?
- `FlowLayout`
- `BorderLayout`
+ `GridLayout`
= GridLayout découpe le conteneur en cases identiques.

? Quelle interface faut-il implémenter pour réagir au clic sur un `Button` ?
+ `ActionListener`
- `ItemListener`
- `MouseMotionListener`
= Le clic sur un bouton produit un `ActionEvent`, traité par `actionPerformed`.

? Dans `actionPerformed(ActionEvent e)`, comment savoir quel bouton a été cliqué ?
- `e.getText()`
+ `e.getSource() == b1`
- `b1.isClicked()`
= `getSource()` renvoie le composant à l'origine de l'événement.

? Quel composant sert à saisir un mot de passe en AWT ?
- `Label` avec `setEchoChar`
+ `TextField` avec `setEchoChar('*')`
- `TextArea` avec `setPassword`
= `setEchoChar` remplace l'affichage des caractères. En Swing : `JPasswordField`.

? Que fait la classe `WindowAdapter` ?
- Elle ferme automatiquement la fenêtre quand on clique sur la croix
+ Elle implémente `WindowListener` avec des méthodes vides, qu'on redéfinit au besoin
- Elle adapte la taille de la fenêtre à la résolution de l'écran
= On hérite de l'adaptateur et on ne redéfinit que `windowClosing`.

? Quel est l'équivalent Swing de `Button` ?
- `SButton`
+ `JButton`
- `SwingButton`
= Tous les composants Swing commencent par J.

? Pourquoi `f.size(400, 400)` de la diapo ne compile-t-il pas ?
- Parce que la taille maximale est 300
+ Parce que la méthode s'appelle `setSize`
- Parce qu'il faut d'abord appeler `setVisible`
= `size()` est une vieille méthode sans paramètre (dépréciée). Pour fixer la taille : `setSize(400, 400)`.
```
