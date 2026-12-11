---
id: examen-blanc
titre: Révision et examen blanc
seance: Révision finale
importance: 4
---

## Avant de commencer

```exercice Vérifie ton prérequis
? Écris la composition des accélérations.
= $\vec\gamma_a = \vec\gamma_r + \vec\gamma_e + \vec\gamma_c$, avec $\vec\gamma_c = 2\vec\Omega \wedge \vec V_r$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « paramétrage d'abord ».** Un exercice de cinématique est gagné à moitié dès que la figure des angles et la chaîne de repères sont écrites proprement.

> [!piege] Mélanger les bases dans un même résultat sans le dire. Un résultat exprimé à la fois dans $(\vec x_1, \vec y_1)$ et $(\vec x_2, \vec y_2)$ est juste, à condition de l'annoncer.

À la fin, tu as traité un sujet type en temps limité.

> [!attention] Aucun sujet d'examen de l'EST Salé n'a été fourni : cet examen blanc reprend le style du TD 1.

## Idée 1 · Sujet (1 h 30)

**Exercice 1.** Un disque horizontal tourne à $\omega$ constant autour de $(O, \vec z)$. Une bille M se déplace le long d'une rainure radiale : $\vec{OM} = r(t)\,\vec x_1$, avec $r(t) = v_0 t$.

1. Vitesse relative, d'entraînement et absolue.
2. Accélérations relative, d'entraînement, de Coriolis et absolue.

**Exercice 2.** Une masse de 0,2 kg glisse sans frottement d'une hauteur de 0,8 m. Vitesse en bas ?

```exercice Corrigé
? {examen-blanc} 1.1 : avec $v_0 = 0{,}5$ m/s, $\omega = 2$ rad/s, norme de la vitesse absolue à $t = 2$ s (m/s, arrondi à 0,01) ?
reponse: 2.06 ~0.01
= $\vec V_r = v_0\,\vec x_1$, $\vec V_e = \omega\vec z \wedge r\vec x_1 = r\omega\,\vec y_1$. À $t = 2$ s, $r = 1$ m : $|\vec V| = \sqrt{0{,}25 + 4} \approx 2{,}06$ m/s.

? {examen-blanc} 1.2 : norme de l'accélération de Coriolis (m/s²) ?
reponse: 2
= $\vec\gamma_c = 2\omega\vec z \wedge v_0\vec x_1 = 2\omega v_0\,\vec y_1$ : $2 \times 2 \times 0{,}5 = 2$ m/s². Puis $\vec\gamma_r = \vec 0$, $\vec\gamma_e = -r\omega^2\,\vec x_1$.

? {examen-blanc} Exercice 2 : vitesse en bas en m/s ($g = 9{,}81$, arrondi à 0,01) ?
reponse: 3.96 ~0.01
= $v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 0{,}8} \approx 3{,}96$ m/s. La masse n'intervient pas.
```

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur le TD 1 GInd 2026. L'examen est fait de problèmes de cinématique et de dynamique à rédiger. Le correcteur attend les repères définis, la base de projection annoncée et chaque dérivée de vecteur justifiée. Fais l'examen blanc en temps limité, puis compare ta copie au corrigé.

```etapes
Poser :: les repères, les bases et les figures de changement de base
Annoncer :: la méthode (composition, dérivation directe, PFD, énergie)
Calculer :: en indiquant la base de chaque vecteur
Vérifier :: un cas particulier simple (rotation nulle, vitesse constante)
```

> [!astuce] Un résultat peut mélanger deux bases s'il le dit. Annonce-le en une phrase plutôt que de tout reprojeter et risquer une erreur.

> [!attention] Ce qui coûte des points : des vecteurs sans flèche ni base, et Coriolis oublié dans un repère qui tourne.

## Flashcards

```cartes
Disque tournant, bille dans une rainure : Coriolis :: $2\omega v_0\,\vec y_1$.
Ordre de rédaction :: Paramétrage, dérivation directe, composition, vérification.
```

## QCM du chapitre

```qcm
? Une bille immobile dans la rainure d'un disque tournant a une accélération absolue…
- nulle
+ centripète
- de Coriolis
= Seule $\vec\gamma_e$ subsiste.

? Pour la bille qui avance dans la rainure, $\vec\gamma_c$ est dirigée selon…
- $\vec x_1$
+ $\vec y_1$
- $\vec z$
= $\vec z \wedge \vec x_1 = \vec y_1$.

? La vitesse au bas d'un plan sans frottement dépend…
+ de la hauteur seulement
- de la masse
- de la pente seulement
= $v = \sqrt{2gh}$.

? $\vec z \wedge \vec y_1$ vaut…
- $\vec x_1$
+ $-\vec x_1$
- $\vec z$
= Base directe $(\vec x_1, \vec y_1, \vec z)$.

? Un référentiel en translation rectiligne uniforme par rapport à un référentiel galiléen est…
+ galiléen
- non galiléen
- tournant
= Pas d'accélération d'entraînement.

? La période d'un pendule de 0,25 m vaut environ…
+ 1 s
- 2 s
- 0,5 s
= $2\pi\sqrt{0{,}25/9{,}81} \approx 1{,}0$ s.

? Le moment cinétique d'un point en mouvement rectiligne passant par O, calculé en O, est…
+ nul
- maximal
- égal à $mv$
= $\vec{OM}$ et $\vec v$ sont colinéaires.

? L'énergie cinétique d'un objet de 2 kg à 3 m/s vaut…
- 6 J
+ 9 J
- 18 J
= $\frac{1}{2} \times 2 \times 9$.
```
