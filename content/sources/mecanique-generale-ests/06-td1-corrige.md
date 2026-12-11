---
id: td1-corrige
titre: TD 1 corrigé · cercle tournant, bielle-manivelle, éolienne
seance: TD 1 Mécanique générale · GInd 2026
importance: 5
---

## Avant de commencer

Ce TD applique le chapitre 2. Vérifie la règle de base.

```exercice Vérifie ton prérequis
? $R_1$ tourne autour de $\vec z_0$ avec $\theta = \omega t$. Que vaut $\left.\frac{d\vec y_1}{dt}\right|_{R_0}$ ?
= $\omega\vec z_0 \wedge \vec y_1 = -\omega\,\vec x_1$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « chaîne de repères ».** Note sur ta copie : $R_0 \xrightarrow{\theta} R_1 \xrightarrow{\varphi} R_2$, avec l'axe de chaque rotation. Les vecteurs rotation s'additionnent : $\vec\Omega(R_2/R_0) = \vec\Omega(R_2/R_1) + \vec\Omega(R_1/R_0)$.

> [!piege] Dans l'exercice 1, M tourne à $\omega$ **par rapport au cercle**, qui tourne lui-même à $\omega$. Par rapport à $R_0$, $\vec x_2$ a donc tourné de $2\omega t$.

À la fin, tu as résolu les exercices du TD 1 de deux façons et vérifié que les résultats coïncident.

## Idée 1 · Exercice 1 : le cercle qui tourne

Paramétrage : $\vec{OO'} = R\,\vec x_1$ (car $OA$ est un diamètre et $O$ est sur le cercle), $\vec{O'M} = R\,\vec x_2$, avec $(\vec x_0, \vec x_1) = (\vec x_1, \vec x_2) = \omega t$.

$$\vec{OM} = R\,\vec x_1 + R\,\vec x_2$$

```etapes Les cinq questions
1 · Vitesse absolue :: $\vec V(M/R_0) = R\omega\,\vec y_1 + R(2\omega)\,\vec y_2 = R\omega\,\vec y_1 + 2R\omega\,\vec y_2$ (car $\vec\Omega(R_2/R_0) = 2\omega\vec z$).
2 · Relative et entraînement :: Dans $R_1$, $\vec x_1$ est fixe : $\vec V_r = R\omega\,\vec y_2$. $\vec V_e = \omega\vec z \wedge \vec{OM} = R\omega\,\vec y_1 + R\omega\,\vec y_2$. Somme : on retrouve la question 1.
3 · Accélération absolue :: On dérive encore : $\vec\gamma(M/R_0) = -R\omega^2\,\vec x_1 - 4R\omega^2\,\vec x_2$.
4 · Accélération relative :: $\vec\gamma_r = -R\omega^2\,\vec x_2$ (mouvement circulaire uniforme de M sur le cercle).
5 · Coriolis et entraînement :: $\vec\gamma_c = 2\omega\vec z \wedge R\omega\,\vec y_2 = -2R\omega^2\,\vec x_2$. $\vec\gamma_e = \omega\vec z \wedge(\omega\vec z \wedge \vec{OM}) = -R\omega^2\,\vec x_1 - R\omega^2\,\vec x_2$.
Vérification :: $\vec\gamma_r + \vec\gamma_e + \vec\gamma_c = -R\omega^2\vec x_1 - (1 + 1 + 2)R\omega^2\vec x_2$ : c'est bien la question 3.
```

## Idée 2 · Exercice 2 : le système bielle-manivelle

```html
<svg viewBox="0 0 320 150" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Bielle-manivelle : manivelle OA de longueur a, bielle AB de longueur b, B glisse sur l'axe x0">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<line x1="20" y1="110" x2="310" y2="110" stroke="currentColor" stroke-dasharray="5 4"/><text x="296" y="128">x0</text>
<circle cx="60" cy="110" r="5"/><text x="44" y="130">O</text>
<line x1="60" y1="110" x2="105" y2="50" stroke="#D9824F" stroke-width="4"/><text x="96" y="42">A</text><text x="66" y="76" fill="#D9824F">a</text>
<line x1="105" y1="50" x2="240" y2="110" stroke="currentColor" stroke-width="4"/><text x="170" y="70">b</text>
<rect x="225" y="98" width="34" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="236" y="142">B</text>
<path d="M90 110 A30 30 0 0 0 78 86" fill="none" stroke="currentColor"/><text x="92" y="100">θ</text>
</g></svg>
```

$\vec{OB} = a\,\vec x_1 + b\,\vec x_2$, avec $\theta = \omega t$ et $\varphi = (\vec x_1, \vec x_2)$. Comme B reste sur $(O, \vec x_0)$ : $a\sin\theta + b\sin(\theta + \varphi) = 0$.

- **Vitesse absolue** : $\vec V(B/R_0) = a\omega\,\vec y_1 + b(\omega + \dot\varphi)\,\vec y_2$. Sa composante sur $\vec y_0$ est nulle grâce à la condition de liaison : B se déplace bien suivant $\vec x_0$.
- **Relative** (dans $R_1$) : $\vec V_r = b\dot\varphi\,\vec y_2$. **Entraînement** : $\vec V_e = \omega\vec z \wedge \vec{OB} = a\omega\,\vec y_1 + b\omega\,\vec y_2$.
- **Coriolis** : $\vec\gamma_c = 2\omega\vec z \wedge b\dot\varphi\,\vec y_2 = -2b\omega\dot\varphi\,\vec x_2$.
- **Relative** : $\vec\gamma_r = b\ddot\varphi\,\vec y_2 - b\dot\varphi^2\,\vec x_2$. **Entraînement** : $\vec\gamma_e = -\omega^2(a\,\vec x_1 + b\,\vec x_2)$.

## Idée 3 · Exercice 3 : l'éolienne (vitesse)

$\vec{OP} = a\,\vec x_1 + a\,\vec z_2$, avec $\vec\Omega(R_1/R_0) = \omega\,\vec z_0$ et $\vec\Omega(R_2/R_1) = \dot\beta\,\vec x_1$.

$$\vec V(P/R_0) = a\omega\,\vec y_1 + a\omega\sin\beta\,\vec x_1 - a\dot\beta\,\vec y_2$$

Par composition : $\vec V_r = -a\dot\beta\,\vec y_2$ (rotation de l'hélice) et $\vec V_e = \omega\vec z_0 \wedge \vec{OP} = a\omega\,\vec y_1 + a\omega\sin\beta\,\vec x_1$. La somme redonne le résultat.

> [!attention] Corrigé rédigé par ToumaiLearn (pas celui du prof). Les orientations des angles sont celles de l'énoncé ; si ton enseignant a choisi un autre sens, seuls les signes changent.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur le TD 1 GInd 2026. L'examen est fait de problèmes de cinématique et de dynamique à rédiger. Le correcteur attend les repères définis, la base de projection annoncée et chaque dérivée de vecteur justifiée. Les trois exercices du TD 1 (cercle tournant, bielle-manivelle, éolienne) sont les modèles les plus proches de ce qui peut tomber.

```etapes
Figure de changement de base :: dessiner chaque rotation avec son angle
Dérivées des bases :: $\frac{d\vec x_1}{dt} = \dot\theta\, \vec y_1$ et $\frac{d\vec y_1}{dt} = -\dot\theta\, \vec x_1$
Calculs :: vitesse puis accélération, par composition ou dérivation directe
Bielle-manivelle :: relier les angles par la géométrie avant de dériver
```

> [!astuce] Les figures de changement de base, une par rotation, valent des points à elles seules : le correcteur y voit que tu maîtrises les angles avant tout calcul.

> [!attention] Ce qui coûte des points : un angle mal additionné entre deux rotations, et un vecteur de base mobile dérivé comme une constante.

## S'exercer

```exercice Applications numériques de l'exercice 1
? Avec $R = 0{,}1$ m et $\omega = 2$ rad/s, norme de $\vec V(M/R_0)$ à $t = 0$ en m/s ?
indice: À $t = 0$, $\vec y_1 = \vec y_2 = \vec y_0$.
reponse: 0.6 ~0.01
= $\vec V = R\omega\,\vec y_0 + 2R\omega\,\vec y_0 = 3R\omega\,\vec y_0$, soit $0{,}6$ m/s.

? Même données, norme de $\vec\gamma(M/R_0)$ à $t = 0$ en m/s² ?
reponse: 2 ~0.01
= $\vec\gamma = -R\omega^2\vec x_0 - 4R\omega^2\vec x_0 = -5R\omega^2\vec x_0$ : $5 \times 0{,}1 \times 4 = 2$ m/s².

? Même données, norme de l'accélération de Coriolis en m/s² ?
reponse: 0.8 ~0.01
= $2R\omega^2 = 2 \times 0{,}1 \times 4 = 0{,}8$ m/s².
```

## Flashcards

```cartes
Exercice 1 : vecteur position :: $\vec{OM} = R\vec x_1 + R\vec x_2$.
Exercice 1 : vitesse absolue :: $R\omega\,\vec y_1 + 2R\omega\,\vec y_2$.
Exercice 1 : Coriolis :: $-2R\omega^2\,\vec x_2$.
Bielle-manivelle : condition de liaison :: $a\sin\theta + b\sin(\theta + \varphi) = 0$.
Composition des rotations :: $\vec\Omega(R_2/R_0) = \vec\Omega(R_2/R_1) + \vec\Omega(R_1/R_0)$.
```

## QCM du chapitre

```qcm
? Dans l'exercice 1, l'angle de $\vec x_2$ par rapport à $\vec x_0$ vaut…
- $\omega t$
+ $2\omega t$
- $\omega t/2$
= Rotation du cercle + rotation de M sur le cercle.

? Dans l'exercice 1, la vitesse relative de M vaut…
+ $R\omega\,\vec y_2$
- $R\omega\,\vec y_1$
- $2R\omega\,\vec y_2$
= Mouvement de M sur le cercle, vu dans $R_1$.

? L'accélération relative de M dans l'exercice 1 est…
- nulle à chaque instant
+ centripète de norme $R\omega^2$
- tangentielle de norme $R\omega$
= M décrit un cercle uniformément dans $R_1$.

? Dans la bielle-manivelle, le point B a un mouvement…
+ de translation rectiligne alternative
- de rotation uniforme autour de O
- circulaire autour du point A
= Il coulisse sur $(O, \vec x_0)$.

? Le vecteur rotation de la bielle (repère $R_2$) par rapport à $R_0$ est…
- $\omega\,\vec z$
+ $(\omega + \dot\varphi)\,\vec z$
- $\dot\varphi\,\vec z$
= Composition des rotations.

? Dans l'éolienne, la rotation de l'hélice se fait autour de…
- $\vec z_0$
+ $\vec x_1$
- $\vec y_1$
= $\beta = (\vec z_1, \vec z_2)$ autour de $\vec x_1$.

? Pour vérifier un résultat de vitesse absolue, on peut…
+ refaire le calcul par composition des vitesses
- dériver deux fois
- annuler la vitesse d'entraînement
= C'est ce que demande le TD.

? La relation $a\sin\theta + b\sin(\theta + \varphi) = 0$ exprime…
- la conservation de l'énergie
+ que B reste sur l'axe $\vec x_0$
- l'égalité des longueurs
= Condition de liaison.

? Dans l'exercice 1, à $t = 0$, $|\vec\gamma(M/R_0)|$ vaut…
+ $5R\omega^2$
- $3R\omega^2$
- $R\omega^2$
= $\vec x_1 = \vec x_2 = \vec x_0$ à $t = 0$.

? $\vec\gamma_e$ dans l'exercice 1 vaut…
+ $-\omega^2\,\vec{OM}$
- $-2\omega^2\,\vec{OM}$
- $\vec 0$
= Rotation uniforme autour de l'axe fixe passant par O.
```
