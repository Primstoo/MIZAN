---
id: reseaux-rayons-x
titre: Réseau cristallin et diffraction des rayons X
seance: Chapitre 1 · Chimie du solide (réseau, Bravais, Miller, RX)
importance: 4
---

## Avant de commencer

Il faut savoir calculer un sinus inverse et convertir : 1 Å = 100 pm = 10⁻¹⁰ m.

```exercice Vérifie ton prérequis
? 398 pm en ångströms ?
= 3,98 Å.
reponse: 3.98
```

## Comment aborder ce chapitre

> [!astuce] **Pense « un motif répété ».** Un cristal = un réseau (des points) + un motif (les atomes posés sur chaque point). On étudie la plus petite boîte qui se répète : la maille.

> [!piege] Compter un atome de sommet comme 1. Un sommet de cube est partagé par 8 mailles : il compte pour 1/8. Une face : 1/2. Une arête : 1/4.

À la fin, tu sais compter Z, nommer un réseau de Bravais et placer le premier pic de diffraction.

## Idée 1 · Maille et comptage

```grille Contribution d'un atome à la maille cubique
#cols: Position, Partagé entre, Compte pour
*Sommet, 8 mailles, 1/8
*Arête, 4 mailles, 1/4
*Face, 2 mailles, 1/2
*Centre, 1 maille, 1
```

```grille Les trois réseaux cubiques
#cols: Réseau, Symbole, Nœuds par maille
*Cubique simple, P, 8 × 1/8 = 1
*Cubique centré, I, 1 + 1 = 2
*Cubique à faces centrées, F, 1 + 6 × 1/2 = 4
```

Il existe 7 systèmes cristallins et 14 réseaux de Bravais.

## Idée 2 · Plans et indices de Miller

```html
<svg viewBox="0 0 320 130" role="img" aria-label="Cube avec le plan (111) coupant les trois axes à 1" style="max-width:300px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M60 110h100v-80H60zM60 30l40-20h100l-40 20M160 110l40-20V10"/><path d="M100 10v80h100" stroke-dasharray="4 4"/><path d="M60 30L160 110L200 10z" fill="#D9824F" fill-opacity=".3" stroke="#D9824F"/></g>
<g fill="currentColor" font-size="11"><text x="215" y="60">plan (111)</text></g>
</svg>
```

```etapes Trouver (hkl)
1. Lis les intersections du plan avec les axes, en unités de a, b, c.
2. Prends les inverses.
3. Ramène à des entiers les plus petits possibles.
```

En cubique : $d_{hkl} = \dfrac{a}{\sqrt{h^2+k^2+l^2}}$.

## Idée 3 · Diffraction : loi de Bragg

$$2\,d_{hkl}\sin\theta = n\lambda$$

```grille Premier pic observé (réflexions permises)
#cols: Réseau, Condition, Premier pic
*P, aucune extinction, (100)
*I, h + k + l pair, (110)
*F, h k l tous pairs ou tous impairs, (111)
```

**Exemple.** Réseau P, a = 3,98 Å, λ = 1,541 Å : $d_{100} = 3{,}98$ Å, $\sin\theta = \frac{1{,}541}{7{,}96}$, θ ≈ 11,2°, **2θ ≈ 22,3°**.

## Niveau examen · indexer un diagramme de poudre

**Ce qu'on te donne en général** : une liste d'angles $2\theta$ et la longueur d'onde ($\lambda_{K\alpha}(\text{Cu}) = 1{,}5406\ \text{Å}$). **Ce qu'on te demande** : le réseau (P, I ou F) et le paramètre $a$.

**1. La clé : les rapports de $\sin^2\theta$.** En cubique, $\sin^2\theta = \dfrac{\lambda^2}{4a^2}\,(h^2 + k^2 + l^2)$. Divise chaque $\sin^2\theta$ par le premier : tu obtiens les rapports des $N = h^2 + k^2 + l^2$ permis.

| Réseau | Raies permises | Premières valeurs de $N$ | Rapports |
|---|---|---|---|
| P | toutes | 1, 2, 3, 4, 5, 6, **8** | 1 : 2 : 3 : 4 : 5 : 6 : 8 |
| I (centré) | $h + k + l$ pair | 2, 4, 6, 8, 10, 12, **14** | 1 : 2 : 3 : 4 : 5 : 6 : 7 |
| F (faces centrées) | $h, k, l$ de même parité | 3, 4, 8, 11, 12 | 1 : 1,33 : 2,67 : 3,67 : 4 |

> [!piege] P et I donnent **les mêmes six premiers rapports**. Seule la septième raie tranche : rapport 8 pour P (car $N = 7$ est impossible), rapport 7 pour I ($N = 14$). Avec trois raies seulement, il faut un autre argument : la masse volumique, ou le fait qu'aucun métal courant n'est cubique P.

**2. Exemple résolu : un métal cubique.** Raies à $2\theta = 44{,}68°$, $65{,}03°$, $82{,}35°$.

```etapes Indexer
sin²θ :: $0{,}1445$ ; $0{,}2890$ ; $0{,}4334$
Rapports :: 1 : 2 : 3, donc P ou I ; un métal → **I** (cubique centré), raies (110), (200), (211)
Paramètre :: $d_{110} = \lambda / (2\sin\theta) = 2{,}027\ \text{Å}$, puis $a = d\sqrt2 = 2{,}866\ \text{Å}$
Contrôle :: avec $a$, recalcule $2\theta_{211}$ : on retrouve $82{,}35°$
```

C'est le fer α. Les angles ont été recalculés à partir de $a = 2{,}866\ \text{Å}$.

**3. Pour le cuivre** (cubique F, $a = 3{,}615\ \text{Å}$) : (111) à $43{,}32°$, (200) à $50{,}45°$, (220) à $74{,}13°$.

> [!astuce] Combien de raies au maximum ? $\sin\theta \le 1$ impose $N \le 4a^2/\lambda^2$. Pour le cuivre, $N \le 22$ : on voit au plus 8 raies ($N$ = 3, 4, 8, 11, 12, 16, 19, 20). Une question classique pour viser 18.

> [!retenir] Le premier pic : **(100)** pour P, **(110)** pour I, **(111)** pour F. Plus le réseau est « rempli », plus le premier pic correspond à un $N$ élevé.

```exercice Indexation
? Un cubique F a son premier pic à $2\theta = 38{,}2°$ avec $\lambda = 1{,}5406\ \text{Å}$. Calcule $a$ en Å.
reponse: 4.08 ~0.02
= Premier pic (111). $\theta = 19{,}1°$, $d = \lambda/(2\sin\theta) \approx 2{,}354\ \text{Å}$, $a = d\sqrt3 \approx 4{,}08\ \text{Å}$ (c'est l'or ou l'argent).
```

## Ce qui tombe à l'examen

> [!prof] Annales reçues : l'examen de Chimie minérale 1 de la filière BCG (1 h 30 : partie A sur un composé ionique, partie B sur un diagramme d'Ellingham) et un contrôle corrigé de cristallochimie de 2015-2016 (liaisons, carbone, cobalt HC). Deux sujets seulement : les fréquences ci-dessous restent indicatives. La diffraction tombe à la fin de la partie A de l'examen : réseau de Bravais, premier pic, distance $d$ et angle $2\theta$. Le comptage des nœuds sert dans toutes les questions de masse volumique.

```etapes
Réseau :: P, I ou F, d'après le nombre de motifs par maille ($Z$ = 1, 2 ou 4 en cubique)
Premier pic :: P → (100), I → (110), F → (111) : ce sont les plus petits $h^2 + k^2 + l^2$ permis
Distance :: $d_{hkl} = a / \sqrt{h^2 + k^2 + l^2}$
Angle :: Bragg $2d\sin\theta = \lambda$, puis donner $2\theta$, qui est ce qu'on lit sur le diffractogramme
```

> [!astuce] Les règles d'extinction du cubique en une phrase : en I, $h + k + l$ pair ; en F, $h, k, l$ tous pairs ou tous impairs. Si ton premier pic en F est (100) ou (110), tu as oublié l'extinction.

> [!attention] Ce qui coûte des points : donner $\theta$ au lieu de $2\theta$, mélanger pm, Å et cm dans un même calcul, et oublier de dire quel pic est le premier avant de calculer.

## S'exercer

```exercice Application
? Combien de nœuds dans une maille cubique F ?
= 8 × 1/8 + 6 × 1/2 = 4.
reponse: 4

? Réseau F, a = 6,02 Å : 2θ du premier pic (λ = 1,541 Å) ?
= Premier pic (111) : $d = 6{,}02/\sqrt3 = 3{,}476$ Å ; θ = arcsin(1,541/6,951) ≈ 12,8° ; **2θ ≈ 25,6°**.
reponse: 25.6
```

## Flashcards

```cartes
Sommet / face / arête :: 1/8, 1/2, 1/4.
Nœuds par maille P, I, F :: 1, 2, 4.
Loi de Bragg :: $2d\sin\theta = n\lambda$.
Premier pic en F :: (111).
```

## QCM du chapitre

```qcm
? Un atome au centre d'une face compte pour :
- 1/8
+ 1/2
- 1
= Partagé entre 2 mailles.

? Nombre de réseaux de Bravais :
- 7
+ 14
- 32
= 7 systèmes, 14 réseaux.

? $d_{110}$ en cubique vaut :
+ $a/\sqrt2$
- $a\sqrt2$
- $a/2$
= $\sqrt{1+1+0}$.

? En réseau I, la réflexion (100) est :
- observée
+ éteinte
- la plus intense
= h + k + l = 1, impair.

? Le premier pic d'un réseau F est :
- (100)
- (110)
+ (111)
= Indices de même parité.

? Plan coupant les axes en 1, 1, ∞ :
+ (110)
- (111)
- (001)
= Inverses : 1, 1, 0.

? Si d augmente, θ :
+ diminue
- augmente
- ne change pas
= $\sin\theta = \lambda/(2d)$.

? Un cube centré contient :
+ 2 nœuds
- 1 nœud
- 4 nœuds
= Sommets + centre.

? La raie Kα du cuivre vaut environ :
+ 1,54 Å
- 15,4 Å
- 0,154 Å
= Source classique des diffractomètres.

? Un cristal est :
+ un réseau + un motif
- un ensemble désordonné
- un seul atome
= Définition.

? Le premier pic d'un réseau cubique I (centré) est
+ (110)
- (100)
- (111)
- (200)
= $h + k + l$ doit être pair.

? Le premier pic d'un réseau cubique F est
- (100)
+ (111)
- (110)
- (200)
= $h, k, l$ de même parité.

? Rapports de $\sin^2\theta$ : 1 : 1,33 : 2,67. Le réseau est
- cubique P
- cubique I
+ cubique F
- hexagonal
= N = 3, 4, 8.

? Rapports 1 : 2 : 3 sur les trois premières raies : on peut conclure
- cubique F
- cubique P avec certitude
- cubique I avec certitude
+ P ou I, pas encore lequel
= Les six premiers rapports sont identiques pour P et I.

? La raie qui sépare un cubique P d'un cubique I est
+ la septième
- la première
- la deuxième
- la quatrième
= Rapport 8 pour P, 7 pour I.

? Un plan (200) dans un cubique a une distance réticulaire
- $a$
+ $a/2$
- $a/4$
- $a\sqrt2$
= $a/\sqrt{4}$.

? Quand $a$ augmente, les pics de diffraction se déplacent vers
- les grands $2\theta$
- aucun côté
+ les petits $2\theta$
- les intensités négatives
= $d$ augmente, $\sin\theta$ diminue.

? La condition pour qu'une réflexion existe :
- $\lambda \ge 2d$
- $d \le \lambda/4$
- $\lambda = d$
+ $\lambda \le 2d$
= $\sin\theta \le 1$.

? En cubique, $d_{hkl}$ vaut
+ $a/\sqrt{h^2+k^2+l^2}$
- $a\sqrt{h^2+k^2+l^2}$
- $a/(h+k+l)$
- $a(h+k+l)$
= Formule du cours, valable en cubique.
```

## Pour viser 18+

```exercice Distance réticulaire
? Réseau cubique de paramètre $a = 4{,}00$ Å : que vaut $d_{220}$, en Å (deux décimales) ?
reponse: 1.41 ~0.01
= $d = a/\sqrt{4 + 4 + 0} = 4/\sqrt8 \approx 1{,}41$ Å.
```

```exercice Premier pic du cuivre
? Le cuivre est CFC avec $a = 3{,}61$ Å. Angle $2\theta$ du premier pic avec $\lambda = 1{,}541$ Å, en degrés (une décimale) ?
reponse: 43.4 ~0.1
= Premier pic (111) : $d = 3{,}61/\sqrt3 \approx 2{,}084$ Å, $\sin\theta = 1{,}541 / (2 \times 2{,}084)$, donc $2\theta \approx 43{,}4°$.
```
