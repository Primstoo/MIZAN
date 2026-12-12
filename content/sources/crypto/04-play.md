---
id: play
titre: Playfair
seance: Partie 1
importance: 3
---

## Avant de commencer

Aucun calcul. Il faut seulement savoir repérer une **ligne** et une **colonne** dans une grille 5 × 5.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Une grille 5 × 5 a 25 cases, l'alphabet a 26 lettres. Que fait-on ?</summary><p>On supprime une lettre. Dans ce cours, le W est supprimé et remplacé par V.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Playfair travaille par paires de lettres.** Pour chaque paire, une seule question : où sont les deux lettres dans la grille ? Même ligne, même colonne, ou coins d'un rectangle. À chaque cas sa règle.

> [!piege] Découper le message en paires **avant** d'avoir appliqué les conventions du cours (W remplacé par V, traitement d'une paire de deux lettres identiques). Prépare toujours le message d'abord.

À la fin, tu sais construire la grille à partir d'une clé et chiffrer une paire dans les trois cas.

## Le cours

```html
<h3>L'idée</h3>
<p>Playfair chiffre les lettres <b>deux par deux</b> (substitution <b>polygrammique</b>). Une même paire de lettres donne toujours la même paire chiffrée, mais il y a 25×25 = <b>625 paires</b> possibles au lieu de 26 lettres. L'analyse de fréquences devient bien plus difficile et demande un texte très long.</p>
<h3>Étape 1 : construire la grille 5×5</h3>
<p>On écrit le mot-clé sans répéter les lettres, puis le reste de l'alphabet dans l'ordre. Comme 26 lettres ne tiennent pas dans 25 cases, <b>dans la version du prof, on supprime W et on le remplace par V</b>. (La version anglaise garde W et fusionne I et J.)</p>
<p>Clé « exemple playfair » : E X M P L A Y F I R (sans doublons), puis B C D G H J K N O Q S T U V Z :</p>
<div class="scroll"><table class="t"><tr><td>E</td><td>X</td><td>M</td><td>P</td><td>L</td></tr><tr><td>A</td><td>Y</td><td>F</td><td>I</td><td>R</td></tr><tr><td>B</td><td>C</td><td>D</td><td>G</td><td>H</td></tr><tr><td>J</td><td>K</td><td>N</td><td>O</td><td>Q</td></tr><tr><td>S</td><td>T</td><td>U</td><td>V</td><td>Z</td></tr></table></div>
<h3>Étape 2 : découper le message en paires</h3>
<p>« Cache l'or dans la souche de l'arbre » → CA CH EL OR DA NS LA SO UC HE DE LA RB RE. Si une paire contient deux lettres identiques (ex. « LL »), on insère un <b>X</b> après la première lettre : LX, puis on continue avec le L suivant. Si une lettre reste seule à la fin, on lui ajoute un X.</p>
<h3>Étape 3 : chiffrer chaque paire avec 3 règles</h3>
<ol>
<li><b>Même ligne</b> : chaque lettre est remplacée par celle <b>à sa droite</b> (on revient au début de la ligne si besoin). CH : C et H sont sur la ligne B C D G H. C → D, H → (bord) → B. Résultat <b>DB</b>.</li>
<li><b>Même colonne</b> : chaque lettre est remplacée par celle <b>en dessous</b> (on revient en haut si besoin). Exemple : MU dans la colonne M F D N U → M devient F, U devient (bas) M → FM.</li>
<li><b>Rectangle</b> (ni même ligne ni même colonne) : les deux lettres forment deux coins d'un rectangle. Chaque lettre est remplacée par le coin <b>situé sur sa propre ligne</b>, dans la colonne de l'autre lettre. CA : C est ligne 3, colonne 2 ; A est ligne 2, colonne 1. C prend la lettre de sa ligne dans la colonne de A → B. A prend la lettre de sa ligne dans la colonne de C → Y. Résultat <b>BY</b>.</li>
</ol>
<p>Le prof obtient BY DB XE QI BF JU ER VJ TD BL BM ER AH AL. Refais les 4 premières paires à la main avec la grille, puis vérifie avec la machine, qui indique la règle utilisée pour chaque paire.</p>
<h3>Déchiffrer</h3>
<p>Mêmes règles, à l'envers : même ligne → à <b>gauche</b> ; même colonne → <b>au-dessus</b> ; rectangle → coins opposés (la règle ne change pas). On retire ensuite les X qui n'ont pas de sens.</p>
```

## Niveau examen · un Playfair complet, chiffrement et déchiffrement

**Sujet type :** « Chiffre LA BALLE EST DANS LE CAMP avec Playfair et la clé CRYPTOGRAPHIE (version du cours, sans W). Puis explique comment le destinataire déchiffre. »

**Étape 1 · La grille.** CRYPTOGRAPHIE sans doublons donne C R Y P T O G A H I E, puis le reste de l'alphabet sans W :

```html
<table><tr><td>C</td><td>R</td><td>Y</td><td>P</td><td>T</td></tr><tr><td>O</td><td>G</td><td>A</td><td>H</td><td>I</td></tr><tr><td>E</td><td>B</td><td>D</td><td>F</td><td>J</td></tr><tr><td>K</td><td>L</td><td>M</td><td>N</td><td>Q</td></tr><tr><td>S</td><td>U</td><td>V</td><td>X</td><td>Z</td></tr></table>
```

**Étape 2 · Les paires.** LA BA LL… : deux L dans la même paire, on insère X → **LX**, et le second L repart avec E. À la fin, P est seul : on ajoute X. Paires : LA BA LX LE ES TD AN SL EC AM PX.

**Étape 3 · Une ligne par paire, avec la règle.** Le correcteur veut voir la règle utilisée pour chaque paire :

| Paire | Règle | Chiffré |
|---|---|---|
| LA | rectangle | MG |
| BA | rectangle | DG |
| LX | rectangle | NU |
| LE | rectangle | KB |
| ES | même colonne | KC |
| TD | rectangle | YJ |
| AN | rectangle | HM |
| SL | rectangle | UK |
| EC | même colonne | KO |
| AM | même colonne | DV |
| PX | même colonne | HP |

Chiffré : **MG DG NU KB KC YJ HM UK KO DV HP**. Aucune paire de ce message ne tombe sur une même ligne ; exemple avec la même grille : GH, sur la ligne O G A H I, donne **AI**.

**Étape 4 · Déchiffrer.** Même grille, règles **inversées** : même ligne → lettre de **gauche** ; même colonne → lettre **au-dessus** ; rectangle → **inchangé** (prendre le coin de sa ligne dans la colonne de l'autre lettre, comme au chiffrement). Puis on retire les X ajoutés : LA BA LX LE… → LA BALLE…

> [!piege] Le rectangle est la seule règle **identique** dans les deux sens. Appliquée deux fois, elle redonne la paire de départ : il n'y a rien à « inverser ». On inverse seulement les déplacements (droite ↔ gauche, bas ↔ haut).

> [!astuce] **Vérifie une paire au hasard** en la rechiffrant : MG doit redevenir LA au déchiffrement. Et un chiffré Playfair n'a **jamais** une paire de deux lettres identiques, ni de W : si tu en vois, il y a une erreur.

## Ce qui tombe à l'examen

**Quasi sûr si Playfair tombe :** construire la grille à partir d'une clé, puis chiffrer ou déchiffrer quelques digrammes. C'est long mais entièrement mécanique : c'est des points garantis si tu es rigoureux.

```etapes Chiffrer en Playfair sans perdre de points
Construis la grille :: la clé sans doublons, puis le reste de l'alphabet (W supprimé et remplacé par V, convention du cours). Vérifie que tu as bien 25 lettres.
Découpe en digrammes :: deux lettres identiques dans une paire → insère X entre elles ; nombre impair de lettres → ajoute X à la fin.
Applique la bonne règle à chaque paire :: même ligne → lettre de droite ; même colonne → lettre du dessous ; rectangle → chaque lettre prend la colonne de l'autre en restant sur sa ligne.
Écris le résultat paire par paire :: EB MZ XY. Le correcteur compare paire par paire.
```

> [!astuce] **Deux vérifications gratuites :** en Playfair, une lettre n'est **jamais** chiffrée par elle-même. Et si AB donne XY par la règle du rectangle, alors BA donne YX. Si ton résultat viole l'une des deux, tu t'es trompé de règle.

> [!piege] Au déchiffrement, les règles « ligne » et « colonne » s'inversent (lettre de **gauche**, lettre du **dessus**), mais la règle du rectangle est **identique**. Beaucoup inversent aussi le rectangle et perdent tous les points de l'exercice.

**Question de cours possible :** « Pourquoi Playfair est-il plus sûr que César ? » Réponse : il chiffre des **paires** de lettres, donc il y a 25 × 24 = 600 digrammes possibles au lieu de 26 lettres, et l'analyse de fréquences des lettres ne suffit plus. Mais il reste cassable par l'analyse de fréquences des **digrammes** (ES, LE, DE… en français).

## S'exercer : exercices guidés et labo

```integre crypto-farchane-outils.html#play
cible: [data-tab="play"]
garder: .guided,.bench
```

## Flashcards

```cartes
{play@25} Comment remplit-on la grille Playfair ? :: Le mot-clé sans doublons, puis le reste de l'alphabet. Version du prof : le W est supprimé et remplacé par V (25 lettres).
{play@26} Deux lettres identiques dans une paire ? :: On insère un X entre elles. Idem pour une lettre seule en fin de message.
{play@27} Playfair, même ligne ? :: Chaque lettre est remplacée par celle à sa droite (on boucle en fin de ligne).
{play@28} Playfair, même colonne ? :: Chaque lettre est remplacée par celle en dessous (on boucle en bas).
{play@29} Playfair, ni même ligne ni même colonne ? :: Coins opposés du rectangle, en restant sur la ligne de chaque lettre.
{play@30} Comment déchiffre-t-on en Playfair ? :: Gauche, dessus, et la même règle du rectangle ; puis on retire les X de remplissage.
{play@31} Pourquoi Playfair est-il plus solide que César ? :: Il chiffre des digrammes : 25² = 625 paires possibles au lieu de 26 lettres.
```

## Réponses courtes

```exercice
? {play} Dans la version Playfair du prof, quelle lettre remplace W ?
reponse: V
= W est supprimé de la grille et remplacé par V.
? {play} Grille « exemple playfair » : chiffre la paire CH.
reponse: DB
= Même ligne B C D G H : C→D, H→ on revient au début → B.
? {play} Même grille : chiffre la paire EL.
reponse: XE
= Même ligne E X M P L : E→X, L→ retour au début → E.
? {play} Même grille : chiffre la paire CA.
reponse: BY
= Rectangle : C garde sa ligne et prend la colonne de A → B ; A garde sa ligne et prend la colonne de C → Y.
? {play} Combien de digrammes (paires) possibles dans Playfair ?
reponse: 625
= 25 × 25 = 625.
```

## QCM du chapitre

```qcm
? {play} Deux lettres sur la même ligne sont remplacées par :
- celles en dessous
+ celles à droite
- les coins opposés
- celles à gauche
= À droite au chiffrement, à gauche au déchiffrement.

? {play} Le message contient « LL » dans une même paire. On :
- supprime un L
+ insère un X : LX
- remplace par W
- laisse LL
= On insère un X après la première lettre, puis on continue.

? {play} Combien de lettres contient une grille de Playfair ?
- 26
+ 25
- 24
- 36
= 5 × 5 = 25 : on supprime une lettre (W dans le cours, remplacé par V).

? {play} Avec la grille du cours (clé EXEMPLE PLAYFAIR), que donne SA ?
+ EB
- BE
- AS
- SB
= S et A sont dans la même colonne : chacun prend la lettre du dessous (S, en bas, revient en haut : E).

? {play} Avec la même grille, que donne FI ?
- FR
+ IR
- RI
- GO
= F et I sont sur la même ligne : chacun prend la lettre de droite.

? {play} Avec la même grille, que donne LU ?
+ MZ
- ZM
- LZ
- MU
= Rectangle : L reste sur sa ligne et prend la colonne de U (M) ; U prend la colonne de L (Z).

? {play} Au déchiffrement, la règle du rectangle :
+ reste exactement la même
- s'inverse (on échange les lignes)
- n'existe plus
- devient la règle de la colonne
= Le rectangle est sa propre inverse. Seules les règles ligne et colonne s'inversent.

? {play} Comment prépare-t-on le message BALLON ?
- BA LL ON
+ BA LX LO NX
- BA LO N
- BAL LON
= Deux L dans une même paire : on insère X. Le nombre de lettres devient impair, on complète avec X.

? {play} Une lettre peut-elle être chiffrée par elle-même en Playfair ?
- Oui, dans le cas du rectangle
- Oui, si elle est seule dans sa ligne
+ Non, jamais
- Seulement pour la lettre X
= Aucune des trois règles ne renvoie la lettre de départ. C'est un réflexe de vérification.

? {play} Si AB est chiffré en XY par la règle du rectangle, BA est chiffré en :
- XY
+ YX
- BA
- On ne peut pas savoir
= Le rectangle est symétrique : chaque lettre garde sa ligne.

? Avec la clé CRYPTOGRAPHIE, quelle est la première ligne de la grille ?
+ `CRYPT`
- `CRYPO`
- `CRYPP`
- `ABCDE`
= On écrit C, R, Y, P, T, puis O, G, A, H, I… La première ligne contient les 5 premières lettres sans doublon.

? Avec la même grille, chiffre la paire GH.
- `AG`
- `HI`
- `GA`
+ `AI`
= G et H sont sur la ligne O G A H I : chacune prend sa voisine de droite, G → A et H → I.

? Avec la même grille, chiffre la paire RU (même colonne).
+ `GR`
- `UR`
- `LB`
- `BL`
= Colonne R G B L U : R → G (en dessous), U → R (on revient en haut).

? Comment découpe-t-on le mot BALLON pour Playfair ?
- `BA LL ON`
+ `BA LX LO NX`
- `BA LO NX`
- `BA LX ON`
= BA, puis LL → LX, puis le second L repart : LO, puis N seul → NX.

? Au déchiffrement, une paire sur la même ligne se déchiffre en prenant :
- La lettre à droite de chacune
- La lettre au-dessus de chacune
+ La lettre à gauche de chacune
- Les coins du rectangle
= On défait le chiffrement : il allait à droite, on revient à gauche.

? Combien de paires différentes Playfair peut-il chiffrer dans la version du cours ?
- 26 × 26 = 676
+ 25 × 24 = 600 paires de lettres distinctes
- 25 × 25 = 625 avec les doublons
- 26 paires
= Grille de 25 lettres, et une paire ne contient jamais deux lettres identiques grâce au X inséré.

? Dans la version du cours, que devient la lettre W du message ?
- Elle est fusionnée avec I
- Elle est supprimée
+ Elle est remplacée par V
- Elle devient X
= Le prof retire W de la grille et le remplace par V. La version anglaise fusionne I et J.

? Le chiffré contient la paire HH. Que peut-on dire ?
+ Il y a une erreur : Playfair ne produit pas de doublon
- C'est normal pour la règle de la même ligne
- C'est le signe d'un X inséré
- C'est la règle du rectangle
= Les trois règles envoient deux lettres distinctes sur deux lettres distinctes.

? Pourquoi Playfair résiste mieux que César à l'analyse de fréquences ?
- Sa clé contient plus de 26 lettres différentes
- Il change de grille à chaque nouvelle lettre
- Il applique un XOR bit à bit sur chaque lettre
+ Il chiffre par paires, donc il faut les bigrammes
= Une même lettre change de chiffré selon sa voisine. Il faut un long texte et des statistiques de bigrammes.
```

## Pour viser 18+

```exercice Pour viser 18+
? {play} Avec la grille du cours (E X M P L / A Y F I R / B C D G H / J K N O Q / S T U V Z), chiffre SALUT.
reponse: EBMZXY
indice: SALUT a 5 lettres : ajoute X à la fin, puis SA, LU, TX.
= SA (même colonne) → **EB** ; LU (rectangle) → **MZ** ; TX (même colonne, T sous X) → **XY**. Résultat : **EBMZXY**.
? {play} Avec la même grille, déchiffre QI.
reponse: OR
indice: Q et I ne sont ni sur la même ligne ni dans la même colonne.
= Rectangle, même règle qu'au chiffrement : Q garde sa ligne et prend la colonne de I → **O** ; I garde sa ligne et prend la colonne de Q → **R**. On vérifie : OR se chiffre bien en QI.
```
