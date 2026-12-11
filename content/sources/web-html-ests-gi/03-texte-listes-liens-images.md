---
id: texte-listes-liens
titre: Texte, listes, liens et images · et les balises obsolètes du cours
seance: Cours HTML (texte, listes, A HREF, IMG) · TP1 GI 2024-2025 parties 2 et 3 · TP n°1 (listes, liens et images)
importance: 5
---

## Avant de commencer

Il faut connaître la structure minimale d'une page (chapitre 2).

```exercice Vérifie ton prérequis
? Combien de balises `<li>` faut-il pour une liste de 4 éléments ?
reponse: 4
= Une par élément.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « HTML = sens, CSS = apparence ».** HTML dit « ceci est un titre, ceci est une liste ». La couleur, la police et l'alignement relèvent du CSS (attribut `style` ou feuille de style).

> [!piege] Utiliser `<font color>`, `<center>` ou `bgcolor` comme dans le cours de 2022 : ces formes sont **obsolètes** en HTML5. Elles marchent encore souvent, mais un correcteur exigeant attend le CSS.

À la fin, tu refais les mises en forme des TP avec des balises valides.

## Idée 1 · Texte

| Balise | Rôle |
|---|---|
| `<h1>` … `<h6>` | titres, du plus important au moins important |
| `<p>` | paragraphe |
| `<strong>` / `<b>` | important / gras |
| `<em>` / `<i>` | accentué / italique |
| `<br>` | retour à la ligne |
| `<hr>` | ligne de séparation |
| `<span>` | morceau de texte à styler |

| Cours de 2022 (obsolète) | HTML5 + CSS |
|---|---|
| `<body bgcolor="yellow">` | `<body style="background-color: yellow">` |
| `<body background="ciel.jpg">` | `style="background-image: url(ciel.jpg)"` |
| `<font color="blue" face="Arial">` | `<p style="color: blue; font-family: Arial">` |
| `<p align="right">` | `<p style="text-align: right">` |
| `<center>` | `style="text-align: center"` |
| `<marquee>` | animation CSS |

## Idée 2 · Listes

```markup
<ol type="I">
  <li>Les organes d'entrée
    <ol type="A">
      <li>La console clavier - écran</li>
      <li>La souris</li>
    </ol>
  </li>
  <li>Le processeur</li>
</ol>
```

```html
<div style="border:1px solid currentColor;border-radius:8px;padding:6px 14px;margin:8px 0">
<ol type="I"><li>Les organes d'entrée<ol type="A"><li>La console clavier - écran</li><li>La souris</li></ol></li><li>Le processeur</li></ol>
</div>
```

- `<ul>` : liste à puces ; `<ol>` : liste numérotée ; `type="1|A|a|I|i"` choisit la numérotation.
- Une sous-liste se place **dans** un `<li>`, pas entre deux `<li>`.

## Idée 3 · Liens et images

```markup
<a href="https://fr.wikipedia.org">Wikipédia</a>           <!-- lien externe -->
<a href="page2.html">Page 2</a>                             <!-- lien relatif -->
<a href="#terre">Aller au paragraphe Terre</a>              <!-- lien interne -->
<h2 id="terre">Terre</h2>                                   <!-- l'ancre -->
<img src="images/pc.jpg" alt="Un ordinateur" width="200">
```

```flux Lien interne du TP 1
clic sur <a href="#terre"> -> le navigateur cherche id="terre" -> la page défile jusqu'au titre Terre
```

> [!retenir] `alt` est obligatoire sur `<img>` : il remplace l'image si elle ne charge pas et il est lu par les lecteurs d'écran.

> [!attention] Le TP utilise `<A NAME="terre">` pour l'ancre : en HTML5, on met `id="terre"` sur l'élément visé.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour ce module : ce qui suit s'appuie sur les TP de la filière. Attends-toi à quelques définitions (Internet, Web, URL, HTTP) puis surtout à écrire du code HTML à la main : structure d'une page, listes, liens, tableau avec fusions, formulaire. Sur papier, chaque balise mal fermée se voit et coûte des points. Exercice type des TP : une liste imbriquée numérotée, un lien vers une ancre de la même page, une image avec son texte alternatif.

```etapes
Liste :: `<ol>` numérotée ou `<ul>` à puces, chaque élément dans un `<li>`
Imbriquer :: la sous-liste se place à l'intérieur du `<li>` parent
Ancre :: un `id` sur la cible, puis `<a href="#id">`
Image :: `<img src="..." alt="...">`, avec un alt qui décrit l'image
```

> [!astuce] Une sous-liste va toujours dans le `<li>` parent, avant sa fermeture. Indente ton code d'un cran par niveau : l'erreur d'imbrication saute aux yeux.

> [!attention] Ce qui coûte des points : une sous-liste placée hors du `<li>`, et les balises obsolètes du cours (`<font>`, `<center>`) au lieu du CSS.

## S'exercer

```exercice Exercices types
? Avec `<ol start="5">`, quel numéro porte le 3e élément ?
reponse: 7
= 5, 6, 7.

? Combien de caractères dans `#terre` ?
reponse: 6
= `#` + 5 lettres.

? Combien d'attributs dans `<img src="a.jpg" alt="x" width="200">` ?
reponse: 3
= src, alt, width.
```

## Flashcards

```cartes
`<ul>` / `<ol>` :: liste à puces / numérotée.
Sous-liste :: dans un `<li>`.
Lien interne :: `<a href="#id">` vers un élément `id="id"`.
`alt` :: texte de remplacement d'une image (obligatoire).
Couleur du texte en HTML5 :: `style="color: blue"`.
Centrer un paragraphe en HTML5 :: `style="text-align: center"`.
`<strong>` contre `<b>` :: importance (sens) / gras (apparence).
```

## QCM du chapitre

```qcm
? Pour une liste numérotée en chiffres romains, on écrit…
+ `<ol type="I">`
- `<ul type="I">`
- `<li type="roman">`
= `<ol>` + type.

? Une sous-liste se place…
+ à l'intérieur d'un `<li>`
- entre deux `<li>`
- après `</ol>`
= Imbrication correcte.

? `<a href="#terre">` mène…
- à la page terre.html du même dossier
+ à l'élément d'id « terre » de la même page
- à un site externe nommé terre
= Lien interne.

? En HTML5, `<font color="red">` est…
- recommandé pour colorer un texte court
+ obsolète (remplacé par CSS)
- obligatoire dans un paragraphe coloré
= Utiliser `style="color: red"`.

? L'attribut `alt` d'une image…
+ décrit l'image si elle ne s'affiche pas
- donne sa largeur et sa hauteur
- fait un lien vers l'image agrandie
= Accessibilité.

? `<h1>` est…
- le plus petit titre
+ le titre le plus important
- un paragraphe
= h1 à h6.

? Le lien vers une autre page du même dossier s'écrit…
+ `<a href="page2.html">`
- `<a src="page2.html">`
- `<link href="page2.html">`
= href.

? Pour mettre un fond d'écran image en HTML5…
- l'attribut background de `<body>`, hérité de HTML 4
+ du CSS : `style="background-image: url(ciel.jpg)"`
- une balise `<img>` placée tout en haut de la page
= CSS.

? `<br>` produit…
+ un retour à la ligne
- un nouveau paragraphe espacé
- une ligne horizontale
= `<hr>` fait la ligne.

? `<ul>` affiche…
- des numéros
+ des puces
- des lettres
= Unordered list.
```
