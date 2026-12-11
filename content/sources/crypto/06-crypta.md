---
id: crypta
titre: Cryptanalyse
seance: Partie 1
importance: 3
---

## Avant de commencer

Savoir chiffrer en César, en affine et en Vigenère : on va maintenant les attaquer.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> En français, quelle est la lettre la plus fréquente ?</summary><p>Le E, de loin. C'est le point de départ de presque toutes les attaques par fréquences.</p></details>
```

## Comment aborder ce chapitre

> [!prof] **Vu en TP 1** : trouver la clé de César avec la lettre la plus fréquente (k = rang − 4). Corrigé dans le chapitre « TP 1 corrigé ».

> [!astuce] **Tu changes de camp : tu es Oscar.** Tu n'as pas la clé, tu cherches des régularités. Une substitution change les lettres mais garde leurs fréquences, simplement déplacées.

> [!piege] Croire que « beaucoup de clés » veut dire « sûr ». Une substitution quelconque a un nombre énorme de clés et tombe pourtant en quelques minutes à l'analyse des fréquences.

À la fin, tu sais casser un César, retrouver une clé affine et expliquer la démarche pour Vigenère.

## Le cours

```html
<h3>Le rôle de la cryptanalyse</h3>
<p>La cryptanalyse étudie comment attaquer un cryptosystème. On ne fait confiance à un système que s'il a résisté à de nombreuses attaques.</p>
<h3>Attaques passives et actives</h3>
<ul><li><b>Passive</b> : Oscar se contente d'<b>écouter</b> le canal. Il menace la <b>confidentialité</b>.</li>
<li><b>Active</b> : Oscar <b>modifie, supprime ou injecte</b> des messages. Il menace l'<b>intégrité</b> et l'<b>authentification</b>.</li></ul>
<h3>Les attaques selon ce que connaît Oscar (de la plus faible à la plus forte)</h3>
<ol>
<li><b>Texte chiffré connu</b> : Oscar n'a que des chiffrés. Il cherche les clairs, ou mieux, la clé. C'est le cas le plus difficile pour lui. Exemple : l'analyse de fréquences sur un chiffré César.</li>
<li><b>Texte clair connu</b> : Oscar a des chiffrés <b>et</b> les clairs correspondants. Il cherche la clé pour déchiffrer d'autres messages. Exemple : il sait qu'un message commence toujours par « Bonjour ».</li>
<li><b>Texte clair choisi</b> : Oscar <b>choisit</b> des clairs et obtient leurs chiffrés. Plus efficace que le cas 2, car il choisit des clairs qui révèlent un maximum sur la clé.</li>
<li><b>Texte chiffré choisi</b> : Oscar choisit des chiffrés et obtient les clairs. Exemple du prof : il dispose d'un boîtier qui déchiffre automatiquement mais ne peut pas être ouvert. Il cherche la clé cachée dedans.</li>
<li><b>Recherche exhaustive (force brute)</b> : essayer toutes les clés. Elle marche toujours en théorie. La parade est d'avoir un très grand nombre de clés (César : 26 clés, cassé instantanément ; DES : 2⁵⁶, cassé en 22 h en 1999).</li>
</ol>
<h3>Les outils statistiques</h3>
<p><b>Analyse de fréquences</b> : casse toutes les substitutions monoalphabétiques (César, affine). En français : E et A sont les plus fréquentes, W la moins fréquente. Paires fréquentes : ES, LE, EN. Triplets : ENT, LES, EDE.</p>
<p><b>Indice de coïncidence et test de Friedman</b> : servent à trouver la longueur de clé d'un Vigenère (voir l'onglet Vigenère). À retenir : IC du français ≈ 0,07-0,08 ; IC d'un texte aléatoire ≈ 0,038. Exemple du prof : « Un enfant n'a pas d'aversion pour la laideur de sa mère », N = 43, IC = 0,070.</p>
```

## Ce qui tombe à l'examen

**Quasi sûr :** une question de cours sur les **types d'attaques** et sur l'**analyse de fréquences**. Plus rarement, un petit calcul d'indice de coïncidence.

| Attaque | Ce qu'Oscar a | Exemple |
|---|---|---|
| chiffré seul | seulement des chiffrés | analyse de fréquences sur César |
| clair connu | des couples (clair, chiffré) | retrouver un LFSR (TD 2, exercice 2) |
| clair choisi | il fait chiffrer ce qu'il veut | piéger un serveur qui chiffre |
| chiffré choisi | il fait déchiffrer ce qu'il veut | attaques sur RSA sans remplissage |

> [!astuce] **Retenir l'ordre :** de la plus faible à la plus forte pour l'attaquant, chiffré seul → clair connu → clair choisi → chiffré choisi. Un système sûr doit résister à la plus forte.

> [!retenir] **IC = Σ nᵢ(nᵢ − 1) / [N(N − 1)].** Français ≈ 0,07-0,08 ; texte aléatoire ≈ 1/26 ≈ 0,038. Un IC élevé dit « monoalphabétique ou transposition » ; un IC bas dit « polyalphabétique ».

**Méthode de rédaction pour l'IC :** compter chaque lettre, écrire la formule, poser le calcul, conclure par une phrase (« IC ≈ 0,075, proche du français : substitution monoalphabétique probable »). La conclusion vaut autant que le calcul.

> [!piege] La force brute n'est pas une « cryptanalyse » au sens fort : elle marche toujours, la question est le **temps**. 2⁵⁶ clés DES à un milliard d'essais par seconde, c'est environ **834 jours** : faisable avec du matériel dédié (DES est tombé en 1998). 2¹²⁸ clés AES, c'est hors de portée.

## S'exercer : exercices guidés et labo

```integre crypto-farchane-outils.html#crypta
cible: [data-tab="crypta"]
garder: .guided,.bench
```

## Flashcards

```cartes
{crypta@40} Les 4 types d'attaques sur le texte ? :: Chiffré connu, clair connu, clair choisi, chiffré choisi.
{crypta@41} Attaque passive ou active ? :: Passive : Oscar écoute sans modifier (menace la confidentialité). Active : il modifie (menace l'intégrité et l'authentification).
{crypta@42} Clair connu ou clair choisi ? :: Clair connu : il possède des couples clair/chiffré mais ne les a pas choisis. Clair choisi : il fait chiffrer les messages qu'il veut.
{crypta@43} Que casse l'analyse de fréquences ? :: Toute substitution mono-alphabétique (César, affine, alphabet-clé) : une même lettre claire donne toujours la même lettre chiffrée.
{crypta@44} 26! clés et pourtant cassable : pourquoi ? :: Parce qu'on n'attaque pas par force brute mais par fréquences. La taille de l'espace des clés ne protège de rien ici.
{crypta@45} À quoi sert le test de Friedman ? :: À estimer la longueur de la clé d'un Vigenère : on calcule l'IC moyen des sous-textes pour chaque L et on garde le L au plus haut IC.
```

## Réponses courtes

```exercice
? {crypta} Lettre la plus fréquente en français :
reponse: E
= E, puis A, S, I…
```

## QCM du chapitre

```qcm
? {crypta} Une attaque passive menace surtout :
+ la confidentialité
- l'intégrité
- la disponibilité
- la non-répudiation
= Écouter permet de lire, pas de modifier.

? {crypta} Oscar choisit des messages clairs et obtient leurs chiffrés. C'est une attaque :
- à texte chiffré connu
- à texte clair connu
+ à texte clair choisi
- à texte chiffré choisi
= Il choisit les clairs : texte clair choisi.

? {crypta} Oscar a un boîtier scellé qui déchiffre tout ce qu'on lui donne. Attaque :
- à texte clair choisi
+ à texte chiffré choisi
- par force brute
- passive
= Il choisit les chiffrés et obtient les clairs (exemple du prof).

? {crypta} De quoi Oscar dispose-t-il dans l'attaque la plus difficile pour lui ?
+ Uniquement de chiffrés
- De clairs et de chiffrés
- De clairs choisis
- De la clé
= Texte chiffré connu : il n'a que des chiffrés.

? {crypta} Dans le test de Friedman, la longueur de clé retenue est celle qui donne :
- l'IC le plus bas
+ l'IC le plus élevé
- un IC de 0
- la plus petite longueur
= Avec la bonne longueur, chaque groupe est un César du français, donc son IC est élevé.

? {crypta} Oscar possède des couples (clair, chiffré) mais ne choisit pas les clairs. Type d'attaque ?
- Chiffré seul
+ Clair connu
- Clair choisi
- Chiffré choisi
= Il connaît des clairs, sans pouvoir les choisir.

? {crypta} Indice de coïncidence du texte AABBC ?
- 0,1
+ 0,2
- 0,4
- 0,038
= A : 2×1 = 2, B : 2, C : 0. Total 4 ÷ (5 × 4) = 0,2.

? {crypta} Indice de coïncidence de BANANA ?
- 0,2
+ 0,27 environ
- 0,5
- 0,6
= A : 3×2 = 6, N : 2×1 = 2, B : 0. 8 ÷ (6 × 5) ≈ 0,267.

? {crypta} Combien de temps pour essayer 2⁵⁶ clés DES à 10⁹ essais par seconde ?
- environ 8 heures
- environ 3 mois
+ environ 834 jours
- environ 10 000 ans
= 2⁵⁶ ≈ 7,2 × 10¹⁶ secondes-essais ÷ 10⁹ ≈ 7,2 × 10⁷ s ≈ 834 jours.

? {crypta} Contre quel chiffrement l'analyse de fréquences des lettres seule ne suffit-elle pas ?
- César
- Affine
+ Vigenère
- Substitution par alphabet-clé
= Vigenère est polyalphabétique : il faut d'abord trouver la longueur de clé.
```

## Pour viser 18+

```exercice Pour viser 18+
? {crypta} Calcule l'indice de coïncidence du texte AAAAB (donne un décimal).
reponse: 0.6
indice: A apparaît 4 fois, B une fois. Formule Σ n(n − 1) / [N(N − 1)].
= A : 4 × 3 = 12, B : 0. N = 5 : 12 ÷ 20 = **0,6**. Très élevé : un texte aussi répétitif n'a rien d'aléatoire.
? {crypta} Un attaquant teste 10⁹ clés par seconde. Combien de jours (arrondis à l'entier) lui faut-il pour essayer les 2⁵⁶ clés du DES ?
reponse: 834 ~1
= 2⁵⁶ = 72 057 594 037 927 936. Divisé par 10⁹ : environ 72 057 594 s, soit 72 057 594 ÷ 86 400 ≈ **834 jours**. En moyenne, on trouve la clé à mi-chemin, en environ 417 jours.
```
