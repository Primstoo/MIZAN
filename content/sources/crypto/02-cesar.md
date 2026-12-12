---
id: cesar
titre: César et chiffrement affine
seance: Partie 1
importance: 3
---

## Avant de commencer

Deux choses : numéroter les lettres (**A = 0, B = 1, …, Z = 25**) et prendre un **reste modulo 26**.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Quelle lettre porte le numéro 17 ? Et que vaut 28 modulo 26 ?</summary><p>R porte le numéro 17. Et 28 = 26 + 2, donc 28 modulo 26 vaut 2 (la lettre C).</p></details>
```

## Comment aborder ce chapitre

> [!prof] **Vu en TP 1** : coder César, le déchiffrer avec −k et le casser par les fréquences. Exercice classique d'examen, corrigé dans le chapitre « TP 1 corrigé ».

> [!astuce] **Une lettre est un nombre.** Chiffrer, c'est faire un petit calcul sur ce nombre, puis revenir à la lettre. Tout le chapitre tient dans : lettre → nombre → calcul modulo 26 → lettre.

> [!piege] Pour déchiffrer l'affine, on ne « divise » pas par k₁ : on multiplie par son **inverse modulo 26**. Et cet inverse n'existe que si k₁ est premier avec 26, ce qui laisse 12 valeurs possibles.

À la fin, tu sais chiffrer et déchiffrer en César et en affine, à la main.

## Le cours

```html
<figure class="cfig"><svg viewBox="0 0 640 125" role="img" aria-label="décalage de César" style="width:100%;min-width:480px;color:var(--ink)" font-family="var(--body),system-ui,sans-serif" font-size="12"><defs><marker id="cfA2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor"/></marker></defs><text x="20" y="30" font-size="11">Clair</text><text x="20" y="80" font-size="11">Chiffré (k = 3)</text><rect x="110" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="119.5" y="31" text-anchor="middle" font-family="var(--mono)">A</text><rect x="110" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="119.5" y="81" text-anchor="middle" font-family="var(--mono)">D</text><rect x="130" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="139.5" y="31" text-anchor="middle" font-family="var(--mono)">B</text><rect x="130" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="139.5" y="81" text-anchor="middle" font-family="var(--mono)">E</text><rect x="150" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="159.5" y="31" text-anchor="middle" font-family="var(--mono)">C</text><rect x="150" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="159.5" y="81" text-anchor="middle" font-family="var(--mono)">F</text><rect x="170" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="179.5" y="31" text-anchor="middle" font-family="var(--mono)">D</text><rect x="170" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="179.5" y="81" text-anchor="middle" font-family="var(--mono)">G</text><rect x="190" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="199.5" y="31" text-anchor="middle" font-family="var(--mono)">E</text><rect x="190" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="199.5" y="81" text-anchor="middle" font-family="var(--mono)">H</text><rect x="210" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="219.5" y="31" text-anchor="middle" font-family="var(--mono)">F</text><rect x="210" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="219.5" y="81" text-anchor="middle" font-family="var(--mono)">I</text><rect x="230" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="239.5" y="31" text-anchor="middle" font-family="var(--mono)">G</text><rect x="230" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="239.5" y="81" text-anchor="middle" font-family="var(--mono)">J</text><rect x="250" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="259.5" y="31" text-anchor="middle" font-family="var(--mono)">H</text><rect x="250" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="259.5" y="81" text-anchor="middle" font-family="var(--mono)">K</text><rect x="270" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="279.5" y="31" text-anchor="middle" font-family="var(--mono)">I</text><rect x="270" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="279.5" y="81" text-anchor="middle" font-family="var(--mono)">L</text><rect x="290" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="299.5" y="31" text-anchor="middle" font-family="var(--mono)">J</text><rect x="290" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="299.5" y="81" text-anchor="middle" font-family="var(--mono)">M</text><rect x="310" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="319.5" y="31" text-anchor="middle" font-family="var(--mono)">K</text><rect x="310" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="319.5" y="81" text-anchor="middle" font-family="var(--mono)">N</text><rect x="330" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="339.5" y="31" text-anchor="middle" font-family="var(--mono)">L</text><rect x="330" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="339.5" y="81" text-anchor="middle" font-family="var(--mono)">O</text><rect x="350" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="359.5" y="31" text-anchor="middle" font-family="var(--mono)">M</text><rect x="350" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="359.5" y="81" text-anchor="middle" font-family="var(--mono)">P</text><rect x="370" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="379.5" y="31" text-anchor="middle" font-family="var(--mono)">N</text><rect x="370" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="379.5" y="81" text-anchor="middle" font-family="var(--mono)">Q</text><rect x="390" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="399.5" y="31" text-anchor="middle" font-family="var(--mono)">O</text><rect x="390" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="399.5" y="81" text-anchor="middle" font-family="var(--mono)">R</text><rect x="410" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="419.5" y="31" text-anchor="middle" font-family="var(--mono)">P</text><rect x="410" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="419.5" y="81" text-anchor="middle" font-family="var(--mono)">S</text><rect x="430" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="439.5" y="31" text-anchor="middle" font-family="var(--mono)">Q</text><rect x="430" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="439.5" y="81" text-anchor="middle" font-family="var(--mono)">T</text><rect x="450" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="459.5" y="31" text-anchor="middle" font-family="var(--mono)">R</text><rect x="450" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="459.5" y="81" text-anchor="middle" font-family="var(--mono)">U</text><rect x="470" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="479.5" y="31" text-anchor="middle" font-family="var(--mono)">S</text><rect x="470" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="479.5" y="81" text-anchor="middle" font-family="var(--mono)">V</text><rect x="490" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="499.5" y="31" text-anchor="middle" font-family="var(--mono)">T</text><rect x="490" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="499.5" y="81" text-anchor="middle" font-family="var(--mono)">W</text><rect x="510" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="519.5" y="31" text-anchor="middle" font-family="var(--mono)">U</text><rect x="510" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="519.5" y="81" text-anchor="middle" font-family="var(--mono)">X</text><rect x="530" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="539.5" y="31" text-anchor="middle" font-family="var(--mono)">V</text><rect x="530" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="539.5" y="81" text-anchor="middle" font-family="var(--mono)">Y</text><rect x="550" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="559.5" y="31" text-anchor="middle" font-family="var(--mono)">W</text><rect x="550" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="559.5" y="81" text-anchor="middle" font-family="var(--mono)">Z</text><rect x="570" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="579.5" y="31" text-anchor="middle" font-family="var(--mono)">X</text><rect x="570" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="579.5" y="81" text-anchor="middle" font-family="var(--mono)">A</text><rect x="590" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="599.5" y="31" text-anchor="middle" font-family="var(--mono)">Y</text><rect x="590" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="599.5" y="81" text-anchor="middle" font-family="var(--mono)">B</text><rect x="610" y="14" width="19" height="24" fill="var(--panel)" stroke="var(--line)"/><text x="619.5" y="31" text-anchor="middle" font-family="var(--mono)">Z</text><rect x="610" y="64" width="19" height="24" fill="rgba(31,95,191,.13)" stroke="var(--line)"/><text x="619.5" y="81" text-anchor="middle" font-family="var(--mono)">C</text><line x1="119" y1="38" x2="119" y2="64" stroke="var(--acc)"/><line x1="579" y1="38" x2="579" y2="64" stroke="var(--acc)"/><text x="110" y="112" font-size="11">Chaque lettre avance de 3 places, et l'alphabet « boucle » : X → A, Y → B, Z → C (c'est le « mod 26 »).</text></svg></figure>
<h3>Le chiffre de César : l'idée</h3>
<p>Jules César remplaçait chaque lettre par celle située 3 rangs plus loin dans l'alphabet : A→D, B→E, C→F… et à la fin on boucle : X→A, Y→B, Z→C. Le nombre de rangs (ici 3) est la <b>clé k</b>. C'est un chiffrement par <b>substitution</b> (on remplace des lettres par d'autres) et <b>monoalphabétique</b> (une lettre claire donne toujours la même lettre chiffrée).</p>
<h3>Avec des nombres</h3>
<p>On remplace chaque lettre par son numéro p (A=0 … Z=25) :</p>
<p><span class="f">Chiffrement : c = (p + k) mod 26</span> &nbsp; <span class="f">Déchiffrement : p = (c − k) mod 26</span></p>
<p><b>Exemple guidé</b> : chiffrer « BON » avec k=3.<br>B=1 → 1+3=4 → E. &nbsp;O=14 → 17 → R. &nbsp;N=13 → 16 → Q. Résultat : <b>ERQ</b> (le prof trouve « ERQMR… » pour « bonjour »).<br>Lettre en fin d'alphabet : Y=24 → 24+3=27 → 27 mod 26 = 1 → B.</p>
<p><b>Déchiffrer « FKLII » avec k=3</b> : F=5 → 2 → C, K=10 → 7 → H, L=11 → 8 → I, I=8 → 5 → F. On obtient « CHIFF… ». Si le calcul donne un nombre négatif, on ajoute 26 : B=1 → 1−3 = −2 → 24 → Y.</p>
<h3>Pourquoi César est faible</h3>
<ul>
<li><b>Force brute</b> : il n'y a que <b>26 clés</b> (l'espace de clés |K| = 26). Oscar essaie les 26 et garde celle qui donne du français. C'est ce que fait le bouton « Force brute » de la machine.</li>
<li><b>Analyse de fréquences</b> : en français, E est la lettre la plus fréquente (puis A, S, I…), W la plus rare. Dans un chiffré César, la lettre la plus fréquente correspond probablement à E. Exemple du prof (diapo 19) : HMNKK WJIJH JXFW. J apparaît le plus, J=9, E=4, donc k = 9−4 = <b>5</b>, et on obtient « CHIFFRE DE CESAR ». Cela ne marche bien que sur un texte assez long. Les paires (ES, LE, EN) et triplets fréquents (ENT, LES) aident aussi.</li>
</ul>
<h3>Le chiffre affine : César amélioré</h3>
<p>On multiplie avant de décaler : <span class="f">c = (k1·p + k2) mod 26</span>. La clé est le couple (k1, k2). Si k1 = 1, on retrouve César.</p>
<p><b>Condition obligatoire : pgcd(k1, 26) = 1</b> (k1 et 26 n'ont aucun diviseur commun à part 1). Pourquoi ? Prenons k1 = 2 : A (0) donne 0 et N (13) donne 26 mod 26 = 0. Deux lettres différentes donnent la même lettre chiffrée : impossible de déchiffrer. Les k1 valides sont les nombres impairs sauf 13 : <b>1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25</b>, soit 12 valeurs. Nombre de clés : 12 × 26 = <b>312</b>.</p>
<h3>Déchiffrer un affine : l'inverse modulaire</h3>
<p>Pour défaire « ×k1 », on ne divise pas : on multiplie par l'<b>inverse de k1 modulo 26</b>, noté k1⁻¹, le nombre tel que <span class="f">k1 × k1⁻¹ ≡ 1 (mod 26)</span>.</p>
<p>Exemple : 3⁻¹ = 9 car 3 × 9 = 27 ≡ 1 (mod 26). Les inverses mod 26 à connaître (on les retrouve en essayant, ou avec Euclide étendu, voir onglet Arithmétique) :</p>
<div class="scroll"><table class="t"><tr><th>k1</th><td>1</td><td>3</td><td>5</td><td>7</td><td>9</td><td>11</td><td>15</td><td>17</td><td>19</td><td>21</td><td>23</td><td>25</td></tr><tr><th>k1⁻¹</th><td>1</td><td>9</td><td>21</td><td>15</td><td>3</td><td>19</td><td>7</td><td>23</td><td>11</td><td>5</td><td>17</td><td>25</td></tr></table></div>
<p><span class="f">Déchiffrement : p = k1⁻¹ · (c − k2) mod 26</span></p>
<p><b>Exemple guidé</b>, clé (3, 11) comme le prof. Chiffrer C (2) : 3×2 + 11 = 17 → <b>R</b>. Déchiffrer R (17) : 9 × (17 − 11) = 54 = 2×26 + 2 → 2 → <b>C</b>. On retombe bien sur C.</p>
<h3>Casser un affine (diapos 26-27, exercice type examen)</h3>
<ol>
<li>Compter les lettres du chiffré. Le prof : G apparaît 13 fois, A 8 fois.</li>
<li>Supposer : la plus fréquente vient de E (4), la deuxième de S (18). Donc E→G et S→A.</li>
<li>Écrire les équations : 4k1 + k2 ≡ 6 et 18k1 + k2 ≡ 0 (mod 26).</li>
<li>Soustraire pour éliminer k2 : 14k1 ≡ −6 ≡ 20 (mod 26). On divise tout par 2 (y compris le module) : 7k1 ≡ 10 (mod 13).</li>
<li>Inverse de 7 mod 13 = 2 (7×2 = 14 ≡ 1). Donc k1 ≡ 2×10 = 20 ≡ 7 (mod 13). Candidats : 7 ou 20 ; 20 est pair, donc refusé : <b>k1 = 7</b>.</li>
<li>k2 ≡ 6 − 4×7 = −22 ≡ <b>4</b>. On déchiffre et on vérifie que le texte a du sens : « TESTONS A PRESENT LES EQUATIONS… ». Si le texte n'a pas de sens, on essaie une autre hypothèse (E→G et A→A, par exemple).</li>
</ol>
```

## Niveau examen · casser un affine de bout en bout

Voici l'exercice type, traité comme sur une copie à 20/20. **Sujet :** le texte suivant a été chiffré par un chiffrement affine. Retrouve la clé, puis déchiffre.

`IZZIKECDLCFAVZIJIVZLIENCCZIZZCVXCDLCUPCVHAPZUILIHCPQC`

**Étape 1 · Compter.** Les lettres les plus fréquentes du chiffré : C (10 fois), I (8 fois), Z (8 fois). En français, E puis A dominent.

**Étape 2 · Première hypothèse : E → C et A → I.** Avec E = 4, A = 0, C = 2, I = 8 :

| Équation | Ce qu'on en tire |
|---|---|
| A → I : k₁ × 0 + k₂ ≡ 8 (mod 26) | **k₂ = 8** directement (la lettre A donne toujours k₂) |
| E → C : 4k₁ + 8 ≡ 2 (mod 26) | 4k₁ ≡ −6 ≡ 20 (mod 26) |
| pgcd(4, 26) = 2 divise 20 | on divise tout par 2, **module compris** : 2k₁ ≡ 10 (mod 13) |
| 2⁻¹ mod 13 = 7 | k₁ ≡ 7 × 10 = 70 ≡ 5 (mod 13) |
| deux candidats modulo 26 : 5 et 18 | 18 est pair, pgcd(18, 26) = 2 : rejeté. **k₁ = 5** |

**Étape 3 · Clé (5, 8).** pgcd(5, 26) = 1, la clé est valide. Inverse : 5 × 21 = 105 = 4 × 26 + 1, donc 5⁻¹ = 21. Déchiffrement : p = 21 × (c − 8) mod 26.

**Étape 4 · Déchiffrer et vérifier.** I = 8 → 21 × 0 = 0 → A ; Z = 25 → 21 × 17 = 357 = 13 × 26 + 19 → T. Le texte entier donne `ATTAQUEZLEPONTAVANTLAUBEETATTENDEZLESRENFORTSALAFERME` : « attaquez le pont avant l'aube… ». Il a du sens, la clé est la bonne.

> [!astuce] **Une égalité dans le comptage ?** Ici I et Z apparaissent autant de fois l'un que l'autre. Teste aussi Z = A : k₂ = 25, puis 4k₁ + 25 ≡ 2, donc 4k₁ ≡ 3 (mod 26). 4k₁ est pair et 3 est impair : **aucune solution**, l'hypothèse tombe en une ligne. Écris-le sur ta copie, ça montre que tu as raisonné.

> [!retenir] Pour résoudre a·k₁ ≡ r (mod 26) : si pgcd(a, 26) = 1, multiplie par a⁻¹ ; si pgcd = 2 et r pair, divise tout par 2 et garde le candidat impair différent de 13 ; si pgcd = 2 et r impair, ou pgcd = 13 sans que 13 divise r, il n'y a pas de solution : change d'hypothèse.

### Trois propriétés qui tombent en question de réflexion

| Propriété | Démonstration en une ligne |
|---|---|
| Composer deux affines donne un affine | (k₁, k₂) puis (a, b) : a(k₁p + k₂) + b = (ak₁)p + (ak₂ + b). Aucune sécurité gagnée. |
| Il y a 12 × 26 = 312 clés | 12 valeurs de k₁ premières avec 26, 26 valeurs de k₂ ; 311 si l'on retire l'identité (1, 0) |
| Une lettre peut rester fixe | p fixe si k₁p + k₂ ≡ p, soit (k₁ − 1)p ≡ −k₂ (mod 26) : une équation du même type que ci-dessus |

## Ce qui tombe à l'examen

**Ce qui est quasi sûr :** un calcul à la main en César ou en affine (chiffrer un mot, déchiffrer un mot), et souvent la question « pourquoi k₁ doit-il être premier avec 26 ? ». L'exercice qui rapporte le plus est le **cassage d'un affine** à partir des deux lettres les plus fréquentes (diapos 26-27, c'est un exercice type du prof).

```etapes Rédiger un chiffrement affine pour avoir tous les points
Annonce la clé et vérifie-la :: « Clé (3, 11). pgcd(3, 26) = 1, la clé est valide. » Cette phrase vaut souvent un point à elle seule.
Écris la formule :: c = (3p + 11) mod 26.
Une ligne par lettre :: C = 2 → 3 × 2 + 11 = 17 → R. Le correcteur suit ton calcul : même avec une erreur de calcul, la méthode rapporte des points.
Pour déchiffrer, calcule et justifie l'inverse :: 3 × 9 = 27 = 26 + 1, donc 3⁻¹ = 9. Puis p = 9 × (c − 11) mod 26.
Vérifie :: rechiffre la première lettre trouvée. Si tu retombes sur le chiffré, tout le reste est juste.
```

> [!astuce] **Les inverses modulo 26 vont par paires** : (3, 9), (5, 21), (7, 15), (11, 19), (17, 23), et 1 et 25 sont leur propre inverse (25 ≡ −1, et (−1) × (−1) = 1). Apprends les 5 paires, tu gagnes 2 minutes par exercice. Pour en retrouver un en 10 secondes : cherche le multiple de 26 qui, plus 1, est divisible par ton nombre. Inverse de 7 : 27, 53, 79, 105 → 105 = 7 × 15, donc 7⁻¹ = 15.

> [!astuce] **Reconnaître un César ou un affine en 10 secondes** : le chiffré garde le profil des fréquences du français (une lettre domine nettement, une poignée d'autres suivent). C'est le signe d'une substitution monoalphabétique. Si les fréquences sont plates, pense Vigenère.

**Casser un affine, les pièges qui coûtent des points :**
- Quand le coefficient n'est pas inversible (14k₁ ≡ 20), on **divise tout par 2, module compris** (7k₁ ≡ 10 mod 13), on obtient deux candidats modulo 26, et on garde celui qui est **impair et différent de 13**.
- Toujours **conclure par une vérification** : « en déchiffrant avec (7, 4), on obtient TESTONS… qui a du sens ». Sans cette phrase, l'exercice n'est pas fini.
- Si le texte n'a pas de sens, dire qu'on change d'hypothèse (E puis A, ou E puis S) : c'est la démarche attendue.

> [!piege] Au déchiffrement, p = k₁⁻¹ × (c − k₂), et **pas** k₁⁻¹ × c − k₂. On défait les opérations dans l'ordre inverse : d'abord on retire k₂, ensuite on « divise » par k₁.

## S'exercer : exercices guidés et labo

```integre crypto-farchane-outils.html#cesar
cible: [data-tab="cesar"]
garder: .guided,.bench
```

## Flashcards

```cartes
{cesar@8} Formule de César, dans les deux sens ? :: c = (p + k) mod 26 ; p = (c − k) mod 26.
{cesar@9} Pourquoi César est-il indéfendable ? :: Il n'y a que 26 clés : la force brute se fait à la main en quelques minutes (bouton « Force brute » de la machine).
{cesar@10} Formule du chiffre affine, avec sa condition ? :: c = (k1·p + k2) mod 26, avec pgcd(k1, 26) = 1.
{cesar@11} Déchiffrement affine ? :: p = k1⁻¹·(c − k2) mod 26. On multiplie par l'inverse ; on ne divise JAMAIS par k1.
{cesar@12} Les valeurs possibles de k1 modulo 26 ? :: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25 : les 12 nombres premiers avec 26.
{cesar@13} Nombre total de clés de l'affine modulo 26 ? :: 12 × 26 = 312.
{cesar@14} Pourquoi k1 = 13 est-il interdit ? :: pgcd(13, 26) = 13 ≠ 1 : 13 n'a pas d'inverse modulo 26, donc le chiffrement n'est pas réversible.
{cesar@15} 3⁻¹ mod 26 = ? :: 9, car 3 × 9 = 27 ≡ 1 (mod 26).
{cesar@16} Comment casse-t-on un affine par les fréquences ? :: Lettre la plus fréquente du chiffré → E (4), la deuxième → S (18) ou A. Deux équations k1·p + k2 ≡ c, on soustrait et on résout.
```

## Réponses courtes

```exercice
? {cesar} Chiffre SALUT avec César, k = 3 (5 lettres, sans espace).
reponse: VDOXW
= S(18)+3=21=V, A→D, L→O, U(20)+3=23=X, T→W.
? {cesar} Déchiffre EUDYR avec César, k = 3.
reponse: BRAVO
= On retire 3 : E→B, U→R, D→A, Y→V, R→O.
? {cesar} Combien de clés possède César ?
reponse: 26
= 26 décalages possibles, d'où la force brute immédiate.
? {cesar} Quel est l'inverse de 7 modulo 26 ?
reponse: 15
= 7 × 15 = 105 = 4×26 + 1.
? {cesar} Affine, clé (3, 11) : chiffre la lettre C.
reponse: R
= C = 2 ; 3×2 + 11 = 17 = R.
? {cesar} Affine, clé (3, 11) : déchiffre la lettre O.
reponse: B
= O = 14 ; 9 × (14 − 11) = 27 ≡ 1 = B (9 est l'inverse de 3).
```

## QCM du chapitre

```qcm
? {cesar} Dans le chiffre affine, pourquoi k1 = 13 est-il interdit ?
- 13 est un nombre premier
+ 13 n'est pas premier avec 26
- 13 dépasse la valeur 12
- Il redonne le chiffre de César
= pgcd(13, 26) = 13, donc 13 n'a pas d'inverse modulo 26 et le déchiffrement est impossible.

? {cesar} César avec k = 3 : que devient Y ?
- A
+ B
- C
- Z
= Y = 24 ; 24 + 3 = 27 ≡ 1 → B.

? {cesar} Combien de clés possède le chiffre affine modulo 26 ?
- 26
- 156
+ 312
- 676
= 12 valeurs de k₁ (premiers avec 26) × 26 valeurs de k₂.

? {cesar} Inverse de 5 modulo 26 :
- 5
+ 21
- 15
- 11
= 5 × 21 = 105 = 4 × 26 + 1.

? {cesar} Formule de déchiffrement de l'affine :
+ p = k₁⁻¹ · (c − k₂) mod 26
- p = k₁⁻¹ · c − k₂ mod 26
- p = (c − k₂) / k₁
- p = k₁ · (c − k₂) mod 26
= On retire d'abord k₂, puis on multiplie par l'inverse de k₁.

? {cesar} Clé affine (5, 8) : que devient A ?
- A
- F
+ I
- N
= A = 0 → 5 × 0 + 8 = 8 → I. Avec un affine, A est toujours chiffré par la lettre de rang k₂.

? {cesar} Le chiffre affine avec k₁ = 1 est :
+ un César
- un Vigenère
- indéchiffrable
- un Playfair
= c = p + k₂ : c'est exactement César.

? {cesar} César est une substitution :
+ monoalphabétique
- polyalphabétique
- polygrammique
- par transposition
= Une lettre claire donne toujours la même lettre chiffrée.

? {cesar} Dans un long chiffré César, la lettre la plus fréquente est H. Clé la plus probable ?
- 7
+ 3
- 4
- 11
= H = 7 vient probablement de E = 4 : k = 7 − 4 = 3.

? {cesar} En cassant un affine, tu obtiens 14k₁ ≡ 20 (mod 26). Que fais-tu ?
+ Tout diviser par 2, le module aussi
- Multiplier par 14⁻¹ modulo 26
- Conclure qu'il n'y a pas de solution
- Diviser seulement le membre de droite
= 14 n'est pas inversible modulo 26. On obtient 7k₁ ≡ 10 (mod 13), puis deux candidats modulo 26.

? Chiffre MAROC avec l'affine de clé (7, 3).
- `MDROC`
- `HDQZP`
+ `JDSXR`
- `DNKBV`
= M = 12 → 7 × 12 + 3 = 87 ≡ 9 → J ; A = 0 → 3 → D ; R = 17 → 122 ≡ 18 → S ; O = 14 → 101 ≡ 23 → X ; C = 2 → 17 → R.

? Déchiffre RCS chiffré avec la clé (11, 5).
- `ADK`
- `GTS`
+ `UVN`
- `IVN`
= 11⁻¹ = 19. p = 19 × (c − 5) : R → 19 × 12 = 228 ≡ 20 → U ; C → 19 × (−3) = −57 ≡ 21 → V ; S → 19 × 13 = 247 ≡ 13 → N.

? Que vaut 11⁻¹ modulo 26 ?
- 15
- 21
+ 19
- 9
= 11 × 19 = 209 = 8 × 26 + 1. Les paires à connaître : (3, 9), (5, 21), (7, 15), (11, 19), (17, 23).

? On chiffre avec l'affine (3, 5), puis on rechiffre avec (5, 2). Quelle clé unique fait la même chose ?
+ `(15, 1)`
- `(8, 7)`
- `(15, 7)`
- `(15, 25)`
= 5(3p + 5) + 2 = 15p + 27 ≡ 15p + 1. Composer deux affines n'apporte aucune sécurité.

? Quelles lettres restent inchangées par l'affine (3, 4) ?
- Seulement L
+ L et Y
- Seulement Y
- A et N
= 3p + 4 ≡ p donne 2p ≡ −4 ≡ 22 (mod 26), puis p ≡ 11 (mod 13) : p = 11 (L) ou p = 24 (Y).

? Un affine envoie E sur R et T sur W. Quelle est sa clé ?
+ `(9, 7)`
- `(3, 5)`
- `(5, 1)`
- `(17, 8)`
= 4k₁ + k₂ ≡ 17 et 19k₁ + k₂ ≡ 22. Par soustraction : 15k₁ ≡ 5, et 15⁻¹ = 7, donc k₁ ≡ 35 ≡ 9, puis k₂ ≡ 17 − 36 ≡ 7.

? 4k₁ ≡ 3 (mod 26) a combien de solutions ?
+ Zéro : 4k₁ est pair et 3 est impair
- Une seule, k₁ = 7
- Deux, comme pour 4k₁ ≡ 20
- Treize
= Une équation a·x ≡ r (mod 26) a des solutions seulement si pgcd(a, 26) divise r. Ici pgcd = 2 ne divise pas 3 : on change d'hypothèse.

? Combien de clés affines valides existe-t-il, identité comprise ?
- 676
- 26
- 650
+ 312
= 12 valeurs possibles pour k₁ (les nombres premiers avec 26) et 26 pour k₂ : 12 × 26 = 312. 676 = 26 × 26 compterait les clés non inversibles.

? On applique 9 fois de suite un César de décalage 3. Quel décalage unique donne le même résultat ?
- 27
- 3
- 12
+ 1
= 9 × 3 = 27 ≡ 1 (mod 26). Les César forment un groupe : composer ne renforce rien.

? Après avoir trouvé une clé par les fréquences, que doit-on écrire pour avoir tous les points ?
- Le nombre total de clés affines possibles
- La table complète des fréquences du français
+ Un extrait déchiffré qui a du sens
- La preuve que 26 n'est pas un nombre premier
= La clé n'est qu'une hypothèse tant qu'on n'a pas montré un clair lisible. C'est la phrase que le correcteur cherche.
```

## Pour viser 18+

```exercice Pour viser 18+
? {cesar} Un long chiffré affine a pour lettres les plus fréquentes C puis I. Tu supposes E → C et A → I. Trouve k₁.
reponse: 5
indice: A = 0, donc A → I donne directement k₂. Puis 4k₁ + k₂ ≡ 2.
= A → I donne k₂ = 8. Puis 4k₁ + 8 ≡ 2, donc 4k₁ ≡ −6 ≡ 20 (mod 26). 4 n'est pas inversible : on divise tout par 2, module compris, 2k₁ ≡ 10 (mod 13), donc k₁ ≡ 5 (mod 13). Candidats 5 et 18 ; 18 est pair, refusé. **k₁ = 5**, clé (5, 8). On vérifie en déchiffrant quelques lettres.
? {cesar} Avec la clé (5, 8), déchiffre IHHWVC.
reponse: AFFINE
indice: 5⁻¹ = 21, puis p = 21 × (c − 8) mod 26.
= I = 8 → 21 × 0 = 0 → A ; H = 7 → 21 × (−1) = −21 ≡ 5 → F ; W = 22 → 21 × 14 = 294 ≡ 8 → I ; V = 21 → 21 × 13 = 273 ≡ 13 → N ; C = 2 → 21 × (−6) = −126 ≡ 4 → E. **AFFINE**.
```
