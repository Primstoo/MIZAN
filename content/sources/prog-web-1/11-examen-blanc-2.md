---
id: examen-blanc-2
titre: Examen blanc n°2 corrigé
seance: Révision · deuxième sujet au format du module (1 h 30)
importance: 4
---

## Avant de commencer

Ce deuxième sujet suit la même répartition que le premier examen blanc : **cours, HTML, CSS**. Les données sont nouvelles, les pièges sont ceux qui coûtent le plus de points.

```exercice Vérifie ton prérequis
? Dans un tableau de 4 colonnes, une cellule de la rangée 1 a rowspan="2". Combien de cellules écris-tu dans la rangée 2 ?
= 3 : une case de la rangée 2 est déjà occupée.
```

## Comment aborder ce chapitre

> [!astuce] Fais le sujet en 1 h 30, à la main, comme à l'examen. Écris le HTML **indenté** : une copie lisible se corrige plus vite, et se note mieux.

> [!piege] Les points perdus viennent rarement de ce qu'on ne sait pas : `name` oublié, cellule en trop sous un `rowspan`, unité oubliée, mot clé CSS en français.

À la fin, tu sais traiter un sujet complet et vérifier ta copie avant de la rendre.

> [!attention] Le barème est **supposé** (aucune annale reçue) ; il suit la répartition 30 / 35 / 35 du profil d'examen du module. La durée de 1 h 30 est elle aussi à confirmer.

## Le sujet

**Partie A · Questions de cours (6 points)**

1. (1 pt) Quelle différence entre internet et le web ?
2. (1,5 pt) Découpe l'URL `http://www.fstbm.ac.ma/cours/web.php?id=7#tp2` : protocole, domaine, port utilisé, chemin, paramètres, ancre.
3. (1 pt) Que signifient les codes 301, 404 et 500, et lequel est une erreur du serveur ?
4. (1,5 pt) Différence entre `method="get"` et `method="post"`. Lequel pour une demande de stage avec email ?
5. (1 pt) Pourquoi l'attribut `alt` est-il obligatoire sur une image ?

**Partie B · HTML (7 points)**

a) (4 pts) Écris le formulaire « Demande de stage » envoyé en POST à `stage.php` : un `fieldset` de légende « Demande de stage » ; Nom et Email obligatoires ; Durée en semaines (nombre de 4 à 12, 8 par défaut) ; Domaine par boutons radio (Web coché, Data, Sécurité) ; Outils par cases à cocher (Git et SQL cochés, Linux) ; Ville par liste (Béni Mellal, Casablanca sélectionnée, Rabat) ; une zone Motivation ; un bouton Envoyer. Chaque champ a son `label`.

b) (3 pts) Écris le tableau suivant, avec la légende « Notes du semestre » :

| | col 1 | col 2 | col 3 | col 4 |
|---|---|---|---|---|
| rangée 1 | Étudiant | Web 1 | Web 1 | Moyenne |
| rangée 2 | Étudiant | CC | Examen | Moyenne |
| rangée 3 | Sara | 15 | 13 | 14 |
| rangée 4 | Omar | absent justifié | absent justifié | à rattraper |
| rangée 5 | Nora | 8 | 9 | à rattraper |

(les cases qui se répètent sont une seule cellule fusionnée)

**Partie C · CSS (7 points)**

a) (3 pts) Traduis en CSS : le `fieldset` fait 420 px de large, `padding` 15 px, bordure de 3 px pleine gris foncé, marge de 20 px, coins arrondis de 8 px ; la `legend` en gras et en majuscules ; les `label` en bloc en ligne de 150 px ; les champs texte et email ont une bordure de 1 px bleue ; le bouton Envoyer devient vert au survol ; les lignes impaires du tableau ont un fond `#f2f2f2`.

b) (2 pts) Quelle largeur visible a le `fieldset` (content-box) ? Quelle place occupe-t-il avec ses marges ? Et la largeur de son contenu si on passe en `border-box` ?

c) (2 pts) Avec le HTML `<ul id="menu" class="menu"><li>Accueil</li><li class="actif">Cours</li></ul>` et les règles :

```css
li            { color: black; }
#menu li      { color: navy; }
.menu .actif  { color: orange; }
ul li.actif   { color: red; }
```

donne la couleur de « Accueil » et de « Cours », en justifiant par la spécificité.

## Corrigé · Partie A

```etapes Réponses attendues
1. Internet / web :: Internet est le **réseau** mondial (matériel et protocole TCP/IP). Le web est un **service** qui l'utilise : des pages liées par des hyperliens, transmises par HTTP, nommées par des URL.
2. URL :: protocole `http`, domaine `www.fstbm.ac.ma`, port **80** (par défaut en http, non écrit), chemin `/cours/web.php`, paramètres `id=7`, ancre `tp2` (jamais envoyée au serveur).
3. Codes :: 301 la ressource a été déplacée définitivement ; 404 ressource introuvable (erreur du client) ; **500** erreur interne du **serveur**.
4. GET / POST :: GET met les données dans l'URL (visibles, gardées dans l'historique, taille limitée) ; POST les met dans le corps de la requête. Ici **POST** : on n'expose pas l'email dans l'adresse. La confidentialité réelle vient de https.
5. alt :: texte de remplacement affiché si l'image ne charge pas, lu par les lecteurs d'écran (accessibilité), et utilisé par les moteurs de recherche.
```

## Corrigé · Partie B

**a) Le formulaire**

```markup
<form action="stage.php" method="post">
  <fieldset>
    <legend>Demande de stage</legend>
    <label for="nom">Nom :</label>
    <input type="text" id="nom" name="nom" required>
    <label for="mail">Email :</label>
    <input type="email" id="mail" name="mail" required>
    <label for="duree">Durée (semaines) :</label>
    <input type="number" id="duree" name="duree" min="4" max="12" value="8">
    Domaine :
    <input type="radio" id="d1" name="domaine" value="web" checked><label for="d1">Web</label>
    <input type="radio" id="d2" name="domaine" value="data"><label for="d2">Data</label>
    <input type="radio" id="d3" name="domaine" value="secu"><label for="d3">Sécurité</label>
    Outils :
    <input type="checkbox" id="o1" name="outils" value="git" checked><label for="o1">Git</label>
    <input type="checkbox" id="o2" name="outils" value="linux"><label for="o2">Linux</label>
    <input type="checkbox" id="o3" name="outils" value="sql" checked><label for="o3">SQL</label>
    <label for="ville">Ville :</label>
    <select id="ville" name="ville">
      <option value="bm">Béni Mellal</option>
      <option value="cas" selected>Casablanca</option>
      <option value="rab">Rabat</option>
    </select>
    <textarea name="motivation" rows="4" cols="40"></textarea>
    <input type="submit" value="Envoyer">
  </fieldset>
</form>
```

Rempli avec Sara Idrissi et sara@mail.ma, en GET pour le voir, il enverrait (vérifié par une soumission simulée) :

`nom=Sara+Idrissi&mail=sara%40mail.ma&duree=8&domaine=web&outils=git&outils=sql&ville=cas&motivation=`

Soit 8 paires : deux pour les outils cochés, aucune pour Linux, une valeur vide pour la motivation.

| Point de barème supposé | Points |
|---|---|
| `form` avec `action` et `method="post"`, `fieldset` et `legend` | 0,75 |
| `name` sur **chaque** champ, `required` sur nom et email | 0,75 |
| `type="email"` et `type="number"` avec `min`, `max`, `value` | 0,5 |
| radios avec **le même** `name`, `checked` sur Web | 0,75 |
| cases avec le même `name` et des `value` différentes | 0,5 |
| `select` avec `selected`, `textarea`, bouton | 0,5 |
| `label for` relié à chaque `id` | 0,25 |

**b) Le tableau**

```markup
<table>
  <caption>Notes du semestre</caption>
  <tr><th rowspan="2">Étudiant</th><th colspan="2">Web 1</th><th rowspan="2">Moyenne</th></tr>
  <tr><th>CC</th><th>Examen</th></tr>
  <tr><td>Sara</td><td>15</td><td>13</td><td>14</td></tr>
  <tr><td>Omar</td><td colspan="2">absent justifié</td><td rowspan="2">à rattraper</td></tr>
  <tr><td>Nora</td><td>8</td><td>9</td></tr>
</table>
```

```html
<table border="1" style="border-collapse:collapse;margin:8px 0">
  <caption>Notes du semestre</caption>
  <tr><th rowspan="2">Étudiant</th><th colspan="2">Web 1</th><th rowspan="2">Moyenne</th></tr>
  <tr><th>CC</th><th>Examen</th></tr>
  <tr><td>Sara</td><td>15</td><td>13</td><td>14</td></tr>
  <tr><td>Omar</td><td colspan="2">absent justifié</td><td rowspan="2">à rattraper</td></tr>
  <tr><td>Nora</td><td>8</td><td>9</td></tr>
</table>
```

Vérification rangée par rangée (4 colonnes) : rangée 2 = 2 cellules + 2 cases prises par Étudiant et Moyenne ; rangée 4 = Omar + 2 (colspan) + 1 = 4 ; rangée 5 = 3 cellules + la case de « à rattraper ». ✔

Barème supposé : `caption` 0,5 · en-tête avec les deux `rowspan` et le `colspan` 1 · rangée d'Omar 0,75 · rangée de Nora à 3 cellules 0,75.

## Corrigé · Partie C

**a) Les règles**

```css
fieldset {
    width: 420px;
    padding: 15px;
    border: 3px solid darkgray;
    margin: 20px;
    border-radius: 8px;
}
legend { font-weight: bold; text-transform: uppercase; }
label  { display: inline-block; width: 150px; }
input[type="text"], input[type="email"] { border: 1px solid blue; }
input[type="submit"]:hover { background-color: green; }
tr:nth-child(odd) { background-color: #f2f2f2; }
```

> [!piege] `text-transform: uppercase` (et non `font-variant`, qui donne des petites capitales). `display: inline-block` et pas `inline`, sinon `width` est ignoré. Et `tr:nth-child(odd)` compte **toutes** les rangées, en-têtes compris.

**b) La boîte**

| | Calcul | Résultat |
|---|---|---|
| largeur visible (content-box) | 420 + 2 × 15 + 2 × 3 | **456 px** |
| place occupée avec les marges | 456 + 2 × 20 | **496 px** |
| contenu en border-box | 420 − 2 × 15 − 2 × 3 | **384 px** |

**c) Les couleurs**

| Sélecteur | Spécificité | S'applique à |
|---|---|---|
| `li` | (0, 0, 1) | les deux |
| `#menu li` | (1, 0, 1) | les deux |
| `.menu .actif` | (0, 2, 0) | Cours |
| `ul li.actif` | (0, 1, 2) | Cours |

- **Accueil** : seuls `li` et `#menu li` le visent ; l'id gagne : **navy**.
- **Cours** : les quatre le visent ; `#menu li` a le seul id, (1, 0, 1) bat (0, 2, 0) et (0, 1, 2) : **navy** aussi. La classe `.actif` ne suffit pas.

> [!astuce] Pour que « Cours » passe en rouge, il faut un sélecteur plus fort que `#menu li`, par exemple `#menu li.actif` (1, 1, 1).

## S'auto-corriger

```exercice Partie B a
? Combien de paires nom=valeur envoie le formulaire de stage rempli comme dans le corrigé ?
reponse: 8
= nom, mail, duree, domaine, outils (deux fois), ville, motivation.
```

```exercice Partie C b
? Quelle place totale (en px) occupe le fieldset, marges comprises, en content-box ?
reponse: 496
= 420 + 30 + 6 = 456, puis + 40 de marges.
```

```exercice Partie B b
? Combien de balises td ou th contient le tableau des notes au total ?
reponse: 15
= Rangée 1 : 3 (Étudiant, Web 1, Moyenne) ; rangée 2 : 2 ; Sara : 4 ; Omar : 3 ; Nora : 3. Total 15.
```

## Flashcards

```cartes
Paire de formulaire :: name=valeur ; pas de name, pas d'envoi ; case non cochée, pas d'envoi
Cellule sous un rowspan :: ne s'écrit pas dans la rangée suivante
Largeur content-box :: width + 2 × padding + 2 × border ; marge en plus pour la place occupée
Spécificité :: (id, classes et pseudo-classes, balises) ; on compare dans cet ordre
Majuscules en CSS :: text-transform: uppercase
Lignes impaires :: tr:nth-child(odd)
```

## QCM du chapitre

```qcm
? Le web et internet :
+ le web est un service qui utilise internet
- ce sont deux noms du même réseau
- internet fonctionne grâce au web
- le web est plus ancien qu'internet
= Internet est le réseau ; le web, les mails, le FTP sont des services dessus.

? La ligne GET /cours.html HTTP/1.1 est :
- la ligne de statut
+ la ligne de requête
- un en-tête de réponse
- le corps de la réponse
= Méthode, ressource, version.

? La partie #s3 d'une URL est traitée par :
- le serveur
- le DNS
+ le navigateur seul
- PHP
= Elle n'est jamais envoyée.

? Une page qui change selon l'utilisateur connecté est :
- statique
- externe
- sémantique
+ dynamique
= Elle est fabriquée par un programme serveur.

? Le formulaire de stage envoie la paire outils=… autant de fois que :
+ de cases outils cochées
- de cases outils au total
- une seule fois
- de labels
= Une paire par case cochée.

? La textarea motivation laissée vide :
- n'envoie rien
+ envoie motivation= (valeur vide)
- envoie motivation=null
- bloque l'envoi
= Un champ texte vide part avec une valeur vide ; seule une case non cochée ne part pas.

? Pour qu'un clic sur « Web » coche le bouton radio d1 :
- label name="d1"
- label id="d1"
+ label for="d1"
- label value="d1"
= for reprend l'id du champ.

? min="4" max="12" sur un type number :
- limite à 12 caractères
- propose 4 choix
- fixe la largeur du champ
+ refuse les valeurs hors de 4 à 12
= Le navigateur bloque l'envoi hors des bornes.

? Dans le tableau des notes, combien de cellules écrit-on dans la rangée de Nora ?
+ 3
- 4
- 2
- 5
= « à rattraper » occupe déjà la 4e colonne.

? La 2e rangée d'en-tête (CC, Examen) contient :
- 4 cellules
+ 2 cellules
- 3 cellules
- 1 cellule
= Étudiant et Moyenne descendent par rowspan.

? width 420px, padding 15px, border 3px (content-box) : largeur visible
- 438px
- 496px
+ 456px
- 420px
= 420 + 30 + 6.

? Même boîte avec margin 20px : place occupée
- 476px
- 456px
- 460px
+ 496px
= 456 + 40.

? Même boîte en border-box : largeur du contenu
+ 384px
- 420px
- 402px
- 390px
= 420 − 30 − 6.

? Spécificité de .menu .actif :
- (0, 1, 1)
+ (0, 2, 0)
- (1, 1, 0)
- (0, 0, 2)
= Deux classes.

? #menu li (1, 0, 1) face à ul li.actif (0, 1, 2) :
- ul li.actif gagne
- la dernière écrite gagne
+ #menu li gagne
- égalité
= On compare d'abord les id.

? color: rouge; en CSS :
- donne du rouge
- donne du noir
- provoque une erreur affichée
+ est ignoré
= Les mots clés sont en anglais : red.

? width: 500; (sans unité) en CSS :
+ est ignoré
- vaut 500px
- vaut 500 %
- vaut 500em
= Seul 0 peut s'écrire sans unité.

? Pour viser seulement les champs texte :
- input.text
+ input[type="text"]
- input#text
- text input
= Sélecteur d'attribut.

? Un menu horizontal avec des li de largeur fixe demande :
- display: inline sur les li
- float: center
+ display: inline-block sur les li
- text-align: horizontal
= inline ignore width.

? La balise qui relie une feuille CSS externe :
- meta
- style
- script
+ link
= meta donne des informations (encodage, viewport).
```
