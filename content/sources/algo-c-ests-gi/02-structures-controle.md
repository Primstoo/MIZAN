---
id: structures-controle
titre: Structures de contrôle · SI, CAS, POUR, TANT QUE, RÉPÉTER et trace
seance: Chapitre 2 (Pr Lasfar) · exercices somme, remise, trace
importance: 5
---

## Avant de commencer

Il faut savoir écrire une condition avec `ET` / `OU` (chapitre 1).

```exercice Vérifie ton prérequis
? Combien d'entiers $x$ vérifient `(x ≥ 2) ET (x ≤ 5)` ?
reponse: 4
= 2, 3, 4, 5.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « combien de tours ? ».** Si on connaît le nombre de tours à l'avance : **POUR**. Si on s'arrête sur une condition : **TANT QUE** (peut faire 0 tour) ou **RÉPÉTER** (fait au moins 1 tour).

> [!piege] Écrire une boucle TANT QUE dont la variable de la condition **ne change jamais** dans le corps : la boucle ne s'arrête plus.

À la fin, tu choisis la bonne structure et tu fais la trace d'un algorithme à la main.

## Idée 1 · Les structures conditionnelles

```text
SI montant > 10000 ALORS remise ← 0.03
SINON SI montant > 5000 ALORS remise ← 0.025
SINON SI montant >= 2000 ALORS remise ← 0.015
SINON remise ← 0
FINSI
```

`CAS v PARMI 1 : … 2 : … AUTRE : … FINCAS` remplace une cascade de SI quand on teste **une seule variable** contre des valeurs.

```c
#include <stdio.h>
double net(double m) {
    double r = 0;
    if (m > 10000) r = 0.03;
    else if (m > 5000) r = 0.025;
    else if (m >= 2000) r = 0.015;
    return m * (1 - r);
}
int main(void) {
    printf("%.2f %.2f %.2f\n", net(1500), net(4000), net(12000));
    return 0;
}
```

```sortie
1500.00 3940.00 11640.00
```

## Idée 2 · Les trois boucles

| Boucle | Test | Nombre minimum de tours |
|---|---|---|
| `POUR i ← 1 A N FAIRE` | compteur automatique | N connu |
| `TANT QUE cond FAIRE … FINTANTQUE` | **avant** chaque tour | 0 |
| `REPETER … JUSQU'A cond` | **après** chaque tour | 1 |

```html
<svg viewBox="0 0 300 140" style="width:100%;max-width:360px;display:block;margin:10px auto" role="img" aria-label="TANT QUE teste avant le corps ; RÉPÉTER exécute le corps puis teste">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<text x="20" y="18">TANT QUE</text>
<rect x="20" y="28" width="90" height="26" fill="none" stroke="#D9824F" stroke-width="2"/><text x="35" y="46">condition ?</text>
<rect x="20" y="78" width="90" height="26" fill="none" stroke="currentColor"/><text x="48" y="96">corps</text>
<line x1="65" y1="54" x2="65" y2="78" stroke="currentColor"/>
<text x="170" y="18">RÉPÉTER</text>
<rect x="170" y="28" width="90" height="26" fill="none" stroke="currentColor"/><text x="198" y="46">corps</text>
<rect x="170" y="78" width="90" height="26" fill="none" stroke="#D9824F" stroke-width="2"/><text x="185" y="96">condition ?</text>
<line x1="215" y1="54" x2="215" y2="78" stroke="currentColor"/>
<text x="20" y="130">test d'abord</text><text x="170" y="130">corps d'abord</text>
</g></svg>
```

```etapes Somme 1 + 2 + … + N (trois versions du cours)
POUR :: `S ← 0 ; POUR i ← 1 A N FAIRE S ← S + i`.
TANT QUE :: `S ← 0 ; i ← 1 ; TANT QUE i ≤ N FAIRE S ← S + i ; i ← i + 1`.
RÉPÉTER :: `S ← 0 ; i ← 1 ; REPETER S ← S + i ; i ← i + 1 JUSQU'A i > N` (faux si N = 0 : un tour est fait quand même).
```

## Idée 3 · Faire la trace d'un algorithme

On suit les valeurs des variables ligne par ligne, dans un tableau.

```etapes Exercice 6 du cours
Départ :: I ← 1, on écrit « Itération 1 ».
REPETER, tour I = 1 :: J ← 1 ; tant que J < 4 : on écrit « Itération J », J augmente, on écrit I et J : (1,2), (1,3), (1,4).
Fin du tour :: I ← 2 ; on recommence jusqu'à I = 5.
Bilan :: le corps du RÉPÉTER tourne 4 fois (I = 1 à 4), la boucle interne 3 fois à chaque tour : 12 couples (I, J) affichés.
```

```c
#include <stdio.h>
int main(void) {
    int i = 1, j, n = 0;
    do {
        j = 1;
        while (j < 4) { j++; n++; }
        i++;
    } while (i != 5);
    printf("tours internes : %d, I final : %d\n", n, i);
    return 0;
}
```

```sortie
tours internes : 12, I final : 5
```

## Ce qui tombe à l'examen

> [!prof] Le devoir surveillé d'algorithmique 2023-2024 (EST Salé, GI) compte quatre exercices courts : une fonction qui teste une propriété d'un entier, un parcours de tableau à deux dimensions, une boucle TANT QUE avec compteur, un parcours avec test. Le TP 1 ajoute les expressions sur pointeurs. On écrit à la main, sans compilateur : chaque erreur de syntaxe ou de borne se paie. Question type : écrire une boucle (exercice de Syracuse), ou faire la trace d'un algorithme donné.

```etapes
Choisir la boucle :: POUR si le nombre de tours est connu, TANT QUE sinon
Condition d'arrêt :: écrire ce qui doit être vrai pour continuer
Progression :: vérifier qu'une variable de la condition change dans le corps
Trace :: un tableau, une colonne par variable, une ligne par tour
```

> [!astuce] Teste ta boucle à la main sur le plus petit cas (n = 1, tableau d'une case) : la plupart des erreurs de borne apparaissent là.

> [!attention] Ce qui coûte des points : une boucle TANT QUE qui ne s'arrête jamais, et une trace qui saute un tour.

## S'exercer

```exercice Exercices types
? Somme 1 + … + N pour N = 10 ?
reponse: 55
= $\frac{10\times11}{2}$.

? Montant net pour 4000 DH (remise 1,5 %) ?
reponse: 3940
= $4000 - 60$.

? Combien de tours fait `TANT QUE i < 0` si i = 3 au départ ?
reponse: 0
= La condition est fausse dès le départ.

? Combien de tours fait `REPETER … JUSQU'A VRAI` ?
reponse: 1
= Le corps passe avant le test.
```

## Flashcards

```cartes
POUR :: nombre de tours connu à l'avance.
TANT QUE :: test avant le corps, 0 tour possible.
RÉPÉTER … JUSQU'A :: test après le corps, au moins 1 tour.
CAS … PARMI :: choix multiple sur une seule variable.
Trace :: tableau des valeurs des variables après chaque instruction.
Boucle infinie :: la condition ne devient jamais fausse.
```

## QCM du chapitre

```qcm
? Pour afficher les nombres de 1 à 100, la boucle la plus naturelle est…
+ POUR
- RÉPÉTER
- CAS
= Nombre de tours connu.

? Quelle boucle fait toujours au moins un tour ?
- POUR
- TANT QUE
+ RÉPÉTER … JUSQU'A
= Le test est à la fin.

? `REPETER … JUSQU'A cond` s'arrête quand cond est…
+ vraie
- fausse
- nulle
= Contrairement à TANT QUE.

? Dans une saisie contrôlée (redemander tant que la note est hors de [0, 20]), on prend plutôt…
- POUR
+ RÉPÉTER
- CAS
= On doit lire au moins une fois.

? `CAS` est adapté pour…
+ un menu (1 : ajouter, 2 : supprimer…)
- une somme de 1 à N calculée pas à pas
- une boucle qui s'arrête sur une condition
= Choix multiple sur une valeur.

? `i ← 1 ; TANT QUE i ≤ 5 FAIRE i ← i + 2` fait…
- 5 tours
+ 3 tours
- 2 tours
= i = 1, 3, 5.

? Une boucle TANT QUE sans modification de la variable testée…
- s'arrête au bout de 100 tours
+ peut tourner à l'infini
- est refusée par le pseudo-code
= Erreur classique.

? Montant de 12 000 DH : remise appliquée ?
- 2,5 %
+ 3 %
- 1,5 %
= Plus de 10 000 DH.

? Dans l'exercice 6, combien de couples (I, J) sont affichés ?
- 4
+ 12
- 16
= 4 tours × 3.

? SINON est exécuté quand…
+ la condition du SI est fausse
- toujours
- la condition est vraie
= Alternative.
```
