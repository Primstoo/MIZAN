---
id: oscillateurs
titre: Oscillateurs · harmonique, amorti et forcé
seance: Chapitre 4 du polycopié · Oscillateurs
importance: 3
---

## Avant de commencer

Il faut savoir vérifier qu'une fonction est solution d'une équation différentielle.

```exercice Vérifie ton prérequis
? $x(t) = A\cos(\omega_0 t)$ vérifie-t-elle $\ddot x + \omega_0^2 x = 0$ ?
= $\ddot x = -A\omega_0^2\cos(\omega_0 t) = -\omega_0^2 x$, donc oui.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « ressort ».** Presque tout système proche d'un équilibre stable se comporte comme une masse au bout d'un ressort : pendule, circuit LC, structure qui vibre.

> [!piege] Confondre pulsation $\omega_0$ (rad/s) et fréquence $f_0$ (Hz). $\omega_0 = 2\pi f_0$.

À la fin, tu sais écrire l'équation d'un oscillateur, calculer sa période et reconnaître les régimes amortis et la résonance.

## Idée 1 · L'oscillateur harmonique

Loi de Hooke : $\vec F = -k\,x\,\vec u$. Le PFD donne :

$$m\ddot x + kx = 0 \iff \ddot x + \omega_0^2 x = 0 \qquad \omega_0 = \sqrt{k/m}$$

Solution : $x(t) = X_m\cos(\omega_0 t + \varphi)$, période $T_0 = 2\pi\sqrt{m/k}$. L'énergie mécanique $\frac{1}{2}m\dot x^2 + \frac{1}{2}kx^2$ se conserve.

**Portrait de phase** : courbe $(x, \dot x)$. Pour l'oscillateur harmonique, c'est une ellipse fermée.

**Exemple.** $k = 100$ N/m, $m = 0{,}25$ kg : $\omega_0 = 20$ rad/s, $T_0 \approx 0{,}31$ s.

## Idée 2 · L'oscillateur amorti

Avec un frottement fluide $-h\dot x$ : $\ddot x + \frac{\omega_0}{Q}\dot x + \omega_0^2 x = 0$.

```grille Les trois régimes selon le facteur de qualité Q
#cols: Condition, Régime, Comportement
Q > 1/2, *pseudo-périodique, oscillations qui décroissent
Q = 1/2, !critique, retour le plus rapide sans osciller
Q < 1/2, ~apériodique, retour lent sans osciller
```

Dans le portrait de phase, la courbe devient une spirale qui converge vers l'équilibre.

## Idée 3 · Oscillations forcées et résonance

Avec une excitation $F_0\cos(\omega t)$, en régime permanent le système oscille à la pulsation $\omega$ de l'excitateur. On utilise la **notation complexe** : $\underline x = X e^{j\omega t}$. L'amplitude devient maximale près de $\omega_0$ si l'amortissement est faible : c'est la **résonance** (danger pour les structures et les machines tournantes).

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur le TD 1 GInd 2026. L'examen est fait de problèmes de cinématique et de dynamique à rédiger. Le correcteur attend les repères définis, la base de projection annoncée et chaque dérivée de vecteur justifiée. Questions possibles : établir l'équation d'un oscillateur, donner sa pulsation propre et sa période, reconnaître un régime amorti.

```etapes
Équation :: mettre sous la forme $\ddot x + \omega_0^2\, x = 0$
Pulsation propre :: pour une masse et un ressort, $\omega_0 = \sqrt{\frac{k}{m}}$
Période :: $T_0 = \frac{2\pi}{\omega_0}$
Amortissement :: selon le signe du discriminant, régime pseudo-périodique, critique ou apériodique
```

> [!astuce] Contrôle la dimension : $\frac{k}{m}$ est en s⁻², donc sa racine est bien une pulsation. Une formule qui donne autre chose est fausse.

> [!attention] Ce qui coûte des points : confondre $\omega_0$ et $f_0$, et oublier les conditions initiales pour fixer les constantes.

## S'exercer

```exercice Exercices types
? Masse de 0,25 kg sur un ressort de 100 N/m. Pulsation propre en rad/s ?
reponse: 20
= $\omega_0 = \sqrt{100/0{,}25} = \sqrt{400} = 20$ rad/s.

? Masse de 0,5 kg, ressort de 50 N/m. Période en s (arrondi à 0,01) ?
reponse: 0.63 ~0.01
= $T_0 = 2\pi\sqrt{0{,}5/50} = 2\pi \times 0{,}1 \approx 0{,}63$ s.
```

## Flashcards

```cartes
Pulsation propre masse-ressort :: $\omega_0 = \sqrt{k/m}$.
Période masse-ressort :: $T_0 = 2\pi\sqrt{m/k}$.
Régime critique :: $Q = 1/2$ : retour le plus rapide sans oscillation.
Portrait de phase d'un oscillateur harmonique :: Une ellipse.
Résonance :: Amplitude maximale quand l'excitation est proche de $\omega_0$.
```

## QCM du chapitre

```qcm
? La pulsation propre d'un système masse-ressort est…
+ $\sqrt{k/m}$
- $\sqrt{m/k}$
- $k/m$
= $\omega_0 = \sqrt{k/m}$.

? Si on quadruple la masse, la période…
+ double
- quadruple
- est divisée par 2
= $T_0 \propto \sqrt m$.

? Un amortisseur de voiture est réglé proche du régime…
- pseudo-périodique très peu amorti
+ critique
- de résonance
= Retour rapide sans rebonds.

? En régime forcé permanent, l'oscillateur vibre à la pulsation…
- propre $\omega_0$
+ de l'excitateur $\omega$
- nulle
= Il suit l'excitation.

? Le portrait de phase d'un oscillateur amorti est…
- une ellipse fermée
+ une spirale vers l'équilibre
- une droite
= L'énergie diminue.

? La loi de Hooke s'écrit…
+ $F = -kx$
- $F = -kx^2$
- $F = kv$
= Force de rappel proportionnelle à l'allongement.

? $\omega_0 = 2\pi f_0$ : si $f_0 = 5$ Hz, $\omega_0$ vaut environ…
- 5 rad/s
+ 31,4 rad/s
- 0,8 rad/s
= $2\pi \times 5$.

? Dans un oscillateur harmonique sans frottement, l'énergie mécanique…
+ se conserve
- décroît
- croît
= Pas de force non conservative.
```
