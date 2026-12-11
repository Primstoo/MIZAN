---
id: entrainement
titre: Bilan : failles, quiz, examen blanc
seance: Outils interactifs
importance: 3
---

## Comment aborder ce chapitre

> [!astuce] **Mets-toi en conditions d'examen.** Chronomètre, pas de notes, pas de retour au cours. L'objectif est de repérer ce qui te coûte des points, pas de tout réussir.

> [!piege] Refaire uniquement ce que tu sais déjà faire. Commence par tes chapitres les plus faibles.

## L'entraînement

## Mes failles

Les notions où tu perds des points, d'après tes réponses.

```integre crypto-farchane-outils.html#failles
cible: [data-tab="failles"]
```

## Quiz bilan

Toutes les notions mélangées.

```integre crypto-farchane-outils.html#quiz
cible: [data-tab="quiz"]
```

## Examen blanc

Un sujet complet en temps limité.

```integre crypto-farchane-outils.html#blanc
cible: [data-tab="blanc"]
```

## Carnet d'erreurs

Tes erreurs passées, pour les retravailler.

```integre crypto-farchane-outils.html#carnet
cible: [data-tab="carnet"]
```

## Fiche de survie

L'essentiel du module sur une page. Relis-la la veille et le matin de l'examen.

| Notion | À savoir par cœur | Le piège |
|---|---|---|
| Objectifs | confidentialité, intégrité, authentification, non-répudiation | le symétrique n'assure pas la non-répudiation |
| César | c = (p + k) mod 26, 26 clés | revenir dans 0..25 |
| Affine | c = (k₁p + k₂) mod 26, pgcd(k₁, 26) = 1, 312 clés ; p = k₁⁻¹(c − k₂) | on ne divise jamais, on multiplie par l'inverse |
| Inverses mod 26 | (3, 9) (5, 21) (7, 15) (11, 19) (17, 23) (25, 25) | 13 et les pairs n'ont pas d'inverse |
| Vigenère | une colonne = un César ; clé inverse 26 − k | les espaces ne consomment pas la clé (TP 1) |
| Cryptanalyse | IC français ≈ 0,07-0,08, aléatoire ≈ 0,038 ; Friedman, Kasiski | Vigenère : d'abord la longueur de clé |
| Playfair | ligne → droite, colonne → dessous, rectangle → colonne de l'autre | au déchiffrement, le rectangle ne change pas |
| Transposition | numéroter la clé, lire les colonnes par numéro ; n! clés | à lettres égales, celle de gauche d'abord |
| Arithmétique | Euclide étendu, φ(pq) = (p − 1)(q − 1), réduire l'exposant mod φ(n) | toujours vérifier a × a⁻¹ ≡ 1 |
| LFSR | période ≤ 2ᵐ − 1, s₀ sort en premier, c = m ⊕ z | 2m bits suffisent pour le casser |
| Modes | ECB, CBC utilisent D ; CFB, OFB, CTR n'utilisent que E | ECB laisse voir les motifs |
| DES | bloc 64, clé 56 utiles, 16 rondes, S-box 6 → 4 bits | ligne = bits extrêmes, colonne = bits du milieu |
| GF(2⁴) | x⁴ = x + 1, addition = XOR | réduire avant d'écrire le résultat |
| DH, ElGamal, RSA | K = gᵃᵇ ; c = m·Bᵏ ; d = e⁻¹ mod φ(n) | chiffrer avec la clé publique, signer avec la privée |

## Examen blanc rédigé (1 h 30, sans document)

> [!prof] Aucun sujet du Pr Farchane n'a encore été vu : la durée, l'absence de document et le barème sont **supposés**, d'après la forme habituelle des examens de S5 et le contenu des TD. On recalibrera dès qu'une annale arrive.

**Sujet.** Fais tout sur papier, chronomètre lancé, puis corrige-toi avec les exercices ci-dessous.

1. **Cours (4 points).** a) Citez les quatre objectifs de la cryptographie, avec un exemple d'attaque pour chacun. b) Le chiffrement symétrique assure-t-il la non-répudiation ? Justifiez.
2. **Chiffre affine (4 points).** Clé (7, 3). a) Justifiez que la clé est valide. b) Chiffrez OUI. c) Calculez 7⁻¹ mod 26 et déchiffrez votre résultat.
3. **Vigenère (3 points).** Chiffrez EXAMEN avec la clé FSABM.
4. **LFSR (3 points).** Polynôme x³ + x² + 1, germe (s₂, s₁, s₀) = (0, 0, 1), s₀ sort en premier. a) Donnez les 7 premiers bits et la période. b) Chiffrez m = 1010101.
5. **Modes (2 points).** Écrivez le déchiffrement de CBC et expliquez pourquoi ECB est déconseillé.
6. **RSA (4 points).** p = 5, q = 11, e = 3. Calculez n, φ(n), d, puis chiffrez m = 7.

| Exercice | Points | Ce qui donne les points |
|---|---|---|
| 1. Cours | 4 | 4 × (définition + exemple) = 3 pts ; non-répudiation justifiée = 1 pt |
| 2. Affine | 4 | validité 0,5 ; chiffrement 1,5 ; inverse justifié 1 ; déchiffrement 1 |
| 3. Vigenère | 3 | clé bien alignée 1 ; 6 lettres justes 2 |
| 4. LFSR | 3 | règle de rétroaction 0,5 ; suite 1,5 ; période 0,5 ; XOR 0,5 |
| 5. Modes | 2 | formule 1 ; explication 1 |
| 6. RSA | 4 | n et φ 1 ; d par Euclide et vérifié 2 ; chiffrement 1 |

```exercice Corrigé de l'examen blanc
? {bases} Exercice 1 b) Le chiffrement symétrique assure-t-il la non-répudiation ?
= Non. Alice et Bob possèdent la même clé : n'importe lequel des deux a pu produire le message. Seule une signature avec une **clé privée** que personne d'autre ne détient prouve l'auteur. Barème : « non » seul = 0 ; « non » + la raison = 1 point.
? {cesar} Exercice 2 b) Clé (7, 3) : chiffre OUI.
reponse: XNH
indice: pgcd(7, 26) = 1, la clé est valide. Puis c = (7p + 3) mod 26.
= O = 14 → 7 × 14 + 3 = 101 = 3 × 26 + 23 → **X** ; U = 20 → 143 = 5 × 26 + 13 → **N** ; I = 8 → 59 = 2 × 26 + 7 → **H**. Chiffré : **XNH**.
? {cesar} Exercice 2 c) Calcule 7⁻¹ mod 26.
reponse: 15
= 7 × 15 = 105 = 4 × 26 + 1, donc 7⁻¹ = **15**. Déchiffrement : X = 23 → 15 × (23 − 3) = 300 = 11 × 26 + 14 → O. On retrouve OUI.
? {vig} Exercice 3 : chiffre EXAMEN avec la clé FSABM.
reponse: JPANQS
= Clé alignée : FSABMF. E+F = J, X(23)+S(18) = 41 ≡ 15 = P, A+A = A, M+B = N, E+M = Q, N(13)+F(5) = 18 = S. **JPANQS**.
? {lfsr} Exercice 4 b) Suite chiffrante 1001110 (calculée en a, période 7). Chiffre m = 1010101.
reponse: 0011011
= a) Nouveau bit = s₂ ⊕ s₀ ; suite 1001110, puis l'état 001 revient : période 7 = 2³ − 1. b) 1010101 ⊕ 1001110 = **0011011**.
? {modes} Exercice 5 : déchiffrement CBC et défaut d'ECB.
= mᵢ = D(cᵢ) ⊕ cᵢ₋₁, avec c₋₁ = IV. ECB chiffre chaque bloc seul : deux blocs clairs identiques donnent deux blocs chiffrés identiques, donc la structure du message (ou d'une image) reste visible.
? {td4} Exercice 6 : calcule la clé privée d (p = 5, q = 11, e = 3).
reponse: 27
= n = 55, φ(n) = 40, pgcd(3, 40) = 1. 40 = 13 × 3 + 1, donc d ≡ −13 ≡ **27** ; vérification 3 × 27 = 81 = 2 × 40 + 1.
? {td4} Exercice 6 : chiffre m = 7 avec (n, e) = (55, 3).
reponse: 13
= 7³ = 343 = 6 × 55 + 13 → c = **13**. Contrôle : 13²⁷ mod 55 = 7.
```
