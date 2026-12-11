---
id: changement-referentiel
titre: Changement de référentiel · composition des vitesses et des accélérations
seance: Chapitre 7 du polycopié · TD 1
importance: 5
---

## Avant de commencer

Il faut savoir calculer un produit vectoriel entre vecteurs de base : $\vec z \wedge \vec x = \vec y$, $\vec z \wedge \vec y = -\vec x$.

```exercice Vérifie ton prérequis
? Calcule $\omega\vec z \wedge R\vec x_1$ si $(\vec x_1, \vec y_1, \vec z)$ est directe.
= $R\omega\,(\vec z \wedge \vec x_1) = R\omega\,\vec y_1$. C'est exactement le calcul d'une vitesse d'entraînement de rotation.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « passager dans un manège ».** La vitesse relative, c'est ce que voit le passager (R1). La vitesse d'entraînement, c'est la vitesse qu'aurait le point s'il était collé au manège. L'absolue, c'est ce que voit le spectateur au sol (R0).

> [!piege] Oublier l'accélération de **Coriolis**. Elle n'existe que si le point bouge **dans** le repère mobile **et** que ce repère tourne : $\vec\gamma_c = 2\,\vec\Omega \wedge \vec V_r$.

À la fin, tu sais calculer vitesse et accélération absolues de deux façons (dérivation directe et composition) et vérifier qu'elles coïncident, comme le demande le TD 1.

## Idée 1 · La formule de dérivation vectorielle

$R_1$ tourne par rapport à $R_0$ avec le vecteur rotation $\vec\Omega(R_1/R_0)$. Pour tout vecteur $\vec A$ :

$$\left.\frac{d\vec A}{dt}\right|_{R_0} = \left.\frac{d\vec A}{dt}\right|_{R_1} + \vec\Omega(R_1/R_0) \wedge \vec A$$

**Exemple.** $\vec x_1$ est fixe dans $R_1$ et $R_1$ tourne de $\theta = \omega t$ autour de $\vec z$ : $\left.\frac{d\vec x_1}{dt}\right|_{R_0} = 0 + \omega\vec z \wedge \vec x_1 = \omega\,\vec y_1$.

## Idée 2 · Composition des vitesses

```flux Composition des vitesses
vitesse absolue V(M/R0) = vitesse relative V(M/R1) + vitesse d'entraînement Ve
```

$$\vec V_e = \vec V(O_1/R_0) + \vec\Omega(R_1/R_0) \wedge \vec{O_1M}$$

La vitesse d'entraînement est la vitesse du **point coïncident** : le point de $R_1$ qui se trouve en $M$ à l'instant $t$.

## Idée 3 · Composition des accélérations

$$\vec\gamma(M/R_0) = \vec\gamma_r + \vec\gamma_e + \vec\gamma_c$$

| Terme | Formule |
|---|---|
| relative | $\vec\gamma(M/R_1)$ |
| d'entraînement | $\vec\gamma(O_1/R_0) + \dfrac{d\vec\Omega}{dt} \wedge \vec{O_1M} + \vec\Omega \wedge (\vec\Omega \wedge \vec{O_1M})$ |
| de Coriolis | $2\,\vec\Omega \wedge \vec V(M/R_1)$ |

Cas fréquent du TD : $O_1 = O$ fixe et $\omega$ constant. Alors $\vec\gamma_e = \vec\Omega \wedge (\vec\Omega \wedge \vec{OM}) = -\omega^2\,\vec{OM_\perp}$ (centripète).

```etapes Méthode du TD 1 (deux calculs qui doivent coïncider)
Paramétrer :: Écrire $\vec{OM}$ dans les bases mobiles, repérer les angles ($\theta = \omega t$) et les vecteurs rotation.
Dérivation directe :: Dériver $\vec{OM}$ dans $R_0$ avec $\dot{\vec x_1} = \dot\theta\,\vec y_1$, etc. On obtient $\vec V(M/R_0)$ puis $\vec\gamma(M/R_0)$.
Relatif :: Dériver $\vec{O_1M}$ dans $R_1$ en gardant fixes les vecteurs de $R_1$.
Entraînement et Coriolis :: Appliquer les formules avec $\vec\Omega(R_1/R_0)$.
Vérifier :: $\vec V_r + \vec V_e$ et $\vec\gamma_r + \vec\gamma_e + \vec\gamma_c$ doivent redonner le calcul direct.
```

## Idée 4 · Un exemple chiffré

Une plate-forme tourne à $\omega = 2$ rad/s autour d'un axe vertical fixe. Un objet s'éloigne du centre à $0{,}5$ m/s par rapport à la plate-forme, et se trouve à 1 m du centre.

- $\vec V_r = 0{,}5\,\vec e_r$, $\vec V_e = \omega\vec z \wedge 1\,\vec e_r = 2\,\vec e_\theta$ : $|\vec V| = \sqrt{0{,}25 + 4} \approx 2{,}06$ m/s.
- $\vec\gamma_e = -\omega^2 r\,\vec e_r = -4\,\vec e_r$ ; $\vec\gamma_c = 2\omega\vec z \wedge 0{,}5\,\vec e_r = 2\,\vec e_\theta$ ; $\vec\gamma_r = 0$.

> [!retenir] Dans un référentiel non galiléen, ces accélérations deviennent des **forces d'inertie** : $-m\vec\gamma_e$ (force centrifuge) et $-m\vec\gamma_c$ (force de Coriolis).

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur le TD 1 GInd 2026. L'examen est fait de problèmes de cinématique et de dynamique à rédiger. Le correcteur attend les repères définis, la base de projection annoncée et chaque dérivée de vecteur justifiée. Exercice type : calculer la vitesse et l'accélération absolues d'un point qui bouge dans un repère mobile en rotation, par composition puis par dérivation directe.

```etapes
Repères :: nommer $R_0$ fixe et $R_1$ mobile, et donner $\vec\Omega(R_1/R_0)$
Vitesses :: $\vec V_a = \vec V_r + \vec V_e$, avec $\vec V_e = \vec V(O_1) + \vec\Omega \wedge \overrightarrow{O_1 M}$
Accélérations :: $\vec\gamma_a = \vec\gamma_r + \vec\gamma_e + \vec\gamma_c$
Coriolis :: $\vec\gamma_c = 2\,\vec\Omega \wedge \vec V_r$
```

> [!astuce] Calcule le résultat par les deux méthodes quand le temps le permet. Si la composition et la dérivation directe donnent la même chose, tu peux rendre ta copie tranquille.

> [!attention] Ce qui coûte des points : oublier Coriolis, et confondre vitesse relative (dans $R_1$) et vitesse absolue (dans $R_0$).

## S'exercer

```exercice Exercices types
? Une plate-forme tourne à 3 rad/s. Un point s'y déplace à 0,4 m/s perpendiculairement à l'axe. Norme de l'accélération de Coriolis en m/s² ?
reponse: 2.4 ~0.01
= $|\vec\gamma_c| = 2\omega V_r = 2 \times 3 \times 0{,}4 = 2{,}4$ m/s².

? Un point fixe sur un disque à 0,3 m du centre, disque à 10 rad/s. Norme de la vitesse d'entraînement en m/s ?
reponse: 3
= $V_e = r\omega = 0{,}3 \times 10 = 3$ m/s ; $V_r = 0$.

? Même point : norme de l'accélération d'entraînement en m/s² ?
reponse: 30
= $\gamma_e = r\omega^2 = 0{,}3 \times 100 = 30$ m/s², vers le centre.
```

## Flashcards

```cartes
Dérivation vectorielle :: $d\vec A/dt|_{R_0} = d\vec A/dt|_{R_1} + \vec\Omega \wedge \vec A$.
Composition des vitesses :: $\vec V_a = \vec V_r + \vec V_e$.
Vitesse d'entraînement :: $\vec V(O_1/R_0) + \vec\Omega \wedge \vec{O_1M}$ : vitesse du point coïncident.
Composition des accélérations :: $\vec\gamma_a = \vec\gamma_r + \vec\gamma_e + \vec\gamma_c$.
Accélération de Coriolis :: $2\,\vec\Omega \wedge \vec V_r$.
Accélération d'entraînement (rotation uniforme autour d'un axe fixe) :: $\vec\Omega \wedge (\vec\Omega \wedge \vec{OM})$, centripète.
```

## QCM du chapitre

```qcm
? La vitesse absolue est égale à…
+ vitesse relative + vitesse d'entraînement
- vitesse relative − vitesse d'entraînement
- vitesse d'entraînement seule
= Composition des vitesses.

? L'accélération de Coriolis vaut…
- $\vec\Omega \wedge \vec V_r$
+ $2\,\vec\Omega \wedge \vec V_r$
- $\vec\Omega \wedge (\vec\Omega \wedge \vec{OM})$
= Avec le facteur 2.

? Si le point est immobile dans $R_1$, l'accélération de Coriolis est…
+ nulle
- égale à l'accélération d'entraînement
- maximale
= $\vec V_r = \vec 0$.

? Si $R_1$ est en translation par rapport à $R_0$, alors…
- $\vec\gamma_c$ est forcément non nul
+ $\vec\Omega = \vec 0$ et $\vec\gamma_c = \vec 0$
- $\vec V_e$ est forcément nulle
= Pas de rotation, pas de Coriolis.

? $\left.\frac{d\vec x_1}{dt}\right|_{R_0}$ avec $\vec\Omega = \dot\theta\,\vec z$ vaut…
- $0$
+ $\dot\theta\,\vec y_1$
- $-\dot\theta\,\vec y_1$
= $\dot\theta\,\vec z \wedge \vec x_1 = \dot\theta\,\vec y_1$.

? La vitesse d'entraînement est la vitesse…
+ du point de $R_1$ qui coïncide avec $M$
- de $M$ mesurée dans le repère $R_1$
- de l'origine du repère fixe $R_0$
= Point coïncident.

? Pour une rotation uniforme autour d'un axe fixe, $\vec\gamma_e$ est…
- tangentielle
+ centripète
- nulle
= $-\omega^2$ fois la distance à l'axe.

? Dans le TD 1, on demande la vitesse « par dérivation directe » et « par composition » pour…
- obtenir deux résultats différents
+ vérifier le résultat
- éviter le produit vectoriel
= Les deux calculs doivent coïncider.

? La force de Coriolis dans le référentiel tournant vaut…
+ $-2m\,\vec\Omega \wedge \vec V_r$
- $2m\,\vec\Omega \wedge \vec V_r$
- $-m\,\vec\gamma_e$
= C'est $-m\vec\gamma_c$.

? Un terme $\frac{d\vec\Omega}{dt} \wedge \vec{O_1M}$ apparaît dans $\vec\gamma_e$ quand…
- la rotation est uniforme
+ la vitesse de rotation varie
- le point est immobile
= Il disparaît si $\omega$ est constant.
```
