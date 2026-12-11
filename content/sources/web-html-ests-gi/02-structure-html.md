---
id: structure-html
titre: Structure d'une page HTML · balises, attributs, imbrication, en-tête
seance: Cours HTML, partie II.1 et II.2 · TP1 GI 2024-2025, partie 1
importance: 5
---

## Avant de commencer

Il faut savoir créer un fichier texte et changer son extension.

```exercice Vérifie ton prérequis
? Combien de lettres dans l'extension d'un fichier `page1.html` ?
reponse: 4
= `.html` (on accepte aussi `.htm`).
```

## Comment aborder ce chapitre

> [!astuce] **Pense « boîtes dans des boîtes ».** Chaque élément ouvre une boîte `<p>` et la ferme `</p>`. On ferme toujours la dernière boîte ouverte avant la précédente.

> [!piege] Croiser les balises : `<b><i>texte</b></i>` est **incorrect**. Il faut `<b><i>texte</i></b>`.

À la fin, tu écris de mémoire la page minimale du TP 1 et tu sais où placer chaque information.

## Idée 1 · Balise, élément, attribut

```markup
<p class="intro">Bonjour <strong>Siham</strong></p>
<!-- Ceci est un commentaire : il n'est pas affiché -->
```

| Mot | Dans l'exemple |
|---|---|
| balise ouvrante / fermante | `<p …>` / `</p>` |
| élément | tout, de `<p` à `</p>` |
| attribut | `class="intro"` (nom = "valeur", dans la balise ouvrante) |
| élément vide | `<br>`, `<img>`, `<hr>` : pas de contenu, pas de fermeture |

## Idée 2 · La page minimale (TP 1)

```markup
<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8">
    <title>Premiers pas</title>
  </head>
  <body>
    <h1>Bonjour, c'est mon premier TP html</h1>
    <p>Ma première page en html.<br></p>
  </body>
</html>
```

```html
<svg viewBox="0 0 280 160" style="width:100%;max-width:320px;display:block;margin:10px auto" role="img" aria-label="Arbre d'une page : html contient head et body ; head contient meta et title ; body contient h1 et p">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="110" y="8" width="60" height="22" fill="none" stroke="#D9824F" stroke-width="2"/><text x="125" y="23">html</text>
<rect x="40" y="58" width="60" height="22" fill="none" stroke="currentColor"/><text x="55" y="73">head</text>
<rect x="180" y="58" width="60" height="22" fill="none" stroke="currentColor"/><text x="195" y="73">body</text>
<line x1="140" y1="30" x2="70" y2="58" stroke="currentColor"/><line x1="140" y1="30" x2="210" y2="58" stroke="currentColor"/>
<text x="15" y="125">meta</text><text x="75" y="125">title</text><text x="175" y="125">h1</text><text x="225" y="125">p</text>
<line x1="70" y1="80" x2="30" y2="112" stroke="currentColor"/><line x1="70" y1="80" x2="88" y2="112" stroke="currentColor"/>
<line x1="210" y1="80" x2="182" y2="112" stroke="currentColor"/><line x1="210" y1="80" x2="230" y2="112" stroke="currentColor"/>
</g></svg>
```

> [!retenir] `<head>` contient ce qui **décrit** la page (titre de l'onglet, encodage, mots-clés, liens CSS) ; `<body>` contient ce qui **s'affiche**.

## Idée 3 · L'en-tête et le DOCTYPE

- `<!DOCTYPE html>` : déclaration HTML5, très simplifiée (HTML 4 et XHTML avaient de longues déclarations avec une DTD).
- `<title>` : titre de l'onglet et des résultats Google.
- `<meta charset="utf-8">` : encodage, pour les accents et l'arabe.
- `<meta name="description" content="…">`, `<meta name="keywords" …>` : pour les moteurs de recherche.
- `<link rel="stylesheet" href="style.css">` : feuille de style.
- `<base href="…">` : adresse de base des liens relatifs.

## Idée 4 · Historique

```flux Versions
HTML (1991, Tim Berners-Lee) -> HTML 2 à 4 (IETF puis W3C) -> XHTML (2000-2006, basé sur XML) -> HTML5 (depuis 2007)
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour ce module : ce qui suit s'appuie sur les TP de la filière. Attends-toi à quelques définitions (Internet, Web, URL, HTTP) puis surtout à écrire du code HTML à la main : structure d'une page, listes, liens, tableau avec fusions, formulaire. Sur papier, chaque balise mal fermée se voit et coûte des points. Question presque certaine : écrire la structure minimale d'une page HTML5.

```etapes
DOCTYPE :: `<!DOCTYPE html>` en première ligne
Racine :: `<html lang="fr">` qui contient tout
En-tête :: `<head>` avec `<meta charset="utf-8">` et `<title>`
Corps :: `<body>` avec le contenu visible
Fermer :: chaque balise ouverte, dans l'ordre inverse
```

> [!astuce] Écris d'abord toutes les balises ouvrantes et fermantes de la structure, puis remplis l'intérieur. Tu ne peux plus oublier une fermeture.

> [!attention] Ce qui coûte des points : des balises croisées comme `<b><i>texte</b></i>`, et un contenu visible placé dans le head.

## S'exercer

```exercice Exercices types
? Combien d'éléments enfants directs a `<html>` dans une page correcte ?
reponse: 2
= `<head>` et `<body>`.

? Combien de niveaux de titres de `<h1>` à `<hN>` existe-t-il ?
reponse: 6
= `<h1>` à `<h6>`.

? Combien de balises fermantes faut-il pour `<p><b><i>x` ?
reponse: 3
= `</i></b></p>`, dans cet ordre.
```

## Flashcards

```cartes
Élément vide :: sans contenu ni balise fermante : `<br>`, `<img>`, `<hr>`, `<meta>`.
`<head>` :: informations sur la page (titre, meta, CSS).
`<body>` :: contenu affiché.
`<!DOCTYPE html>` :: déclaration HTML5.
Attribut :: `nom="valeur"` dans la balise ouvrante.
Commentaire HTML :: `<!-- … -->`.
Imbrication :: on ferme d'abord la dernière balise ouverte.
```

## QCM du chapitre

```qcm
? `<b><i>texte</b></i>` est…
- correct
+ incorrect (balises croisées)
- correct seulement en HTML5
= Fermer `</i>` avant `</b>`.

? Le titre de l'onglet se met dans…
+ `<title>` dans `<head>`
- `<h1>` dans `<body>`
- `<meta>`
= `<h1>` est un titre affiché dans la page.

? `<br>` est…
- une balise de paragraphe
+ un élément vide (retour à la ligne)
- un attribut
= Pas de contenu.

? Un attribut s'écrit…
+ dans la balise ouvrante
- dans la balise fermante
- entre les balises
= `<p class="x">`.

? `<meta charset="utf-8">` sert à…
- donner le titre affiché dans l'onglet
+ indiquer l'encodage des caractères
- choisir la police de toute la page
= Accents et alphabets.

? La déclaration HTML5 est…
+ `<!DOCTYPE html>`
- `<html5>`
- `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.0">`
= Simplifiée.

? XHTML était basé sur…
- HTML5
+ XML
- CSS
= 2000-2006.

? Un commentaire HTML s'écrit…
- `// commentaire`
+ `<!-- commentaire -->`
- `/* commentaire */`
= Les autres formes sont du JS / CSS.

? Le contenu visible de la page est dans…
- `<head>`
+ `<body>`
- `<title>`
= Corps du document.

? Pour ouvrir la page, on…
+ l'ouvre dans un navigateur
- la compile
- la lance avec gcc
= HTML est interprété par le navigateur.
```
