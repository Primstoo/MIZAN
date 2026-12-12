---
id: lfsr
titre: LFSR (registres à décalage)
seance: Partie 1
importance: 3
---

## Avant de commencer

L'addition **modulo 2** : 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 0. C'est le « ou exclusif » (XOR).

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Que vaut 1 + 1 + 1 modulo 2 ?</summary><p>1. Un nombre impair de 1 donne 1, un nombre pair donne 0.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] **Un LFSR est une file de bits.** À chaque top : un bit sort, les autres se décalent d'une case, et un nouveau bit entre, calculé à partir des bits présents. Fais-le toujours en tableau, une ligne par top.

> [!piege] Se tromper de sens de décalage ou de bit de sortie. Convention du cours : s₀ sort en premier, et le nouveau bit est la somme des `p_j · s_j` modulo 2.

À la fin, tu sais dérouler un LFSR, trouver sa période et l'utiliser pour chiffrer.

## Le cours

```html
<figure class="cfig"><svg viewBox="0 0 640 200" role="img" aria-label="registre à décalage" style="width:100%;min-width:480px;color:var(--ink)" font-family="var(--body),system-ui,sans-serif" font-size="12"><defs><marker id="cfA4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker></defs><rect x="140" y="40" width="56" height="40" fill="var(--panel)" stroke="currentColor"/><text x="168" y="65" text-anchor="middle" font-family="var(--mono)" font-size="16">1</text><rect x="210" y="40" width="56" height="40" fill="var(--panel)" stroke="currentColor"/><text x="238" y="65" text-anchor="middle" font-family="var(--mono)" font-size="16">0</text><rect x="280" y="40" width="56" height="40" fill="var(--panel)" stroke="currentColor"/><text x="308" y="65" text-anchor="middle" font-family="var(--mono)" font-size="16">1</text><rect x="350" y="40" width="56" height="40" fill="var(--panel)" stroke="currentColor"/><text x="378" y="65" text-anchor="middle" font-family="var(--mono)" font-size="16">1</text><line x1="420" y1="60" x2="520" y2="60" stroke="currentColor"  marker-end="url(#cfA4)"/><text x="530" y="56" font-size="11">bit de sortie</text><text x="530" y="72" font-size="11">(suite chiffrante)</text><circle cx="260" cy="130" r="14" fill="var(--panel)" stroke="currentColor"/><text x="260" y="135" text-anchor="middle" font-size="16">⊕</text><path d="M168 80 L168 130 L246 130" fill="none" stroke="currentColor"/><path d="M378 80 L378 130 L274 130" fill="none" stroke="currentColor"/><path d="M260 144 L260 165 L100 165 L100 60 L140 60" fill="none" stroke="currentColor" marker-end="url(#cfA4)"/><text x="40" y="190" font-size="11">À chaque top : le bit de droite sort, tout décale, le XOR des cases branchées entre à gauche.</text></svg></figure>
<h3>Deux familles de chiffrement symétrique</h3>
<ul><li><b>Par blocs</b> : on découpe le message en blocs de taille fixe (64 bits pour DES), chiffrés chacun par la même fonction. Exemples : DES, AES.</li><li><b>Par flot (stream cipher)</b> : on chiffre symbole par symbole (souvent bit par bit), avec une transformation qui change à chaque position. Exemples : RC4 (SSL, Wi-Fi 802.11), E0 (Bluetooth), A5/1, A5/2, A5/3 (GSM).</li></ul>
<h3>Le XOR, l'opération de base</h3>
<p>Le XOR (⊕) est l'addition modulo 2 : 0⊕0 = 0, 0⊕1 = 1, 1⊕0 = 1, 1⊕1 = 0. Propriété clé : <span class="f">(m ⊕ z) ⊕ z = m</span>. XORer deux fois avec la même chose ramène au départ. C'est pourquoi chiffrer et déchiffrer sont la même opération.</p>
<h3>Le principe du chiffrement par flot</h3>
<p>On produit une suite de bits z₁, z₂, … appelée <b>suite chiffrante</b> ou <b>masque</b>, puis <span class="f">cᵢ = mᵢ ⊕ zᵢ</span> et <span class="f">mᵢ = cᵢ ⊕ zᵢ</span>. Si le masque était vraiment aléatoire et jamais réutilisé, on aurait un Vernam, inconditionnellement sûr. En pratique, on le fabrique avec un <b>générateur pseudo-aléatoire (GPA)</b>.</p>
<h3>Le générateur pseudo-aléatoire</h3>
<ul><li>C'est un automate à nombre fini d'états. À partir d'une petite valeur de départ, la <b>graine</b> (seed), il produit une longue suite qui <b>a l'air</b> aléatoire.</li><li>La graine est calculée à partir de la clé k et d'un vecteur d'initialisation IV : q₀ = Φ(k, IV).</li><li><b>Synchrone</b> : les bits produits ne dépendent que de l'état interne du GPA, pas du message.</li><li><b>Asynchrone (auto-synchronisant)</b> : ils dépendent de l'état interne <b>et</b> d'un nombre fixé t de symboles du message.</li><li>Un GPA est <b>cryptographiquement sûr (GPACS)</b> s'il passe le <b>test du prochain bit</b> : connaissant les k premiers bits, aucun algorithme efficace (polynomial) ne peut deviner le bit k+1 avec une probabilité nettement différente de 1/2.</li><li><b>BBS (Blum-Blum-Shub)</b> est un GPACS, mais trop lent (calculs lourds pour chaque bit), donc inutilisable en pratique pour le chiffrement par flot.</li></ul>
<h3>Le LFSR (registre à décalage à rétroaction linéaire)</h3>
<p>C'est un GPA très rapide, facile à construire en électronique. Il se compose de <b>m cases</b> contenant chacune un bit (m est le degré). À chaque top d'horloge :</p>
<ol><li>Le bit de la case de droite (s₀, poids faible) <b>sort</b> : c'est le bit produit.</li><li>Tous les bits se <b>décalent</b> d'une case vers la droite.</li><li>Un nouveau bit entre à gauche. Il est calculé comme une somme modulo 2 de certaines cases : <span class="f">sₘ = pₘ₋₁·sₘ₋₁ + … + p₁·s₁ + p₀·s₀ mod 2</span>. Les coefficients pⱼ valent 0 ou 1 et indiquent quelles cases participent.</li></ol>
<p><b>Exemple du prof (diapos 91-92)</b> : 3 cases, rétroaction <span class="f">s(i+3) = s(i+1) + s(i) mod 2</span>, départ s₂=1, s₁=0, s₀=0.</p>
<div class="scroll"><table class="t"><tr><th>top</th><th>s₂ s₁ s₀</th><th>sort</th><th>nouveau = s₁ ⊕ s₀</th></tr><tr><td>0</td><td>1 0 0</td><td>0</td><td>0⊕0 = 0</td></tr><tr><td>1</td><td>0 1 0</td><td>0</td><td>1⊕0 = 1</td></tr><tr><td>2</td><td>1 0 1</td><td>1</td><td>0⊕1 = 1</td></tr><tr><td>3</td><td>1 1 0</td><td>0</td><td>1⊕0 = 1</td></tr><tr><td>4</td><td>1 1 1</td><td>1</td><td>1⊕1 = 0</td></tr><tr><td>5</td><td>0 1 1</td><td>1</td><td>1⊕1 = 0</td></tr><tr><td>6</td><td>0 0 1</td><td>1</td><td>0⊕1 = 1</td></tr><tr><td>7</td><td>1 0 0</td><td colspan="2">même état qu'au top 0 : la suite se répète</td></tr></table></div>
<p>Sortie : <b>0010111</b> 0010111… Période = <b>7</b>. Pour un LFSR de degré m, la période maximale est <span class="f">2ᵐ − 1</span> (ici 2³ − 1 = 7, donc ce LFSR atteint le maximum). On exclut l'état 000, qui resterait bloqué à 0.</p>
<h3>Polynôme associé</h3>
<p>Un LFSR de coefficients (pₘ₋₁, …, p₁, p₀) se note <span class="f">P(x) = xᵐ + pₘ₋₁xᵐ⁻¹ + … + p₁x + p₀</span>. Pour (p₃, p₂, p₁, p₀) = (0, 0, 1, 1) : <b>P(x) = x⁴ + x + 1</b>. Ce LFSR donne une période 15, le maximum pour m = 4 (exercice de la diapo 95, à refaire avec la machine).</p>
<h3>Faiblesse et parades</h3>
<ul><li>Un LFSR seul est <b>prévisible</b>, donc ce n'est pas un GPACS. Connaissant m bits consécutifs et les coefficients, on calcule tous les suivants. Connaissant <b>2m bits</b> consécutifs sans les coefficients, on les retrouve avec l'algorithme de <b>Berlekamp-Massey</b> (ou en résolvant un système linéaire).</li><li>Parades : combiner plusieurs LFSR avec une fonction non linéaire ; filtrer un LFSR par une fonction non linéaire ; utiliser une horloge irrégulière commandée par un autre LFSR.</li><li><b>A5/1 (GSM)</b> : 3 LFSR de degrés 19, 22 et 23. Chaque registre a un bit de déclenchement (positions 8, 10, 10). À chaque top, un registre n'avance que si son bit de déclenchement est égal à la <b>majorité</b> des trois : Maj(s1, s2, s3) = (s1∧s2) ⊕ (s1∧s3) ⊕ (s2∧s3).</li></ul>
```

## Niveau examen · période, polynôme et attaque d'un LFSR

**1. Dérouler un LFSR de degré 4 jusqu'à la période.** Sujet type : « P(x) = x⁴ + x + 1, état initial s₃ s₂ s₁ s₀ = 1 0 0 0. Donne la suite produite et sa période. » La rétroaction est s(i+4) = s(i+1) ⊕ s(i) : le nouveau bit est s₁ ⊕ s₀.

| Top | s₃ s₂ s₁ s₀ | Sort (s₀) | Entre (s₁ ⊕ s₀) |
|---|---|---|---|
| 0 | 1 0 0 0 | 0 | 0 |
| 1 | 0 1 0 0 | 0 | 0 |
| 2 | 0 0 1 0 | 0 | 1 |
| 3 | 1 0 0 1 | 1 | 1 |
| 4 | 1 1 0 0 | 0 | 0 |
| 5 | 0 1 1 0 | 0 | 1 |
| 6 | 1 0 1 1 | 1 | 0 |
| 7 | 0 1 0 1 | 1 | 1 |
| 8 | 1 0 1 0 | 0 | 1 |
| 9 | 1 1 0 1 | 1 | 1 |
| 10 | 1 1 1 0 | 0 | 1 |
| 11 | 1 1 1 1 | 1 | 0 |
| 12 | 0 1 1 1 | 1 | 0 |
| 13 | 0 0 1 1 | 1 | 0 |
| 14 | 0 0 0 1 | 1 | 1 |
| 15 | 1 0 0 0 | 0 | 0 |

Au top 15, on retrouve l'état de départ 1 0 0 0 : la suite `000100110101111` se répète, **période 15 = 2⁴ − 1**, le maximum pour m = 4. On dit que x⁴ + x + 1 est **primitif**.

> [!retenir] Période maximale 2ᵐ − 1 seulement si le polynôme est primitif, et pour n'importe quel état de départ non nul. Avec un polynôme non primitif, la période **dépend de l'état de départ** : pour x⁴ + x² + 1, on obtient une période de 6 en partant de 0 0 0 1, mais de 3 en partant de 0 1 1 0.

**2. Retrouver les coefficients à partir de 2m bits (attaque à clair connu).** Sujet : « Un LFSR de degré 3 a produit 0 0 1 0 1 1. Retrouve sa rétroaction. » On écrit s(i+3) = p₂·s(i+2) ⊕ p₁·s(i+1) ⊕ p₀·s(i) pour i = 0, 1, 2 :

| Équation | Avec les bits | Résultat |
|---|---|---|
| s₃ = p₂s₂ ⊕ p₁s₁ ⊕ p₀s₀ | 0 = p₂·1 ⊕ p₁·0 ⊕ p₀·0 | **p₂ = 0** |
| s₄ = p₂s₃ ⊕ p₁s₂ ⊕ p₀s₁ | 1 = p₂·0 ⊕ p₁·1 ⊕ p₀·0 | **p₁ = 1** |
| s₅ = p₂s₄ ⊕ p₁s₃ ⊕ p₀s₂ | 1 = p₂·1 ⊕ p₁·0 ⊕ p₀·1 = 0 ⊕ 0 ⊕ p₀ | **p₀ = 1** |

Rétroaction s(i+3) = s(i+1) ⊕ s(i), polynôme x³ + x + 1 : c'est exactement le LFSR du cours. Avec 6 bits, on prédit désormais **toute** la suite.

> [!piege] Dans un chiffrement par flot, le clair connu **donne directement** la suite chiffrante : zᵢ = mᵢ ⊕ cᵢ. C'est pour ça qu'il suffit de connaître 2m bits de clair pour casser un LFSR seul. Écris cette ligne avant le système : c'est elle qui justifie l'attaque.

> [!attention] Réutiliser la même suite chiffrante pour deux messages est fatal même sans connaître la clé : c₁ ⊕ c₂ = m₁ ⊕ m₂, le masque disparaît.

## Ce qui tombe à l'examen

**Quasi sûr :** faire tourner un LFSR à la main (polynôme ou coefficients donnés, germe donné), écrire la suite chiffrante, trouver la **période**, puis chiffrer un message par XOR. Le TD 2 (exercices 1 et 2) en est le modèle exact.

```etapes Rédiger un LFSR sans erreur
Écris la règle de rétroaction :: x³ + x² + 1 ↔ (p₂, p₁, p₀) = (1, 0, 1), donc nouveau bit = s₂ ⊕ s₀. Cette ligne montre au correcteur que tu as compris le polynôme.
Fais un tableau état par état :: une ligne par top d'horloge : l'état (s₂, s₁, s₀), le bit qui sort (s₀), le nouveau bit.
Arrête-toi quand l'état de départ revient :: le nombre de lignes = la période. Écris-la clairement.
Chiffre par XOR, bit par bit :: c = m ⊕ z. Aligne les trois lignes m, z, c l'une sous l'autre.
```

> [!astuce] **Vérifier une période en une seconde :** un LFSR de degré m a une période au plus **2ᵐ − 1**. Si tu trouves plus, tu t'es trompé. Si le polynôme est **primitif** (x³ + x + 1, x³ + x² + 1, x⁴ + x + 1, x⁴ + x³ + 1), tu dois trouver exactement 2ᵐ − 1 depuis tout germe non nul. x⁴ + x² + 1 n'est pas primitif : périodes plus courtes (6 depuis (0, 1, 0, 1)).

> [!astuce] **Déchiffrer = rechiffrer :** comme m ⊕ z ⊕ z = m, le même XOR sert dans les deux sens. Et avec un clair connu, c ⊕ m redonne directement la suite chiffrante z : c'est l'attaque du TD 2.

**La question de cours qui revient :** « Pourquoi un LFSR seul n'est-il pas sûr ? » Réponse : il est **linéaire**. Avec 2m bits de suite chiffrante (obtenus par clair connu), on écrit m équations linéaires et on retrouve ses coefficients (algorithme de Berlekamp-Massey). D'où les combinaisons non linéaires de plusieurs LFSR, comme A5/1 dans le GSM.

**Erreurs qui coûtent des points :** faire sortir le mauvais bit (dans ce cours, s₀ sort en premier) ; confondre l'ordre des coefficients ; compter une période en incluant deux fois l'état de départ ; partir de l'état tout à zéro (le LFSR reste bloqué à 0).

## S'exercer : exercices guidés et labo

```integre crypto-farchane-outils.html#lfsr
cible: [data-tab="lfsr"]
garder: .guided,.bench
```

## Flashcards

```cartes
{lfsr@57} Formule du chiffrement par flot ? :: cᵢ = mᵢ ⊕ zᵢ, et mᵢ = cᵢ ⊕ zᵢ : le XOR se défait par lui-même.
{lfsr@58} Fonctionnement d'un LFSR de degré m ? :: À chaque top : s₀ sort, tout se décale, et le nouveau bit vaut sₘ = Σ pⱼ·sⱼ mod 2.
{lfsr@59} Période maximale d'un LFSR de degré m ? :: 2^m − 1, soit 15 pour m = 4.
{lfsr@60} Polynôme de rétroaction ? :: P(x) = xᵐ + p(m−1)·x^(m−1) + … + p₁·x + p₀.
{lfsr@61} La faiblesse fondamentale du LFSR ? :: Il est linéaire : avec 2m bits de sortie, Berlekamp-Massey retrouve le polynôme, donc tout le flot.
{lfsr@62} Comment casse-t-on cette linéarité en pratique ? :: On combine plusieurs LFSR par une fonction non linéaire. A5/1 : 3 registres et une fonction majorité.
{lfsr@63} Diapo 95 : (1,1,0,0) contre (1,1,1,1) ? :: (1,1,0,0) donne la période maximale 15 ; (1,1,1,1) seulement 5. Tous les polynômes ne se valent pas.
```

## Réponses courtes

```exercice
? {lfsr} 1 ⊕ 1 = ?
reponse: 0
= XOR = addition modulo 2.
? {lfsr} Période maximale d'un LFSR de degré 5 :
reponse: 31
= 2⁵ − 1 = 31.
? {lfsr} Exemple du prof : s(i+3) = s(i+1) + s(i) mod 2, départ s₂s₁s₀ = 100. Donne les 7 premiers bits de sortie.
reponse: 0010111
= Voir le tableau de la leçon : 0, 0, 1, 0, 1, 1, 1.
? {lfsr} TD2 : LFSR x⁴ + x + 1, état s₃s₂s₁s₀ = 1000. Donne les 8 premiers bits de sortie.
reponse: 00010011
= Nouveau bit = s₀ ⊕ s₁, le bit sortant est s₀. Flux complet : 000100110101111.
? {lfsr} Chiffrement par flot : M = 1001 et le flux vaut S = 0001. Que vaut C ?
reponse: 1000
= C = M ⊕ S = 1001 ⊕ 0001 = 1000.
? {lfsr} Attaque à clair connu : M = 1001, C = 1011. Que vaut le flux S ?
reponse: 0010
= S = M ⊕ C = 0010 : connaître le clair donne directement le flux.
? {lfsr} Le flux récupéré se répète tous les 7 bits. Degré m du LFSR (période maximale) ?
reponse: 3
= 2ᵐ − 1 = 7, donc m = 3.
```

## QCM du chapitre

```qcm
? {lfsr} Un chiffrement par flot est synchrone si la suite chiffrante dépend :
+ seulement de l'état interne du GPA
- du message
- de la clé publique
- du dernier bit chiffré
= Asynchrone = dépend aussi de t symboles du message.

? {lfsr} Polynôme du LFSR de coefficients (p₃, p₂, p₁, p₀) = (0, 0, 1, 1) :
- x⁴ + x³ + 1
+ x⁴ + x + 1
- x³ + x + 1
- x⁴ + 1
= On garde x⁴ et les termes dont le coefficient vaut 1 : x (p₁) et 1 (p₀).

? {lfsr} Pourquoi n'utilise-t-on pas un LFSR seul ?
- Il est beaucoup trop lent
+ Il est linéaire, donc prévisible
- Il n'a pas de période fixe
- Il exige une clé publique
= Berlekamp-Massey retrouve les coefficients à partir de 2m bits.

? {lfsr} A5/1 est utilisé dans :
- le Bluetooth
- le Wi-Fi
+ le GSM
- SSL
= RC4 : SSL et Wi-Fi ; E0 : Bluetooth ; A5 : GSM.

? {lfsr} Période maximale d'un LFSR de degré 4 ?
- 4
- 8
+ 15
- 16
= 2⁴ − 1 = 15 (l'état tout à zéro est exclu).

? {lfsr} LFSR x³ + x² + 1, germe (s₂, s₁, s₀) = (0, 0, 1), s₀ sort en premier. Les 7 premiers bits sont :
+ 1001110
- 1000111
- 0010111
- 1110100
= Nouveau bit = s₂ ⊕ s₀. On obtient 1, 0, 0, 1, 1, 1, 0 puis l'état de départ revient : période 7.

? {lfsr} Quel est le défaut d'un LFSR démarré à l'état (0, 0, 0) ?
+ Il ne produit que des 0
- Il produit une suite de période maximale
- Il ne peut pas être décrit par un polynôme
- Il produit des 1 seulement
= Le XOR de zéros vaut zéro : la suite est constante.

? {lfsr} Message 1001110, suite chiffrante 1010101. Le chiffré vaut :
- 1011011
+ 0011011
- 1100100
- 0110001
= XOR bit à bit : 1⊕1 = 0, 0⊕0 = 0, 0⊕1 = 1, 1⊕0 = 1, 1⊕1 = 0, 1⊕0 = 1, 0⊕1 = 1.

? {lfsr} Avec un clair connu m et son chiffré c, on obtient la suite chiffrante par :
- m + c
+ m ⊕ c
- c − m
- m · c
= c = m ⊕ z, donc z = c ⊕ m.

? {lfsr} Combien de bits de suite chiffrante suffisent pour retrouver un LFSR de degré m ?
- m
+ 2m
- 2ᵐ − 1
- m²
= Berlekamp-Massey : 2m bits donnent les m coefficients.

? LFSR s(i+3) = s(i+2) ⊕ s(i), état s₂ s₁ s₀ = 0 1 1. Quels sont les 7 premiers bits produits ?
+ `1101001`
- `0110100`
- `1011001`
- `1100101`
= On sort s₀ à chaque top, puis le nouveau bit s₂ ⊕ s₀ entre à gauche. Sortie : 1 1 0 1 0 0 1.

? Quelle est la période de ce LFSR (s(i+3) = s(i+2) ⊕ s(i), départ 0 1 1) ?
- 8
- 3
+ 7
- 6
= x³ + x² + 1 est primitif : période 2³ − 1 = 7.

? Période maximale d'un LFSR de degré 5 ?
- 32
- 25
- 16
+ 31
= 2ᵐ − 1 : on exclut l'état tout à 0, qui reste bloqué.

? LFSR x⁴ + x² + 1, départ s₃ s₂ s₁ s₀ = 0 0 0 1. Période ?
- 15
- 3
+ 6
- 4
= x⁴ + x² + 1 = (x² + x + 1)² n'est pas primitif : la période est plus courte que 15 et dépend du départ.

? Combien de bits consécutifs faut-il pour retrouver les coefficients d'un LFSR de degré 10 ?
- 10
- 1023
- 100
+ 20
= 2m bits donnent m équations linéaires en les m coefficients (Berlekamp-Massey ou système).

? Clair 1011, chiffré 0110. Que vaut la suite chiffrante ?
- `0010`
- `1111`
- `0100`
+ `1101`
= z = m ⊕ c = 1011 ⊕ 0110 = 1101.

? Deux messages chiffrés avec la même suite chiffrante : c₁ ⊕ c₂ est égal à :
- La suite chiffrante
+ m₁ ⊕ m₂
- 0
- m₁ ⊕ z
= (m₁ ⊕ z) ⊕ (m₂ ⊕ z) = m₁ ⊕ m₂ : le masque disparaît.

? Pourquoi exclut-on l'état 000…0 d'un LFSR ?
- Il produit une période de 2ᵐ
- Il n'est pas autorisé par le XOR
- Il change de polynôme
+ Il produit des 0 sans fin
= Le XOR de cases nulles vaut 0 : l'état ne change plus.

? Quel polynôme correspond à la rétroaction s(i+4) = s(i+3) ⊕ s(i) ?
- x⁴ + x + 1
- x³ + 1
- x⁴ + x³ + x + 1
+ x⁴ + x³ + 1
= Coefficients (p₃, p₂, p₁, p₀) = (1, 0, 0, 1) : P(x) = x⁴ + p₃x³ + p₂x² + p₁x + p₀.

? Dans A5/1, un registre avance si :
+ Son bit de déclenchement vaut la majorité des trois
- Son bit de sortie vaut 1
- Son voisin de gauche vient d'avancer
- Le message contient un 1
= Maj(s1, s2, s3) : au moins deux registres avancent à chaque top.
```

## Pour viser 18+

```exercice Pour viser 18+
? {lfsr} LFSR de polynôme x³ + x² + 1, germe (s₂, s₁, s₀) = (0, 0, 1), s₀ sort en premier. Donne les 7 premiers bits de sortie.
reponse: 1001110
indice: (p₂, p₁, p₀) = (1, 0, 1) : nouveau bit = s₂ ⊕ s₀.
= États successifs (s₂ s₁ s₀), bit sorti, nouveau bit : 001 → sort 1, nouveau 1 ; 100 → sort 0, nouveau 1 ; 110 → sort 0, nouveau 1 ; 111 → sort 1, nouveau 0 ; 011 → sort 1, nouveau 1 ; 101 → sort 1, nouveau 0 ; 010 → sort 0, nouveau 0 ; puis 001 revient. Suite : **1001110**, période 7 = 2³ − 1 : le polynôme est primitif.
? {lfsr} Chiffre m = 1101 avec la suite chiffrante z = 0110.
reponse: 1011
= 1⊕0 = 1, 1⊕1 = 0, 0⊕1 = 1, 1⊕0 = 1 : **1011**. Pour déchiffrer, on refait exactement le même XOR.
```
