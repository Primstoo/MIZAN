---
id: examen-blanc-2
titre: Examen blanc n°2 corrigé · format Pr Zouina
seance: Examen blanc · 1 h 30, sans documents ni calculatrice
importance: 5
---

## Avant de commencer

> [!attention] Aucun sujet d'examen du Pr Zouina n'est disponible. Ce second sujet suit le même modèle que le premier (représentation, Boole, 8086, assembleur) avec des valeurs et des pièges nouveaux. Tous les calculs du corrigé ont été vérifiés par programme. Barème indicatif sur 20.

```html
<details class="prereq"><summary><b>Vérifie ton prérequis.</b> Sur 8 bits en Ca2, quel est l'intervalle des valeurs représentables ?</summary><p>De −128 à +127. Tu en as besoin pour juger les dépassements de l'exercice 2.</p></details>
```

## Comment aborder ce chapitre

> [!astuce] Sans calculatrice, le temps part dans les conversions. Écris une fois pour toutes, en haut de ton brouillon, les puissances de 2 jusqu'à 2¹¹ et la table des 16 chiffres hexa en binaire : tu les recopies ensuite sans réfléchir.

> [!piege] Donner un résultat sans le détail. Une conversion sans divisions posées, un Karnaugh sans tableau ou une trace sans tableau de registres perdent la moitié des points, même si le résultat est juste.

À la fin, tu sais traiter un sujet complet en 1 h 30 et tu sais où tu perds des points.

## Exercice 1 · Conversions (3 pts)

```exercice Exercice 1 · Conversions entre bases
? {n27} **1.** Convertir en décimal (101101,11)₂ et (2F,8)₁₆.
= 32 + 8 + 4 + 1 + 0,5 + 0,25 = **45,75** · 2 × 16 + 15 + 8/16 = **47,5**.
? {n27} **2.** Convertir 157 en base 8 puis en base 16 (détailler les divisions).
= 157 = 8 × 19 + 5 ; 19 = 8 × 2 + 3 ; 2 → **(235)₈** · 157 = 16 × 9 + 13 → **(9D)₁₆**.
? {n27} **3.** Convertir (723)₈ en hexadécimal sans passer par la base 10.
reponse: 1D3 | 1D3h
= 7 → 111, 2 → 010, 3 → 011 : 111010011 ; par 4 depuis la droite : 1 1101 0011 → **1D3**.
```

## Exercice 2 · Complément à 2 (4 pts)

```exercice Exercice 2 · Entiers signés sur 8 bits
? {n27} **1.** Coder −90 et −45 en Ca2 sur 8 bits (en binaire et en hexa).
= 90 = 01011010 → Ca1 10100101 → **10100110 = A6h** · 45 = 00101101 → Ca1 11010010 → **11010011 = D3h**.
? {n27} **2.** Calculer −90 + (−45) sur 8 bits. Le résultat est-il juste ? Donner CF et OF.
= A6h + D3h = (1)79h = +121 → **faux** : −135 < −128. **CF = 1, OF = 1** (deux négatifs donnent un positif).
? {n27} **3.** Calculer 45 − 90 en le transformant en addition. Le résultat est-il juste ?
= 00101101 + 10100110 = **11010011 = −45** ✓. Pas de retenue sortante, **OF = 0** : le résultat est juste.
? {n27} **4.** Combien de bits faut-il au minimum pour coder −135 en Ca2 ?
reponse: 9
= Sur 9 bits, le Ca2 va de −256 à +255.
```

## Exercice 3 · Nombres réels (3 pts)

```exercice Exercice 3 · IEEE 754 simple précision
? {n27} **1.** Coder −12,5 en IEEE 754 simple précision (en hexa).
reponse: C1480000 | C1480000h
= 12,5 = 1100,1 = 1,1001 × 2³ ; S = 1 ; E = 130 = 10000010 ; M = 1001 0… → 1100 0001 0100 1000 0… = **C1480000h**.
? {n27} **2.** Quelle valeur décimale représente 3F600000h ?
reponse: 0,875 | 0.875
= 0011 1111 0110 0000… : S = 0, E = 126 donc e = −1, M = 11 → 1,11 × 2⁻¹ = 0,111 = **0,875**.
? {n27} **3.** Coder 0,75 en IEEE 754 (en hexa).
reponse: 3F400000 | 3F400000h
= 0,75 = 0,11 = 1,1 × 2⁻¹ ; E = 126 ; M = 1 0… → **3F400000h**.
```

## Exercice 4 · Algèbre de Boole (4 pts)

```exercice Exercice 4 · Karnaugh à 4 variables
? {n27} **1.** F(A, B, C, D) = Σm(0, 1, 2, 5, 8, 9, 10). Écrire la seconde forme canonique sous forme de liste de maxtermes.
= Les 9 lignes restantes : **ΠM(3, 4, 6, 7, 11, 12, 13, 14, 15)**. Contrôle : 7 + 9 = 16 ✓.
? {n27} **2.** Simplifier F par un tableau de Karnaugh.
= Groupe B'C' (m0, m1, m8, m9) ; les quatre coins B'D' (m0, m2, m8, m10) ; m5 se groupe avec m1 : A'C'D. **F = B'C' + B'D' + A'C'D**.
? {n27} **3.** Combien de littéraux contient l'expression minimale ?
reponse: 7
= 2 + 2 + 3.
```

## Exercice 5 · Processeur 8086 et mémoire (3 pts)

```exercice Exercice 5 · Adresses, drapeaux et CO
? {n27} **1.** Adresse physique de 2000:3456.
reponse: 23456 | 23456h
= 20000h + 3456h = **23456h**.
? {n27} **2.** AL = 30h, BL = 50h. Après SUB AL, BL, donner AL, CF, ZF, SF et OF.
= 30h − 50h = **E0h** (−32) ; **CF = 1** (emprunt, 48 < 80) ; **ZF = 0** ; **SF = 1** ; **OF = 0** (deux positifs, résultat juste en signé).
? {n27} **3.** Mémoire de 8 Ko organisée en mots de 8 bits : taille du compteur ordinal ?
reponse: 13
= 8 × 1024 = 2¹³ mots.
```

## Exercice 6 · Assembleur (3 pts)

```exercice Exercice 6 · Trace et programme
? {n27} **1.** MOV AL, 0B5h ; MOV BL, AL ; AND AL, 0Fh ; SHR BL, 4 ; ADD AL, BL. Valeurs finales de AL et BL ?
= AND garde le chiffre de droite : AL = **05h** ; SHR de 4 garde celui de gauche : BL = **0Bh** ; ADD : AL = **10h**. Le programme additionne les deux chiffres hexa d'un octet.
? {n27} **2.** Que contient BL après ce programme, avec AL = B5h au départ ? MOV CX, 8 ; MOV BL, 0 ; L: SHR AL, 1 ; ADC BL, 0 ; LOOP L.
reponse: 5
= Chaque SHR envoie un bit dans CF ; ADC BL, 0 ajoute CF. On compte les 1 de B5h = 10110101 : **5**.
? {n27} **3.** Pourquoi écrit-on 0B5h et non B5h dans le source ?
= Un nombre doit commencer par un chiffre ; sans le 0, l'assembleur lit **B5h comme un nom** (une étiquette ou une variable).
```

## Barème et erreurs qui coûtent des points

| Exercice | Points | Ce qui fait perdre la moitié des points |
|---|---|---|
| 1. Conversions | 3 | divisions non posées ; passage par la base 10 entre octal et hexa |
| 2. Ca2 | 4 | confondre CF et OF ; ne pas dire si le résultat est juste |
| 3. IEEE 754 | 3 | écrire le 1 implicite ; oublier le biais 127 |
| 4. Karnaugh | 4 | oublier les quatre coins ; groupes de 3 cases |
| 5. 8086 | 3 | segment non décalé ; CF faux après SUB |
| 6. Assembleur | 3 | oublier que SHR envoie le bit sortant dans CF |

## Flashcards

```cartes
{n27@71} Additionner les deux chiffres hexa d'un octet en assembleur ? :: AND AL, 0Fh garde le chiffre de droite ; SHR de 4 garde celui de gauche.
{n27@72} Compter les bits à 1 d'un octet ? :: 8 tours de SHR AL, 1 suivi de ADC BL, 0 (CF est ajouté à BL).
{n27@73} Pourquoi 0B5h et pas B5h ? :: Un nombre doit commencer par un chiffre, sinon c'est un nom.
```

## QCM du chapitre

```qcm
? {n27} −90 en Ca2 sur 8 bits ?
- 5Ah
+ A6h
- A5h
- DAh
= Ca1 de 01011010 puis + 1.

? {n27} −90 + (−45) sur 8 bits : CF et OF ?
- CF = 0, OF = 1
- CF = 1, OF = 0
+ CF = 1, OF = 1
- CF = 0, OF = 0
= A6h + D3h = (1)79h : deux négatifs donnent un positif.

? {n27} 3F600000h représente…
+ 0,875
- 1,75
- 0,4375
- −0,875
= 1,11 × 2⁻¹.

? {n27} F = Σm(0, 1, 2, 5, 8, 9, 10) contient le groupe des quatre coins…
- non, m10 n'est pas un coin
+ oui : B'D'
- oui : A'C'
- non, il faut aussi m15
= m0, m2, m8 et m10 sont les quatre coins.

? {n27} AL = 30h, SUB AL, 50h : CF et OF ?
- CF = 0, OF = 1
+ CF = 1, OF = 0
- CF = 1, OF = 1
- CF = 0, OF = 0
= Emprunt en non signé ; −32 est juste en signé.

? {n27} AL = B5h, AND AL, 0Fh : AL vaut…
- 0Bh
+ 05h
- B0h
- F5h
= On garde les 4 bits de droite.
```
