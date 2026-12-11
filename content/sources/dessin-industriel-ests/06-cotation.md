---
id: cotation
titre: Cotation fonctionnelle, chaînes de cotes et règles de cotation
seance: Cotation fonctionnelle · exécution graphique de la cotation
importance: 5
---

## Avant de commencer

Il faut savoir lire un dessin d'ensemble et repérer les pièces par leurs numéros.

```exercice Vérifie ton prérequis
? En quelle unité sont toujours les cotes d'un dessin de mécanique (1 = mm, 2 = cm) ?
reponse: 1
= Le millimètre, et on n'écrit pas l'unité.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « chemin le plus court ».** Une chaîne de cotes relie l'**origine** du jeu à son **extrémité** en passant par **le moins de pièces possible** : chaque cote fonctionnelle coûte cher à fabriquer.

> [!piege] Mettre dans une chaîne une cote qui s'étend sur **deux pièces**. Chaque cote fonctionnelle doit être **mesurable sur une seule pièce** (elle relie deux surfaces de la même pièce).

À la fin, tu sais distinguer cotes de fabrication et cotes fonctionnelles, tracer une chaîne minimale de cotes et respecter les règles graphiques de cotation.

## Idée 1 · Deux familles de cotes

| Cotes | Précision | Exemples |
|---|---|---|
| de fabrication | au 1/10 de mm | contour, trous de passage ; tolérances générales (ISO 2768 mK), cotes uni-limites (« 20 min »), formes admises |
| fonctionnelles | au 1/100, voire 1/1000 | surfaces de contact, ajustements (Ø20 g6), cotes issues des chaînes de cotes, états de surface, géométrie |

Un **jeu** (cote condition, vecteur condition) peut servir au **mouvement**, au **montage**, à la **résistance** ou à l'**utilisation**. On le représente par une double flèche de l'**origine** à l'**extrémité**.

## Idée 2 · Tracer une chaîne de cotes

```etapes Méthode du cours
a. Surfaces terminales :: colorier en bleu les surfaces qui aboutissent à l'origine et à l'extrémité du jeu ; noter les repères des pièces.
b. Zones de contact :: colorier en rouge les surfaces d'appui entre pièces, de même direction que le jeu ; noter les repères.
c. Cotes :: joindre les repères identiques : chaque cote va d'une surface à une autre **de la même pièce**.
d. Orienter :: partir de l'origine du jeu et tourner dans le sens inverse du jeu.
```

```flux Chaîne minimale de l'exemple du cours (jeu A entre les pièces 4 et 5)
Pièce 4 (origine) -> poussée, arrêtée par la pièce 3 -> pièce 5 (extrémité), arrêtée par la pièce 2 -> pièce 2, arrêtée par la pièce 3 : la chaîne est bouclée
```

**Procéder par questions.** 1) Les pièces des surfaces terminales se touchent-elles ? Oui : 2 cotes. 2) Sinon, pousser la pièce de l'origine : qui l'arrête ? 3) Cette pièce touche-t-elle la pièce de l'extrémité ? Oui : 3 cotes. 4) Sinon, pousser la pièce de l'extrémité, et ainsi de suite jusqu'à retrouver un repère déjà rencontré. Dans l'exemple, chaque repère (2, 3, 4, 5) apparaît deux fois : **8 repères, donc 4 cotes** (a2, a3, a4, a5).

> [!retenir] Avant de questionner, cherche **intuitivement** les pièces qui ne changent pas la valeur du jeu : elles n'ont **pas** de cote dans la chaîne. Pour un contact cylindrique, on prend **l'axe** comme surface de contact.

## Idée 3 · Règles graphiques de cotation

```html
<svg viewBox="0 0 280 110" style="width:100%;max-width:360px;display:block;margin:10px auto" role="img" aria-label="Cote horizontale : lignes d'attache en trait fin, ligne de cote avec deux flèches, valeur écrite au-dessus et au milieu">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<rect x="60" y="60" width="160" height="40" fill="none" stroke="currentColor" stroke-width="3"/>
<line x1="60" y1="56" x2="60" y2="20" stroke="currentColor"/><line x1="220" y1="56" x2="220" y2="20" stroke="currentColor"/>
<line x1="60" y1="28" x2="220" y2="28" stroke="#D9824F"/><polygon points="60,28 70,24 70,32" fill="#D9824F"/><polygon points="220,28 210,24 210,32" fill="#D9824F"/>
<text x="130" y="22">40</text>
</g></svg>
```

- lignes d'attache et ligne de cote en **trait fin** ; flèches ni trop ouvertes ni trop fermées (environ 30°) ;
- cote **horizontale** : écrite **au-dessus**, au milieu ; cote **verticale** : écrite **à gauche**, lue de bas en haut ;
- cotes en **mm, sans unité**, toujours en **vraie grandeur** quelle que soit l'échelle ;
- une cote **soulignée** signale que le dessin n'est pas à cette dimension.

**À ne pas faire** : cote surabondante, ligne de cote coupée, cote sur des pointillés, cote **dans** la vue. Placer la première ligne de cote à environ **6 mm** de la vue ; si la place manque, flèches extérieures, point au lieu de deux flèches opposées, ou ligne de repère.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour le cours d'A. Zine : ce qui suit s'appuie sur les diapos. En dessin, l'épreuve se fait au crayon et à la règle : un trait de mauvaise épaisseur ou une vue mal placée coûte autant qu'une erreur de calcul. Exercice type : tracer la chaîne minimale de cotes qui installe une condition fonctionnelle (un jeu), puis écrire ses équations.

```etapes
Placer la condition :: vecteur double trait, de gauche à droite ou de bas en haut
Chercher les surfaces de contact :: entre les pièces, de proche en proche
Tracer la chaîne :: une seule cote par pièce, de l'origine à l'extrémité de la condition
Équations :: cote maxi de la condition = somme des cotes maxi dans le sens positif − somme des cotes mini dans le sens négatif
```

> [!astuce] La chaîne est minimale quand chaque pièce n'y apparaît qu'une fois. Si une pièce revient deux fois, tu as pris un détour.

> [!attention] Ce qui coûte des points : une cote qui s'étend sur deux pièces, et une chaîne qui ne se referme pas sur la condition.

## S'exercer

```exercice Exercices types
? Nombre de cotes fonctionnelles quand les deux pièces des surfaces terminales sont en contact direct ?
reponse: 2
= Première question de la méthode.

? Dans l'exemple du cours, 8 repères trouvés : combien de cotes ?
reponse: 4
= Chaque cote porte deux repères identiques.

? Distance conseillée (mm) entre la vue et la première ligne de cote ?
reponse: 6
= Règle e du cours.

? Combien de cotes faut-il pour coter entièrement la pièce de l'exercice du cours (rainure, entaille, dimensions) ?
reponse: 8
= Indiqué dans l'énoncé du cours.
```

## Flashcards

```cartes
Cote fonctionnelle :: précise (1/100), liée au fonctionnement.
Surfaces terminales :: origine et extrémité du jeu, en bleu.
Zones de contact :: surfaces d'appui, en rouge.
Une cote de chaîne :: mesurable sur une seule pièce.
Chaîne minimale :: le moins de pièces possible.
Contact cylindrique :: on prend l'axe.
Cote horizontale :: écrite au-dessus de la ligne de cote.
Cote verticale :: écrite à gauche, de bas en haut.
```

## QCM du chapitre

```qcm
? Les cotes fonctionnelles sont précises…
- au dixième de millimètre
+ au centième ou au millième de mm
- au millimètre près seulement
= Surfaces de contact.

? Les surfaces terminales sont coloriées en…
+ bleu
- rouge
- vert
= Les zones de contact en rouge.

? Chaque cote d'une chaîne relie…
+ deux surfaces d'une même pièce
- deux pièces différentes
- le jeu et le cartouche
= Mesurable sur une seule pièce.

? On cherche la chaîne de cotes minimale parce que…
- c'est plus joli
+ chaque cote fonctionnelle coûte cher
- la norme interdit plus de 3 cotes
= Moins de cotes précises à respecter.

? Une pièce qui ne change pas la valeur du jeu…
- a deux cotes dans la chaîne
+ n'a pas de cote dans la chaîne
- devient l'origine du jeu
= On l'écarte intuitivement.

? Pour un contact sur une surface cylindrique, on prend comme surface de contact…
- la génératrice
+ l'axe
- le diamètre extérieur
= Méthode du cours.

? Une cote verticale s'écrit…
- à droite, de haut en bas
+ à gauche, de bas en haut
- au-dessus
= Règle de lecture.

? Sur un dessin à l'échelle 1:2, une pièce de 40 mm est cotée…
- 20
+ 40
- 80
= Les cotes sont en vraie grandeur.

? On peut coter…
- sur un contour caché
+ hors de la vue, sur un contour visible
- à l'intérieur de la vue
= Règles c et d.

? Une cote soulignée signifie que…
+ le dessin n'est pas à cette dimension
- la cote est fausse
- la cote est fonctionnelle
= Après modification d'une cote.
```
