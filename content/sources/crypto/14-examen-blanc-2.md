---
id: examen-blanc-2
titre: Examen blanc n°2 · sujet complet, corrigé et barème
seance: Révision finale · décembre 2026
importance: 5
---

Un second examen blanc, plus exigeant que celui du chapitre Entraînement : chaque exercice contient une question où il faut **raisonner**, pas seulement appliquer une formule (une équation affine à deux solutions, une longueur de clé à justifier, un LFSR à reconstruire). Fais-le **en temps réel, 1 h 30, sans document et sur papier**, avec une calculatrice simple, puis corrige-toi avec le barème. Tous les résultats du corrigé ont été recalculés par programme.

> [!prof] Aucun sujet du Pr Farchane n'a encore été vu : la durée, l'absence de document et le barème sont **supposés**, d'après le contenu des TD 1 à 4. On recalibrera dès qu'une annale arrive.

## Avant de commencer

Ce chapitre suppose tout le module, et surtout les chapitres Arithmétique, LFSR, Modes et le TD 4.

```exercice Vérifie ton prérequis
? {arith} 4a ≡ 18 (mod 26) : combien cette équation a-t-elle de solutions a entre 0 et 25 ?
reponse: 2
indice: pgcd(4, 26) = 2, et 2 divise 18.
= pgcd(4, 26) = 2 divise 18, donc il y a **2** solutions. On divise tout par 2 : 2a ≡ 9 (mod 13), puis a ≡ 9 × 7 = 63 ≡ 11 (mod 13), donc a = 11 ou a = 24. Si tu ne savais pas faire, relis l'Idée 2 du chapitre Arithmétique : l'exercice 2 du sujet en dépend.
```

## Comment aborder ce chapitre

> [!astuce] **Commence par les points sûrs.** Exercices 4, 6 et 7 d'abord (calculs directs, 8 points en 35 minutes), puis 2, 3 et 5 (raisonnement, 9 points en 40 minutes), et le cours pour finir (3 points, 10 minutes). Garde 5 minutes pour relire les XOR et les réductions modulo.

> [!piege] Le piège n°1 de ce sujet est dans l'exercice 3 : l'équation 4a ≡ 18 (mod 26) a **deux** solutions, et une seule donne une clé valide. Celui qui divise par 4 sans réfléchir perd les 3 points.

À la fin, tu sais combien tu aurais eu aujourd'hui, et quels chapitres revoir avant le vrai examen.

## Idée 1 · Le sujet (1 h 30, sans document, 20 points)

1. **Cours (3 points).** a) Expliquez pourquoi un réseau de Feistel se déchiffre sans jamais inverser la fonction f. b) Donnez deux défauts du mode ECB. c) Diffie-Hellman protège-t-il contre un attaquant actif ? Justifiez en une phrase.
2. **Vigenère (3 points).** Dans un long chiffré de Vigenère, le trigramme QXR apparaît aux positions 7, 31 et 67. L'indice de coïncidence moyen des colonnes vaut 0,046 pour L = 4, 0,076 pour L = 6, 0,047 pour L = 8 et 0,077 pour L = 12. a) Quelles longueurs de clé la méthode de Kasiski autorise-t-elle ? b) Quelle longueur retenez-vous ? Justifiez. c) Avec la clé SECRET, déchiffrez JIPUISNSWJEESYDV.
3. **Affine (3 points).** Un texte français a été chiffré par c = (a·p + b) mod 26. Les deux lettres les plus fréquentes du chiffré sont Z puis H. a) Écrivez le système en supposant E → Z et A → H. b) Résolvez-le et justifiez le choix de a. c) Déchiffrez DFOZ.
4. **Playfair (2 points).** Clé CRYPTOGRAPHIE, convention du cours (W supprimé et remplacé par V). Chiffrez SECRET.
5. **LFSR (3 points).** Un LFSR de degré 3 chiffre par flot. On connaît le clair 101100 et le chiffré correspondant 100111. a) Retrouvez la suite chiffrante. b) Retrouvez les coefficients p₂, p₁, p₀. c) Donnez la période et les 4 bits suivants de la suite.
6. **Modes (2 points).** E(x) = (5x + 3) mod 16 sur des blocs de 4 bits. Chiffrez m₀ m₁ = 3, 3 en CBC avec IV = 6, puis déchiffrez pour vérifier.
7. **RSA (4 points).** p = 17, q = 23, e = 3. a) Calculez n et φ(n). b) Calculez d par l'algorithme d'Euclide étendu. c) Chiffrez m = 50. d) Bob publie la signature s = 123 d'un message m. Quel est ce message ?

## Idée 2 · Le barème

| Exercice | Points | Ce qui donne les points |
|---|---|---|
| 1. Cours | 3 | Feistel avec la formule Lᵢ₋₁ = Rᵢ ⊕ f(Lᵢ, kᵢ) : 1 ; deux défauts ECB : 1 ; DH et homme du milieu : 1 |
| 2. Vigenère | 3 | diviseurs de 12 : 1 ; choix de 6 justifié par l'IC : 1 ; déchiffrement : 1 |
| 3. Affine | 3 | système : 0,5 ; deux solutions et rejet de 24 : 1,5 ; déchiffrement : 1 |
| 4. Playfair | 2 | grille juste : 0,5 ; trois paires (une règle par paire) : 1,5 |
| 5. LFSR | 3 | z = m ⊕ c : 0,5 ; système résolu : 1,5 ; période et suite : 1 |
| 6. Modes | 2 | deux blocs chiffrés avec les XOR en binaire : 1,5 ; vérification : 0,5 |
| 7. RSA | 4 | n et φ : 0,5 ; d avec vérification : 1,5 ; chiffrement : 1 ; signature : 1 |

## Idée 3 · Le corrigé détaillé

```exercice Corrigé de l'examen blanc n°2
? {examen-blanc-2} Exercice 1 a) Pourquoi un réseau de Feistel se déchiffre-t-il sans inverser f ?
= On connaît (Lᵢ, Rᵢ). Comme Lᵢ = Rᵢ₋₁, on a Rᵢ₋₁. On peut donc **recalculer** f(Rᵢ₋₁, kᵢ), puis Lᵢ₋₁ = Rᵢ ⊕ f(Rᵢ₋₁, kᵢ), car X ⊕ f ⊕ f = X. On n'a calculé que f, jamais son inverse. Barème : la formule écrite et la phrase « X ⊕ f ⊕ f = X » donnent le point.
? {examen-blanc-2} Exercice 1 b) Deux défauts du mode ECB.
= 1) Deux blocs clairs identiques donnent deux blocs chiffrés identiques : la structure du message reste visible. 2) Un attaquant peut supprimer, répéter ou échanger des blocs sans que le destinataire le détecte. 0,5 point par défaut.
? {examen-blanc-2} Exercice 1 c) Diffie-Hellman protège-t-il contre un attaquant actif ?
= Non. Un attaquant au milieu remplace A et B par sa propre valeur g^e et partage une clé avec chacun ; il faut authentifier les valeurs échangées, par exemple en les signant.
? {examen-blanc-2} Exercice 2 a) Distances entre les apparitions de QXR et longueurs possibles.
reponse: 12
= Distances 31 − 7 = 24, 67 − 31 = 36, 67 − 7 = 60. pgcd(24, 36, 60) = **12**. La clé a une longueur qui divise 12 : 1, 2, 3, 4, 6 ou 12.
? {examen-blanc-2} Exercice 2 b) Quelle longueur retiens-tu ?
reponse: 6
= L = 4 et L = 8 donnent un IC proche de 0,045 (texte aléatoire) : elles sont fausses. L = 6 donne 0,076, proche du français (environ 0,078). L = 12 donne aussi un bon IC, mais c'est un multiple de 6 : chaque colonne de L = 12 est une demi-colonne de L = 6. On retient la **plus petite** longueur qui marche : **6**.
? {examen-blanc-2} Exercice 2 c) Déchiffre JIPUISNSWJEESYDV avec la clé SECRET.
= On retire la clé lettre par lettre : J − S = 9 − 18 = −9 ≡ 17 = R, I − E = 8 − 4 = 4 = E, P − C = 15 − 2 = 13 = N, U − R = 20 − 17 = 3 = D… Message : **RENDEZVOUSALAUBE**, « rendez-vous à l'aube ».
? {examen-blanc-2} Exercice 3 a) et b) Trouve la clé (a, b).
= E = 4 → Z = 25 et A = 0 → H = 7 donnent 4a + b ≡ 25 et b ≡ 7. Donc 4a ≡ 18 (mod 26). pgcd(4, 26) = 2 divise 18 : deux solutions. On divise par 2 : 2a ≡ 9 (mod 13), et 2⁻¹ ≡ 7 (mod 13), donc a ≡ 63 ≡ 11 (mod 13), soit **a = 11 ou a = 24**. Or a doit être inversible modulo 26 : pgcd(24, 26) = 2, donc 24 est rejeté. Clé : **(11, 7)**. Vérification : 11 × 4 + 7 = 51 = 26 + 25 → Z ✓.
? {examen-blanc-2} Exercice 3 c) Déchiffre DFOZ avec la clé (11, 7).
= 11⁻¹ mod 26 = 19 (11 × 19 = 209 = 8 × 26 + 1). p = 19 × (c − 7) mod 26. D = 3 : 19 × (−4) = −76 ≡ 2 = C. F = 5 : 19 × (−2) = −38 ≡ 14 = O. O = 14 : 19 × 7 = 133 ≡ 3 = D. Z = 25 : 19 × 18 = 342 ≡ 4 = E. Message : **CODE**.
? {examen-blanc-2} Exercice 4. Chiffre SECRET avec la clé CRYPTOGRAPHIE.
= Grille : CRYPT / OGAHI / EBDFJ / KLMNQ / SUVXZ. Paires SE CR ET. SE : même colonne, on descend (S revient en haut) → **CK**. CR : même ligne, on décale à droite → **RY**. ET : rectangle, chaque lettre prend la colonne de l'autre → **JC**. Chiffré : CK RY JC.
? {examen-blanc-2} Exercice 5 a) Quelle est la suite chiffrante ?
= z = m ⊕ c = 101100 ⊕ 100111 = **001011**, bit par bit.
? {examen-blanc-2} Exercice 5 b) Retrouve les coefficients (p₂, p₁, p₀).
= Bits s₀…s₅ = 0 0 1 0 1 1 et s(i+3) = p₂s(i+2) ⊕ p₁s(i+1) ⊕ p₀s(i). i = 0 : 0 = p₂ → **p₂ = 0**. i = 1 : 1 = p₂·0 ⊕ p₁·1 ⊕ p₀·0 → **p₁ = 1**. i = 2 : 1 = p₂·1 ⊕ p₁·0 ⊕ p₀·1 → **p₀ = 1**. Rétroaction s(i+3) = s(i+1) ⊕ s(i), polynôme x³ + x + 1.
? {examen-blanc-2} Exercice 5 c) Donne les 4 bits qui suivent 001011.
reponse: 1001
= s₆ = s₄ ⊕ s₃ = 1 ⊕ 0 = 1, s₇ = s₅ ⊕ s₄ = 1 ⊕ 1 = 0, s₈ = s₆ ⊕ s₅ = 1 ⊕ 1 = 0, s₉ = s₇ ⊕ s₆ = 0 ⊕ 1 = 1 : **1001**. x³ + x + 1 est primitif, la période vaut 2³ − 1 = 7 : la suite est 0010111 répétée.
? {examen-blanc-2} Exercice 6. Chiffre 3, 3 en CBC avec IV = 6 (donne c₀ puis c₁, séparés par une virgule).
= c₀ = E(3 ⊕ 6) = E(0011 ⊕ 0110 = 0101 = 5) = 28 mod 16 = **12**. c₁ = E(3 ⊕ 12) = E(0011 ⊕ 1100 = 1111 = 15) = 78 mod 16 = **14**. Vérification avec D(y) = 13(y − 3) mod 16 : D(12) = 117 mod 16 = 5 et 5 ⊕ 6 = 3 ✓ ; D(14) = 143 mod 16 = 15 et 15 ⊕ 12 = 3 ✓. Les deux blocs identiques donnent des chiffrés différents.
? {examen-blanc-2} Exercice 7 a) et b) Calcule d.
reponse: 235
= n = 17 × 23 = 391 et φ(n) = 16 × 22 = 352. Euclide : 352 = 3 × 117 + 1, donc 1 = 352 − 117 × 3 et d ≡ −117 ≡ **235** (mod 352). Vérification : 3 × 235 = 705 = 2 × 352 + 1 ✓.
? {examen-blanc-2} Exercice 7 c) Chiffre m = 50.
reponse: 271
= 50² = 2 500 = 6 × 391 + 154 → 154. 50³ ≡ 154 × 50 = 7 700 = 19 × 391 + 271 → c = **271**.
? {examen-blanc-2} Exercice 7 d) Quel message a pour signature s = 123 ?
reponse: 98
= On vérifie avec la clé **publique** : m = s³ mod 391. 123² = 15 129 = 38 × 391 + 271 → 271. 271 × 123 = 33 333 = 85 × 391 + 98 → m = **98**. Calculer 123²³⁵ serait une erreur : ce serait signer, pas vérifier.
```

## Ce qui tombe à l'examen

Ce sujet couvre les sept types d'exercices les plus probables, d'après le contenu des TD 1 à 4. Pour transformer ta note en plan de révision :

| Ta note sur l'exercice | Ce que ça veut dire | À revoir |
|---|---|---|
| Vigenère < 2 | Kasiski ou l'IC ne sont pas solides | Chapitre Vigenère, section « Niveau examen » |
| Affine < 2 | Équations modulo 26 fragiles | Chapitre Arithmétique, inverses et pgcd |
| LFSR < 2 | Système ou rétroaction mal compris | Chapitre LFSR, attaque à clair connu |
| Modes ou RSA < 3 sur 6 | Calculs mécaniques pas encore automatiques | Chapitre Calculs à la main |

> [!retenir] Un 14 au premier essai est un bon départ. Ce qui fait la différence à l'examen, c'est la **vérification** à la fin de chaque exercice : refais l'examen dans trois jours en t'imposant une ligne « vérification ✓ » par exercice.

## S'exercer

```exercice Variantes du sujet
? {examen-blanc-2} Variante de l'exercice 3 : E → R et A → F. Trouve a (b vaut 5).
reponse: 3
indice: 4a ≡ 12 (mod 26), puis divise par 2.
= 4a ≡ 17 − 5 = 12 (mod 26), donc 2a ≡ 6 (mod 13) et a ≡ 3 (mod 13) : a = 3 ou a = 16. 16 est pair, donc rejeté : **a = 3**.
? {examen-blanc-2} Variante : E → K et A → D. Pourquoi cette hypothèse est-elle impossible ?
= b = 3 et 4a ≡ 10 − 3 = 7 (mod 26). pgcd(4, 26) = 2 ne divise pas 7 : l'équation n'a **aucune** solution. On essaie alors une autre correspondance (par exemple la deuxième lettre la plus fréquente ↔ S ou I).
? {examen-blanc-2} Variante de l'exercice 7 : p = 11, q = 17, e = 3. Calcule d.
reponse: 107
= φ(n) = 10 × 16 = 160. 160 = 3 × 53 + 1, donc d ≡ −53 ≡ **107**. Vérification : 3 × 107 = 321 = 2 × 160 + 1 ✓.
```

## Flashcards

```cartes
{examen-blanc-2} ax ≡ c (mod 26) avec pgcd(a, 26) = 2 :: Deux solutions si 2 divise c, aucune sinon. On divise par 2 et on travaille modulo 13.
{examen-blanc-2} Choisir entre deux solutions pour la clé affine :: Garder celle qui est inversible modulo 26 (impaire et différente de 13).
{examen-blanc-2} Kasiski donne 12, l'IC est bon pour 6 et 12 :: On retient 6 : la plus petite longueur qui donne un IC proche de 0,078.
{examen-blanc-2} LFSR à clair connu :: z = m ⊕ c, puis m équations avec 2m bits pour trouver les coefficients.
{examen-blanc-2} Vérifier une signature RSA :: m = sᵉ mod n avec la clé publique. Jamais sᵈ.
{examen-blanc-2} CBC : vérifier un chiffrement :: mᵢ = D(cᵢ) ⊕ cᵢ₋₁, avec c₋₁ = IV.
```

## QCM du chapitre

```qcm
? Distances de Kasiski 24, 36 et 60 : la longueur de clé divise :
+ 12
- 6
- 24
- 120
= pgcd(24, 36, 60) = 12. La clé peut faire 1, 2, 3, 4, 6 ou 12 lettres.

? L'IC vaut 0,076 pour L = 6 et 0,077 pour L = 12. Quelle longueur retenir ?
+ 6, la plus petite qui marche
- 12, car son IC est le plus élevé
- 18, le multiple commun suivant
- 3, un des diviseurs de 6
= Une clé de 6 lettres donne aussi un bon IC pour 12, 18… On garde la plus petite.

? 4a ≡ 18 (mod 26) : quelles sont les solutions ?
- 11 seulement
- 24 seulement
+ 11 et 24
- 13 et 24
= pgcd(4, 26) = 2 divise 18 : deux solutions, 11 et 24 (11 + 13).

? Parmi a = 11 et a = 24, laquelle donne une clé affine valide ?
- 24
- Les 2 conviennent
+ 11
- Il faut connaître b
= pgcd(24, 26) = 2 : 24 n'est pas inversible modulo 26.

? Clair 101100, chiffré 100111 : la suite chiffrante vaut :
+ `001011`
- `110100`
- `001111`
- `101011`
= z = m ⊕ c bit par bit.

? Combien de bits de suite chiffrante faut-il pour retrouver un LFSR de degré 3 ?
- 3
- 7
- 8
+ 6
= 2m = 6 bits donnent 3 équations pour les 3 coefficients.

? CBC, E(x) = (5x + 3) mod 16, IV = 6, m₀ = 3 : c₀ vaut :
- 2
- 10
- 5
+ 12
= 3 ⊕ 6 = 0101 = 5, puis E(5) = 28 mod 16 = 12.

? p = 17, q = 23, e = 3 : d vaut :
- 117
- 131
- 261
+ 235
= 3 × 235 = 705 = 2 × 352 + 1. 117 vient d'Euclide, mais avec le mauvais signe.

? Pour vérifier une signature RSA s, on calcule :
- sᵈ mod n
+ sᵉ mod n
- sᵉ mod φ(n)
- s × e mod n
= La vérification utilise la clé publique e, modulo n.

? Playfair, clé CRYPTOGRAPHIE : la paire CR devient :
+ RY
- RC
- OG
- TY
= C et R sont sur la même ligne (CRYPT) : chaque lettre prend sa voisine de droite, R puis Y.
```

## Pour viser 18+

```exercice Pour viser 18+
? {examen-blanc-2} Les deux lettres les plus fréquentes d'un chiffré affine sont P et V. Avec E → P et A → V, trouve la clé a.
reponse: 5
indice: b = 21, puis 4a ≡ 15 − 21 = −6 ≡ 20 (mod 26).
= 4a ≡ 20 (mod 26) donne 2a ≡ 10 (mod 13), a ≡ 5 (mod 13) : a = 5 ou a = 18. 18 est pair, donc **a = 5**, et la clé est (5, 21).
? {examen-blanc-2} Un LFSR de degré 4 a produit 000100110101. Retrouve p₃ p₂ p₁ p₀ (écris les 4 bits).
indice: Écris s(i+4) = p₃s(i+3) ⊕ p₂s(i+2) ⊕ p₁s(i+1) ⊕ p₀s(i) pour i = 0 à 3.
= s₀…s₇ = 0 0 0 1 0 0 1 1. i = 0 : s₄ = 0 = p₃·1 → p₃ = 0. i = 1 : s₅ = 0 = p₃·0 ⊕ p₂·1 → p₂ = 0. i = 2 : s₆ = 1 = p₂·0 ⊕ p₁·1 ⊕ p₀·0 → p₁ = 1. i = 3 : s₇ = 1 = p₃·1 ⊕ p₂·0 ⊕ p₁·0 ⊕ p₀·1 = p₀ (car p₃ = 0) → p₀ = 1. Polynôme x⁴ + x + 1, celui du cours (période 15).
```
