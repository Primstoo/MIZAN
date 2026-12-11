---
id: cinematique-coordonnees
titre: Cinématique du point · vitesse, accélération et coordonnées
seance: Chapitre 1 · Cinématique du point matériel
importance: 5
---

## Avant de commencer

Il faut savoir dériver $\cos(\omega t)$ et $\sin(\omega t)$.

```exercice Vérifie ton prérequis
? Dérive $x(t) = R\cos(\omega t)$ par rapport au temps.
indice: La dérivée de $\cos u$ est $-u' \sin u$.
= $\dot x = -R\omega\sin(\omega t)$. Toute la cinématique, c'est des dérivées comme celle-ci.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « la base bouge aussi ».** En cartésien, les vecteurs $\vec x, \vec y, \vec z$ sont fixes. En polaire, $\vec e_r$ et $\vec e_\theta$ tournent avec le point : quand tu dérives, tu dois aussi dériver la base.

> [!piege] Écrire $\vec v = \dot r\,\vec e_r$ en oubliant le terme $r\dot\theta\,\vec e_\theta$. C'est oublier que $\vec e_r$ tourne.

À la fin, tu sais écrire position, vitesse et accélération en coordonnées cartésiennes et cylindriques, et traiter les mouvements rectiligne et circulaire.

## Idée 1 · Référentiel, vitesse, accélération

Un **référentiel**, c'est un repère + une horloge. Dans le référentiel $R$ d'origine $O$ :

$$\vec v(M/R) = \left.\frac{d\vec{OM}}{dt}\right|_R \qquad \vec\gamma(M/R) = \left.\frac{d\vec v}{dt}\right|_R$$

En cartésien : $\vec{OM} = x\vec x + y\vec y + z\vec z$, donc $\vec v = \dot x\vec x + \dot y\vec y + \dot z\vec z$ et $\vec\gamma = \ddot x\vec x + \ddot y\vec y + \ddot z\vec z$.

## Idée 2 · Les coordonnées cylindriques

```html
<svg viewBox="0 0 260 200" style="width:100%;max-width:340px;display:block;margin:10px auto" role="img" aria-label="Point M repéré par r et theta, avec les vecteurs e_r radial et e_theta orthoradial">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<path d="M30 170 H240 M30 170 V15" stroke="currentColor" stroke-width="2"/>
<line x1="30" y1="170" x2="150" y2="80" stroke="currentColor" stroke-width="2"/>
<circle cx="150" cy="80" r="4"/><text x="146" y="72">M</text><text x="80" y="115">r</text>
<path d="M70 170 A40 40 0 0 0 62 146" fill="none" stroke="currentColor"/><text x="74" y="158">θ</text>
<line x1="150" y1="80" x2="198" y2="44" stroke="#D9824F" stroke-width="3"/><text x="200" y="40" fill="#D9824F">e_r</text>
<line x1="150" y1="80" x2="114" y2="32" stroke="#D9824F" stroke-width="3"/><text x="96" y="28" fill="#D9824F">e_θ</text>
</g></svg>
```

$\vec{OM} = r\,\vec e_r + z\,\vec e_z$. La règle clé : $\dfrac{d\vec e_r}{dt} = \dot\theta\,\vec e_\theta$ et $\dfrac{d\vec e_\theta}{dt} = -\dot\theta\,\vec e_r$.

$$\vec v = \dot r\,\vec e_r + r\dot\theta\,\vec e_\theta + \dot z\,\vec e_z$$

$$\vec\gamma = (\ddot r - r\dot\theta^2)\,\vec e_r + (2\dot r\dot\theta + r\ddot\theta)\,\vec e_\theta + \ddot z\,\vec e_z$$

```etapes Dériver un vecteur de base qui tourne
Écrire le vecteur :: $\vec e_r = \cos\theta\,\vec x + \sin\theta\,\vec y$.
Dériver chaque composante :: $\dot{\vec e_r} = -\dot\theta\sin\theta\,\vec x + \dot\theta\cos\theta\,\vec y$.
Reconnaître :: $-\sin\theta\,\vec x + \cos\theta\,\vec y = \vec e_\theta$, donc $\dot{\vec e_r} = \dot\theta\,\vec e_\theta$.
Règle générale :: Dériver un vecteur unitaire qui tourne à la vitesse $\dot\theta$ = le tourner de 90° et multiplier par $\dot\theta$.
```

Le polycopié présente aussi les coordonnées **sphériques** $(r, \theta, \varphi)$ et **curvilignes** (repère de Frenet : $\vec v = v\,\vec T$, $\vec\gamma = \dot v\,\vec T + \frac{v^2}{\rho}\vec N$).

## Idée 3 · Le mouvement circulaire

$r = R$ constant. Alors $\vec v = R\dot\theta\,\vec e_\theta$ et $\vec\gamma = -R\dot\theta^2\,\vec e_r + R\ddot\theta\,\vec e_\theta$.

S'il est **uniforme** ($\dot\theta = \omega$ constant) : $v = R\omega$ et l'accélération est **centripète**, de norme $R\omega^2 = v^2/R$.

**Exemple.** Un point tourne sur un cercle de 0,5 m à 4 rad/s : $v = 2$ m/s et $\gamma = 0{,}5 \times 16 = 8$ m/s², dirigée vers le centre.

## Idée 4 · Le mouvement rectiligne

Uniformément accéléré : $x(t) = \frac{1}{2}a t^2 + v_0 t + x_0$ et $v(t) = at + v_0$. Une relation utile sans le temps : $v^2 - v_0^2 = 2a(x - x_0)$.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur le TD 1 GInd 2026. L'examen est fait de problèmes de cinématique et de dynamique à rédiger. Le correcteur attend les repères définis, la base de projection annoncée et chaque dérivée de vecteur justifiée. Question type : exprimer la vitesse et l'accélération d'un point en coordonnées cartésiennes ou polaires.

```etapes
Position :: écrire $\overrightarrow{OM}$ dans la base choisie
Vitesse :: dériver, sans oublier que $\frac{d\vec e_r}{dt} = \dot\theta\, \vec e_\theta$
Accélération :: dériver encore, avec $\frac{d\vec e_\theta}{dt} = -\dot\theta\, \vec e_r$
Résultat polaire :: $\vec a = (\ddot r - r\dot\theta^2)\,\vec e_r + (2\dot r\dot\theta + r\ddot\theta)\,\vec e_\theta$
```

> [!astuce] Pour un mouvement circulaire, $r$ est constant : l'accélération se réduit à $-r\dot\theta^2\,\vec e_r + r\ddot\theta\,\vec e_\theta$. Retrouve ce cas particulier pour contrôler ta formule générale.

> [!attention] Ce qui coûte des points : dériver $\vec e_r$ comme une constante, et oublier le facteur 2 dans $2\dot r\dot\theta$.

## S'exercer

```exercice Exercices types
? Un point tourne uniformément sur un cercle de rayon 0,2 m à 5 rad/s. Norme de sa vitesse en m/s ?
reponse: 1
= $v = R\omega = 0{,}2 \times 5 = 1$ m/s.

? Même mouvement : norme de l'accélération en m/s² ?
reponse: 5
= $\gamma = R\omega^2 = 0{,}2 \times 25 = 5$ m/s², vers le centre.

? $r = 2t$ et $\theta = 3t$ (unités SI). Composante orthoradiale de la vitesse à $t = 1$ s ?
reponse: 6
= $v_\theta = r\dot\theta = 2t \times 3 = 6$ m/s à $t = 1$ s.
```

## Flashcards

```cartes
Vitesse en cylindriques :: $\dot r\,\vec e_r + r\dot\theta\,\vec e_\theta + \dot z\,\vec e_z$.
Accélération en cylindriques :: $(\ddot r - r\dot\theta^2)\vec e_r + (2\dot r\dot\theta + r\ddot\theta)\vec e_\theta + \ddot z\vec e_z$.
Dérivée de $\vec e_r$ :: $\dot\theta\,\vec e_\theta$.
Dérivée de $\vec e_\theta$ :: $-\dot\theta\,\vec e_r$.
Circulaire uniforme :: $v = R\omega$, accélération centripète $R\omega^2$.
Référentiel :: Un repère + une horloge.
```

## QCM du chapitre

```qcm
? En coordonnées cylindriques, $d\vec e_r/dt$ vaut…
- $0$
+ $\dot\theta\,\vec e_\theta$
- $-\dot\theta\,\vec e_r$
= Le vecteur radial tourne avec le point.

? Pour un mouvement circulaire uniforme, l'accélération est…
- nulle
+ centripète
- tangente à la trajectoire
= Norme $R\omega^2$, dirigée vers le centre.

? La vitesse d'un point sur un cercle de rayon $R$ tournant à $\omega$ vaut…
+ $R\omega$
- $R\omega^2$
- $\omega/R$
= $v = R\dot\theta$.

? Le terme $-r\dot\theta^2$ de l'accélération radiale est…
- le terme de Coriolis
+ le terme centripète
- le terme tangentiel
= Il existe dès que le point tourne.

? En cartésien, les vecteurs de base…
+ sont fixes dans le référentiel
- tournent avec le point
- dépendent de $\theta$
= C'est pourquoi on dérive seulement les coordonnées.

? Si $r$ est constant et $\dot\theta$ aussi, la composante $\gamma_\theta$ vaut…
+ 0
- $R\omega^2$
- $2R\omega$
= $2\dot r\dot\theta + r\ddot\theta = 0$.

? Un référentiel est…
- un simple repère d'axes
+ un repère associé à une horloge
- un point fixe
= Définition du cours.

? Dans le repère de Frenet, l'accélération normale vaut…
- $\dot v$
+ $v^2/\rho$
- $v\rho$
= $\rho$ est le rayon de courbure.

? Une voiture passe de 0 à 20 m/s en 10 s, accélération constante. Elle a parcouru…
- 200 m
+ 100 m
- 20 m
= $x = \frac{1}{2}at^2 = \frac{1}{2} \times 2 \times 100 = 100$ m.

? $\vec v = \dot r\,\vec e_r$ seulement : cela suppose…
+ $\dot\theta = 0$ et $\dot z = 0$
- $r$ constant
- un mouvement circulaire
= Le point se déplace en ligne droite depuis l'origine.
```
