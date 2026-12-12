---
id: css-pseudo-couleurs-polices
titre: CSS3 (2) · pseudo-classes, unités, couleurs, polices et texte
seance: Partie III · CSS3, mise en forme du texte
importance: 4
---

## Avant de commencer

Tu dois savoir écrire une règle CSS et un sélecteur (chapitre 6).

```exercice Vérifie ton prérequis
? Écris la règle qui centre tous les titres `h1`.
= `h1 { text-align: center; }`
```

## Comment aborder ce chapitre

> [!astuce] **Ce chapitre est un dictionnaire.** Ne l'apprends pas d'un bloc : retiens la **famille** de chaque propriété (`font-…` = la police, `text-…` = le texte, `color` = la couleur) et retrouve le reste par le nom.

> [!piege] Écrire `font-color` ou `text-color`. Ces propriétés **n'existent pas** : la couleur du texte, c'est **`color`**.

À la fin, tu sais styler un lien selon son état, lire une couleur hexadécimale, choisir une police avec une famille de secours et utiliser le raccourci `font`.

## Idée 1 · Pseudo-classes : styler un état

```flux Les états d'un lien (ordre conseillé : LoVe HAte)
a:link (jamais visité) -> a:visited (déjà visité) -> a:hover (survolé) -> a:active (en train d'être cliqué)
```

```css
a:link    { color: black; text-decoration: none; }
a:visited { color: purple; }
a:hover   { color: green; text-decoration: underline; }  /* TP 1 */
a:active  { color: red; }

.lettrine::first-letter { font-size: 4em; margin-right: 5px; }
p::first-line { font-weight: bold; }
h1::before { content: "► "; }
h2::after  { content: url(new.png); }
```

Syntaxe : `sélecteur:pseudo-classe { … }`. Elle vise un **état** ou une **partie** de l'élément qu'aucune balise ne marque.

| Pseudo | Vise |
|---|---|
| `:link`, `:visited` | lien non visité, visité |
| `:hover` | survol de la souris (**sur n'importe quel élément**, pas que les liens) |
| `:active` | moment du clic |
| `:first-letter` | 1re lettre (effet **lettrine**) |
| `:first-line` | 1re ligne (dépend de la largeur de la boîte) |
| `:before`, `:after` | insère un contenu avant / après, **avec `content`** |

> [!attention] Le cours appelle tout cela « pseudo-classes ». En CSS3, `first-letter`, `first-line`, `before`, `after` sont des **pseudo-éléments**, notés avec **deux** deux-points (`::before`). La notation à un seul `:` marche encore. Les diapos écrivent aussi `:firstletter`, `marginleft` sans tiret : les vrais noms sont **`:first-letter`**, **`margin-left`**.

> [!piege] `:before` ou `:after` sans propriété **`content`** n'affiche **rien**.

## Idée 2 · Couleurs : RGB et hexadécimal

```grille Une couleur = 3 octets (rouge, vert, bleu), de 0 à 255 (00 à FF)
#cols: notation rouge vert bleu
#rows: blanc orange noir
#ffffff *ff !ff ~ff
#D9824F *D9 !82 ~4F
#000 *0 !0 ~0
```

| Notation | Blanc | Remarque |
|---|---|---|
| hexadécimale | `#ffffff` | 2 chiffres hexa par couleur |
| hexa courte | `#fff` | chaque chiffre est **doublé** : `#f80` = `#ff8800` |
| RGB | `rgb(255, 255, 255)` | 0 à 255 |
| HSL | `hsl(0, 0%, 100%)` | teinte, saturation, luminosité |
| mot clé | `white` | 16 couleurs de base (black, red, navy, purple…) |

256 × 256 × 256 = **16 777 216** couleurs (« plus de 16 millions »). La synthèse est **additive** : rouge + vert + bleu au maximum = blanc.

Conversion hexa → RGB, vérifiée par programme (code hors supports, pour t'entraîner) :

```javascript
function hexVersRgb(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map(c => c + c).join("");  // forme courte doublée
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgb(${r}, ${g}, ${b})`;
}
console.log(hexVersRgb("#000080"));
console.log(hexVersRgb("#800080"));
console.log(hexVersRgb("#fc0"));
console.log(256 ** 3);
```

```sortie
rgb(0, 0, 128)
rgb(128, 0, 128)
rgb(255, 204, 0)
16777216
```

```etapes Lire #800080 (couleur des labels du TD) à la main
Découpe en 3 paires :: 80 | 00 | 80.
Convertis chaque paire :: 80 en hexa = 8 × 16 + 0 = 128 ; 00 = 0.
Lis :: rgb(128, 0, 128) : autant de rouge que de bleu, pas de vert → violet (`purple`).
```

## Idée 3 · Polices : font-family, taille, style, raccourci font

```css
body { font-family: Arial, Helvetica, sans-serif; }   /* liste de secours */
h1   { font-family: "Times New Roman", serif; }       /* guillemets si espaces */
h3   { font-style: italic; }                           /* normal | italic | oblique */
p    { font-weight: bold; }                            /* normal | bold | 100..900 */
p    { font-size: 12pt; }
.caps { font-variant: small-caps; }                    /* petites majuscules */

p { font: italic bold small-caps 24pt Arial, sans-serif; }   /* raccourci */
```

- Le navigateur prend la **première police installée** de la liste ; termine toujours par une **famille générique** : `serif`, `sans-serif`, `cursive`, `fantasy`, `monospace`.
- Nom avec espaces → **entre guillemets**. Les noms ne sont pas sensibles à la casse.

> [!retenir] Raccourci `font` : style, variante, graisse, puis **taille et famille en dernier** (obligatoires), séparés par des espaces.

> [!piege] Le TD demande les polices « Bauhaus » ou « Bodoni MT Black » : elles n'existent que si elles sont installées sur le PC. Ajoute toujours une famille générique de secours : `font-family: "Bodoni MT Black", serif;`.

## Idée 4 · Unités et propriétés du texte

| Unités absolues (fixes) | Unités relatives (s'adaptent) |
|---|---|
| `px` pixel, `pt` point, `cm`, `mm`, `in` pouce, `pc` pica | `%`, `em` (taille de police du parent), `rem` (de la racine) |

```css
h1 { text-align: center; text-transform: uppercase; }
p  { text-indent: 1cm; line-height: 1.5; }
a  { text-decoration: none; }        /* underline | overline | line-through | none */
h1 { letter-spacing: 2pt; }
h3 { word-spacing: 5pt; }
pre { white-space: pre; }
```

| Propriété | Valeurs |
|---|---|
| `text-align` | left, center, right, justify |
| `text-transform` | uppercase, lowercase, capitalize |
| `text-decoration` | underline, overline, line-through, none |
| `text-indent` | retrait de la 1re ligne |
| `line-height` | interligne |
| `letter-spacing` / `word-spacing` | espace entre lettres / entre mots |

> [!attention] Le cours cite `text-decoration: blink` : cette valeur est **ignorée** par les navigateurs actuels. Il écrit aussi `heigh: 100px` (lire **`height`**).

## Niveau examen · nth-child, couleurs et unités sans hésiter

**1. `nth-child` : compter depuis 1, tous les enfants confondus.** Sur une liste de 5 `li` (a, b, c, d, e) :

| Sélecteur | Formule | Visés |
|---|---|---|
| `li:nth-child(odd)` | 2n + 1 : rangs 1, 3, 5 | a, c, e |
| `li:nth-child(even)` | 2n : rangs 2, 4 | b, d |
| `li:nth-child(3n)` | rangs 3, 6, … | c |
| `li:nth-child(n+3)` | à partir du rang 3 | c, d, e |

> [!astuce] Pour trouver les rangs d'une formule `an + b`, remplace n par 0, 1, 2, … et garde les résultats ≥ 1. `n + 3` donne 3, 4, 5… ; `-n + 3` donne 3, 2, 1 (les trois premiers).

**2. `first-child` ou `first-of-type` : le piège du titre.** Dans `<div><h2>T</h2><p>1</p><p>2</p></div>` :

| Sélecteur | Visé | Pourquoi |
|---|---|---|
| `p:first-child` | **aucun** | le premier enfant du div est le `h2`, pas un `p` |
| `p:first-of-type` | 1 | le premier `p` parmi les `p` |
| `p:last-child` | 2 | le dernier enfant est bien un `p` |

**3. L'ordre des états d'un lien : LoVe HAte.** `a:link`, `a:visited`, `a:hover`, `a:active`. Ces règles ont la même spécificité, donc la dernière gagne : si `:hover` est écrit **avant** `:visited`, un lien déjà visité ne change plus au survol.

**4. Couleurs : convertir en 20 secondes.**

| Écriture | Équivalent | Méthode |
|---|---|---|
| `#f80` | `#ff8800` = rgb(255,136,0) | chaque chiffre est doublé ; ff = 255, 88 = 8 × 16 + 8 = 136 |
| `#1E90FF` | rgb(30,144,255) | 1E = 16 + 14 = 30, 90 = 144, FF = 255 |
| `rgba(0, 0, 0, 0.5)` | noir à moitié transparent | le 4e nombre va de 0 (invisible) à 1 (opaque) |
| `#000` et `#fff` | noir et blanc | 0 partout ou 255 partout |

**5. Les unités relatives : em se multiplie, rem non.**

```css
html   { font-size: 16px; }
.boite { font-size: 20px; }
.boite p      { font-size: 1.5em; }   /* 1.5 × 20 = 30px */
.boite p span { font-size: 1.5em; }   /* 1.5 × 30 = 45px */
.boite p b    { font-size: 1.5rem; }  /* 1.5 × 16 = 24px, la racine */
```

> [!piege] `em` se calcule sur la taille du **parent** : imbriqués, les `em` se multiplient. `rem` part toujours de la racine (`html`). `%` sur `font-size` se comporte comme `em` (150 % = 1.5em).

**6. Le raccourci `font` : un ordre imposé.** `font: italic bold 14px/1.5 Arial, sans-serif;` = style, graisse, **taille/interligne**, **famille**. La taille et la famille sont **obligatoires** ; sans elles, toute la déclaration est ignorée.

```exercice Unité em
? Le parent a font-size: 12px. L'enfant a font-size: 2em, et le petit-enfant font-size: 1.5em. Quelle taille en px pour le petit-enfant ?
reponse: 36
= 2 × 12 = 24 px pour l'enfant, puis 1.5 × 24 = 36 px.
```

## Ce qui tombe à l'examen

> [!prof] Aucune annale de Web 1 n'a été fournie et le format de l'examen n'est pas public. Ce qui suit vient du TD, des TP 1 et 2 et de l'examen blanc du chapitre 10 : vérifie le format auprès du Pr Falih. Ce chapitre fournit les consignes du TD 2 : polices de secours, couleurs en hexadécimal, `:hover`, tailles en pt. Il tombe aussi en questions courtes sur les unités.

```etapes
Police :: une liste qui finit par une famille générique (`serif`, `sans-serif`), les noms avec espaces entre guillemets
Couleur :: un mot clé anglais, `#RRVVBB` ou `rgb(r, v, b)`, chaque composante de 0 à 255
Taille :: `px` fixe, `em` relatif au parent, `rem` relatif à la racine, `%` relatif au parent
Survol :: la règle `:hover` se place après la règle normale du même élément
```

> [!astuce] Pour convertir un hexadécimal de tête : chaque paire est un nombre en base 16, premier chiffre × 16 + second. `#80` = 8 × 16 + 0 = 128, la moitié de 255 environ. `#FFFFFF` est blanc, `#000000` noir.

> [!attention] Ce qui coûte des points : un nom de police avec espace sans guillemets (`Arial Black`), `text-transform` confondu avec `font-variant`, et `em` calculé à partir de la racine au lieu du parent.

## S'exercer

```exercice Mise en forme
? Convertis `#C0C0C0` en rgb : quelle valeur obtiens-tu pour chaque composante ?
indice: C = 12, donc C0 = 12 × 16.
reponse: 192
= C0 = 12 × 16 + 0 = 192 pour les trois : **rgb(192, 192, 192)**, le gris argent (`silver`).
? Écris les règles du TP 1 : liens rouges, gras, non soulignés ; au survol verts et soulignés.
= ~~~
a { color: red; text-decoration: none; font-weight: bold; }
a:hover { color: green; text-decoration: underline; }
~~~
? Réécris avec le raccourci `font` : `font-style: italic; font-weight: bold; font-size: 20pt; font-family: Georgia, serif;`
= `font: italic bold 20pt Georgia, serif;`
? Écris la règle du TD pour `legend` : gras, couleur #000080, taille 40 pt, police Bauhaus.
= `legend { font-weight: bold; color: #000080; font-size: 40pt; font-family: "Bauhaus 93", sans-serif; }` (le nom exact installé sous Windows est souvent « Bauhaus 93 »).
```

## Flashcards

```cartes
Propriété de la couleur du texte ? :: color (pas font-color).
Les 4 états d'un lien ? :: :link, :visited, :hover, :active (dans cet ordre).
:hover marche-t-il hors des liens ? :: Oui, sur n'importe quel élément.
Que faut-il avec :before / :after ? :: La propriété content, sinon rien ne s'affiche.
#fff en version longue ? :: #ffffff (chaque chiffre doublé).
Combien de couleurs en RGB 24 bits ? :: 256³ = 16 777 216.
Familles génériques de polices ? :: serif, sans-serif, cursive, fantasy, monospace.
Ordre du raccourci font ? :: style variante graisse taille famille (taille et famille obligatoires, à la fin).
Enlever le soulignement d'un lien ? :: text-decoration: none;
em vs px ? :: em est relatif à la taille de police du parent ; px est absolu.
```

## QCM du chapitre

```qcm
? Quelle propriété change la couleur du texte ?
- `font-color`
- `text-color`
+ `color`
= `font-color` n'existe pas.
? `a:hover` s'applique…
- aux liens déjà visités
+ au survol de la souris
- au moment du clic
= Le clic, c'est `:active`.
? Que faut-il pour qu'un `h1::before` affiche quelque chose ?
- `display: block`
+ la propriété `content`
- un attribut `before`
= Sans `content`, aucun contenu n'est inséré.
? `#f80` équivaut à…
+ `#ff8800`
- `#f80000`
- `#0f0080`
= Chaque chiffre est doublé.
? `rgb(255, 255, 255)` est…
- noir
+ blanc
- rouge
= Synthèse additive : tout au maximum = blanc.
? Pourquoi terminer `font-family` par `sans-serif` ?
- c'est obligatoire en CSS3, sinon la règle est ignorée
+ c'est une police de secours si les autres manquent
- pour mettre le texte en gras sur tous les navigateurs
= Le navigateur prend la première police disponible.
? `font-variant: small-caps` donne…
- du texte barré
+ des petites majuscules
- du texte en exposant
= Petites capitales.
? Quelle unité est relative ?
- `px`
- `cm`
+ `em`
= `em` dépend de la taille de police du parent.
? `text-transform: capitalize` …
- met toutes les lettres de tous les mots en majuscules
+ met la première lettre de chaque mot en majuscule
- met toutes les lettres de tous les mots en minuscules
= `uppercase` met tout en majuscules.
? Dans le raccourci `font`, quels éléments sont obligatoires ?
- le style et la graisse
+ la taille et la famille
- la variante
= `font: 24pt Arial;` est valide ; `font: italic bold;` ne l'est pas.

? li:nth-child(odd) sur 5 éléments vise les rangs :
+ 1, 3, 5
- 2, 4
- 0, 2, 4
- 1 et 5
= odd = impair, en comptant depuis 1.

? li:nth-child(n+3) vise :
- seulement le 3e
+ à partir du 3e
- les 3 premiers
- un sur trois
= n prend 0, 1, 2… donc rangs 3, 4, 5…

? Dans `<div><h2>T</h2><p>1</p></div>`, `p:first-child` vise :
- le paragraphe 1
- le h2
+ aucun élément
- tout le div
= Le premier enfant est le h2.

? L'ordre conseillé des états d'un lien :
- hover, link, active, visited
- active, hover, visited, link
- visited, link, active, hover
+ link, visited, hover, active
= Moyen mnémotechnique : LoVe HAte.

? #f80 équivaut à :
+ #ff8800
- #f08000
- #ff0800
- #f8f8f8
= Chaque chiffre est doublé.

? En rgb, la valeur hexadécimale 1E vaut :
- 14
+ 30
- 21
- 116
= 1 × 16 + 14.

? Dans rgba(0, 0, 0, 0.5), le 0.5 règle :
- la luminosité
- le rouge
+ l'opacité
- l'épaisseur
= 0 transparent, 1 opaque.

? Parent à 20px, enfant à 1.5em : l'enfant mesure
- 21.5px
- 24px
- 1.5px
+ 30px
= em multiplie la taille du parent.

? Dans le raccourci font, les deux valeurs obligatoires :
+ la taille et la famille
- le style et la graisse
- la graisse et la taille
- l'interligne et la famille
= Sans elles, la déclaration est ignorée.
```

## Pour viser 18+

```exercice em en cascade
? Le parent a `font-size: 20px`, un `p` dedans a `font-size: 1.2em`, et un `span` dans le `p` a `font-size: 0.5em`. Taille du span, en px ?
reponse: 12
= 20 × 1,2 = 24 px pour le p, puis 24 × 0,5 = 12 px pour le span. Les `em` se multiplient d'un niveau à l'autre.
```

```exercice rem
? `html { font-size: 62.5%; }` (sur une base de 16 px), puis `h2 { font-size: 2.4rem; }`. Taille du h2, en px ?
reponse: 24
= 62,5 % de 16 px = 10 px pour la racine, donc 2,4 rem = 24 px, quel que soit le parent du h2.
```

```exercice Hexadécimal
? Dans `#FF8000`, quelle est la valeur décimale de la composante verte ?
reponse: 128
= La paire du milieu est `80` : 8 × 16 + 0 = 128. Rouge 255, vert 128, bleu 0 : c'est un orange.
```
