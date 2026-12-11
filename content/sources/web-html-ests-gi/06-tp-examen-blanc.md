---
id: tp-web-gi
titre: TP HTML corrigés · page Astronomie, liste des composants, examen blanc
seance: TP1 HTML GI 2024-2025 · TP n°1 HTML (listes, liens et images)
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 2 à 5.

```exercice Vérifie ton prérequis
? Combien de paragraphes `<p>` faut-il pour 3 blocs de texte séparés ?
reponse: 3
= Un par bloc.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « d'abord la structure, ensuite le style ».** Écris tous les titres et paragraphes, vérifie l'affichage, puis ajoute les couleurs et l'alignement.

> [!piege] Copier les consignes « taille 2 » et « taille 3 » du TP avec `<font size>`. En CSS, on donne une vraie taille : `font-size: small` ou `font-size: 13px`.

À la fin, tu as refait les deux TP et un sujet blanc d'une heure.

## Idée 1 · TP1 GI : la page Astronomie

```markup
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Astronomie</title>
</head>
<body style="background-color: #eef3ff; color: blue">
  <a href="#terre"><h2>Cliquer pour aller au paragraphe Terre</h2></a>
  <h1>Astronomie</h1>
  <p style="color: blue; font-family: Arial; font-size: small; text-align: right">
    L'astronomie est la discipline scientifique qui étudie les objets célestes…</p>
  <p style="color: red; font-family: 'Book Antiqua'; font-size: medium; text-align: center">
    Avec plus de 5 000 ans d'histoire…</p>
  <h2>L'univers</h2> <p>…</p>
  <h2 style="text-align: center">Galaxies</h2> <p style="text-align: center">…</p>
  <h2>Système solaire</h2> <p>…</p>
  <h2 id="terre">Terre</h2> <p>…</p>
</body>
</html>
```

```etapes Les consignes et leur réponse
Couleur d'arrière-plan :: `background-color` sur `<body>` (le cours écrit `bgcolor`).
Remplacer par une image :: `background-image: url(fond.jpg)`.
Tout le texte en bleu :: `color: blue` sur `<body>` : les paragraphes en héritent.
Paragraphe 1 bleu, Arial, à droite :: `color`, `font-family`, `text-align: right`.
Paragraphe 2 rouge, Book Antiqua, centré :: même chose avec `text-align: center`.
Lien interne :: `<a href="#terre">` en haut, `id="terre"` sur le titre Terre.
```

## Idée 2 · TP n°1 : liste « Les composants d'un ordinateur »

```markup
<h2>Les composants d'un ordinateur</h2>
<ol type="I">
  <li>Les organes d'entrée
    <ol type="A">
      <li>La console clavier - écran</li> <li>La souris</li>
      <li>Les lecteurs</li> <li>Le scanner</li>
    </ol></li>
  <li>Le processeur
    <ol type="A">
      <li>L'unité arithmétique et logique</li>
      <li>L'unité centrale de commande et de contrôle</li>
    </ol></li>
  <li>Les mémoires
    <ol type="A">
      <li>La mémoire centrale <ol><li>La mémoire vive ou RAM</li></ol></li>
      <li>La mémoire de masse
        <ol><li>Le disque dur</li><li>La mémoire flash USB</li><li>Le disque optique numérique</li></ol></li>
    </ol></li>
</ol>
```

> [!attention] L'énoncé contient des fautes de frappe (« arirhmétique », « centerale ») : corrige-les dans ta page.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour ce module : ce qui suit s'appuie sur les TP de la filière. Attends-toi à quelques définitions (Internet, Web, URL, HTTP) puis surtout à écrire du code HTML à la main : structure d'une page, listes, liens, tableau avec fusions, formulaire. Sur papier, chaque balise mal fermée se voit et coûte des points. Refais les TP corrigés et l'examen blanc sur papier, sans éditeur, puis tape ton code pour vérifier le rendu.

```etapes
Structure :: commencer par la page minimale
Contenu :: titres, paragraphes, listes, liens
Tableau et formulaire :: les exercices les plus longs, à garder pour la fin
Relire :: chaque balise fermée et bien imbriquée
```

> [!astuce] Après l'entraînement sur papier, colle ton code dans un fichier .html et ouvre-le dans le navigateur : chaque erreur de fermeture se voit à l'écran.

> [!attention] Ce qui coûte des points : du code non indenté et illisible, et des attributs sans guillemets.

## S'exercer

```exercice Examen blanc (1 h)
? Ex. 1. Combien d'éléments `<li>` au total dans la liste du TP n°1 corrigée ci-dessus ?
reponse: 15
= 3 (niveau I) + 4 + 2 + 2 (niveau A) + 1 + 3 (numérotés 1, 2, 3).

? Ex. 2. Tableau 3 colonnes ; ligne 1 : `<th colspan="3">`. Combien de cellules écrit-on en ligne 1 ?
reponse: 1
= Une seule cellule qui couvre les 3 colonnes.

? Ex. 3. Formulaire : 2 champs texte, 3 radios « filière » et 1 bouton submit. Combien de paires nom=valeur sont envoyées au maximum ?
reponse: 3
= 2 textes + 1 radio cochée (le bouton sans name n'envoie rien).

? Ex. 4. Port par défaut d'une page en https ?
reponse: 443
= HTTPS.
```

## Flashcards

```cartes
Tout le texte en bleu :: `color: blue` sur body (héritage).
Aligner à droite :: `text-align: right`.
Police :: `font-family: Arial`.
Lien vers un titre de la page :: `href="#id"` + `id="id"`.
Numérotation I, A, 1 :: `<ol type="I">`, `<ol type="A">`, `<ol>`.
```

## QCM du chapitre

```qcm
? Pour que tout le texte de la page soit bleu, on met `color: blue` sur…
+ la balise body
- chaque titre h1
- la balise head
= Les enfants héritent de la couleur.

? « Taille 2 » de `<font size="2">` correspond en CSS à environ…
+ `font-size: small`
- `font-size: 2px`
- `font-size: 200%`
= Échelle de 1 à 7.

? Pour centrer un titre en HTML5…
- la balise center autour du titre
+ le style text-align: center sur le titre
- l'attribut align="middle"
= CSS.

? L'ancre du TP se place sur…
+ le titre « Terre »
- le lien du haut
- la balise `<head>`
= Élément visé.

? Dans la liste du TP, « La souris » est numérotée…
- 2
+ B
- II
= Deuxième élément d'une liste type A.

? La page se visualise en tapant dans la barre d'adresses…
+ le chemin du fichier
- `gcc page1.html`
- le nom du dossier seulement
= Ex. `C:/Users/Hp/Desktop/tp1/page1.html`.

? Pour remplacer la couleur de fond par une image…
+ `background-image: url(fond.jpg)`
- `<img background>`
- `color: url(fond.jpg)`
= CSS.

? Une police avec espace dans son nom s'écrit…
+ entre guillemets
- sans guillemets
- avec un tiret à la place de l'espace
= Sinon le CSS coupe le nom.

? `text-align: right` aligne…
+ le texte à droite
- l'image à droite
- la page entière
= Alignement du contenu du bloc.

? Une sous-liste numérotée 1, 2, 3 s'écrit…
+ ol sans attribut type
- ol avec type="A"
- ul
= Type par défaut : chiffres.
```
