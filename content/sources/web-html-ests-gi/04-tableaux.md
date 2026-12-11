---
id: tableaux-html
titre: Tableaux HTML · lignes, cellules, en-têtes, fusion rowspan et colspan
seance: Cours HTML (TABLE, TR, TD, TH, CAPTION)
importance: 5
---

## Avant de commencer

Il faut savoir qu'un tableau se lit ligne par ligne.

```exercice Vérifie ton prérequis
? Un tableau de 3 lignes et 4 colonnes contient combien de cellules ?
reponse: 12
= 3 × 4.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « ligne par ligne ».** HTML ne connaît pas les colonnes : on écrit chaque ligne `<tr>`, et dans chaque ligne ses cellules `<td>`, de gauche à droite.

> [!piege] Oublier qu'une cellule fusionnée avec `rowspan="2"` **occupe déjà une place** dans la ligne suivante : cette ligne a donc une cellule `<td>` de moins.

À la fin, tu construis un tableau avec en-têtes et cellules fusionnées sans décaler les colonnes.

## Idée 1 · Les balises

| Balise | Rôle |
|---|---|
| `<table>` | le tableau |
| `<caption>` | titre du tableau |
| `<tr>` | une ligne (table row) |
| `<th>` | cellule d'en-tête (gras, centrée) |
| `<td>` | cellule de données |
| `<thead>`, `<tbody>` | regroupent l'en-tête et le corps |

```markup
<table border="1">
  <caption>Notes du S1</caption>
  <tr><th>Module</th><th>Note</th></tr>
  <tr><td>Algèbre</td><td>14</td></tr>
  <tr><td>Analyse</td><td>12</td></tr>
</table>
```

```html
<table style="border-collapse:collapse;margin:8px auto" border="1"><caption>Notes du S1</caption><tr><th style="padding:4px 10px">Module</th><th style="padding:4px 10px">Note</th></tr><tr><td style="padding:4px 10px">Algèbre</td><td style="padding:4px 10px">14</td></tr><tr><td style="padding:4px 10px">Analyse</td><td style="padding:4px 10px">12</td></tr></table>
```

> [!attention] `border="1"` vient du cours ; en HTML5 on préfère le CSS `border: 1px solid`.

## Idée 2 · Fusionner des cellules

- `colspan="2"` : la cellule s'étend sur **2 colonnes** (vers la droite).
- `rowspan="2"` : la cellule s'étend sur **2 lignes** (vers le bas).

```markup
<table border="1">
  <tr><th rowspan="2">Module</th><th colspan="2">Notes</th></tr>
  <tr><th>CC</th><th>Examen</th></tr>
  <tr><td>Réseaux</td><td>13</td><td>15</td></tr>
</table>
```

```html
<table style="border-collapse:collapse;margin:8px auto" border="1"><tr><th rowspan="2" style="padding:4px 10px;background:#D9824F33">Module</th><th colspan="2" style="padding:4px 10px;background:#D9824F33">Notes</th></tr><tr><th style="padding:4px 10px">CC</th><th style="padding:4px 10px">Examen</th></tr><tr><td style="padding:4px 10px">Réseaux</td><td style="padding:4px 10px">13</td><td style="padding:4px 10px">15</td></tr></table>
```

```etapes Compter les cellules de chaque ligne
Ligne 1 :: « Module » (rowspan 2) + « Notes » (colspan 2) = 3 colonnes couvertes avec 2 balises.
Ligne 2 :: la 1re colonne est déjà prise par « Module » : on n'écrit que CC et Examen.
Ligne 3 :: 3 cellules normales.
```

> [!retenir] Chaque ligne doit couvrir **le même nombre de colonnes**, en comptant les colspan et les rowspan venus d'au-dessus.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour ce module : ce qui suit s'appuie sur les TP de la filière. Attends-toi à quelques définitions (Internet, Web, URL, HTTP) puis surtout à écrire du code HTML à la main : structure d'une page, listes, liens, tableau avec fusions, formulaire. Sur papier, chaque balise mal fermée se voit et coûte des points. Question type : reproduire un tableau dessiné, avec des cellules fusionnées par rowspan et colspan.

```etapes
Compter :: le nombre de lignes et de colonnes de la grille complète
Lignes :: un `<tr>` par ligne, `<th>` pour les en-têtes et `<td>` pour les données
Fusionner :: `colspan` sur une ligne, `rowspan` sur plusieurs lignes
Retirer :: dans les lignes suivantes, une cellule de moins par cellule fusionnée en hauteur
```

> [!astuce] Dessine la grille au crayon et barre chaque case déjà couverte par une fusion. Chaque ligne de code a autant de cellules que de cases non barrées.

> [!attention] Ce qui coûte des points : oublier qu'une cellule en rowspan occupe déjà une case de la ligne suivante, ce qui décale tout le tableau.

## S'exercer

```exercice Exercices types
? Une ligne contient `<td colspan="3">` et deux `<td>` simples. Combien de colonnes couvre-t-elle ?
reponse: 5
= 3 + 1 + 1.

? Un tableau de 4 colonnes : une cellule de la ligne 1 a `rowspan="2"`. Combien de `<td>` écrit-on en ligne 2 ?
reponse: 3
= Une colonne est déjà occupée.

? Combien de balises `<tr>` pour un tableau de 5 lignes ?
reponse: 5
= Une par ligne.
```

## Flashcards

```cartes
`<tr>` :: une ligne.
`<td>` / `<th>` :: cellule de données / d'en-tête.
`colspan="n"` :: fusion sur n colonnes.
`rowspan="n"` :: fusion sur n lignes.
`<caption>` :: titre du tableau.
Ligne sous un rowspan :: une cellule de moins à écrire.
```

## QCM du chapitre

```qcm
? Une ligne de tableau s'écrit avec…
+ `<tr>`
- `<td>`
- `<line>`
= Table row.

? Une cellule d'en-tête s'écrit avec…
- `<td>`
+ `<th>`
- `<head>`
= Table header.

? Fusionner une cellule sur deux colonnes :
+ `colspan="2"`
- `rowspan="2"`
- `merge="2"`
= Vers la droite.

? Fusionner une cellule sur trois lignes :
- `colspan="3"`
+ `rowspan="3"`
- `lines="3"`
= Vers le bas.

? Le titre d'un tableau se met dans…
+ `<caption>`
- `<title>`
- `<th>`
= Juste après `<table>`.

? HTML décrit un tableau…
+ ligne par ligne
- colonne par colonne
- cellule par cellule sans ordre
= Pas de balise de colonne pour les données.

? En HTML5, la bordure se fait plutôt avec…
- `border="1"`
+ du CSS
- `<border>`
= L'attribut est considéré comme présentationnel.

? `<th>` est affiché par défaut…
+ en gras et centré
- en italique
- en rouge
= Style par défaut du navigateur.

? Si une ligne couvre plus de colonnes que les autres…
- le navigateur refuse la page
+ le tableau est décalé
- rien ne change
= Il faut équilibrer.

? `<thead>` sert à…
+ regrouper les lignes d'en-tête
- mettre le titre de la page
- créer une cellule
= Avec `<tbody>` pour le corps.
```
