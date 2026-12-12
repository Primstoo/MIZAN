---
id: shell-controle
titre: Shell (2) · tests, if, case, boucles, fonctions, tableaux
seance: Chapitre IV · Programmation shell (parties 6 à 10)
importance: 5
---

## Avant de commencer

Tu dois savoir qu'une commande renvoie un **code retour** dans `$?`, 0 voulant dire succès (chapitre 8).

```exercice Vérifie ton prérequis
? Après `ls /dossier_qui_nexiste_pas`, que vaut `$?` : 0 ou autre chose ?
= Autre chose (2 sous Linux) : la commande a échoué. Seul 0 signifie succès.
```

## Comment aborder ce chapitre

> [!astuce] En shell, une condition n'est pas un booléen : c'est **une commande qui réussit (0) ou échoue**. `if`, `while` et `until` exécutent une commande et regardent son code retour. `[ … ]` n'est qu'une commande parmi d'autres (`test`).

> [!piege] Oublier les espaces dans les crochets. `[$a -eq 5]` est une erreur ; on écrit `[ $a -eq 5 ]`, avec un espace après `[`, avant `]` et autour de l'opérateur.

À la fin, tu sais écrire des tests sur fichiers, chaînes et nombres, des `if` / `case`, des boucles `for`, `while`, `until`, `select`, des fonctions avec `return` et `local`, et manipuler un tableau.

## Idée 1 · La commande test

`test expr` ou `[ expr ]` renvoie 0 si c'est vrai, autre chose sinon.

```html
<table>
<tr><th>Fichiers</th><th>Chaînes</th><th>Nombres</th></tr>
<tr><td><code>-a f</code> existe (<code>-e</code> aussi)<br><code>-f f</code> fichier ordinaire<br><code>-d f</code> répertoire<br><code>-L f</code> lien symbolique<br><code>-s f</code> taille non nulle<br><code>-r -w -x f</code> droits</td>
<td><code>s1 = s2</code> égales<br><code>s1 != s2</code> différentes<br><code>-z s</code> vide<br><code>-n s</code> non vide<br><code>s1 \&lt; s2</code> ordre</td>
<td><code>-eq</code> égal<br><code>-ne</code> différent<br><code>-lt</code> &lt;<br><code>-le</code> ≤<br><code>-gt</code> &gt;<br><code>-ge</code> ≥</td></tr>
</table>
```

Logique : `-a` (et), `-o` (ou), `!` (non) à l'intérieur des crochets. Exemple : `val=53 ; [ $val -gt 10 -a $val -lt 100 ] ; echo $?` affiche **0** (vrai).

> [!retenir] Mets les variables **entre guillemets** : `[ "$x" = oui ]`. Si x est vide, `[ $x = oui ]` devient `[ = oui ]` et bash répond « unary operator expected » (vérifié, code 2). Avec les guillemets, on compare proprement `""` à `oui` (code 1, faux).

> [!attention] Le cours dit que `test` est une commande externe. Dans bash, `type test` répond « test is a shell builtin » : c'est une commande **interne** (il existe aussi un exécutable `/usr/bin/test`, mais bash utilise sa version intégrée).

## Idée 2 · if et case

```flux if … elif … else
if [ cond1 ] -> then instructions1 -> elif [ cond2 ] -> then instructions2 -> else instructions3 -> fi
```

Si `if` et `then` sont sur la même ligne, il faut un `;` : `if [ -d "$1" ]; then`. Forme courte : `cmd1 && cmd2` (si cmd1 réussit), `cmd1 || cmd2` (si elle échoue), par exemple `cat main.c || touch main.c`.

Exemple du cours (exercice 5), type d'un fichier passé en argument :

```bash nontest
#!/bin/bash
if test -d "$1"
then echo "c'est un répertoire"
elif test -L "$1"
then echo "c'est un lien symbolique"
else echo "c'est un fichier ordinaire"
fi
```

**case** compare une valeur (comme chaîne) à des motifs shell (`*`, `?`, `[ ]`, alternatives avec `|`). Chaque cas finit par `;;`, le cas par défaut est `*)` en dernier, la fin est `esac`.

```bash nontest
case "$op" in
  "+") r=$((a + b)) ;;
  "-") r=$((a - b)) ;;
  "*") r=$((a * b)) ;;
  "/"|"%") [ "$b" -eq 0 ] && { echo "division par zéro" ; exit 1 ; } ; r=$((a $op b)) ;;
  *) echo "opérateur inconnu" ; exit 1 ;;
esac
```

*(extrait de la calculatrice du TD 4, condensé ; les guillemets autour de `"*"` empêchent qu'il serve de cas par défaut)*

## Idée 3 · Les boucles

```html
<table>
<tr><th>Boucle</th><th>Tourne…</th><th>Exemple</th></tr>
<tr><td><code>for v in liste ; do … done</code></td><td>une fois par mot de la liste</td><td><code>for mois in janvier février mars</code></td></tr>
<tr><td><code>for v ; do … done</code> ou <code>for v in "$@"</code></td><td>sur les arguments</td><td><code>for arg in "$@"</code></td></tr>
<tr><td><code>for ((i=1; i&lt;=n; i++))</code></td><td>forme arithmétique (bash)</td><td>TD 5</td></tr>
<tr><td><code>while cond ; do … done</code></td><td><b>tant que</b> cond réussit</td><td><code>while test $i -le 10</code></td></tr>
<tr><td><code>until cond ; do … done</code></td><td><b>jusqu'à ce que</b> cond réussisse</td><td><code>until [ $count -lt 0 ]</code></td></tr>
<tr><td><code>select v in liste ; do … done</code></td><td>affiche un menu numéroté</td><td>plat préféré : tajine, couscous, harira</td></tr>
</table>
```

Un mot entre guillemets compte pour **une seule** itération : `for m in janvier "février mars" avril` fait 3 tours (vérifié).

`break` sort de la boucle, `continue` passe au tour suivant, `exit n` arrête le script.

```etapes Dérouler l'exemple 2 du cours (continue)
Départ :: i = 0. La condition `test $i -lt 6` est vraie.
Tour 1 :: i devient 1. 1 % 2 = 1, pas de continue : affiche 1.
Tour 2 :: i devient 2. 2 % 2 = 0 : continue, rien n'est affiché.
Tours suivants :: 3 affiché, 4 sauté, 5 affiché, 6 sauté.
Fin :: i = 6, la condition est fausse. Sortie : 1, 3, 5 (vérifié dans bash).
```

Lire un fichier ligne par ligne : `while read ligne ; do echo "$ligne" ; done < fiche`.

> [!attention] L'exemple `select` des diapos écrit `then ; break`. C'est une erreur de syntaxe : rien ne doit séparer `then` de la commande par un `;`. Écris `then break` ou `then` puis `break` à la ligne.

## Idée 4 · Les fonctions

```bash nontest
pair_impair () {
  if test `expr $1 % 2` -eq 0 ; then echo "$1 est pair"
  else echo "$1 est impair"
  fi
}
for nb in "$@" ; do pair_impair $nb ; done
```

Avec `./script 4 7` : « 4 est pair », « 7 est impair » (vérifié).

- Déclarer **avant** d'appeler ; appeler comme une commande : `nom arg1 arg2`.
- Dans la fonction, `$1`, `$#`, `$@` désignent **ses** arguments ; `$0` reste le nom du script.
- `return n` (0 à 255) fixe le code retour, lu dans `$?`. Pour « renvoyer » une valeur, on fait `echo` et on capture avec `r=$(fonction 5)`.
- Pas de sous-shell : les variables sont **globales** par défaut ; `local j=8` rend j locale. Un `exit` dans une fonction arrête tout le script.

Exemple du cours avec `i=0 ; j=0` : dans `modif`, `i=5` et `local j=8`. Après l'appel : **i = 5, j = 0** (vérifié).

> [!attention] Le TD 5 (exercice 3) compte les appels de `fibonacci` dans une variable globale et annonce « 25 appels » pour n = 6. Dans bash, le script affiche en fait **0** : chaque appel passe par `$(fibonacci …)`, donc dans un **sous-shell**, et l'incrément du compteur meurt avec lui (vérifié). Le vrai nombre d'appels pour F(6) est bien 25, mais il faudrait appeler la fonction sans `$( )` (résultat dans une variable globale) pour le compter.

## Idée 5 · Les tableaux

```html
<svg viewBox="0 0 640 120" style="width:100%;max-width:640px;display:block;margin:10px auto" role="img" aria-label="Tableau notes avec indices 0 à 5 et valeurs 12 15 8 17 14 9">
<g font-family="monospace" font-size="16" text-anchor="middle" fill="currentColor">
<text x="45" y="62" font-family="sans-serif" font-size="13">notes</text>
<rect x="90" y="40" width="80" height="36" fill="none" stroke="currentColor"/><text x="130" y="64">12</text>
<rect x="170" y="40" width="80" height="36" fill="none" stroke="currentColor"/><text x="210" y="64">15</text>
<rect x="250" y="40" width="80" height="36" fill="#D9824F" fill-opacity="0.25" stroke="#D9824F" stroke-width="2"/><text x="290" y="64">8</text>
<rect x="330" y="40" width="80" height="36" fill="none" stroke="currentColor"/><text x="370" y="64">17</text>
<rect x="410" y="40" width="80" height="36" fill="none" stroke="currentColor"/><text x="450" y="64">14</text>
<rect x="490" y="40" width="80" height="36" fill="none" stroke="currentColor"/><text x="530" y="64">9</text>
<g font-size="12"><text x="130" y="30">0</text><text x="210" y="30">1</text><text x="290" y="30">2</text><text x="370" y="30">3</text><text x="450" y="30">4</text><text x="530" y="30">5</text></g>
<text x="290" y="100" font-size="13" fill="#D9824F">${notes[2]} = 8</text>
</g>
</svg>
```

```html
<table>
<tr><th>Écriture</th><th>Sens</th></tr>
<tr><td><code>notes=(12 15 8 17 14 9)</code></td><td>déclarer et remplir</td></tr>
<tr><td><code>${notes[2]}</code></td><td>un élément (indices à partir de 0) ; <code>${notes}</code> = <code>${notes[0]}</code></td></tr>
<tr><td><code>${notes[@]}</code> ou <code>${notes[*]}</code></td><td>tous les éléments</td></tr>
<tr><td><code>${#notes[@]}</code></td><td>nombre d'éléments</td></tr>
<tr><td><code>${!notes[@]}</code></td><td>la liste des indices</td></tr>
<tr><td><code>${#notes[2]}</code></td><td>longueur du 3e élément</td></tr>
<tr><td><code>notes+=(16)</code></td><td>ajouter à la fin</td></tr>
<tr><td><code>unset notes[2]</code> / <code>unset notes</code></td><td>supprimer un élément / tout le tableau</td></tr>
</table>
```

Exemple chiffré : somme = 12 + 15 + 8 + 17 + 14 + 9 = 75, moyenne entière `$((75 / 6))` = **12**. Après `unset notes[2]`, les indices sont 0 1 3 4 5 : il y a un trou. `notes=("${notes[@]}")` renumérote de 0 à 4.

## Niveau examen · tests, boucles et fonctions, sans faute de syntaxe

**1. Comparer des nombres ou des chaînes : deux familles d'opérateurs.**

```bash
a=10; b=9
[ $a -gt $b ] && echo "nombres : 10 > 9"
[[ $a > $b ]] || echo "chaînes : '10' vient avant '9'"
[ "$a" = "10" ] && echo "chaînes égales"
vide=""
[ $vide = "x" ]
[ "$vide" = "x" ] || echo "avec guillemets : simplement faux"
```

```text
nombres : 10 > 9
chaînes : '10' vient avant '9'
chaînes égales
bash: [: =: unary operator expected
avec guillemets : simplement faux
```

| Nombres | Chaînes | Fichiers |
|---|---|---|
| `-eq -ne -lt -le -gt -ge` | `= != -z (vide) -n (non vide)` | `-f fichier, -d répertoire, -e existe, -r -w -x` |

> [!piege] `[ $a -gt $b ]` compare des **nombres** ; `>` dans `[[ ]]` compare des **chaînes** dans l'ordre du dictionnaire, où « 10 » vient avant « 9 ». Et une variable vide non protégée disparaît : `[ = x ]` provoque une erreur. Mets **toujours** les variables entre guillemets dans un test.

> [!attention] Les crochets sont une **commande** : il faut un espace après `[` et avant `]`. `[$a -gt $b]` échoue avec « command not found ».

**2. case : le menu de l'examen.**

```bash
for rep in o NON peut-etre; do
  case $rep in
    o|O|oui) echo "$rep -> accepté" ;;
    n*|N*)   echo "$rep -> refusé" ;;
    *)       echo "$rep -> inconnu" ;;
  esac
done
```

```text
o -> accepté
NON -> refusé
peut-etre -> inconnu
```

**3. Lire un fichier ligne par ligne : la forme sûre.**

```bash
n=0
while IFS= read -r ligne; do
  n=$((n + 1))
  echo "$n: $ligne"
done < notes.txt
echo "total : $n"
```

```text
1: Amal 15
2: Badr 9
3: Chama 12
total : 3
```

> [!astuce] `while read ... done < fichier` garde les lignes entières, espaces compris. `for ligne in $(cat fichier)` découpe aux espaces (ici 6 tours au lieu de 3), sauf si tu changes `IFS`.

**4. Fonctions : return n'est pas echo.**

```bash
carre() { echo $(( $1 * $1 )); }
est_pair() { [ $(( $1 % 2 )) -eq 0 ]; }
x=$(carre 7); echo "carré : $x"
if est_pair 10; then echo "10 est pair"; fi
est_pair 7; echo "code pour 7 : $?"
```

```text
carré : 49
10 est pair
code pour 7 : 1
```

- Pour **renvoyer une valeur**, la fonction l'affiche avec `echo`, et on la récupère avec `$(…)`.
- `return n` (ou le code de la dernière commande) donne un **code de retour** entre 0 et 255, utilisé par `if`. 0 veut dire vrai.

**5. Tableaux.**

```bash
t=(alice bob charlie)
echo ${t[1]} ${#t[@]}
t+=(david)
echo "${t[@]}"
```

```text
bob 3
alice bob charlie david
```

```exercice Boucle
? Combien de lignes affiche : for i in $(seq 2 3 11); do echo $i; done ?
indice: seq DÉBUT PAS FIN.
reponse: 4
= seq 2 3 11 produit 2, 5, 8, 11 (départ 2, pas 3, fin 11) : 4 lignes.
```

## Ce qui tombe à l'examen

> [!prof] L'examen blanc du Pr El Amrani (TD 6, 1 h 30) sert de modèle : 20 QCU à 0,4 point (8 points), quatre exercices courts à 2 points, puis un script à 4 points. Aucun sujet officiel d'une autre année n'a été fourni : vérifie le barème final auprès du prof. Le script final (question 35, 4 points) se note sur les structures de ce chapitre : contrôle des arguments avec `if`, tests sur fichiers, boucle, et sortie avec un code d'erreur.

```etapes
Tester :: `[ ... ]` avec des espaces partout, `-eq` `-lt` pour les nombres, `=` pour les chaînes, `-f` `-r` `-d` pour les fichiers
Choisir :: `if` pour une ou deux conditions, `case` pour une valeur à comparer à plusieurs motifs
Boucler :: `for` sur une liste, `while` tant qu'une condition est vraie, `break` sort, `continue` passe au tour suivant
Sortir :: `exit 1` (ou un autre code non nul) en cas d'erreur, après un message clair
```

> [!astuce] Avant de rendre le script, déroule-le à la main sur deux cas : un argument manquant (il doit s'arrêter avec un message) et un fichier normal. C'est exactement ce que fait le correcteur.

> [!attention] Ce qui coûte des points : `[$a -eq 1]` sans espaces, `==` ou `<` pour comparer des nombres dans `[ ]`, une boucle `for` sur `$(cat fichier)` qui découpe aux espaces (le piège de la correction de l'examen blanc), et un `fi` ou un `done` oublié.

## S'exercer

```exercice Exercices du cours, des TD 4-5 et du TP 4
? Écris un script qui crée le répertoire passé en argument s'il n'existe pas.
= `if test ! -d "$1"` puis `then mkdir "$1"` puis `fi`. Forme courte : `[ -d "$1" ] || mkdir "$1"`.

? Combien de nombres affiche `count=10 ; until [ $count -lt 0 ] ; do echo $count ; count=$((count - 1)) ; done` ?
reponse: 11
= De 10 jusqu'à 0 inclus : **11** nombres. La boucle s'arrête quand count vaut −1.

? Écris le test « mention » du TP 4 pour 12 ≤ note < 14.
= `elif [ $note -ge 12 -a $note -lt 14 ]` puis `then echo "Assez bien"`.

? Avec `tab=(a bb ccc)`, que valent `${#tab[@]}` et `${#tab[2]}` ?
= `${#tab[@]}` = 3 (trois éléments) et `${#tab[2]}` = 3 (« ccc » a trois caractères). Vérifié.
```

## Flashcards

```cartes
Code retour d'un test vrai :: 0 (faux : autre valeur, souvent 1).
Tester qu'un fichier est un répertoire :: [ -d "$f" ]
Comparer deux nombres :: -eq -ne -lt -le -gt -ge (et pas = ou < qui sont pour les chaînes)
Pourquoi "$x" dans un test ? :: Si x est vide, [ $x = oui ] devient [ = oui ] : erreur de syntaxe.
Fin d'un cas dans case :: ;; (et le cas par défaut est *) en dernier, fin par esac)
while ou until :: while : tant que la condition réussit. until : jusqu'à ce qu'elle réussisse.
break et continue :: break sort de la boucle ; continue passe à l'itération suivante.
Variable locale à une fonction :: local var=valeur (sinon elle est globale)
Nombre d'éléments d'un tableau :: ${#tab[@]}
Indices d'un tableau :: ${!tab[@]}
```

## QCM du chapitre

```qcm
? Quelle boucle itère sur une liste explicite comme jan fev mar ?
- while
+ for
- until
- select
= Question 20 de l'examen blanc.

? `[ $a -lt 10 ]` est vrai si :
+ a est strictement inférieur à 10
- a est inférieur ou égal à 10
- a est différent de 10
= lt = lower than, strictement. `-le` = inférieur ou égal.

? Quelle écriture est correcte ?
- `[$x -eq 3]`
+ `[ $x -eq 3 ]`
- `[ $x-eq3 ]`
= Espaces après `[`, avant `]` et autour de l'opérateur.

? `[ -f fiche ]` est vrai si :
- fiche est un répertoire
+ fiche est un fichier ordinaire
- fiche est vide
= `-d` répertoire, `-s` taille non nulle.

? Dans `case`, chaque bloc d'instructions se termine par :
- `;`
+ `;;`
- `esac`
= `esac` ferme toute la structure.

? Combien de tours fait `for m in janvier "février mars" avril` ?
- 4
+ 3
- 1
= Ce qui est entre guillemets compte pour un seul élément.

? Avec `i=0 ; j=0`, la fonction fait `i=5 ; local j=8`. Après l'appel :
+ i = 5 et j = 0
- i = 0 et j = 0
- i = 5 et j = 8
= Variables globales par défaut ; `local` protège j.

? Comment une fonction peut-elle rendre un résultat numérique de 120 ?
- `return 120` puis le lire dans `$1`
+ `echo 120`, puis `r=$(fonction)`
- `export 120`
= `return` ne transmet qu'un code (0 à 255) lu dans `$?`. Pour une vraie valeur, on affiche et on capture.

? `${#tab[@]}` donne :
- le premier élément
+ le nombre d'éléments
- la liste des indices
= Les indices, c'est `${!tab[@]}`.

? Que fait `continue` dans une boucle ?
- Arrête le script tout entier, avec le code de retour 0
- Sort de la boucle et passe à la commande qui suit le done
+ Passe directement à l'itération suivante
= `break` sort, `exit` arrête le script.

? Pour comparer deux nombres a et b dans [ ], on écrit :
+ [ "$a" -lt "$b" ]
- [ "$a" < "$b" ]
- [ "$a" -lt "$b"]
- ["$a" -lt "$b" ]
= -lt pour les nombres, et des espaces autour des crochets.

? Avec a=10 et b=9, [[ $a > $b ]] est :
- vrai
+ faux
- une erreur
- toujours vrai dans [[ ]]
= > compare des chaînes : « 10 » vient avant « 9 ».

? vide="" ; [ $vide = x ] provoque :
- faux
- vrai
+ une erreur de syntaxe du test
- une boucle infinie
= La variable vide disparaît : il reste [ = x ].

? Le test qui vérifie qu'un fichier ordinaire existe :
- [ -d "$f" ]
- [ -z "$f" ]
- [ -n "$f" ]
+ [ -f "$f" ]
= -d teste un répertoire, -z une chaîne vide.

? Dans case, le motif n*|N* accepte :
+ toute réponse qui commence par n ou N
- seulement n et N
- toute réponse contenant n
- seulement non
= Ce sont des motifs du shell : * vaut n'importe quelle suite.

? La forme sûre pour lire un fichier ligne par ligne :
- for ligne in $(cat f)
+ while read -r l; do …; done < f
- for ligne in f
- read f | while ligne
= for découpe aux espaces, read garde la ligne entière.

? Comment une fonction renvoie-t-elle un résultat numérique quelconque, comme 49 ?
- avec return 49 seulement
- avec export
+ elle l'affiche avec echo
- avec exit 49
= return ne donne qu'un code 0-255 ; on récupère l'affichage avec $(…).

? t=(alice bob charlie) ; echo ${t[1]} affiche :
- alice
- charlie
- alice bob charlie
+ bob
= Les indices commencent à 0.

? ${#t[@]} donne :
+ le nombre d'éléments
- le dernier élément
- la longueur du premier élément
- tous les éléments
= # devant le nom demande une longueur.
```

## Pour viser 18+

```exercice continue
? `v=0; for i in 1 2 3 4 5; do [ $((i % 2)) -eq 0 ] && continue; v=$((v + i)); done; echo $v`. Qu'est-ce qui s'affiche ?
reponse: 9
= Les nombres pairs sont sautés : 1 + 3 + 5 = 9 (vérifié dans bash).
```

```exercice while
? `n=0; while [ $n -lt 10 ]; do n=$((n + 3)); done; echo $n`. Qu'est-ce qui s'affiche ?
reponse: 12
= n vaut 3, 6, 9, puis 12 ; à 12 la condition devient fausse. La boucle s'arrête **après** avoir dépassé 10.
```

```exercice Taille d'un tableau
? `t=(un deux trois quatre)` puis `echo ${#t[@]}`. Qu'est-ce qui s'affiche ?
reponse: 4
= `${#t[@]}` compte les éléments ; `${#t}` donnerait la longueur du premier (2).
```

```exercice return
? `f() { return 3; }; f; echo $?`. Qu'est-ce qui s'affiche ?
reponse: 3
= `return` fixe le code de retour de la fonction, lu juste après dans `$?`.
```
