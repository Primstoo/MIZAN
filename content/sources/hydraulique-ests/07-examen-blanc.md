---
id: examen-blanc
titre: Révision et examen blanc
seance: Révision · séries de TD 1 et 2
importance: 5
---

## Avant de commencer

Ce chapitre suppose que tu as fait les QCM des chapitres 1 à 6.

```exercice Vérifie ton prérequis
? Combien vaut 1 kgf/cm² en mètres de colonne d'eau ?
reponse: 10
= $10^4$ kgf/m² divisé par 1000 kgf/m³ = 10 m.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « un point connu, puis on descend ou on monte ».** Presque tout exercice de statique se résout en partant d'une surface libre et en ajoutant ou retirant $\rho g h$.

> [!piege] Oublier de convertir : kgf/cm², Pa, mm de mercure, densité. Écris toujours l'unité à chaque ligne.

À la fin, tu sais traiter en temps limité les exercices types des séries de TD.

## Idée 1 · La fiche de révision

| Notion | Formule | Piège |
|---|---|---|
| Pression hydrostatique | $P = P_0 + \rho g h$ | $h$ compté vers le bas |
| Manomètre en U | égalité des pressions sur une même horizontale dans le même liquide | changer de liquide = changer de $\rho$ |
| Poussée paroi plane | $F = \rho g h_G S$ | $h_G$ = profondeur de G |
| Centre de poussée | $z_C = z_G + I_G/(S z_G)$ | distances le long de la paroi |
| Archimède | $F_A = \rho g V_{imm}$ | $\rho$ du liquide, pas du corps |
| Débit | $Q = U S$ | unités SI |
| Reynolds | $Re = U D/\nu$, critique 3000 | D en m |
| Pompe | $W_H = \rho g Q\,HMT$, $\eta = W_H/W_E$ | $W_E > W_H$ |

## Idée 2 · Sujet blanc (1 h 30)

```etapes Énoncé
Exercice 1 (5 pts) :: Un réservoir ouvert contient 2 m d'huile (d = 0,8) sur 3 m d'eau. Pression effective au fond en kPa ($g = 9{,}81$) ?
Exercice 2 (6 pts) :: Vanne rectangulaire verticale, largeur 2 m, hauteur 3 m, bord supérieur 1 m sous la surface d'eau ($g = 10$). Force et profondeur du centre de poussée ?
Exercice 3 (4 pts) :: Un bloc de 0,5 m³ de densité 0,9 est posé dans l'eau. Quelle fraction de son volume est immergée ?
Exercice 4 (5 pts) :: Une pompe élève 20 L/s d'eau entre deux bassins ouverts distants de 25 m en hauteur, pertes totales 3 m, rendement 0,65. Puissance électrique ?
```

```etapes Corrigé
Exercice 1 :: $P = 800 \times 9{,}81 \times 2 + 1000 \times 9{,}81 \times 3 = 15\,696 + 29\,430 = 45\,126$ Pa ≈ 45,1 kPa.
Exercice 2 :: $h_G = 1 + 1{,}5 = 2{,}5$ m ; $S = 6$ m² ; $F = 1000 \times 10 \times 2{,}5 \times 6 = 150$ kN. $I_G = 2 \times 3^3/12 = 4{,}5$ m⁴ ; $z_C = 2{,}5 + 4{,}5/(6 \times 2{,}5) = 2{,}8$ m.
Exercice 3 :: À l'équilibre, poids = poussée : $0{,}9\,\rho_e V g = \rho_e V_{imm} g$, donc 90 % du volume est immergé.
Exercice 4 :: $HMT = 25 + 3 = 28$ m ; $W_H = 1000 \times 9{,}81 \times 0{,}02 \times 28 = 5494$ W ; $W_E = 5494/0{,}65 \approx 8452$ W ≈ 8,5 kW.
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur les séries de TD 1 et 2. L'examen est fait de problèmes chiffrés. Le correcteur regarde la loi posée, les conversions d'unités et le résultat avec son unité : une valeur juste sans unité perd des points. Fais l'examen blanc en temps limité, puis compare ta copie au corrigé.

```etapes
Lire :: tout le sujet et convertir toutes les données en SI
Poser :: la loi utilisée avant chaque calcul
Calculer :: avec l'unité à chaque ligne
Vérifier :: l'ordre de grandeur et le sens physique (une pression qui augmente en descendant)
```

> [!astuce] Un schéma du dispositif avec les points numérotés et les altitudes notées vaut souvent un point à lui seul, et il évite les erreurs de signe.

> [!attention] Ce qui coûte des points : un résultat sans unité, et une conversion kgf/cm² ou mm de mercure oubliée.

## S'exercer

```exercice Refais le sujet seul
? Exercice 1 : pression effective au fond, en kPa (à 0,1 près) ?
reponse: 45.1 ~0.1
= $15{,}70 + 29{,}43 = 45{,}13$ kPa.

? Exercice 2 : force sur la vanne, en kN ?
reponse: 150
= $\rho g h_G S = 10\,000 \times 2{,}5 \times 6$.

? Exercice 2 : profondeur du centre de poussée, en m ?
reponse: 2.8 ~0.01
= $2{,}5 + 4{,}5/15 = 2{,}8$ m.

? Exercice 3 : pourcentage du volume immergé ?
reponse: 90
= Égal à la densité × 100.

? Exercice 4 : puissance électrique en kW (à 0,1 près) ?
reponse: 8.5 ~0.1
= $5494/0{,}65 \approx 8{,}45$ kW.
```

## Flashcards

```cartes
Convertir 1 kgf/cm² :: ≈ $10^5$ Pa ≈ 10 m d'eau.
Densité :: $d = \rho/\rho_{eau}$, sans unité.
Fraction immergée d'un flotteur :: $\rho_{corps}/\rho_{liquide}$.
Vanne verticale affleurante :: C aux 2/3 de la hauteur.
Pression de plusieurs couches :: somme des $\rho_i g h_i$.
```

## QCM du chapitre

```qcm
? Sous 2 m d'huile (d = 0,8), la pression effective vaut environ…
+ 15,7 kPa
- 19,6 kPa
- 1,6 kPa
= $800 \times 9{,}81 \times 2$.

? Dans un manomètre en U, on égale les pressions…
- en haut des deux branches du tube
+ sur une horizontale dans le même liquide continu
- aux deux extrémités ouvertes du tube
= Principe de l'hydrostatique.

? Un corps de densité 0,6 flottant dans l'eau est immergé à…
- 40 %
+ 60 %
- 100 %
= Fraction = densité.

? 1 kgf/cm² correspond environ à…
+ 10 m de colonne d'eau
- 1 m de colonne d'eau
- 76 m de colonne d'eau
= $10^4$ kgf/m² ÷ 1000 kgf/m³.

? Si la profondeur d'une vanne augmente (même taille), la force…
+ augmente
- diminue
- ne change pas
= $h_G$ augmente.

? Le mercure est utilisé dans les manomètres car il est…
- léger
+ très dense
- transparent
= Petites hauteurs pour de grandes pressions.

? $\rho g Q\,HMT$ représente…
+ la puissance hydraulique
- la puissance électrique
- le débit massique
= Puissance donnée au liquide.

? Le rendement 0,65 signifie que…
- 65 % de l'eau aspirée est réellement pompée
+ 65 % de la puissance électrique va au liquide
- la HMT baisse de 35 % à cause des pertes
= $\eta = W_H/W_E$.

? Le centre de poussée sur une vanne verticale affleurante est…
- à mi-hauteur
- au tiers de la hauteur depuis le haut
+ aux deux tiers de la hauteur depuis le haut
= Pression triangulaire.

? Pour Re = 291 000, le régime est…
- laminaire
+ turbulent
- critique
= Très au-dessus de 3000.
```
