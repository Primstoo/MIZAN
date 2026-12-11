---
id: formulaires
titre: Formulaires, multimédia et cadres · form, input, select, video, iframe
seance: Cours HTML (FORM, INPUT, LABEL, SELECT, OPTION, OPTGROUP, TEXTAREA, FIELDSET, VIDEO, CANVAS, FRAMESET)
importance: 4
---

## Avant de commencer

Il faut savoir écrire un attribut `nom="valeur"` (chapitre 2).

```exercice Vérifie ton prérequis
? Combien d'attributs dans `<input type="text" name="nom">` ?
reponse: 2
= type et name.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « une étiquette par champ ».** Chaque champ a un `name` (le nom envoyé au serveur) et un `<label>` (le texte que l'utilisateur lit). Sans `name`, la valeur n'est pas envoyée.

> [!piege] Des boutons radio avec des `name` différents : on peut alors tous les cocher. Les radios d'un même choix partagent **le même `name`**.

À la fin, tu écris un formulaire d'inscription complet.

## Idée 1 · Le formulaire et ses champs

```markup
<form action="inscription.php" method="post">
  <fieldset>
    <legend>Inscription</legend>
    <label for="nom">Nom :</label>
    <input type="text" id="nom" name="nom" required>
    <label for="mail">E-mail :</label>
    <input type="email" id="mail" name="mail">
    Filière :
    <input type="radio" name="filiere" value="GI" id="gi"><label for="gi">GI</label>
    <input type="radio" name="filiere" value="SIR" id="sir"><label for="sir">SIR</label>
    <select name="ville">
      <optgroup label="Rabat-Salé">
        <option>Rabat</option><option selected>Salé</option>
      </optgroup>
    </select>
    <textarea name="message" rows="4" cols="30"></textarea>
    <input type="submit" value="Envoyer">
  </fieldset>
</form>
```

| Type d'`input` | Usage |
|---|---|
| `text`, `password`, `email`, `number`, `date` | saisie |
| `radio` | un seul choix parmi plusieurs (même `name`) |
| `checkbox` | plusieurs choix possibles |
| `submit`, `reset` | envoyer, effacer |
| `file` | joindre un fichier |

```flux Envoi
clic sur Envoyer -> le navigateur rassemble les paires name=valeur -> requête vers action (GET dans l'URL, POST dans le corps) -> le serveur traite
```

> [!retenir] `method="get"` met les données **dans l'URL** (visible) ; `method="post"` les met dans le corps de la requête : à utiliser pour un mot de passe.

## Idée 2 · Multimédia

```markup
<video src="cours.mp4" controls width="320"></video>
<audio src="son.mp3" controls></audio>
<canvas id="dessin" width="200" height="100"></canvas>   <!-- dessin en JavaScript -->
```

## Idée 3 · Les cadres

Le cours présente `<frameset>` et `<frame>` pour découper la fenêtre en plusieurs pages.

> [!attention] `<frameset>` et `<frame>` sont **supprimés** en HTML5. Pour afficher une page dans une autre, on utilise `<iframe src="page.html">` ; pour la mise en page, le CSS (flexbox, grid).

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour ce module : ce qui suit s'appuie sur les TP de la filière. Attends-toi à quelques définitions (Internet, Web, URL, HTTP) puis surtout à écrire du code HTML à la main : structure d'une page, listes, liens, tableau avec fusions, formulaire. Sur papier, chaque balise mal fermée se voit et coûte des points. Exercice type : écrire un formulaire d'inscription (nom, e-mail, mot de passe, sexe, pays, bouton).

```etapes
Formulaire :: `<form action="..." method="post">`
Champs :: `<input>` avec le bon type (text, email, password, radio, checkbox)
Étiquettes :: un `<label>` relié à chaque champ
Choix :: `<select>` et `<option>` pour une liste déroulante
Envoi :: un bouton de type submit
```

> [!astuce] Donne le même name à tous les boutons radio d'un même choix, et un name différent à chaque autre champ. C'est ce qui permet au serveur de recevoir les réponses.

> [!attention] Ce qui coûte des points : des champs sans name, et des boutons radio avec des name différents (on peut alors tous les cocher).

## S'exercer

```exercice Exercices types
? Un groupe de 3 boutons radio pour un seul choix utilise combien de valeurs de `name` différentes ?
reponse: 1
= Le même name pour tous.

? Combien de choix peut-on cocher dans 4 cases `checkbox` ?
reponse: 4
= Elles sont indépendantes.

? `<textarea rows="4" cols="30">` : combien de lignes visibles ?
reponse: 4
= rows = lignes.
```

## Flashcards

```cartes
`name` d'un champ :: nom sous lequel la valeur est envoyée.
`<label for="id">` :: étiquette liée au champ d'id donné.
radio / checkbox :: un seul choix (même name) / plusieurs choix.
GET / POST :: données dans l'URL / dans le corps de la requête.
`<select>` + `<option>` :: liste déroulante.
`<fieldset>` + `<legend>` :: cadre qui regroupe des champs.
`<frameset>` :: obsolète ; utiliser `<iframe>` ou CSS.
```

## QCM du chapitre

```qcm
? L'attribut qui indique où envoyer le formulaire est…
+ `action`
- `method`
- `href`
= URL du programme serveur.

? Pour un mot de passe, la méthode conseillée est…
- GET
+ POST
- PUT
= GET l'afficherait dans l'URL.

? Des radios d'un même choix doivent avoir…
+ le même `name`
- le même `id`
- des `name` différents
= Sinon on peut tous les cocher.

? `<input type="checkbox">` permet…
- un seul choix
+ plusieurs choix
- de saisir du texte
= Cases indépendantes.

? Une liste déroulante s'écrit avec…
+ `<select>` et `<option>`
- `<list>`
- `<ul>`
= `<optgroup>` pour grouper.

? Sans attribut `name`, la valeur d'un champ…
- est envoyée sous le nom « champ »
+ n'est pas envoyée
- provoque une erreur
= Pas de paire nom=valeur.

? `<frameset>` en HTML5…
- est recommandé
+ est supprimé
- remplace `<body>`
= Remplacé par iframe/CSS.

? Pour afficher les boutons lecture/pause d'une vidéo…
+ `controls`
- `play`
- `buttons`
= Attribut booléen.

? `<canvas>` sert à…
- afficher un formulaire
+ dessiner avec JavaScript
- créer un tableau
= Zone de dessin.

? `<label for="nom">` est lié au champ qui a…
+ `id="nom"`
- `name="label"`
- `type="nom"`
= for ↔ id.
```
