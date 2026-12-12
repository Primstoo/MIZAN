---
id: modes
titre: Modes de chiffrement
seance: Partie 1
importance: 3
---

## Avant de commencer

Le **XOR bit à bit**, et l'idée qu'un chiffrement par blocs transforme un bloc de taille fixe à l'aide d'une clé.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut 1011 XOR 0110 ?</summary><p>1101. On compare bit par bit : différents donne 1, identiques donne 0.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Le chiffrement d'un bloc est une boîte noire.** Un mode ne dit pas comment chiffrer un bloc : il dit seulement comment **enchaîner** les blocs. Dessine chaque mode avec des boîtes et des flèches.

> [!piege] Croire que le mode ECB suffit. Deux blocs clairs identiques y donnent deux blocs chiffrés identiques : les motifs du message restent visibles.

À la fin, tu sais dessiner ECB et CBC, chiffrer un petit exemple et comparer les modes entre eux.

## Le cours

```html
<figure class="cfig"><svg viewBox="0 0 640 185" role="img" aria-label="ECB et CBC" style="width:100%;min-width:480px;color:var(--ink)" font-family="var(--body),system-ui,sans-serif" font-size="12"><defs><marker id="cfA5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker></defs><text x="20" y="20" font-weight="700">ECB</text><rect x="60" y="30" width="70" height="30" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="95" y="49" text-anchor="middle" font-weight="700">P1</text><line x1="95" y1="60" x2="95" y2="80" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="60" y="80" width="70" height="30" rx="6" fill="rgba(31,95,191,.13)" stroke="currentColor"/><text x="95" y="99" text-anchor="middle" font-weight="700">E_K</text><line x1="95" y1="110" x2="95" y2="128" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="60" y="128" width="70" height="28" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="95" y="146" text-anchor="middle" font-weight="700">C1</text><rect x="150" y="30" width="70" height="30" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="185" y="49" text-anchor="middle" font-weight="700">P2</text><line x1="185" y1="60" x2="185" y2="80" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="150" y="80" width="70" height="30" rx="6" fill="rgba(31,95,191,.13)" stroke="currentColor"/><text x="185" y="99" text-anchor="middle" font-weight="700">E_K</text><line x1="185" y1="110" x2="185" y2="128" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="150" y="128" width="70" height="28" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="185" y="146" text-anchor="middle" font-weight="700">C2</text><rect x="240" y="30" width="70" height="30" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="275" y="49" text-anchor="middle" font-weight="700">P3</text><line x1="275" y1="60" x2="275" y2="80" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="240" y="80" width="70" height="30" rx="6" fill="rgba(31,95,191,.13)" stroke="currentColor"/><text x="275" y="99" text-anchor="middle" font-weight="700">E_K</text><line x1="275" y1="110" x2="275" y2="128" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="240" y="128" width="70" height="28" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="275" y="146" text-anchor="middle" font-weight="700">C3</text><text x="60" y="176" font-size="11">Blocs identiques → chiffrés identiques.</text><text x="360" y="20" font-weight="700">CBC</text><rect x="400" y="30" width="60" height="30" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="430" y="49" text-anchor="middle" font-weight="700">P1</text><line x1="430" y1="60" x2="430" y2="72" stroke="currentColor"  marker-end="url(#cfA5)"/><circle cx="430" cy="80" r="8" fill="var(--panel)" stroke="currentColor"/><text x="430" y="84" text-anchor="middle">⊕</text><line x1="430" y1="88" x2="430" y2="98" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="400" y="98" width="60" height="26" rx="6" fill="rgba(31,95,191,.13)" stroke="currentColor"/><text x="430" y="115" text-anchor="middle" font-weight="700">E_K</text><line x1="430" y1="124" x2="430" y2="134" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="400" y="134" width="60" height="26" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="430" y="151" text-anchor="middle" font-weight="700">C1</text><path d="M460 147 L470 147 L470 80 L502 80" fill="none" stroke="var(--acc)"/><rect x="480" y="30" width="60" height="30" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="510" y="49" text-anchor="middle" font-weight="700">P2</text><line x1="510" y1="60" x2="510" y2="72" stroke="currentColor"  marker-end="url(#cfA5)"/><circle cx="510" cy="80" r="8" fill="var(--panel)" stroke="currentColor"/><text x="510" y="84" text-anchor="middle">⊕</text><line x1="510" y1="88" x2="510" y2="98" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="480" y="98" width="60" height="26" rx="6" fill="rgba(31,95,191,.13)" stroke="currentColor"/><text x="510" y="115" text-anchor="middle" font-weight="700">E_K</text><line x1="510" y1="124" x2="510" y2="134" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="480" y="134" width="60" height="26" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="510" y="151" text-anchor="middle" font-weight="700">C2</text><path d="M540 147 L550 147 L550 80 L582 80" fill="none" stroke="var(--acc)"/><rect x="560" y="30" width="60" height="30" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="590" y="49" text-anchor="middle" font-weight="700">P3</text><line x1="590" y1="60" x2="590" y2="72" stroke="currentColor"  marker-end="url(#cfA5)"/><circle cx="590" cy="80" r="8" fill="var(--panel)" stroke="currentColor"/><text x="590" y="84" text-anchor="middle">⊕</text><line x1="590" y1="88" x2="590" y2="98" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="560" y="98" width="60" height="26" rx="6" fill="rgba(31,95,191,.13)" stroke="currentColor"/><text x="590" y="115" text-anchor="middle" font-weight="700">E_K</text><line x1="590" y1="124" x2="590" y2="134" stroke="currentColor"  marker-end="url(#cfA5)"/><rect x="560" y="134" width="60" height="26" rx="6" fill="var(--panel)" stroke="currentColor"/><text x="590" y="151" text-anchor="middle" font-weight="700">C3</text><text x="372" y="84" font-size="11">IV</text><line x1="388" y1="80" x2="422" y2="80" stroke="var(--acc)"/><text x="360" y="176" font-size="11">Chaque bloc dépend du chiffré précédent.</text></svg></figure>
<h3>Pourquoi des « modes »</h3>
<p>Un chiffrement par blocs (DES, AES) sait chiffrer <b>un</b> bloc de taille fixe : E_k(bloc). Un vrai message contient beaucoup de blocs. Le <b>mode opératoire</b> dit comment les enchaîner. Notations : mᵢ = bloc clair n°i, cᵢ = bloc chiffré, E_k = chiffrer avec la clé k, D_k = déchiffrer, ⊕ = XOR, IV = valeur initiale.</p>
<h3>1. ECB (Electronic Code Book)</h3>
<p>Chaque bloc est chiffré seul : <span class="f">cᵢ = E_k(mᵢ)</span>, <span class="f">mᵢ = D_k(cᵢ)</span>.<br><b>Défaut</b> : deux blocs clairs identiques donnent deux chiffrés identiques, donc la structure du message reste visible. Un attaquant peut aussi échanger ou remplacer des blocs sans être détecté. Le prof le dit : <b>jamais utilisé en pratique</b>.</p>
<h3>2. CBC (Cipher Block Chaining)</h3>
<p>Avant de chiffrer un bloc, on le XOR avec le chiffré précédent. Pour le premier bloc, on utilise l'IV.<br><span class="f">c₀ = E_k(m₀ ⊕ IV)</span>, <span class="f">cᵢ = E_k(mᵢ ⊕ cᵢ₋₁)</span><br>Déchiffrement : <span class="f">m₀ = IV ⊕ D_k(c₀)</span>, <span class="f">mᵢ = cᵢ₋₁ ⊕ D_k(cᵢ)</span>.<br>On transmet IV c₀ c₁ … cₙ. Chaque chiffré dépend de tous les blocs précédents, donc des blocs identiques ne donnent plus le même résultat. L'IV peut être aléatoire et envoyé en clair, aléatoire et envoyé en secret, fixé dans le système, ou intégré à la clé.</p>
<h3>3. CFB (Cipher FeedBack)</h3>
<p>On chiffre le chiffré précédent, puis on XOR avec le clair :<br><span class="f">c₀ = m₀ ⊕ E_k(IV)</span>, <span class="f">cᵢ = mᵢ ⊕ E_k(cᵢ₋₁)</span><br>Déchiffrement : <span class="f">mᵢ = cᵢ ⊕ E_k(cᵢ₋₁)</span>. On utilise <b>E_k</b> aussi pour déchiffrer, donc pas besoin de D_k. Moins sûr que CBC, utilisé pour les chiffrages réseau.</p>
<h3>4. OFB (Output FeedBack)</h3>
<p>On fabrique un masque en chiffrant l'IV en boucle, indépendamment du message, puis on XOR (c'est un chiffrement par flot) :<br><span class="f">z₀ = E_k(IV)</span>, <span class="f">zᵢ = E_k(zᵢ₋₁)</span>, <span class="f">cᵢ = mᵢ ⊕ zᵢ</span>, <span class="f">mᵢ = cᵢ ⊕ zᵢ</span>.<br>Chiffrement et déchiffrement sont identiques. Utilisé pour les satellites. Sécurité équivalente à CFB.</p>
<h3>5. CTR (CounTeR)</h3>
<p>On chiffre un compteur T+1+i :<br><span class="f">cᵢ = mᵢ ⊕ E_k(T + 1 + i)</span>, <span class="f">mᵢ = cᵢ ⊕ E_k(T + 1 + i)</span>.<br>Chaque bloc est indépendant des autres, donc le mode est <b>parallélisable</b> (on peut chiffrer tous les blocs en même temps). Un même bloc n'est jamais chiffré pareil deux fois. Sécurité équivalente à CFB.</p>
<div class="tip"><b>Moyen mnémotechnique :</b> si la formule contient « mᵢ ⊕ E_k(…) » (CFB, OFB, CTR), le déchiffrement utilise aussi E_k. Seuls ECB et CBC utilisent D_k.</div>
<p><b>Exemple guidé avec le chiffre jouet de la machine</b>, E(x) = (5x + 3) mod 16, IV = 9, m₀ = 7.<br>ECB : E(7) = 38 mod 16 = 6.<br>CBC : 7 ⊕ 9 en binaire : 0111 ⊕ 1001 = 1110 = 14, puis E(14) = 73 mod 16 = <b>9</b>.</p>
<h3>Le chiffre de Hill (utilisé dans le TD2)</h3>
<p>Le TD2 applique les modes opératoires au <b>chiffre de Hill</b>, un chiffrement par blocs de 2 lettres. On numérote A=0…Z=25 et on multiplie le bloc (ligne) par une matrice clé A, modulo 26.</p>
<p>Avec <span class="f">A = (2 1 / 1 1)</span> : <span class="f">E(x₁, x₂) = (2x₁ + x₂, x₁ + x₂) mod 26</span>.<br>Exemple : BA = (1, 0) → (2·1 + 0, 1 + 0) = (2, 1) = <b>CB</b>.</p>
<p><b>Déchiffrer</b> : on multiplie par la matrice inverse. Ici det(A) = 2·1 − 1·1 = 1, donc <span class="f">A⁻¹ = (1 −1 / −1 2)</span> et <span class="f">D(y₁, y₂) = (y₁ − y₂, −y₁ + 2y₂) mod 26</span>. Exemple : CB = (2, 1) → (1, 0) = BA ✓.</p>
<p><b>Le XOR sur des lettres</b> : dans le TD, « LETTRE ⊕ LETTRE » se calcule sur les numéros écrits en binaire. Exemple : X ⊕ B = 23 ⊕ 1 = 10111 ⊕ 00001 = 10110 = 22 = W.</p>
<div class="trap"><b>Piège repéré dans le TD2 (mode CFB) :</b> un XOR de deux numéros peut dépasser 25 (ex. 15 ⊕ 19 = 28). Le corrigé de classe écrit 28 mod 26 = 2 (C), mais alors le déchiffrement ne redonne plus le message (on retrouve AN au lieu de AT). Signale-le sur ta copie et demande au prof quelle convention il veut ; en ECB, CBC et OFB, les valeurs de ce TD restent sous 26 et tout se déchiffre correctement.</div>
```

## Niveau examen · les cinq modes sur le même message

Sujet type : « Le chiffrement par blocs de 4 bits est E(x) = (5x + 3) mod 16. Chiffre le message m₀ m₁ m₂ = 7, 7, 2 avec IV = 4 dans les modes ECB, CBC, CFB, OFB et CTR (compteur T = 4). Déchiffre le résultat CBC. » On fait exprès de répéter le bloc 7 : c'est là qu'on voit la faiblesse d'ECB.

> [!retenir] Avant tout calcul, écris le déchiffrement D(y) = 13(y − 3) mod 16, car 5 × 13 = 65 = 4 × 16 + 1, donc 13 est l'inverse de 5 modulo 16. Vérifie-le sur un point : E(7) = 38 mod 16 = 6, puis D(6) = 13 × 3 = 39 mod 16 = 7 ✓.

**ECB.** Chaque bloc seul : E(7) = 6, E(7) = 6, E(2) = 13. Chiffré : **6, 6, 13**. Les deux 7 donnent deux 6 : l'attaquant voit que m₀ = m₁ sans rien casser.

**CBC.** On XOR avec le chiffré précédent (IV pour le premier), puis on chiffre.

| Bloc | Entrée de E | Sortie |
|---|---|---|
| m0 = 7 | 7 ⊕ 4 = 0111 ⊕ 0100 = 0011 = 3 | E(3) = 2 |
| m1 = 7 | 7 ⊕ 2 = 0111 ⊕ 0010 = 0101 = 5 | E(5) = 12 |
| m2 = 2 | 2 ⊕ 12 = 0010 ⊕ 1100 = 1110 = 14 | E(14) = 9 |

Chiffré : **2, 12, 9**. Les deux 7 ne donnent plus le même chiffré.

**CFB.** On chiffre le chiffré précédent, puis on XOR avec le clair.

| Bloc | Masque | Chiffré |
|---|---|---|
| m0 = 7 | E(4) = 7 | 7 ⊕ 7 = 0111 ⊕ 0111 = 0000 = 0 |
| m1 = 7 | E(0) = 3 | 7 ⊕ 3 = 0111 ⊕ 0011 = 0100 = 4 |
| m2 = 2 | E(4) = 7 | 2 ⊕ 7 = 0010 ⊕ 0111 = 0101 = 5 |

Chiffré : **0, 4, 5**.

**OFB.** Le masque se fabrique tout seul à partir de l'IV, sans regarder le message.

| Bloc | Masque | Chiffré |
|---|---|---|
| m0 = 7 | z0 = E(4) = 7 | 7 ⊕ 7 = 0111 ⊕ 0111 = 0000 = 0 |
| m1 = 7 | z1 = E(7) = 6 | 7 ⊕ 6 = 0111 ⊕ 0110 = 0001 = 1 |
| m2 = 2 | z2 = E(6) = 1 | 2 ⊕ 1 = 0010 ⊕ 0001 = 0011 = 3 |

Chiffré : **0, 1, 3**.

**CTR.** On chiffre le compteur T + 1 + i.

| Bloc | Masque | Chiffré |
|---|---|---|
| m0 = 7 | E(4 + 1 + 0) = E(5) = 12 | 7 ⊕ 12 = 0111 ⊕ 1100 = 1011 = 11 |
| m1 = 7 | E(4 + 1 + 1) = E(6) = 1 | 7 ⊕ 1 = 0111 ⊕ 0001 = 0110 = 6 |
| m2 = 2 | E(4 + 1 + 2) = E(7) = 6 | 2 ⊕ 6 = 0010 ⊕ 0110 = 0100 = 4 |

Chiffré : **11, 6, 4**.

**Déchiffrement CBC** (mᵢ = D(cᵢ) ⊕ cᵢ₋₁) :

| Bloc | D(cᵢ) | ⊕ chiffré précédent |
|---|---|---|
| c0 = 2 | D(2) = 3 | 3 ⊕ 4 = 7 |
| c1 = 12 | D(12) = 5 | 5 ⊕ 2 = 7 |
| c2 = 9 | D(9) = 14 | 14 ⊕ 12 = 2 |

On retrouve 7, 7, 2 ✓. Fais toujours cette vérification si le temps le permet : une erreur de XOR saute aux yeux.

> [!piege] Le XOR se fait **en binaire, bit à bit**, jamais en additionnant les nombres : 7 ⊕ 9 = 0111 ⊕ 1001 = 1110 = 14, alors que 7 + 9 = 16. Écris les 4 bits à chaque fois : c'est la ligne que le correcteur regarde.

> [!astuce] En OFB, le masque ne dépend pas du message. Si on chiffre deux messages avec le même IV, on obtient le même masque, et c₁ ⊕ c₂ = m₁ ⊕ m₂. Il faut donc un IV neuf pour chaque message.

## Ce qui tombe à l'examen

**Quasi sûr :** écrire les formules de chiffrement **et** de déchiffrement des modes (ECB, CBC, CFB, OFB, CTR), puis les appliquer à la main sur un petit chiffrement par blocs (Hill dans le TD 2, ou une fonction jouet). Et une question de cours : « Pourquoi ne faut-il pas utiliser ECB ? ».

| Mode | Chiffrement | Déchiffrement | Utilise D ? |
|---|---|---|---|
| ECB | cᵢ = E(mᵢ) | mᵢ = D(cᵢ) | oui |
| CBC | cᵢ = E(mᵢ ⊕ cᵢ₋₁), c₋₁ = IV | mᵢ = D(cᵢ) ⊕ cᵢ₋₁ | oui |
| CFB | cᵢ = mᵢ ⊕ E(cᵢ₋₁) | mᵢ = cᵢ ⊕ E(cᵢ₋₁) | **non** |
| OFB | zᵢ = E(zᵢ₋₁), cᵢ = mᵢ ⊕ zᵢ | mᵢ = cᵢ ⊕ zᵢ | **non** |
| CTR | cᵢ = mᵢ ⊕ E(compteur + i) | mᵢ = cᵢ ⊕ E(compteur + i) | **non** |

> [!astuce] **Le moyen mnémotechnique qui sauve :** dès que le bloc clair est **XORé à la sortie** de E (CFB, OFB, CTR), le mode fonctionne comme un chiffrement par flot, et on n'a **jamais** besoin de D. Seuls ECB et CBC font passer le message **dans** E, donc ils ont besoin de D pour revenir.

> [!astuce] **Propagation des erreurs** (pour aller plus loin, souvent demandé ailleurs) : un bit faux dans cᵢ abîme tout le bloc mᵢ en ECB ; en CBC, il abîme mᵢ entier et un seul bit de mᵢ₊₁ ; en OFB et CTR, il n'abîme que le même bit de mᵢ. C'est pour cela qu'OFB sert aux liaisons bruitées (satellite).

**Méthode de rédaction :** annonce le mode et sa formule, écris l'IV, puis calcule bloc par bloc en montrant l'entrée de E (« m₀ ⊕ IV = 0111 ⊕ 1001 = 1110 → E(1110) = … »). Une erreur sur le premier bloc se propage : le correcteur ne te pénalisera qu'une fois si ta méthode est visible.

> [!piege] Avec Hill en mode CFB, le XOR de deux rangs de lettres peut dépasser 25 (15 ⊕ 19 = 28). Le corrigé du TD réduit modulo 26 et perd l'information : au déchiffrement, on ne retrouve pas le clair. Signale-le sur ta copie, c'est un vrai point de compréhension.

## S'exercer : exercices guidés et labo

```integre crypto-farchane-outils.html#modes
cible: [data-tab="modes"]
garder: .guided,.bench
```

## Flashcards

```cartes
{modes@64} ECB, dans les deux sens ? :: cᵢ = E(mᵢ) ; mᵢ = D(cᵢ). Défaut : deux blocs clairs égaux donnent deux chiffrés égaux.
{modes@65} CBC ? :: cᵢ = E(mᵢ ⊕ cᵢ₋₁) avec c₋₁ = IV ; mᵢ = D(cᵢ) ⊕ cᵢ₋₁. Il a besoin de D.
{modes@66} CFB ? :: cᵢ = mᵢ ⊕ E(cᵢ₋₁) ; mᵢ = cᵢ ⊕ E(cᵢ₋₁). Pas besoin de D.
{modes@67} OFB ? :: zᵢ = E(zᵢ₋₁) puis cᵢ = mᵢ ⊕ zᵢ ; mᵢ = cᵢ ⊕ zᵢ.
{modes@68} CTR ? :: cᵢ = mᵢ ⊕ E(T + 1 + i) ; mᵢ = cᵢ ⊕ E(T + 1 + i). Parallélisable.
{modes@69} L'astuce qui évite de se tromper entre E et D ? :: Dès que le message est XORé avec un E(…), le déchiffrement utilise aussi E, jamais D : CFB, OFB, CTR.
{modes@70} Quel mode n'utilise ni IV ni compteur ? :: ECB. C'est pour ça qu'il est déterministe, donc inutilisable en pratique.
```

## Réponses courtes

```exercice
? {modes} Chiffre jouet E(x) = (5x + 3) mod 16. Mode ECB, bloc m = 2. Que vaut c ?
reponse: 13
= 5×2 + 3 = 13.
? {modes} Même chiffre, mode CBC, IV = 9, m₀ = 7. Que vaut c₀ ?
reponse: 9
= 7 ⊕ 9 = 0111 ⊕ 1001 = 1110 = 14 ; E(14) = 73 mod 16 = 9.
? {modes} TD2, Hill A = (2 1 / 1 1) : chiffre le bloc AT.
reponse: TT
= AT = (0, 19) → (2·0 + 19, 0 + 19) = (19, 19) = TT.
? {modes} Même matrice : chiffre le bloc ED.
reponse: LH
= ED = (4, 3) → (8 + 3, 4 + 3) = (11, 7) = LH.
? {modes} TD2 Ex. 4 : S₁ : 00→11, 10→10, 01→00, 11→01, K = 10. Que vaut E\_K(11) ?
reponse: 00
= 11 ⊕ 10 = 01, puis S₁(01) = 00.
```

## QCM du chapitre

```qcm
? {modes} Défaut majeur de ECB :
- Il est très lent
+ Blocs clairs égaux → chiffrés égaux
- Il exige un IV secret
- Il n'est pas réversible
= La structure du message reste visible.

? {modes} Formule de chiffrement de CBC :
- cᵢ = E\_k(mᵢ)
+ cᵢ = E\_k(mᵢ ⊕ cᵢ₋₁)
- cᵢ = mᵢ ⊕ E\_k(cᵢ₋₁)
- cᵢ = mᵢ ⊕ E\_k(T+1+i)
= Les autres formules correspondent à ECB, CFB et CTR.

? {modes} Quel mode est facilement parallélisable ?
- CBC
- CFB
+ CTR
- OFB
= CTR : chaque bloc ne dépend que du compteur.

? {modes} Pour déchiffrer en CFB, on utilise :
- D\_k
+ E\_k
- E\_k puis D\_k
- D\_k avec un IV
= mᵢ = cᵢ ⊕ E\_k(cᵢ₋₁).

? {modes} Inverse de A = (2 1 / 1 1) modulo 26 :
+ (1 −1 / −1 2)
- (2 −1 / −1 1)
- (1 1 / 1 2)
- A n'a pas d'inverse
= det(A) = 2 − 1 = 1, donc A⁻¹ = (1 −1 / −1 2).

? {modes} En CFB, pourquoi le TD2 pose problème avec le bloc AT ?
- Hill n'a pas d'inverse ici
+ 15 ⊕ 19 = 28 sort de 0..25
- Il manque l'IV du TD
- CFB n'existe pas pour Hill
= 28 ramené à 2 : au déchiffrement on trouve AN au lieu de AT.

? {modes} Quel mode n'a pas besoin d'IV ?
+ ECB
- CBC
- OFB
- CFB
= ECB chiffre chaque bloc indépendamment, sans valeur initiale.

? {modes} Fonction jouet E(x) = (5x + 3) mod 16, IV = 9, mode CBC. Premier bloc m₀ = 7. Que vaut c₀ ?
- 6
+ 9
- 14
- 10
= m₀ ⊕ IV = 0111 ⊕ 1001 = 1110 = 14 ; E(14) = 73 mod 16 = 9.

? {modes} En OFB, un bit erroné dans le chiffré cᵢ abîme :
+ seulement le même bit de mᵢ
- tout le bloc mᵢ
- tout le reste du message
- mᵢ et mᵢ₊₁ entiers
= Le flux zᵢ ne dépend pas du chiffré : l'erreur ne se propage pas.

? {modes} Quels modes transforment un chiffrement par blocs en chiffrement par flot ?
- ECB et CBC
+ CFB, OFB et CTR
- Seulement CBC
- Aucun
= Dans ces trois modes, le message est XORé à une suite produite par E.

? Avec E(x) = (5x + 3) mod 16 et IV = 9, que vaut c₀ en CBC pour m₀ = 2 ?
- 13
+ 10
- 0
- 7
= 2 ⊕ 9 = 0010 ⊕ 1001 = 1011 = 11, puis E(11) = 58 mod 16 = 10.

? Même chiffre jouet, IV = 9 : que vaut c₀ en CFB pour m₀ = 2 ?
+ 2
- 10
- 0
- 14
= E(IV) = E(9) = 48 mod 16 = 0, puis 2 ⊕ 0 = 2. Le clair passe tel quel : un IV qui donne un masque nul est une très mauvaise idée.

? Que vaut D(13) pour E(x) = (5x + 3) mod 16 ?
- 8
- 10
- 5
+ 2
= D(y) = 13(y − 3) = 13 × 10 = 130 mod 16 = 2. Vérification : E(2) = 13.

? Quel est l'inverse de 5 modulo 16 ?
+ 13
- 3
- 11
- 5
= 5 × 13 = 65 = 4 × 16 + 1.

? En CBC, un bit de c₁ est modifié pendant la transmission. Quels blocs clairs sont abîmés au déchiffrement ?
- m₁ seulement, un seul bit
- m₁ et tous les blocs suivants
- m₂ en entier, m₁ intact
+ m₁ en entier et un bit de m₂
= m₁ = D(c₁) ⊕ c₀ : D mélange tout le bloc. m₂ = D(c₂) ⊕ c₁ : le bit faux passe seulement par le XOR.

? Quel mode permet de chiffrer tous les blocs en parallèle ?
+ CTR
- CBC
- CFB
- OFB
= Chaque masque E(T + 1 + i) ne dépend que du numéro du bloc.

? En OFB, on peut calculer les masques zᵢ :
+ Avant de connaître le message
- Après avoir reçu tous les chiffrés
- Une fois que m₀ est connu
- Après le chiffrement de c₀
= zᵢ = E(zᵢ₋₁) part de l'IV : le message n'intervient pas.

? Message 5, 5, 5 en ECB avec E(x) = (5x + 3) mod 16. Que voit l'attaquant ?
+ `12, 12, 12`
- `12, 5, 12`
- `12, 0, 3`
- `5, 5, 5`
= E(5) = 28 mod 16 = 12 trois fois : la répétition du clair est visible dans le chiffré.

? Quels modes n'utilisent jamais D pour déchiffrer ?
- ECB et CBC
- CBC et CFB
- OFB seulement
+ CFB, OFB et CTR
= Le clair y est XORé à la sortie de E : on refait le même masque et on XOR.

? 13 ⊕ 6 vaut :
- 19
+ 11
- 7
- 3
= 1101 ⊕ 0110 = 1011 = 11. 19 serait une addition.
```

## Pour viser 18+

```exercice Pour viser 18+
? {modes} Fonction jouet E(x) = (5x + 3) mod 16 sur 4 bits, IV = 9. Chiffre m = (7, 2) en mode CBC. Donne c₁ (le second bloc), en décimal.
reponse: 10
indice: c₀ = E(m₀ ⊕ IV), puis c₁ = E(m₁ ⊕ c₀).
= m₀ ⊕ IV = 0111 ⊕ 1001 = 1110 = 14 → c₀ = E(14) = 73 mod 16 = **9**. m₁ ⊕ c₀ = 0010 ⊕ 1001 = 1011 = 11 → c₁ = E(11) = 58 mod 16 = **10**. Chiffré : (9, 10).
? {modes} Même fonction E, IV = 9, mode OFB. Chiffre m = (7, 2). Donne c₁, en décimal.
reponse: 1
indice: z₀ = E(IV), z₁ = E(z₀), puis cᵢ = mᵢ ⊕ zᵢ.
= z₀ = E(9) = 48 mod 16 = 0 ; z₁ = E(0) = 3. c₀ = 7 ⊕ 0 = 7 ; c₁ = 0010 ⊕ 0011 = 0001 = **1**. Chiffré : (7, 1). On n'a jamais eu besoin d'inverser E.
```
