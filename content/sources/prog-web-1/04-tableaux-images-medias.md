---
id: tableaux-images-medias
titre: HTML5 (3) · tableaux, images, audio et vidéo
seance: Partie II · HTML5, tableaux et médias
importance: 4
---

## Avant de commencer

Tu dois savoir imbriquer des balises et écrire des attributs (chapitre 2).

```exercice Vérifie ton prérequis
? Dans `<img src="logo.png" alt="Logo">`, pourquoi n'y a-t-il pas de `</img>` ?
= Parce que `img` est une **balise orpheline** : elle n'a pas de contenu, donc pas de fermante.
```

## Comment aborder ce chapitre

> [!astuce] **Un tableau se lit ligne par ligne.** On n'écrit jamais une colonne : on écrit des **rangées** (`tr`), et chaque rangée contient ses **cellules** (`td`). Les colonnes apparaissent toutes seules.

> [!piege] Avec `colspan` ou `rowspan`, oublier d'**enlever** les cellules recouvertes. Une cellule qui s'étend sur 2 colonnes « prend la place » d'une cellule : la rangée en contient une de moins.

À la fin, tu sais construire un tableau avec fusion de cellules, insérer une image avec un texte alternatif, et intégrer un son ou une vidéo avec ses contrôles.

## Idée 1 · table, tr, td, th, caption

```grille Un tableau = des rangées (tr) qui contiennent des cellules (td)
#cols: colonne1 colonne2
#rows: tr(en-tête) tr tr
!Ville !Distance
Béni Mellal 0 km
Khouribga 100 km
```

```markup
<table border="1">
    <caption>Distances depuis Béni Mellal</caption>
    <tr>
        <th>Ville</th>
        <th>Distance</th>
    </tr>
    <tr>
        <td>Khouribga</td>
        <td>100 km</td>
    </tr>
</table>
```

| Balise | Signification |
|---|---|
| `table` | le tableau |
| `caption` | la légende, **juste après** `<table>` |
| `tr` | *table row* : une rangée |
| `td` | *table data* : une cellule |
| `th` | *table header* : une cellule d'en-tête (en gras, centrée) |

> [!prof] « L'élément `<table>` n'est **pas** un outil de mise en page ! » Il sert à présenter des **données** en lignes et colonnes. La mise en forme se fait en CSS.

> [!attention] Les diapos utilisent les attributs `border`, `width`, `align`, `valign` (et écrivent `valign="midlle"` au lieu de **`middle`**). Ils fonctionnent encore dans les navigateurs mais sont **obsolètes en HTML5** : en CSS on écrit `border`, `width`, `text-align`, `vertical-align`. Le corrigé du TD utilise `border="1"` : c'est accepté en TD.

## Idée 2 · Fusionner : colspan et rowspan

```html
<div style="display:flex;flex-wrap:wrap;gap:24px;margin:10px 0">
<table style="border-collapse:collapse" aria-label="colspan 2">
<tr><td colspan="2" style="border:2px solid #D9824F;padding:6px 18px;text-align:center">Cellule 1 (colspan="2")</td></tr>
<tr><td style="border:1px solid currentColor;padding:6px 18px">Cellule 2</td><td style="border:1px solid currentColor;padding:6px 18px">Cellule 3</td></tr>
</table>
<table style="border-collapse:collapse" aria-label="rowspan 3">
<tr><td rowspan="3" style="border:2px solid #D9824F;padding:6px 18px">Cellule 1<br>(rowspan="3")</td><td style="border:1px solid currentColor;padding:6px 18px">Cellule 2</td></tr>
<tr><td style="border:1px solid currentColor;padding:6px 18px">Cellule 3</td></tr>
<tr><td style="border:1px solid currentColor;padding:6px 18px">Cellule 4</td></tr>
</table>
</div>
```

```markup
<table border="1">
    <tr><td colspan="2">Cellule 1</td></tr>             <!-- 1 cellule, 2 colonnes -->
    <tr><td>Cellule 2</td><td>Cellule 3</td></tr>
</table>
<table border="1">
    <tr><td rowspan="3">Cellule 1</td><td>Cellule 2</td></tr>
    <tr><td>Cellule 3</td></tr>                         <!-- 1 seule td : la 1re colonne est prise -->
    <tr><td>Cellule 4</td></tr>
</table>
```

```etapes Construire un tableau avec fusion
Dessine la grille :: Compte les colonnes réelles (ici 2) et les rangées (ici 3).
Repère les cellules fusionnées :: Cellule 1 couvre 3 rangées → `rowspan="3"` sur sa `td`.
Écris rangée par rangée :: Rangée 1 : Cellule 1 + Cellule 2. Rangées 2 et 3 : une seule `td` chacune.
Vérifie :: Chaque rangée doit « totaliser » le même nombre de colonnes, en comptant les cellules qui débordent d'en haut.
```

> [!retenir] `colspan` = nombre de **colonnes** couvertes (vers la droite). `rowspan` = nombre de **rangées** couvertes (vers le bas), **la sienne comprise**.

## Idée 3 · Images : src et alt

```markup
<img src="img/profil.jpg" alt="Photo de Hamza" width="150">
<hr>
```

- `src` : le chemin de l'image (mêmes règles que `href` : relatif ou URL complète).
- `alt` : **texte alternatif**, affiché si l'image ne charge pas, et lu par les lecteurs d'écran.
- `width`, `height` : dimensions (en pixels, ou `%` de la page).
- `<hr>` : ligne horizontale de séparation.

> [!prof] Une grosse image ralentit le chargement : présente une **petite** image qui mène vers l'image complète. Et prévois toujours un texte `alt`.

> [!piege] Si tu donnes **width et height** qui ne respectent pas les proportions, l'image est **déformée**. Donne une seule des deux dimensions, l'autre s'adapte.

## Idée 4 · Audio et vidéo

```flux Intégrer un média HTML5
<audio src="..." controls> -> <video src="..." controls width="..."> -> lecture dans la page, sans plugin
```

```markup
<audio src="ballade.mp3" controls preload="auto"></audio>
<video src="presentation.mp4" controls width="400"></video>
```

| Attribut | Effet |
|---|---|
| `controls` | affiche les boutons lecture / pause / volume |
| `muted` | son coupé |
| `preload="auto"` | précharge le fichier |
| `width`, `height` | taille de la zone vidéo |

> [!piege] Sans `controls`, la vidéo s'affiche mais l'utilisateur **ne peut pas la lancer** (pas de bouton).

> [!attention] Le cours cite aussi l'attribut `mediagroup` (synchroniser deux vidéos, par exemple une interprétation en langue des signes). Il a été **retiré** de la norme HTML et n'est supporté par aucun navigateur actuel. Les autres contenus embarqués cités (`canvas`, `iframe`, `object`, `map`/`area`) ne sont pas détaillés dans le cours.

## Niveau examen · construire un tableau fusionné sans erreur

C'est l'exercice HTML le plus noté. On te donne un tableau dessiné, tu écris le code. La méthode : **compter les cases réellement écrites dans chaque rangée**.

**1. Un emploi du temps type examen.**

```markup
<table border="1">
  <tr><th rowspan="2">Jour</th><th colspan="2">Matin</th><th rowspan="2">Après-midi</th></tr>
  <tr><th>8 h 30</th><th>10 h 30</th></tr>
  <tr><td>Lundi</td><td colspan="2">Programmation Web (cours)</td><td>TP Web</td></tr>
  <tr><td>Mardi</td><td>Analyse</td><td rowspan="2">Algèbre</td><td>libre</td></tr>
  <tr><td>Mercredi</td><td>Anglais</td><td>TD Web</td></tr>
</table>
```

```html
<table border="1" style="border-collapse:collapse;margin:8px 0">
  <tr><th rowspan="2">Jour</th><th colspan="2">Matin</th><th rowspan="2">Après-midi</th></tr>
  <tr><th>8 h 30</th><th>10 h 30</th></tr>
  <tr><td>Lundi</td><td colspan="2">Programmation Web (cours)</td><td>TP Web</td></tr>
  <tr><td>Mardi</td><td>Analyse</td><td rowspan="2">Algèbre</td><td>libre</td></tr>
  <tr><td>Mercredi</td><td>Anglais</td><td>TD Web</td></tr>
</table>
```

La grille calculée case par case (une cellule fusionnée occupe plusieurs cases) :

| | col 1 | col 2 | col 3 | col 4 |
|---|---|---|---|---|
| rangée 1 | Jour | Matin | Matin | Après-midi |
| rangée 2 | Jour | 8 h 30 | 10 h 30 | Après-midi |
| rangée 3 | Lundi | Programmation Web (cours) | Programmation Web (cours) | TP Web |
| rangée 4 | Mardi | Analyse | Algèbre | libre |
| rangée 5 | Mercredi | Anglais | Algèbre | TD Web |

```etapes Méthode de vérification (2 minutes, qui sauvent des points)
Compter les colonnes :: ici 4 (Jour, 8 h 30, 10 h 30, Après-midi)
Pour chaque tr :: somme des colspan des cellules écrites + cases déjà prises par un rowspan venu d'au-dessus
Résultat :: chaque rangée doit faire exactement 4
Corriger :: une cellule couverte par un rowspan ne s'écrit **pas** dans la rangée suivante
```

Vérification de la rangée 5 (Mercredi) : 3 cellules écrites + 1 case prise par « Algèbre » (rowspan 2 de la rangée 4) = 4. ✔

**2. L'erreur classique : réécrire la cellule déjà couverte.**

```markup
<table border="1">
  <tr><td rowspan="2">A</td><td>B</td><td>C</td></tr>
  <tr><td>D</td><td>E</td><td>F</td></tr>
</table>
```

La deuxième rangée occupe alors 4 cases au lieu de 3 : « A » descend sur la case 1, et D, E, F sont repoussés à droite. Le tableau a une colonne qui dépasse. Il fallait n'écrire que deux cellules dans la rangée 2 (par exemple `<td>E</td><td>F</td>`), ou retirer le rowspan.

**3. Structurer et rendre accessible.**

| Élément | Rôle |
|---|---|
| `caption` | titre du tableau, juste après `<table>` |
| `thead`, `tbody`, `tfoot` | en-tête, corps et pied (le pied pour les totaux) |
| `th` | cellule d'en-tête, en gras et centrée par défaut |
| `scope="col"` ou `scope="row"` | dit si le `th` titre une colonne ou une ligne |

> [!attention] L'attribut `border="1"` est **obsolète** en HTML5 (il marche encore). La bonne pratique : `table, td, th { border: 1px solid black; border-collapse: collapse; }` en CSS. Écris les deux si le prof utilise `border` dans ses supports, en précisant que le CSS est la méthode moderne.

**4. Images et médias : les attributs qui rapportent.**

| Code | Point clé |
|---|---|
| `<img src="logo.png" alt="Logo de la faculté">` | `alt` est **obligatoire** : texte affiché si l'image manque, lu par les lecteurs d'écran |
| `<img src="a.jpg" width="200">` | une seule dimension : l'autre suit les proportions |
| `<video controls width="400"><source src="v.mp4" type="video/mp4"></video>` | sans `controls`, pas de bouton lecture |
| `<audio controls autoplay muted>` | les navigateurs bloquent `autoplay` avec le son |

```exercice Compter les td
? Un tableau a 3 colonnes. La rangée 1 contient une cellule avec rowspan="3". Combien de td écris-tu dans la rangée 3 ?
reponse: 2
= La rangée 3 a déjà une case prise par le rowspan : il reste 3 − 1 = 2 cellules à écrire.
```

## Ce qui tombe à l'examen

> [!prof] Aucune annale de Web 1 n'a été fournie et le format de l'examen n'est pas public. Ce qui suit vient du TD, des TP 1 et 2 et de l'examen blanc du chapitre 10 : vérifie le format auprès du Pr Falih. Le tableau est l'exercice le plus probable : l'examen blanc demande un emploi du temps avec `colspan` et `rowspan`, et le TD 1 met tout un formulaire dans un tableau.

```etapes
Dessiner :: faire la grille sur le brouillon et compter les colonnes
Rangées :: une rangée = un `tr`, la première souvent en `th`
Fusion :: `colspan` étend une cellule vers la droite, `rowspan` vers le bas
Compter :: dans les rangées sous un `rowspan`, écrire une cellule de moins
```

> [!astuce] Vérification en 10 secondes : la somme des `colspan` de chaque rangée (une cellule simple compte 1, une cellule venue d'un `rowspan` au-dessus compte aussi) doit donner **le même nombre** sur toutes les rangées.

> [!attention] Ce qui coûte des points : une cellule de trop sous un `rowspan`, un `img` sans `alt`, et `border="1"` présenté comme du HTML5 moderne (c'est toléré, mais la bordure se fait en CSS).

## S'exercer

```exercice Tableaux et médias
? Combien de `<td>` faut-il écrire dans un tableau de 3 rangées × 2 colonnes si la première cellule a `rowspan="3"` ?
indice: 6 cellules au total, moins celles recouvertes.
reponse: 4
= 6 positions, la Cellule 1 en occupe 3 avec **une seule** `td` : 6 − 3 + 1 = **4** `td` (Cellule 1, 2, 3, 4).
? Écris un tableau avec une légende « Notes S3 », une rangée d'en-tête (Module, Note) et une rangée (Web 1, 14).
= ~~~
<table border="1">
    <caption>Notes S3</caption>
    <tr><th>Module</th><th>Note</th></tr>
    <tr><td>Web 1</td><td>14</td></tr>
</table>
~~~
? Écris la balise d'une vidéo `intro.mp4` avec les boutons de contrôle, sans le son (TP 2, exercice 3).
= `<video src="intro.mp4" controls muted></video>`
```

## Flashcards

```cartes
tr, td, th ? :: tr : rangée (table row) ; td : cellule (table data) ; th : cellule d'en-tête.
Où placer caption ? :: Juste après la balise ouvrante <table>.
colspan="2" ? :: La cellule s'étend sur 2 colonnes.
rowspan="3" ? :: La cellule s'étend sur 3 rangées (la sienne + 2).
À quoi sert alt dans img ? :: Texte alternatif si l'image ne s'affiche pas (et pour l'accessibilité).
Attribut pour afficher les boutons d'une vidéo ? :: controls
table sert-il à la mise en page ? :: Non : il présente des données. La mise en page se fait en CSS.
```

## QCM du chapitre

```qcm
? Quelle balise représente une rangée de tableau ?
- `<td>`
+ `<tr>`
- `<th>`
= tr = table row.
? `<th>` désigne…
- une cellule fusionnée
+ une cellule d'en-tête
- la légende du tableau
= La légende, c'est `<caption>`.
? Où se place `<caption>` ?
+ juste après `<table>`
- à la fin du tableau
- dans un `<td>`
= Le cours le précise : immédiatement après la balise ouvrante.
? Une cellule qui occupe 2 colonnes utilise…
+ `colspan="2"`
- `rowspan="2"`
- `span="2"`
= col = colonne.
? Tableau 2 colonnes, 3 rangées, Cellule 1 avec `rowspan="3"`. Combien de `td` dans la 2e rangée ?
- 0
+ 1
- 2
= La 1re colonne est occupée par la Cellule 1.
? À quoi sert `alt` ?
- à fixer la largeur
+ à afficher un texte si l'image ne charge pas
- à afficher une infobulle de lien
= L'infobulle d'un lien, c'est `title`.
? Que se passe-t-il si on donne width et height disproportionnés à une image ?
- rien
+ l'image est déformée
- l'image ne s'affiche pas
= Donne une seule dimension pour garder les proportions.
? Quel attribut affiche les boutons de lecture d'une vidéo ?
- `play`
+ `controls`
- `preload`
= Sans `controls`, aucun bouton.
? Pour couper le son d'une vidéo par défaut :
+ `muted`
- `silent`
- `volume="0"`
= `muted` est un attribut booléen.
? Selon le prof, `<table>` sert à…
- faire la mise en page du site
+ présenter des données en lignes et colonnes
- créer des formulaires
= La mise en page passe par le CSS.

? colspan="2" fait qu'une cellule :
+ occupe deux colonnes
- occupe deux rangées
- a une bordure de 2 px
- est la deuxième colonne
= rowspan fusionne verticalement.

? Une cellule rowspan="2" dans la rangée 1. Dans la rangée 2 :
- on la réécrit vide
+ on n'écrit pas cette case
- on la réécrit avec le même texte
- on ajoute colspan="2"
= Sinon la rangée 2 a une case de trop.

? Un tableau de 4 colonnes. Une rangée contient une cellule colspan="3". Combien d'autres cellules dans cette rangée ?
- 3
- 2
+ 1
- 0
= 3 + 1 = 4.

? Le titre d'un tableau s'écrit avec :
- th
- title
- thead
+ caption
= caption se place juste après `<table>`.

? Les totaux d'un tableau vont logiquement dans :
+ tfoot
- thead
- caption
- th
= Le pied du tableau.

? L'attribut alt d'une image sert à :
- afficher une bulle au survol
+ donner un texte de remplacement
- fixer la largeur
- lier l'image à une page
= Il est lu si l'image manque ou par un lecteur d'écran.

? `<img src="a.jpg" width="200">` sans height :
- déforme l'image
- donne une hauteur de 200
+ garde les proportions
- n'affiche rien
= La hauteur est calculée automatiquement.

? Sans l'attribut controls, une vidéo :
- ne se charge pas
- se lance seule
- est en plein écran
+ n'a pas de boutons de lecture
= controls affiche lecture, volume et barre de temps.

? En HTML5, la bonne façon de mettre des bordures à un tableau :
+ le CSS border
- l'attribut border seul
- la balise frame
- l'attribut cellspacing
= border reste accepté mais il est obsolète.
```

## Pour viser 18+

```exercice Largeur d'une rangée
? Une rangée contient `<td colspan="2">`, `<td>` et `<td colspan="3">`. Combien de colonnes occupe-t-elle ?
reponse: 6
= 2 + 1 + 3 = 6. Toutes les autres rangées du tableau doivent aussi faire 6.
```

```exercice Sous un rowspan
? Dans un tableau de 4 colonnes, la première cellule de la rangée 2 a `rowspan="3"`. Combien de `td` écris-tu dans la rangée 3 ?
reponse: 3
= La colonne 1 est déjà occupée par la cellule fusionnée, il reste 3 colonnes à remplir (même chose en rangée 4).
```
