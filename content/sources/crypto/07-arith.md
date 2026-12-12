---
id: arith
titre: Arithmétique modulaire
seance: Partie 1
importance: 3
---

## Avant de commencer

La **division euclidienne** : écrire a = b × q + r avec un reste r plus petit que b.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> 42 = 30 × q + r. Que valent q et r ?</summary><p>q = 1 et r = 12. L'algorithme d'Euclide n'est que cette opération, répétée.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Pense horloge.** Modulo n, on ne garde que le reste : c'est une horloge à n cases. Et presque tout le chapitre répond à une seule question : ce nombre a-t-il un **inverse** ?

> [!piege] Croire que tout nombre a un inverse modulo n. b en a un seulement si pgcd(b, n) = 1. Exemple : 2 n'a pas d'inverse modulo 26, car 2 × 13 ≡ 0.

À la fin, tu sais calculer un pgcd, un inverse modulaire, φ(n) et une grande puissance modulo n.

## Le cours

```html
<h3>Pourquoi ce chapitre est crucial</h3>
<p>L'affine en a déjà besoin (inverse modulo 26). Toute la partie 2 (RSA, ElGamal, Diffie-Hellman) n'est faite que de ces outils. C'est le chapitre le plus rentable à travailler.</p>
<h3>1. PGCD et algorithme d'Euclide</h3>
<p>Le <b>PGCD</b> de a et b est le plus grand nombre qui divise a et b. pgcd(42, 30) = 6.</p>
<p>Calculer les diviseurs est trop long pour de grands nombres. L'<b>algorithme d'Euclide</b> repose sur une idée : <span class="f">pgcd(a, b) = pgcd(b, a mod b)</span>. On répète jusqu'à obtenir un reste 0. Le dernier reste non nul est le PGCD.</p>
<p>42 = 1×30 + <b>12</b> → pgcd(30, 12)<br>30 = 2×12 + <b>6</b> → pgcd(12, 6)<br>12 = 2×6 + <b>0</b> → stop. pgcd = <b>6</b>.</p>
<h3>2. Nombres premiers entre eux</h3>
<p>a et b sont <b>premiers entre eux</b> si pgcd(a, b) = 1 : leur seul diviseur commun est 1. Exemple : 26 et 7. Attention : 8 et 9 sont premiers entre eux alors qu'aucun n'est un nombre premier. Un nombre premier est premier avec tout nombre qu'il ne divise pas.</p>
<h3>3. Bézout et inverse modulaire</h3>
<p><b>Théorème de Bézout</b> : a et b sont premiers entre eux si et seulement s'il existe deux entiers u et v tels que <span class="f">a·u + b·v = 1</span>.</p>
<p>Lien avec l'inverse : si <span class="f">a·u + b·v = 1</span>, alors modulo a le terme a·u disparaît et il reste <span class="f">b·v ≡ 1 (mod a)</span>. Donc <b>v est l'inverse de b modulo a</b>.</p>
<p>Conséquences (diapos 66-70) :</p>
<ul><li>b a un inverse modulo n <b>si et seulement si</b> pgcd(b, n) = 1. Cet inverse est unique.</li><li>Si pgcd(b, n) ≠ 1, b est un « diviseur de zéro » : il existe y ≠ 0 tel que b·y ≡ 0. Exemple : 2 × 13 ≡ 0 (mod 26).</li><li>Si n est premier, tous les éléments non nuls de Zn sont inversibles. Zn* désigne l'ensemble des éléments inversibles.</li></ul>
<h3>4. Algorithme d'Euclide étendu (trouver u et v)</h3>
<p>On garde à chaque ligne une égalité « a·u + b·v = r ». On part de deux lignes évidentes, puis on soustrait q fois la ligne précédente, où q est le quotient de la division.</p>
<p>Exemple du prof : inverse de 3 modulo 40.</p>
<div class="scroll"><table class="t"><tr><th>ligne</th><th>40·u + 3·v = r</th><th>quotient</th></tr><tr><td>E0</td><td>40·1 + 3·0 = 40</td><td></td></tr><tr><td>E1</td><td>40·0 + 3·1 = 3</td><td>q = 40 ÷ 3 = 13</td></tr><tr><td>E2 = E0 − 13·E1</td><td>40·1 + 3·(−13) = 1</td><td>r = 1, on s'arrête</td></tr></table></div>
<p>Donc 3 × (−13) ≡ 1 (mod 40). On ramène entre 0 et 39 : −13 + 40 = <b>27</b>. Vérification : 3 × 27 = 81 = 2×40 + 1 ✓. La machine fait ce tableau pour n'importe quels nombres.</p>
<h3>5. Indicatrice d'Euler φ(n)</h3>
<p><span class="f">φ(n)</span> = nombre d'entiers entre 1 et n−1 premiers avec n = nombre d'éléments inversibles modulo n.</p>
<ul><li>φ(10) = 4 : {1, 3, 7, 9}.</li><li>Si p est premier : <span class="f">φ(p) = p − 1</span> (tous les nombres de 1 à p−1 sont premiers avec p). φ(17) = 16.</li><li>Puissance d'un premier : <span class="f">φ(pᵉ) = pᵉ − pᵉ⁻¹</span>. φ(8) = 8 − 4 = 4.</li><li>Si m et n sont premiers entre eux : <span class="f">φ(m·n) = φ(m)·φ(n)</span>. φ(26) = φ(2)·φ(13) = 1 × 12 = <b>12</b>. C'est exactement le nombre de k1 valides dans l'affine.</li><li>Conventions : φ(0) = 0, φ(1) = 1.</li></ul>
<h3>6. Fermat et Euler</h3>
<p><b>Petit théorème de Fermat</b> : si p est premier, <span class="f">aᵖ ≡ a (mod p)</span>. Si de plus p ne divise pas a : a^(p−1) ≡ 1.</p>
<p><b>Théorème d'Euler</b> (généralisation) : si pgcd(a, n) = 1, <span class="f">a^φ(n) ≡ 1 (mod n)</span>.</p>
<p><b>Règle pratique (diapo 74)</b> : dans aˣ mod n, on peut remplacer l'exposant x par <b>x mod φ(n)</b>. Pourquoi : chaque bloc a^φ(n) vaut 1, on peut donc le retirer.</p>
<p><b>Exemple guidé</b> : 3¹⁰⁰ mod 7. φ(7) = 6 ; 100 = 16×6 + 4, donc 3¹⁰⁰ ≡ 3⁴ = 81 = 11×7 + 4 → <b>4</b>.<br>Exemple du prof : 51447²¹ mod 17. Base : 51447 mod 17 = 5. Exposant : 21 mod 16 = 5. Puis 5⁵ = (5²)² × 5 ; 5² = 25 ≡ 8 ; 8² = 64 ≡ 13 ; 13 × 5 = 65 ≡ <b>14</b>.</p>
<p><b>Exponentiation rapide</b> : pour un grand exposant, on calcule a, a², a⁴, a⁸… en élevant au carré (en réduisant modulo n à chaque étape), puis on multiplie les puissances qui composent l'exposant écrit en binaire.</p>
<h3>7. Élément générateur</h3>
<p>Si p est premier, il existe un nombre a dont les puissances a⁰, a¹, …, a^(p−2) donnent <b>tous</b> les éléments de Zp*. On l'appelle <b>générateur</b> (ou élément primitif). Dans Z7* : 3⁰=1, 3¹=3, 3²=2, 3³=6, 3⁴=4, 3⁵=5 → on obtient {1, 2, 3, 4, 5, 6}, donc 3 est un générateur. Cela servira pour Diffie-Hellman et ElGamal.</p>
<h3>8. Fonctions à sens unique</h3>
<p>Une fonction est <b>à sens unique</b> si calculer y = f(x) est facile mais retrouver x à partir de y est très difficile. Exemple : multiplier deux grands nombres premiers p × q = N est facile, mais <b>factoriser</b> N pour retrouver p et q est extrêmement long. Une fonction <b>à trappe</b> devient facile à inverser si l'on connaît un secret (la trappe). C'est le principe de RSA.</p>
```

## Niveau examen · les trois calculs qui reviennent dans toute la partie 2

**1. L'inverse modulaire par Euclide étendu, sur un vrai cas RSA.** Sujet : « p = 61, q = 53, e = 17. Calcule d. » On a φ(n) = 60 × 52 = 3120, et il faut 17⁻¹ mod 3120. Chaque ligne garde l'égalité 3120·u + 17·v = r ; la ligne suivante est l'avant-dernière moins q fois la dernière :

| Ligne | 3120·u + 17·v = r | q |
|---|---|---|
| E0 | 3120·(1) + 17·(0) = 3120 |  |
| E1 | 3120·(0) + 17·(1) = 17 |  |
| E2 | 3120·(1) + 17·(-183) = 9 | 183 |
| E3 | 3120·(-1) + 17·(184) = 8 | 1 |
| E4 | 3120·(2) + 17·(-367) = 1 | 1 |

La dernière ligne donne 17 × (-367) ≡ 1 (mod 3120), donc **d = 2753**. Vérification : 17 × 2753 = 46801 = 15 × 3120 + 1 ✓.

> [!retenir] Les points d'un inverse se gagnent sur trois choses : le tableau complet, le **ramener entre 0 et n − 1** (−367 + 3120 = 2753) et la **vérification** finale. Sans vérification, une erreur de signe passe inaperçue.

**2. L'exponentiation rapide, avec une double vérification.** Sujet : « Calcule 7⁴⁵ mod 23. » 45 en binaire : 101101 = 32 + 8 + 4 + 1. On élève au carré en réduisant à chaque étape :

| Puissance | Valeur mod 23 | Utilisée (bit à 1) ? |
|---|---|---|
| 7^1 | 7 | oui |
| 7^2 | 3 | non |
| 7^4 | 9 | oui |
| 7^8 | 12 | oui |
| 7^16 | 6 | non |
| 7^32 | 13 | oui |

7⁴⁵ = 7³² × 7⁸ × 7⁴ × 7¹ ≡ 13 × 12 × 9 × 7. Pas à pas : 13 × 12 = 156 ≡ 18 ; × 9 = 162 ≡ 1 ; × 7 = 7 ≡ **7**.

Contrôle par Fermat : 23 est premier, donc 7²² ≡ 1 et 45 = 2 × 22 + 1, d'où 7⁴⁵ ≡ 7¹ = **7** ✓. Les deux méthodes concordent.

> [!astuce] **Avant toute exponentiation, réduis l'exposant modulo φ(n)** (ou p − 1 si n est premier). Ici 7⁴⁵ devient 7¹ en une ligne. Les exposants des exercices sont souvent choisis pour que ce raccourci marche.

**3. Tester un générateur sans calculer toutes les puissances.** g est un générateur de Zp* si, pour chaque nombre premier q qui divise p − 1, g^((p−1)/q) ≢ 1. Pour p = 23 : p − 1 = 22 = 2 × 11. Pour g = 5 : 5¹¹ mod 23 = 22 et 5² mod 23 = 2, aucun ne vaut 1, donc **5 est un générateur**. Pour g = 2 : 2¹¹ mod 23 = 1, donc 2 n'en est pas un.

> [!astuce] Ce test dépasse un peu les diapos (qui calculent toutes les puissances), mais il est exact et se rédige en deux lignes. Si tu l'utilises, cite la règle.

## Ce qui tombe à l'examen

**Quasi sûr :** un calcul d'inverse modulaire par **Euclide étendu** (souvent dans un exercice RSA), une **exponentiation modulaire** avec Fermat ou Euler, et un calcul de **φ(n)**. Ce chapitre est le socle de tout le TD 4 : chaque point perdu ici se perd deux fois.

```etapes Rédiger Euclide étendu pour avoir tous les points (17⁻¹ mod 60)
Divisions successives :: 60 = 3 × 17 + 9 ; 17 = 1 × 9 + 8 ; 9 = 1 × 8 + 1. Le dernier reste non nul est 1, donc pgcd = 1 et l'inverse existe : écris-le.
Remonte en exprimant 1 :: 1 = 9 − 8 = 9 − (17 − 9) = 2 × 9 − 17 = 2 × (60 − 3 × 17) − 17 = 2 × 60 − 7 × 17.
Lis le coefficient de 17 :: −7. On le ramène dans 0..59 : −7 + 60 = 53.
Vérifie (la ligne que le correcteur adore) :: 17 × 53 = 901 = 15 × 60 + 1. Donc 17⁻¹ ≡ 53 (mod 60).
```

> [!astuce] **Réduire l'exposant avant de calculer :** si pgcd(a, n) = 1, on remplace l'exposant par son reste modulo φ(n) (modulo p − 1 si n = p est premier). 7²²² mod 11 : 222 = 22 × 10 + 2, donc 7²²² ≡ 7² = 49 ≡ **5**. Sans cette astuce, le calcul est impossible à la main.

> [!astuce] **φ(n) en 5 secondes :** p premier → p − 1. n = p × q (p ≠ q premiers) → (p − 1)(q − 1). n = pᵏ → pᵏ − pᵏ⁻¹. Donc φ(77) = 6 × 10 = 60, φ(9) = 9 − 3 = 6, φ(15) = 2 × 4 = 8.

> [!retenir] **Exponentiation rapide (« carré et multiplication ») :** écris l'exposant en binaire. 13 = 8 + 4 + 1, donc a¹³ = a⁸ · a⁴ · a. On calcule a², a⁴, a⁸ par carrés successifs, en réduisant modulo n **à chaque étape**. C'est ce qui rend RSA praticable.

**Erreurs qui coûtent des points :** donner un inverse négatif (−7 au lieu de 53) ; appliquer Fermat avec un module qui n'est pas premier ; oublier de vérifier pgcd(a, n) = 1 avant d'écrire « l'inverse existe » ; réduire l'exposant modulo n au lieu de φ(n).

## S'exercer : exercices guidés et labo

```integre crypto-farchane-outils.html#arith
cible: [data-tab="arith"]
garder: .guided,.bench
```

## Flashcards

```cartes
{arith@46} Algorithme d'Euclide ? :: pgcd(a, b) = pgcd(b, a mod b), jusqu'à un reste nul. Le dernier reste non nul est le pgcd.
{arith@47} Que donne Euclide étendu (Bézout) ? :: u et v tels que a·u + b·v = pgcd(a, b). Si pgcd = 1, alors b⁻¹ ≡ v (mod a).
{arith@48} Quand b est-il inversible modulo n ? :: Exactement quand pgcd(b, n) = 1.
{arith@49} φ(p) pour p premier ? :: p − 1.
{arith@50} φ(pᵉ) ? :: pᵉ − pᵉ⁻¹.
{arith@51} φ(n·m) quand n et m sont premiers entre eux ? :: φ(n) · φ(m).
{arith@52} Théorème d'Euler, et ce qu'il permet ? :: Si pgcd(a, n) = 1 : a^φ(n) ≡ 1 (mod n). Donc on réduit l'exposant modulo φ(n).
{arith@53} Petit théorème de Fermat, forme du cours ? :: p premier : aᵖ ≡ a (mod p) ; et si pgcd(a, p) = 1, alors a^(p−1) ≡ 1 (mod p).
{arith@54} La méthode pour a^x mod M avec x énorme ? :: 1) réduire la base modulo M ; 2) réduire l'exposant modulo φ(M) si pgcd(a, M) = 1 ; 3) carrés successifs.
{arith@55} 51447²¹ mod 17 = ? (exemple du prof, diapo 75) :: 14. 51447 ≡ 5 ; φ(17) = 16 et 21 ≡ 5 ; donc 5⁵ mod 17 = 14.
{arith@56} Pourquoi cet onglet est-il le plus rentable ? :: RSA, ElGamal et Diffie-Hellman (partie 2) ne sont que des exponentiations modulaires : inverse modulo φ(n) et exponentiation rapide y servent partout.
```

## Réponses courtes

```exercice
? {arith} pgcd(42, 30) = ?
reponse: 6
= 42 = 30 + 12 ; 30 = 2×12 + 6 ; 12 = 2×6 + 0.
? {arith} pgcd(26, 7) = ?
reponse: 1
= Ils sont premiers entre eux, donc 7 est inversible modulo 26.
? {arith} Inverse de 3 modulo 40 (avec Euclide étendu) :
reponse: 27
= 40·1 + 3·(−13) = 1, donc 3⁻¹ ≡ −13 ≡ 27.
? {arith} φ(26) = ?
reponse: 12
= φ(2)·φ(13) = 1 × 12.
? {arith} φ(17) = ?
reponse: 16
= 17 est premier : φ(p) = p − 1.
? {arith} 2¹⁰ mod 11 = ? (pense à Fermat)
reponse: 1
= 11 est premier et ne divise pas 2, donc 2^(11−1) ≡ 1.
? {arith} 3¹⁰⁰ mod 7 = ?
reponse: 4
= φ(7) = 6 ; 100 mod 6 = 4 ; 3⁴ = 81 ≡ 4.
```

## QCM du chapitre

```qcm
? {arith} Multiplier p × q est facile, mais retrouver p et q à partir de N est difficile. C'est :
+ une fonction à sens unique
- une permutation
- un générateur
- un LFSR
= La factorisation est difficile, principe de RSA.

? {arith} Inverse de 17 modulo 60 :
- 7
- 17
+ 53
- 43
= Euclide étendu : 1 = 2 × 60 − 7 × 17, donc 17⁻¹ ≡ −7 ≡ 53. Vérification : 17 × 53 = 901 = 15 × 60 + 1.

? {arith} Combien vaut φ(77) ?
- 76
+ 60
- 70
- 66
= 77 = 7 × 11 : φ = 6 × 10 = 60.

? {arith} Combien vaut φ(9) ?
- 8
+ 6
- 3
- 9
= 9 = 3² : φ = 9 − 3 = 6 (1, 2, 4, 5, 7, 8).

? {arith} Que vaut 7²²² mod 11 ?
- 1
- 7
+ 5
- 3
= Fermat : 7¹⁰ ≡ 1. 222 mod 10 = 2, donc 7²²² ≡ 49 ≡ 5.

? {arith} Que vaut 5¹⁰⁰ mod 13 ?
+ 1
- 5
- 12
- 8
= 5¹² ≡ 1 et 100 mod 12 = 4 : 5⁴ = 625 = 48 × 13 + 1.

? {arith} 4 a-t-il un inverse modulo 26 ?
- Oui, c'est 7
+ Non, car pgcd(4, 26) = 2
- Oui, c'est 13
- Oui, c'est 4
= Un nombre est inversible modulo n si et seulement s'il est premier avec n.

? {arith} Dans l'exponentiation rapide, a¹³ se calcule comme :
+ a⁸ · a⁴ · a
- a⁸ · a⁵
- a¹⁰ · a³
- (a⁶)² · a²
= 13 = 1101 en binaire = 8 + 4 + 1.

? {arith} Dans (ℤ/5ℤ)*, 2 est un générateur car ses puissances donnent :
+ 2, 4, 3, 1 : tous les éléments
- seulement 2 et 4
- 2, 4, 1 et pas 3
- 0, 1, 2, 3, 4
= 2¹ = 2, 2² = 4, 2³ = 8 ≡ 3, 2⁴ = 16 ≡ 1.

? {arith} Le théorème d'Euler permet de réduire l'exposant modulo :
- n
+ φ(n)
- n − 1, quel que soit n
- 2
= Si pgcd(a, n) = 1, a^φ(n) ≡ 1. n − 1 ne marche que si n est premier (Fermat).

? Que vaut 7⁻¹ modulo 40 ?
+ 23
- 17
- 33
- 6
= 7 × 23 = 161 = 4 × 40 + 1.

? Que vaut 23⁻¹ modulo 120 ?
- 37
- 73
+ 47
- 113
= 23 × 47 = 1081 = 9 × 120 + 1. Euclide : 120 = 5 × 23 + 5, 23 = 4 × 5 + 3, 5 = 3 + 2, 3 = 2 + 1.

? Que vaut φ(35) ?
- 34
- 35
+ 24
- 12
= 35 = 5 × 7, premiers entre eux : φ(35) = 4 × 6 = 24.

? Que vaut φ(27) ?
- 26
- 9
+ 18
- 24
= 27 = 3³ : φ = 27 − 9 = 18.

? Que vaut φ(100) ?
- 50
- 60
+ 40
- 99
= 100 = 2² × 5² : φ = (4 − 2)(25 − 5) = 2 × 20 = 40.

? Que vaut 2¹⁰⁰ mod 11 ?
- 2
- 10
+ 1
- 5
= φ(11) = 10 et 100 = 10 × 10 : 2¹⁰⁰ ≡ (2¹⁰)¹⁰ ≡ 1.

? Que vaut 3²⁰² mod 13 ?
- 9
- 1
+ 3
- 12
= 3³ = 27 ≡ 1 (mod 13) et 202 = 67 × 3 + 1, donc 3²⁰² ≡ 3¹ = 3. Réduire l'exposant modulo 12 (Fermat) marche aussi : 202 mod 12 = 10, et 3¹⁰ = (3³)³ × 3 ≡ 3.

? Dans Z₁₁*, 2 est-il un générateur ?
+ Oui : ses puissances donnent les 10 éléments
- Non : 2⁵ ≡ 1 mod 11
- Non : 11 n'a pas de générateur
- Oui, mais seulement si 11 divise 2
= 10 = 2 × 5 : 2⁵ = 32 ≡ 10 et 2² = 4, aucun ne vaut 1, donc 2 est un générateur.

? Combien d'éléments inversibles compte Z₂₆ ?
- 13
- 25
- 26
+ 12
= φ(26) = φ(2) × φ(13) = 12 : ce sont les 12 valeurs possibles de k₁ dans l'affine.

? Pour calculer 3⁻¹ mod 40, quelle ligne du tableau d'Euclide étendu termine le calcul ?
- 40·0 + 3·1 = 3
- 40·1 + 3·13 = 1
- 40·(−1) + 3·27 = 41
+ 40·1 + 3·(−13) = 1
= On garde la ligne de reste 1 : 3 × (−13) ≡ 1, puis −13 + 40 = 27.
```

## Pour viser 18+

```exercice Pour viser 18+
? {arith} Calcule l'inverse de 17 modulo 60 par Euclide étendu.
reponse: 53
indice: 60 = 3 × 17 + 9, puis 17 = 9 + 8, puis 9 = 8 + 1.
= On remonte : 1 = 9 − 8 = 2 × 9 − 17 = 2 × 60 − 7 × 17. Donc 17⁻¹ ≡ −7 ≡ **53**. Vérification : 17 × 53 = 901 = 15 × 60 + 1.
? {arith} Calcule 7²²² mod 11.
reponse: 5
indice: 11 est premier et ne divise pas 7 : Fermat donne 7¹⁰ ≡ 1.
= 222 = 22 × 10 + 2, donc 7²²² = (7¹⁰)²² × 7² ≡ 1 × 49 ≡ **5** (mod 11).
? {arith} Calcule φ(77).
reponse: 60
= 77 = 7 × 11 avec 7 et 11 premiers distincts : φ(77) = 6 × 10 = **60**. C'est exactement le calcul de φ(n) dans RSA.
```
