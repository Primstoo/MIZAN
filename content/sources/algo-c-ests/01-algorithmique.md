---
id: algorithmique
titre: Initiation à l'algorithmique · pseudo-code
seance: Partie I · diapos 1 à 24
importance: 5
---

## Avant de commencer

Aucun prérequis en programmation. Il faut juste savoir ce que fait une division avec reste.

```exercice Vérifie ton prérequis
? Reste de la division de 17 par 5 ?
reponse: 2
= 17 = 3 × 5 + 2.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « recette de cuisine ».** Un algorithme, c'est une suite d'étapes **finie**, **ordonnée** et **sans ambiguïté**. On l'écrit d'abord en français structuré (pseudo-code), on le traduit en C ensuite.

> [!piege] Lire `A ← B + 2` comme une égalité mathématique. C'est une **affectation** : on calcule à droite, puis on range le résultat dans la case de gauche. `i ← i + 1` a donc un sens.

À la fin, tu sais écrire un algorithme complet avec variables, tests et boucles.

## Idée 1 · Résoudre un problème en trois niveaux

```flux Démarche de la diapo 3
Pré-analyse : comprendre le problème -> Analyse : rassembler les données -> Élaboration : écrire l'algorithme
```

**Exemple : ax + b = 0.** Données a, b. Si a ≠ 0, une solution x = -b/a ; sinon, cas particulier.

```etapes Structure d'un algorithme
Entête :: `ALGORITHME Nom`.
Déclarations :: `Variables A, B, S : Réel` et `CONST PI = 3.14`.
Corps :: les actions, entre `DEBUT` et `FIN`.
```

## Idée 2 · Variables, types et opérateurs

Une **variable** est une case mémoire avec un **nom**, un **type** et une **valeur** qui peut changer. Une **constante** ne change pas.

| Type | Exemples |
|---|---|
| Entier | -3, 0, 25 |
| Réel | 3.14, -2.5 |
| Caractère | 'A', '7' |
| Chaîne | "Bonjour" |
| Booléen | Vrai, Faux |

| Opérateurs | Pseudo-code |
|---|---|
| arithmétiques | `+  -  *  /  div  mod` |
| comparaison | `<  >  <=  >=  =  ≠` |
| logiques | `NON  ET  OU` |

**Exemple.** `17 div 5` vaut 3, `17 mod 5` vaut 2, `17 / 5` vaut 3.4.

## Idée 3 · Instructions de base et tests

```html
<svg viewBox="0 0 320 70" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Utilisateur, Lire, traitement, Écrire, utilisateur">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="5" y="20" width="60" height="30" rx="6" fill="none" stroke="currentColor"/><text x="12" y="40">utilisateur</text>
<text x="80" y="40" fill="#D9824F">Lire →</text>
<rect x="125" y="20" width="70" height="30" rx="6" fill="none" stroke="#D9824F" stroke-width="2"/><text x="133" y="40">traitement</text>
<text x="205" y="40" fill="#D9824F">Écrire →</text>
<rect x="255" y="20" width="60" height="30" rx="6" fill="none" stroke="currentColor"/><text x="262" y="40">utilisateur</text>
</g></svg>
```

```etapes Les trois structures conditionnelles
Choix simple :: `Si (n mod 2 = 0) Alors Écrire("pair") FinSi`.
Choix alternatif :: `Si (a > b) Alors Écrire(a) Sinon Écrire(b) FinSi`.
Choix multiple :: `Selon couleur : 'vert' : Écrire("passer") … Sinon Écrire("erreur") FinSelon`.
```

## Idée 4 · Les trois boucles

| Boucle | Quand l'utiliser | Nombre d'exécutions du corps |
|---|---|---|
| `Pour i de 1 à 50 Faire … FinPour` | nombre de tours connu | exactement le nombre prévu |
| `TantQue (cond) Faire … FinTantQue` | on répète tant qu'une condition est vraie | 0, 1 ou plusieurs |
| `Répéter … Jusqu'à (cond)` | il faut agir au moins une fois | au moins 1 |

> [!retenir] `Répéter … Jusqu'à (cond)` s'arrête quand la condition devient **vraie** ; `TantQue (cond)` continue tant qu'elle est **vraie**. Ce sont des conditions contraires.

**Exemple (diapo 21).** `i ← 1 ; TantQue (i ≤ 5) Faire Écrire(i*i) ; i ← i + 1` affiche 1, 4, 9, 16, 25.

**Exemple (diapo 20).** `Pour i de 0 à 27 pas = 3` affiche 0, 3, 6, …, 27, soit 10 valeurs.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours de Hafsa Harrak : ce qui suit s'appuie sur les exercices des diapos. L'épreuve se fait sur papier, sans compilateur : chaque point-virgule, chaque & et chaque indice compte, et le correcteur lit ton code comme une machine. Exercice type : écrire en pseudo-code un algorithme qui lit des données, fait un test ou une boucle, puis affiche un résultat.

```etapes
Données :: lister les variables avec leur type, dans une partie Variables
Entrées :: Lire chaque donnée, en annonçant à l'utilisateur ce qu'il doit taper
Traitement :: affectations avec ←, tests Si…Sinon, une boucle adaptée
Sorties :: Écrire le résultat avec un message clair
```

> [!astuce] Choisis la boucle avec une seule question : connais-tu le nombre de tours à l'avance ? Si oui, Pour. Si non, TantQue, ou Répéter quand il faut faire au moins un tour (une saisie contrôlée).

> [!attention] Ce qui coûte des points : une variable utilisée sans être déclarée ni initialisée, et une boucle TantQue dont la condition ne change jamais.

## S'exercer

```exercice Exercices types
? Que vaut `23 div 4` ?
reponse: 5
= 23 = 5 × 4 + 3.

? Que vaut `23 mod 4` ?
reponse: 3
= Le reste.

? Combien de valeurs affiche `Pour i de 0 à 27 pas = 3` ?
reponse: 10
= 0, 3, …, 27 : 27/3 + 1 = 10.

? Après `A ← 5 ; B ← A + 2 ; A ← B * 2`, que vaut A ?
reponse: 14
= B vaut 7, puis A reçoit 14.
```

## Flashcards

```cartes
Algorithme :: suite d'étapes finie, ordonnée et déterminée.
Variable :: nom + type + valeur modifiable.
Affectation :: `X ← expression` : on calcule à droite, on range à gauche.
`div` et `mod` :: quotient et reste de la division entière.
Boucle Pour :: nombre de tours connu.
TantQue :: test avant le corps : 0 ou plusieurs exécutions.
Répéter… Jusqu'à :: test après le corps : au moins une exécution.
```

## QCM du chapitre

```qcm
? Un algorithme doit être…
+ fini, ordonné et déterminé
- rapide, court et écrit en C
- infini et répétitif
= Définition de la diapo 6.

? `X ← X + 1`…
- est impossible, X ne peut pas égaler X + 1
+ augmente la valeur de X de 1
- compare X et X + 1
= C'est une affectation.

? `17 mod 5` vaut…
- 3
+ 2
- 3.4
= Le reste.

? Le type adapté pour « Vrai / Faux » est…
- Entier
- Caractère
+ Booléen
= Valeur logique.

? La boucle à utiliser quand le nombre de tours est connu est…
+ Pour
- TantQue
- Répéter
= Boucle à compteur.

? Le corps d'une boucle TantQue peut s'exécuter…
- au moins une fois
+ 0, 1 ou plusieurs fois
- exactement une fois
= Le test est fait avant.

? `Répéter … Jusqu'à (age > 100)` s'arrête quand…
+ age > 100 devient vrai
- age > 100 devient faux
- age vaut 100
= Jusqu'à = condition d'arrêt.

? Une constante…
- change à chaque tour de boucle
+ garde la même valeur pendant l'exécution
- n'a pas de type
= Ex. `CONST PI = 3.14`.

? Pour choisir parmi plusieurs valeurs d'une même variable, on utilise…
- Pour
+ Selon
- Répéter
= Choix multiple.

? L'instruction qui saisit une valeur au clavier est…
+ Lire
- Écrire
- Afficher
= Entrée.
```
