---
id: calculs-asym
titre: Calculs à la main · RSA, Diffie-Hellman, ElGamal et GF(2⁴) au niveau examen
seance: Révision finale · décembre 2026
importance: 5
---

Le TD 4 t'a montré les formules sur de petits nombres. À l'examen, la difficulté n'est pas la formule : c'est de mener un calcul de 10 lignes **sans calculatrice puissante et sans erreur**, puis de le présenter pour que le correcteur voie chaque étape. Ce chapitre refait RSA, Diffie-Hellman, ElGamal et la multiplication dans GF(2⁴) avec des nombres de taille examen, en montrant exactement ce qu'il faut écrire sur la copie. Tous les résultats ont été recalculés par programme.

> [!attention] Le cours de cryptographie asymétrique (partie 2) n'a pas été fourni. Les formules suivent le TD 4 et le TD 3 du Pr Farchane ; les méthodes de calcul (tableau d'Euclide, carrés successifs, théorème chinois) sont **ajoutées par ToumaiLearn** pour aller plus vite et plus sûrement.

## Avant de commencer

Il faut savoir calculer un inverse modulaire et une puissance modulo n (chapitre Arithmétique), et connaître les formules du TD 4.

```exercice Vérifie ton prérequis
? {arith} Calcule l'inverse de 3 modulo 20.
reponse: 7
indice: Cherche x tel que 3x = 20k + 1.
= 3 × 7 = 21 = 20 + 1, donc 3⁻¹ ≡ **7** mod 20. Si tu as hésité, refais l'Idée 2 du chapitre Arithmétique avant de continuer.
```

## Comment aborder ce chapitre

> [!astuce] **Un calcul = un tableau.** Euclide étendu, carrés successifs, échange Diffie-Hellman : chaque calcul long tient dans un petit tableau. Le tableau évite les erreurs, et le correcteur y retrouve tes étapes même si le résultat final est faux.

> [!piege] L'erreur de presque tout le monde : réduire **modulo le mauvais nombre**. En RSA, d se calcule modulo φ(n), mais chiffrer et déchiffrer se font modulo n. En Diffie-Hellman et ElGamal, tout est modulo p. Écris le modulo à côté de **chaque** ligne.

À la fin, tu sais construire une paire de clés RSA et chiffrer avec des nombres à 4 chiffres, mener un Diffie-Hellman et montrer l'attaque de l'homme du milieu, chiffrer et déchiffrer en ElGamal et expliquer pourquoi k ne doit jamais resservir, et multiplier dans GF(2⁴).

## Idée 1 · RSA de bout en bout avec des nombres à 4 chiffres

Sujet type : « p = 61, q = 53, e = 17. Calculez n, φ(n) et d. Chiffrez m = 65. »

**n et φ(n).** n = 61 × 53 = **3233** et φ(n) = 60 × 52 = **3120**. Vérifie que pgcd(e, φ(n)) = 1 : 3120 = 17 × 183 + 9, puis 17 = 9 + 8, 9 = 8 + 1, donc le pgcd vaut 1 et e est valide.

**d par le tableau d'Euclide étendu.** Chaque ligne garde un reste r et un coefficient u tel que r ≡ u × e (mod φ(n)). On part de (φ(n), 0) et (e, 1), et chaque nouvelle ligne vaut « avant-dernière − q × dernière ».

| Reste r | Quotient q | Coefficient u |
|---|---|---|
| 3120 | | 0 |
| 17 | | 1 |
| 9 | 183 | -183 |
| 8 | 1 | 184 |
| 1 | 1 | -367 |

La ligne de reste 1 donne u = -367, donc d ≡ -367 + 3120 = **2753** (mod 3120). Vérification : 17 × 2753 = 46801 = 15 × 3120 + 1 ✓.

> [!retenir] Un coefficient négatif n'est pas une erreur : ajoute φ(n) une fois. Et écris toujours la vérification e × d = k × φ(n) + 1. Elle prend une ligne et prouve que ton d est juste.

**Chiffrer m = 65 par carrés successifs.** e = 17 = 16 + 1, en binaire 10001. On calcule les carrés de m modulo n :

| Puissance | Valeur mod 3233 |
|---|---|
| 65^1 | 65 |
| 65^2 | 992 |
| 65^4 | 1232 |
| 65^8 | 1547 |
| 65^16 | 789 |

Puis c = m¹⁶ × m¹ = 789 × 65 mod 3233 = **2790**. Seulement 4 carrés et 1 multiplication, au lieu de 16 multiplications.

```etapes Construire et utiliser RSA sur la copie
n et φ(n) :: n = pq, φ(n) = (p − 1)(q − 1). Vérifie pgcd(e, φ(n)) = 1.
Clé privée :: d = e⁻¹ mod φ(n) par le tableau d'Euclide, puis la ligne de vérification e × d = k × φ(n) + 1.
Chiffrer :: c = mᵉ mod n par carrés successifs, avec l'exposant écrit en binaire.
Déchiffrer :: m = cᵈ mod n. Avec p et q connus, passe par le théorème chinois (Idée 2).
Annoncer les clés :: publique (n, e), privée d. Ne mélange jamais les deux dans la conclusion.
```

## Idée 2 · Déchiffrer vite avec le théorème chinois (pour viser 18+)

Calculer 2790^2753 mod 3233 à la main est très long. Si tu connais p et q, tu peux travailler modulo p et modulo q séparément, avec des exposants beaucoup plus petits. C'est ce que font les vraies implémentations de RSA.

| Étape | Calcul | Résultat |
|---|---|---|
| Exposants réduits | d mod (p − 1) = 2753 mod 60 ; d mod (q − 1) = 2753 mod 52 | dp = 53, dq = 49 |
| Chiffré réduit | c mod p ; c mod q | 45 ; 34 |
| Deux petites puissances | mp = 45^53 mod 61 ; mq = 34^49 mod 53 | mp = 4, mq = 12 |
| Recoller (Garner) | h = q⁻¹ × (mp − mq) mod p, avec q⁻¹ mod p = 38 | h = 1 |
| Message | m = mq + h × q = 12 + 1 × 53 | **65** ✓ |

> [!astuce] Les exposants réduits viennent de Fermat : modulo un premier p, x^(p−1) ≡ 1, donc on peut retirer des multiples de p − 1 de l'exposant. C'est le même réflexe que « réduire l'exposant modulo φ(n) » du chapitre Arithmétique.

> [!prof] Si l'énoncé demande seulement de déchiffrer, la méthode directe suffit pour les points. Le théorème chinois est un gain de temps et une excellente réponse à « comment accélérer le déchiffrement RSA ? ». Signale-le comme une méthode complémentaire.

## Idée 3 · Diffie-Hellman et l'attaque de l'homme du milieu

p = 47, g = 5. Alice choisit a = 9, Bob choisit b = 14. A = 5^9 mod 47 = 40, B = 5^14 mod 47 = 27, et la clé commune vaut K = B^a = A^b = **34**.

Ève, entre les deux, choisit e = 3 et envoie E = 5^3 mod 47 = 31 à chacun, à la place de A et de B.

```html
<svg viewBox="0 0 520 190" style="width:100%;max-width:560px;display:block;margin:10px auto" role="img" aria-label="Homme du milieu : Ève intercepte A et B, renvoie E à chacun et partage une clé différente avec Alice et avec Bob.">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<text x="60" y="22" text-anchor="middle" font-weight="700">Alice</text>
<text x="260" y="22" text-anchor="middle" font-weight="700" fill="#D9824F">Ève</text>
<text x="460" y="22" text-anchor="middle" font-weight="700">Bob</text>
<line x1="60" y1="32" x2="60" y2="180" stroke="currentColor"/><line x1="260" y1="32" x2="260" y2="180" stroke="#D9824F"/><line x1="460" y1="32" x2="460" y2="180" stroke="currentColor"/>
<line x1="60" y1="55" x2="252" y2="55" stroke="currentColor" stroke-width="1.6"/><polygon points="258,55 247,50 247,60" fill="currentColor"/>
<text x="160" y="48" text-anchor="middle">A = 40</text>
<line x1="460" y1="85" x2="268" y2="85" stroke="currentColor" stroke-width="1.6"/><polygon points="262,85 273,80 273,90" fill="currentColor"/>
<text x="360" y="78" text-anchor="middle">B = 27</text>
<line x1="260" y1="115" x2="68" y2="115" stroke="#D9824F" stroke-width="1.6"/><polygon points="62,115 73,110 73,120" fill="#D9824F"/>
<line x1="260" y1="115" x2="452" y2="115" stroke="#D9824F" stroke-width="1.6"/><polygon points="458,115 447,110 447,120" fill="#D9824F"/>
<text x="160" y="108" text-anchor="middle" fill="#D9824F">E = 31</text><text x="360" y="108" text-anchor="middle" fill="#D9824F">E = 31</text>
<text x="66" y="160" font-weight="700">clé 33</text>
<text x="454" y="160" text-anchor="end" font-weight="700">clé 37</text>
<text x="260" y="160" text-anchor="middle" fill="#D9824F">33 et 37</text>
</g>
</svg>
```

Alice calcule E^a = 31^9 mod 47 = 33 et croit parler à Bob. Bob calcule E^b = 37. Ève connaît les deux clés (A^e = 33, B^e = 37) : elle déchiffre tout, lit, rechiffre et transmet. Ni Alice ni Bob ne voient de différence.

> [!retenir] Diffie-Hellman protège contre l'espion **passif** (logarithme discret), pas contre l'attaquant **actif**. La parade : authentifier A et B, par exemple en les signant. C'est la question de cours qui suit presque toujours le calcul.

## Idée 4 · ElGamal : déchiffrer, et pourquoi k ne doit jamais resservir

Clé de Bob : p = 47, g = 5, b = 6, donc B = 5^6 mod 47 = **21**. Alice chiffre m₁ = 12 avec k = 4 : r = 5^4 mod 47 = 14, B^k = 21^4 mod 47 = 42, c₁ = 12 × 42 mod 47 = **34**. Elle envoie (14, 34).

**Déchiffrement.** Bob calcule r^b = 14^6 mod 47 = 42, puis son inverse modulo 47 : 28 (car 42 × 28 = 1176 = 25 × 47 + 1). Enfin m = 34 × 28 mod 47 = **12** ✓.

**L'erreur fatale.** Alice chiffre ensuite m₂ = 30 avec **le même k** : c₂ = 38, avec le même r = 14. Ève voit deux fois le même r, donc elle sait que le masque est le même. Si elle connaît m₁ (un en-tête standard, par exemple), elle calcule c₂ × c₁⁻¹ mod 47 = 26, puis m₂ = m₁ × 26 mod 47 = **30**, sans jamais connaître b.

> [!piege] Un r identique dans deux chiffrés ElGamal trahit un k réutilisé. À l'examen, si on te demande « que se passe-t-il si Alice garde le même k ? », la réponse attendue est ce calcul : le rapport c₂/c₁ = m₂/m₁ ne dépend plus du masque.

## Idée 5 · Signer avec RSA et multiplier dans GF(2⁴)

**Signature.** Avec les clés de l'Idée 1, Bob signe m = 100 : s = 100^2753 mod 3233 = **1391**. N'importe qui vérifie avec la clé publique : 1391^17 mod 3233 = 100 ✓. Signer utilise la clé **privée** du signataire, vérifier sa clé **publique**.

**GF(2⁴), le calcul du TD 3.** Les éléments sont des polynômes de degré ≤ 3 à coefficients 0 ou 1, l'addition est un XOR, et on réduit avec x⁴ = x + 1. Multiplions a = x³ + x + 1 (1011) par b = x² + 1 (0101) :

| Étape | Calcul |
|---|---|
| Développer | (x³ + x + 1)(x² + 1) = x⁵ + x³ + x³ + x + x² + 1 = x⁵ + x² + x + 1 (les deux x³ s'annulent) |
| Réduire x⁵ | x⁵ = x · x⁴ = x(x + 1) = x² + x |
| Additionner | x² + x + x² + x + 1 = **1** |

Le produit vaut 1 : b est donc l'**inverse** de a dans GF(2⁴). Le programme confirme : produit 0001, inverse de 1011 = 0101.

> [!astuce] Dans GF(2ⁿ), 1 + 1 = 0 : chaque terme qui apparaît deux fois disparaît. Barre-les au fur et à mesure, et réduis les puissances de x ≥ 4 en commençant par la plus haute.

```python
# Vérifie tous les calculs du chapitre (RSA, CRT, Diffie-Hellman, ElGamal)
p, q, e, m = 61, 53, 17, 65
n, phi = p * q, (p - 1) * (q - 1)
d = pow(e, -1, phi)
c = pow(m, e, n)
print("n =", n, " phi =", phi, " d =", d, " c =", c, " retour =", pow(c, d, n))
P, g, a, b, ev = 47, 5, 9, 14, 3
A, B, E = pow(g, a, P), pow(g, b, P), pow(g, ev, P)
print("DH : A =", A, " B =", B, " K =", pow(B, a, P), " Ève-Alice =", pow(E, a, P), " Ève-Bob =", pow(E, b, P))
xb, k = 6, 4
Bp = pow(g, xb, P); r = pow(g, k, P)
c1 = 12 * pow(Bp, k, P) % P
print("ElGamal : B =", Bp, " r =", r, " c1 =", c1, " déchiffré =", c1 * pow(pow(r, xb, P), -1, P) % P)
```

```sortie
n = 3233  phi = 3120  d = 2753  c = 2790  retour = 65
DH : A = 40  B = 27  K = 34  Ève-Alice = 33  Ève-Bob = 37
ElGamal : B = 21  r = 14  c1 = 34  déchiffré = 12
```

## Ce qui tombe à l'examen

**Quasi sûr :** un exercice RSA complet (n, φ(n), d par Euclide, chiffrement, parfois signature) et un exercice Diffie-Hellman ou ElGamal. **Probable :** une question de cours sur l'homme du milieu ou sur la réutilisation de k. **Possible :** une multiplication dans GF(2⁴) si MiniAES est au programme de l'examen.

| Exercice | Ce que le correcteur veut voir | Erreur qui coûte cher |
|---|---|---|
| RSA, clé privée | Tableau d'Euclide + ligne e × d = k × φ(n) + 1 | d calculé modulo n |
| RSA, chiffrement | Exposant en binaire, tableau des carrés | Une multiplication oubliée |
| Diffie-Hellman | A, B, puis K calculé des deux côtés | Envoyer a au lieu de A |
| ElGamal | Le couple (r, c), puis r^b et son inverse | Diviser au lieu de multiplier par l'inverse |
| GF(2⁴) | Développement, termes barrés, réduction x⁴ = x + 1 | Additionner les coefficients au lieu de XOR |

> [!retenir] Termine chaque exercice par l'opération inverse (déchiffrer, vérifier la signature, calculer K des deux côtés). Si le résultat retombe, écris-le : « vérification ✓ ». Si non, tu sais qu'il faut chercher l'erreur avant de rendre.

## S'exercer

```exercice Calculs à la main
? {calculs-asym} RSA avec p = 11, q = 13 et e = 7. Calcule φ(n).
reponse: 120
indice: φ(n) = (p − 1)(q − 1).
= φ(n) = 10 × 12 = **120**, et n = 143.
? {calculs-asym} Même énoncé : calcule d.
reponse: 103
indice: Euclide : 120 = 7 × 17 + 1.
= 120 = 7 × 17 + 1, donc 1 = 120 − 17 × 7 et d ≡ −17 ≡ **103**. Vérification : 7 × 103 = 721 = 6 × 120 + 1.
? {calculs-asym} Même énoncé : chiffre m = 9.
reponse: 48
indice: 7 = 4 + 2 + 1 : calcule 9², 9⁴ modulo 143.
= 9² = 81 ; 9⁴ = 81² = 6 561 ≡ 126 (6 561 = 45 × 143 + 126). c = 9⁴ × 9² × 9 = 126 × 81 × 9 mod 143 : 126 × 81 = 10 206 ≡ 53, puis 53 × 9 = 477 ≡ **48**.
? {calculs-asym} Diffie-Hellman avec p = 47, g = 5, a = 9 et b = 14. Calcule A.
reponse: 40
indice: 5² = 25, 5⁴ = 625 mod 47, 5⁸, puis 5⁹ = 5⁸ × 5.
= 5² = 25 ; 5⁴ = 625 = 13 × 47 + 14 → 14 ; 5⁸ = 196 = 4 × 47 + 8 → 8 ; 5⁹ = 8 × 5 = 40. Donc A = **40**.
? {calculs-asym} ElGamal avec p = 47, g = 5, b = 6. Que vaut la clé publique B ?
reponse: 21
indice: 5⁶ = 5⁴ × 5².
= 5⁴ ≡ 14 et 5² = 25 : 14 × 25 = 350 = 7 × 47 + 21. B = **21**.
? {calculs-asym} Bob reçoit (r, c) = (16, 13) avec p = 47 et b = 6. Il calcule r^b = 16⁶ mod 47 = 2. Quel est l'inverse de 2 modulo 47 ?
reponse: 24
= 2 × 24 = 48 = 47 + 1, donc l'inverse vaut **24**. Le message est alors 13 × 24 mod 47.
? {calculs-asym} Dans GF(2⁴) avec x⁴ = x + 1, que vaut x⁴ · x (écrit en binaire sur 4 bits) ?
= x⁵ = x · x⁴ = x(x + 1) = x² + x, soit **0110**.
```

## Flashcards

```cartes
{calculs-asym} Tableau d'Euclide pour e⁻¹ mod φ(n) :: Lignes (reste, coefficient) ; départ (φ(n), 0) et (e, 1) ; nouvelle ligne = avant-dernière − q × dernière ; s'arrêter au reste 1.
{calculs-asym} Vérifier une clé privée RSA :: Écrire e × d = k × φ(n) + 1. Une ligne, et elle prouve le résultat.
{calculs-asym} Carrés successifs :: Écrire l'exposant en binaire, calculer m, m², m⁴, m⁸… mod n, multiplier ceux qui correspondent aux bits à 1.
{calculs-asym} RSA par le théorème chinois :: dp = d mod (p − 1), dq = d mod (q − 1) ; mp = c^dp mod p, mq = c^dq mod q ; m = mq + q × (q⁻¹(mp − mq) mod p).
{calculs-asym} Homme du milieu sur Diffie-Hellman :: Ève remplace A et B par E = g^e : elle partage une clé avec Alice et une autre avec Bob. Parade : authentifier A et B.
{calculs-asym} ElGamal avec le même k deux fois :: Même r, même masque : c₂ × c₁⁻¹ = m₂ × m₁⁻¹, donc m₁ connu révèle m₂.
{calculs-asym} Multiplier dans GF(2⁴) :: Développer, barrer les termes en double (1 + 1 = 0), réduire avec x⁴ = x + 1 en partant de la plus haute puissance.
{calculs-asym} p = 61, q = 53, e = 17 :: n = 3233, φ = 3120, d = 2753 ; m = 65 donne c = 2790.
```

## QCM du chapitre

```qcm
? p = 61, q = 53. Que vaut φ(n) ?
- 3233
- 3232
- 3114
+ 3120
= φ(n) = (p − 1)(q − 1) = 60 × 52 = 3120. 3233 est n.

? Avec φ(n) = 3120 et e = 17, d vaut :
+ 2753
- 367
- 1103
- 3103
= 17 × 2753 = 46 801 = 15 × 3120 + 1.

? e = 17 s'écrit en binaire :
+ 10001
- 10011
- 11001
- 10101
= 17 = 16 + 1 : on n'utilise que m¹⁶ et m¹.

? Avec n = 3233 et e = 17, combien de multiplications modulaires demande la méthode des carrés successifs ?
- 17 (une par unité d'exposant)
- 16 (une de moins que e)
- 8 (la moitié de e)
+ 5 (4 carrés et 1 produit)
= m², m⁴, m⁸, m¹⁶ (4 carrés), puis m¹⁶ × m (1 produit).

? En RSA avec le théorème chinois, p = 61 et d = 2753, l'exposant utilisé modulo p est :
+ 53
- 2753
- 2753 % 61 = 8
- 60
= Fermat : modulo p, on réduit l'exposant modulo p − 1 = 60. 2753 = 45 × 60 + 53.

? Diffie-Hellman, p = 47, g = 5, a = 9, b = 14 : que vaut la clé commune ?
- 40
- 37
- 12
+ 34
= A = 40, B = 5¹⁴ mod 47 ; K = B⁹ = A¹⁴ mod 47.

? Que permet l'attaque de l'homme du milieu sur Diffie-Hellman ?
+ Partager une clé avec chacun et lire leurs messages
- Retrouver a à partir de A en calculant un logarithme
- Calculer g^(ab) à partir de A et de B seuls
- Factoriser p pour casser l'échange
= Ève ne résout aucun problème difficile : elle s'intercale et remplace A et B par sa propre valeur.

? Quelle parade empêche l'homme du milieu ?
- Prendre un p plus grand
- Garder g secret entre Alice et Bob
- Refaire l'échange deux fois de suite
+ Authentifier A et B, par exemple en les signant
= La taille de p protège du logarithme discret, pas d'un attaquant actif.

? ElGamal, p = 47 : Bob trouve r^b = 2. Il doit multiplier c par :
- 2
- 23
+ 24
- 45
= L'inverse de 2 modulo 47 : 2 × 24 = 48 ≡ 1.

? Deux chiffrés ElGamal ont le même r. Que peut faire l'attaquant qui connaît m₁ ?
- Retrouver la clé privée b directement
- Rien, sans b le masque reste secret
+ Retrouver m₂ grâce à c₂ × c₁⁻¹
- Retrouver k, mais pas m₂
= Même k, même masque : c₂/c₁ = m₂/m₁ mod p.

? Bob signe en RSA. Avec quelle clé Alice vérifie-t-elle la signature ?
+ La clé publique de Bob
- La clé privée de Bob
- Sa propre clé publique
- Sa propre clé privée
= s = mᵈ (privée de Bob), vérification sᵉ mod n (publique de Bob).

? Dans GF(2⁴) avec x⁴ = x + 1, (x³ + x + 1)(x² + 1) vaut :
- x⁵ + x² + x + 1
+ 1
- x² + x
- x³ + 1
= x⁵ + x² + x + 1, puis x⁵ = x² + x : tout s'annule sauf 1.

? Dans GF(2ⁿ), x² + x² vaut :
- 2x²
+ 0
- x⁴
- x²
= Les coefficients sont dans {0, 1} avec 1 + 1 = 0 : l'addition est un XOR.

? Un coefficient u = −367 sort du tableau d'Euclide pour 17⁻¹ mod 3120. Que fais-tu ?
+ On ajoute 3120 : d = 2753
- On prend la valeur absolue : d = 367
- On recommence avec e = 18
- On retire 3120 : d = −3487
= Un inverse se donne entre 0 et φ(n) − 1 : −367 + 3120 = 2753.
```

## Pour viser 18+

```exercice Pour viser 18+
? {calculs-asym} RSA avec p = 61, q = 53, d = 2753. Déchiffre c = 2790 par le théorème chinois : que vaut mp = (c mod 61)^(d mod 60) mod 61 ?
reponse: 4
indice: c mod 61 = 45, d mod 60 = 53.
= 2790 = 45 × 61 + 45, donc c mod 61 = 45 ; 45⁵³ mod 61 = **4**. Avec mq = 12 et q⁻¹ mod p = 38, h = 38 × (4 − 12) mod 61 = −304 mod 61 = 1, et m = 12 + 1 × 53 = 65.
? {calculs-asym} Ève attaque Diffie-Hellman (p = 47, g = 5) avec e = 3. Alice a choisi a = 9. Quelle clé Alice partage-t-elle sans le savoir avec Ève ?
reponse: 33
indice: E = 5³ mod 47, puis E⁹ mod 47.
= E = 125 mod 47 = 31. La clé d'Alice vaut 31⁹ mod 47, et Ève trouve la même en calculant A³ = 40³ mod 47.
? {calculs-asym} ElGamal avec la clé de l'Idée 4 (p = 47) : Alice envoie (14, 41) pour m₁ = 20, puis (14, 23) avec le même k. Retrouve le second message m₂.
reponse: 33
indice: m₂ = m₁ × c₂ × c₁⁻¹ mod 47.
= Le même r = 14 trahit le même k. 41⁻¹ mod 47 = 39 (41 × 39 = 1 599 = 34 × 47 + 1). m₂ = 20 × 23 × 39 mod 47 = **33**, sans jamais connaître b.
? {calculs-asym} Dans GF(2⁴) avec x⁴ = x + 1, calcule x³ · x³ et donne le résultat en binaire sur 4 bits.
reponse: 1100
= x⁶ = x² · x⁴ = x²(x + 1) = x³ + x², soit **1100**.
```
