---
id: trans
titre: Transposition
seance: Partie 1
importance: 3
---

## Avant de commencer

Savoir ce qu'est une **permutation** : une façon de réordonner des positions.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> On applique la clé K = (2, 3, 1) au bloc ABC avec la règle du cours <code>c_j = m_K[j]</code>. Résultat ?</summary><p>c₁ = m₂ = B, c₂ = m₃ = C, c₃ = m₁ = A. On obtient BCA.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Les lettres ne changent pas, seules leurs places changent.** Le message chiffré contient exactement les mêmes lettres que le clair, mélangées bloc par bloc.

> [!piege] Se tromper de sens. Avec la convention du cours, la j-ième lettre chiffrée est la lettre claire de la position K[j]. Et pour déchiffrer, il faut la permutation **inverse**, pas la même.

À la fin, tu sais chiffrer par blocs avec une permutation et calculer la permutation inverse.

## Le cours

```html
<h3>L'idée</h3>
<p>Jusqu'ici, on <b>remplaçait</b> les lettres (substitution). La transposition garde les mêmes lettres mais <b>change leur ordre</b>, comme une anagramme organisée. Conséquence importante : les fréquences des lettres restent celles du français (beaucoup de E), ce qui révèle qu'il s'agit d'une transposition.</p>
<h3>Transposition simple par colonnes</h3>
<p>On écrit le message <b>en lignes</b> dans une grille de taille fixée, puis on le lit <b>en colonnes</b>, de gauche à droite.</p>
<p>Exemple : « BONJOUR » dans une grille de 3 colonnes :</p>
<div class="scroll"><table class="t"><tr><td>B</td><td>O</td><td>N</td></tr><tr><td>J</td><td>O</td><td>U</td></tr><tr><td>R</td><td>X</td><td>X</td></tr></table></div>
<p>On complète la dernière ligne avec des lettres de remplissage (X). Lecture par colonnes : BJR OOX NUX. Le prof fait de même avec « faculte polydisciplinaire de beni mellal » dans une grille 6×6 → Feiidm apsnee… Pour déchiffrer, on fait l'inverse : on remplit les colonnes et on lit en lignes.</p>
<h3>Transposition complexe par colonnes (avec clé)</h3>
<p>La clé est un mot qui indique <b>dans quel ordre lire les colonnes</b>.</p>
<ol>
<li>Numéroter les lettres de la clé selon l'ordre alphabétique. La première dans l'alphabet reçoit 1, la suivante 2, etc. À lettres égales, celle de gauche passe d'abord.</li>
<li>Écrire le message en lignes sous la clé (une colonne par lettre de la clé).</li>
<li>Lire la colonne numéro 1, puis la 2, puis la 3…</li>
</ol>
<p><b>Numérotation de DELIVRANCE</b> : les lettres triées sont A, C, D, E, E, I, L, N, R, V. Donc A=1, C=2, D=3, le premier E=4, le second E=5, I=6, L=7, N=8, R=9, V=10. Dans l'ordre du mot : D3 E4 L7 I6 V10 R9 A1 N8 C2 E5.</p>
<p>« VENEZ NOUS AIDER AU PORT DE BREST » écrit en lignes de 10 :</p>
<div class="scroll"><table class="t"><tr><th>D</th><th>E</th><th>L</th><th>I</th><th>V</th><th>R</th><th>A</th><th>N</th><th>C</th><th>E</th></tr><tr><th>3</th><th>4</th><th>7</th><th>6</th><th>10</th><th>9</th><th>1</th><th>8</th><th>2</th><th>5</th></tr><tr><td>V</td><td>E</td><td>N</td><td>E</td><td>Z</td><td>N</td><td>O</td><td>U</td><td>S</td><td>A</td></tr><tr><td>I</td><td>D</td><td>E</td><td>R</td><td>A</td><td>U</td><td>P</td><td>O</td><td>R</td><td>T</td></tr><tr><td>D</td><td>E</td><td>B</td><td>R</td><td>E</td><td>S</td><td>T</td><td>X</td><td>X</td><td>X</td></tr></table></div>
<p>Colonne 1 (sous A) : OPT. Colonne 2 (sous C) : SRX. Colonne 3 (sous D) : VID… On obtient <b>OPT SRX VID EDE ATX ERR NEB UOX NUS ZAE</b>. Le prof a mis d'autres lettres de remplissage (SRY, ATZ), ce qui est aussi correct.</p>
<p><b>Déchiffrer</b> : nombre de lignes = longueur du message ÷ longueur de la clé. On découpe le chiffré en morceaux de cette taille, on place le 1er morceau dans la colonne n°1, le 2e dans la colonne n°2…, puis on lit en lignes.</p>
```

## Niveau examen · déchiffrer une transposition à clé, sans se perdre

**Sujet type :** « Le message suivant a été chiffré par transposition complexe par colonnes avec la clé TOUMAI. Déchiffre-le. »

`XCCVTEX AOEIUMX ESNEECX EEMTGDR LMMNNNB SNELTEE`

```etapes Déchiffrer en 4 étapes
Numéroter la clé :: Ordre alphabétique de T O U M A I : A = 1, I = 2, M = 3, O = 4, T = 5, U = 6. Dans l'ordre du mot : T5 O4 U6 M3 A1 I2.
Compter les lignes :: 42 lettres ÷ 6 colonnes = 7 lignes. Chaque colonne contient 7 lettres.
Remplir les colonnes dans l'ordre des numéros :: Le 1er bloc de 7 va sous A (n° 1), le 2e sous I (n° 2), le 3e sous M, le 4e sous O, le 5e sous T, le 6e sous U.
Lire en lignes :: Puis retirer les X de remplissage à la fin.
```

La grille reconstituée :

| T | O | U | M | A | I |
|---|---|---|---|---|---|
| 5 | 4 | 6 | 3 | 1 | 2 |
| L | E | S | E | X | A |
| M | E | N | S | C | O |
| M | M | E | N | C | E |
| N | T | L | E | V | I |
| N | G | T | E | T | U |
| N | D | E | C | E | M |
| B | R | E | X | X | X |

Lecture en lignes : LES EXAMENS COMMENCENT LE VINGT ET UN DECEMBRE, suivi des 3 X de remplissage.

> [!piege] L'erreur classique : placer le 1er bloc sous la **1re lettre de la clé** (T) au lieu de la lettre **numéro 1** (A). Écris les numéros sous la clé avant de remplir : 30 secondes qui sauvent l'exercice.

> [!astuce] **Reconnaître une transposition** : les fréquences du chiffré sont celles du français (beaucoup de E, de S, de N), mais le texte est illisible. **Trouver le nombre de colonnes sans la clé** : il divise la longueur du chiffré (si le message a été complété). Ici 42 = 6 × 7 : on essaie 6 colonnes, puis 7, et on cherche des morceaux de mots qui apparaissent en lisant les lignes.

## Ce qui tombe à l'examen

**Probable :** chiffrer ou déchiffrer un message avec une transposition à clé (comme DELIVRANCE dans le cours), ou la transposition par permutation du TD 1. Et une question de reconnaissance : « Ce chiffré a les fréquences du français. Quel type de chiffrement ? »

> [!astuce] **Reconnaître une transposition en 10 secondes :** les fréquences des lettres du chiffré sont **exactement** celles du français (beaucoup de E, de S, de A), mais le texte est illisible. Une substitution changerait les lettres ; ici elles sont juste mélangées.

```etapes Déchiffrer une transposition à clé (la question où on perd le plus de points)
Numérote la clé :: ordre alphabétique, à lettres égales celle de gauche d'abord. ANANAS → A1 N4 A2 N5 A3 S6.
Calcule le nombre de lignes :: longueur du chiffré ÷ longueur de la clé.
Découpe le chiffré en morceaux de cette taille :: le 1er morceau va dans la colonne n° 1, le 2e dans la colonne n° 2, etc.
Lis la grille en lignes :: et enlève les lettres de remplissage à la fin.
```

> [!retenir] Nombre de clés d'une transposition de n colonnes : **n!** permutations. 4 colonnes → 24, 5 → 120, 10 → 3 628 800. Petit pour un ordinateur, mais on combine souvent transposition et substitution : c'est l'idée de **diffusion** (mélanger les positions) qu'on retrouve dans DES et AES.

**Erreurs qui coûtent des points :** numéroter les lettres répétées dans le désordre ; oublier les lettres de remplissage ou ne pas dire lesquelles on a ajoutées ; lire les colonnes dans l'ordre de la clé au lieu de l'ordre des numéros.

## S'exercer : exercices guidés et labo

```integre crypto-farchane-outils.html#trans
cible: [data-tab="trans"]
garder: .guided,.bench
```

## Flashcards

```cartes
{trans@32} Principe de la transposition ? :: On ne change pas les lettres, on change leur ordre : le chiffré est une anagramme du clair.
{trans@33} Transposition simple ? :: On écrit le message en lignes dans une grille, puis on lit en colonnes, de gauche à droite.
{trans@34} Transposition à clé ? :: La clé numérote ses colonnes selon l'ordre alphabétique de ses lettres (à lettres égales, de gauche à droite), puis on lit les colonnes dans l'ordre 1, 2, 3…
{trans@35} Numérotation de DELIVRANCE ? :: D3 E4 L7 I6 V10 R9 A1 N8 C2 E5.
{trans@36} Qu'est-ce qu'une transposition conserve ? :: Les lettres elles-mêmes et leur nombre, donc les fréquences. Seul l'ordre change.
{trans@37} Convention de permutation du TD1 ? :: c\_j = m\_K\[j\] : la j-ème lettre du bloc chiffré est la lettre n° K\[j\] du bloc clair.
{trans@38} Comment trouve-t-on la clé inverse d'une permutation ? :: Si K\[i\] = v, alors K⁻¹\[v\] = i.
{trans@39} Les lettres de remplissage de la dernière ligne sont-elles imposées ? :: Non, elles sont libres : le prof met des lettres arbitraires, des X marchent aussi. Précise ton choix sur la copie.
```

## Réponses courtes

```exercice
? {trans} Transposition simple : écris BONJOUR dans 3 colonnes (remplissage X) et lis par colonnes (sans espace).
reponse: BJROOXNUX
= Grille BON / JOU / RXX ; colonnes BJR, OOX, NUX.
? {trans} Numérote les lettres de la clé CAB (réponds avec 3 chiffres, dans l'ordre du mot).
reponse: 312
= A est 1re dans l'alphabet, B 2e, C 3e. Dans l'ordre C A B : 3 1 2.
? {trans} Chiffre ATTAQUE avec la clé CAB (remplissage X, sans espace).
reponse: TQXTUXAAE
= Lignes ATT / AQU / EXX. Colonne 1 (sous A) = TQX, colonne 2 (sous B) = TUX, colonne 3 (sous C) = AAE.
? {trans} Dans la clé DELIVRANCE, quel numéro reçoit la lettre A ?
reponse: 1
= A est la première lettre dans l'ordre alphabétique.
```

## QCM du chapitre

```qcm
? {trans} Après une transposition, les fréquences des lettres :
- sont totalement brouillées
+ sont identiques à celles du clair
- deviennent uniformes
- dépendent de la clé
= On ne change que l'ordre des lettres, pas les lettres elles-mêmes.

? {trans} Numérotation de la clé CLE pour une transposition :
+ 1 3 2
- 1 2 3
- 3 1 2
- 2 3 1
= Ordre alphabétique : C = 1, E = 2, L = 3. Dans l'ordre du mot : C1 L3 E2.

? {trans} Numérotation de ANANAS :
- 1 2 3 4 5 6
+ 1 4 2 5 3 6
- 1 3 5 2 4 6
- 2 4 1 5 3 6
= Les trois A reçoivent 1, 2, 3 de gauche à droite, les deux N 4 et 5, S reçoit 6.

? {trans} Combien de clés différentes pour une transposition de 5 colonnes ?
- 5
- 25
+ 120
- 3 125
= 5! = 120 permutations des colonnes.

? {trans} Un chiffré de 24 lettres, clé de 6 lettres. Combien de lignes dans la grille ?
- 6
+ 4
- 3
- 24
= 24 ÷ 6 = 4.

? {trans} « BONJOUR » écrit en lignes de 4 colonnes, lu en colonnes de gauche à droite (remplissage X) :
- BJROOUNX
+ BOOUNRJX
- BONJOURX
- BNOORUJX
= Lignes BONJ / OURX. Colonnes : BO, OU, NR, JX.

? {trans} Pour déchiffrer une transposition à clé, on place le premier morceau du chiffré :
- dans la première colonne à gauche
+ dans la colonne numérotée 1
- dans la dernière ligne
- dans la colonne de la dernière lettre de la clé
= On remplit les colonnes dans l'ordre des numéros, puis on lit en lignes.

? {trans} Mélanger les positions des symboles pour disperser la structure du message s'appelle :
- la confusion
+ la diffusion
- la substitution
- la compression
= Diffusion (Shannon) : la transposition en est la forme la plus simple. La confusion est le rôle de la substitution.

? {trans} Pourquoi combine-t-on souvent transposition et substitution ?
- Pour raccourcir le message
+ Chacune seule se casse facilement
- Pour pouvoir se passer de clé
- Parce que c'est plus rapide
= La substitution garde les positions, la transposition garde les lettres. Ensemble, elles cachent les deux : c'est le principe des chiffrements modernes.

? {trans} Une transposition change-t-elle la lettre la plus fréquente du message ?
+ Non, elle reste la même
- Oui, en général
- Seulement si la clé est longue
- Seulement si on ajoute des X
= Seul l'ordre change ; les lettres et leurs nombres d'apparitions sont les mêmes (au remplissage près).

? Quelle numérotation donne la clé MAROC ?
- 1 2 3 4 5
- 3 1 4 5 2
+ 3 1 5 4 2
- 4 1 2 5 3
= Ordre alphabétique : A = 1, C = 2, M = 3, O = 4, R = 5. Dans l'ordre du mot M A R O C : 3 1 5 4 2.

? Quelle numérotation donne la clé ALLER ?
+ 1 3 4 2 5
- 1 3 3 2 4
- 1 4 3 2 5
- 1 2 3 4 5
= A = 1, E = 2, puis les deux L : celui de gauche passe d'abord (3, puis 4), R = 5.

? Chiffre BONJOUR avec la transposition simple à 3 colonnes (remplissage X).
- `BOX JRX NUX`
- `BON JOU RXX`
+ `BJR OOX NUX`
- `RUO JNOB`
= Grille B O N / J O U / R X X, lue par colonnes : BJR OOX NUX.

? Chiffre ATTAQUE avec la clé CLE (remplissage X).
- `AAE TQX TUX`
+ `AAE TUX TQX`
- `TUX ATQE AX`
- `ATT AQU EXX`
= C1 L3 E2 : lignes ATT, AQU, EXX. Colonne 1 (sous C) : AAE, colonne 2 (sous E) : TUX, colonne 3 (sous L) : TQX.

? Un chiffré de 35 lettres vient d'une transposition par colonnes complétée par des X. Combien de colonnes sont possibles ?
+ 5 ou 7
- 6 ou 8
- 4 ou 9
- Seulement 35
= Le nombre de colonnes divise la longueur : 35 = 5 × 7.

? Quel test distingue une transposition d'une substitution ?
- Le chiffré est plus long que le clair
- Le chiffré ne contient aucune voyelle
- Le chiffré ne contient que des lettres doubles
+ Les fréquences des lettres restent celles du français
= Une transposition ne fait que déplacer les lettres : les E restent des E.

? Pour déchiffrer une transposition à clé de 8 lettres d'un chiffré de 56 lettres, chaque colonne contient :
+ 7 lettres
- 8 lettres
- 6 lettres
- 48 lettres
= 56 ÷ 8 = 7 lignes, donc 7 lettres par colonne.

? On applique deux transpositions successives avec deux clés différentes. On obtient :
+ Une transposition plus difficile à casser
- Le texte clair, car elles s'annulent
- Une substitution
- Un Vigenère
= La double transposition était utilisée pendant les guerres mondiales : elle mélange beaucoup plus les positions, mais reste une transposition.
```

## Pour viser 18+

```exercice Pour viser 18+
? {trans} Chiffre ATTAQUEZ avec la clé CLE (remplissage X), en lisant les colonnes dans l'ordre des numéros.
reponse: AAETUXTQZ
indice: Numérotation C1 L3 E2. Lignes de 3 : ATT / AQU / EZX.
= Colonne n° 1 (sous C) : **AAE** ; colonne n° 2 (sous E) : **TUX** ; colonne n° 3 (sous L) : **TQZ**. Résultat : **AAETUXTQZ**. Vérification : 9 lettres, les mêmes que ATTAQUEZ plus un X.
? {trans} Combien de clés pour une transposition de 4 colonnes ?
reponse: 24
= 4! = 4 × 3 × 2 × 1 = **24**. Une force brute se fait à la main.
```
