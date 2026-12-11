---
id: lois-newton
titre: Dynamique · lois de Newton et moment cinétique
seance: Chapitre 2 · Dynamique du point matériel
importance: 4
---

## Avant de commencer

Il faut l'accélération en coordonnées polaires (chapitre 1).

```exercice Vérifie ton prérequis
? Pour un pendule de longueur $\ell$ ($r = \ell$ constant), écris la composante orthoradiale de l'accélération.
= $\gamma_\theta = 2\dot r\dot\theta + r\ddot\theta = \ell\ddot\theta$ car $\dot r = 0$.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « système, référentiel, forces, projection ».** Chaque exercice de dynamique se fait dans cet ordre. Le schéma des forces vient avant toute équation.

> [!piege] Projeter le PFD sur un axe sans avoir choisi la base adaptée. Pour un pendule, la base polaire évite la tension du fil sur l'axe $\vec e_\theta$.

À la fin, tu sais appliquer les trois lois de Newton et le théorème du moment cinétique, et retrouver l'équation du pendule.

## Idée 1 · Les trois lois de Newton

1. **Principe d'inertie** : dans un référentiel **galiléen**, un corps isolé a un mouvement rectiligne uniforme. Ce principe définit les référentiels galiléens.
2. **Principe fondamental de la dynamique** : $\dfrac{d\vec p}{dt} = \sum \vec F$, avec $\vec p = m\vec v$, soit $m\vec\gamma = \sum\vec F$ à masse constante.
3. **Action-réaction** : $\vec F_{A \to B} = -\vec F_{B \to A}$.

**Chute avec frottement** $\vec f = -k\vec v$ : $m\dot v = mg - kv$. La vitesse tend vers la vitesse limite $v_\ell = mg/k$.

## Idée 2 · Le pendule simple par le PFD

```html
<svg viewBox="0 0 220 180" style="width:100%;max-width:300px;display:block;margin:10px auto" role="img" aria-label="Pendule simple : fil de longueur l incliné d'un angle theta, poids mg vertical, tension T le long du fil">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<line x1="60" y1="15" x2="160" y2="15" stroke="currentColor" stroke-width="3"/>
<line x1="110" y1="15" x2="110" y2="160" stroke="currentColor" stroke-dasharray="4 4"/>
<line x1="110" y1="15" x2="165" y2="120" stroke="currentColor" stroke-width="2"/><text x="146" y="70">ℓ</text>
<circle cx="165" cy="120" r="8" fill="#D9824F"/>
<line x1="165" y1="120" x2="165" y2="170" stroke="#D9824F" stroke-width="2.5"/><text x="172" y="168" fill="#D9824F">mg</text>
<line x1="165" y1="120" x2="140" y2="73" stroke="currentColor" stroke-width="2.5"/><text x="122" y="96">T</text>
<path d="M110 55 A40 40 0 0 0 128 50" fill="none" stroke="currentColor"/><text x="114" y="68">θ</text>
</g></svg>
```

```etapes Équation du pendule
Système et référentiel :: La masse $m$, dans le référentiel terrestre supposé galiléen.
Forces :: Poids $m\vec g$ et tension $\vec T$ du fil.
Base polaire :: $\vec\gamma = -\ell\dot\theta^2\,\vec e_r + \ell\ddot\theta\,\vec e_\theta$.
Projection sur e_θ :: $m\ell\ddot\theta = -mg\sin\theta$ (la tension n'y apparaît pas).
Équation :: $\ddot\theta + \frac{g}{\ell}\sin\theta = 0$, et pour de petits angles $\ddot\theta + \frac{g}{\ell}\theta = 0$.
```

Petits angles : oscillations de période $T_0 = 2\pi\sqrt{\ell/g}$. Pour $\ell = 1$ m : $T_0 \approx 2{,}0$ s.

## Idée 3 · Le théorème du moment cinétique

Moment cinétique en $O$ : $\vec L_O = \vec{OM} \wedge m\vec v$. Moment d'une force : $\vec{\mathcal M}_O(\vec F) = \vec{OM} \wedge \vec F$.

$$\frac{d\vec L_O}{dt} = \sum \vec{\mathcal M}_O(\vec F) \quad (O \text{ fixe, référentiel galiléen})$$

Pour le pendule : $\vec L_O = m\ell^2\dot\theta\,\vec z$ et le moment du poids vaut $-mg\ell\sin\theta\,\vec z$ (celui de la tension est nul). On retrouve la même équation, sans calculer la tension.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur le TD 1 GInd 2026. L'examen est fait de problèmes de cinématique et de dynamique à rédiger. Le correcteur attend les repères définis, la base de projection annoncée et chaque dérivée de vecteur justifiée. Exercice type : appliquer le principe fondamental de la dynamique à un point, projeter sur une base bien choisie et en tirer l'équation du mouvement.

```etapes
Système et référentiel :: le point étudié, dans un référentiel supposé galiléen
Bilan des forces :: poids, réaction, tension, frottement, chacune avec sa direction
PFD :: $\sum \vec F = m\,\vec a$
Projeter :: sur l'axe où une force inconnue disparaît
```

> [!astuce] Pour un pendule, projette sur $\vec e_\theta$ : la tension du fil n'y apparaît pas et l'équation du mouvement sort directement. Le théorème du moment cinétique en $O$ donne la même équation.

> [!attention] Ce qui coûte des points : un bilan de forces incomplet, et un référentiel non précisé.

## S'exercer

```exercice Exercices types
? Période (en s) d'un pendule de 1 m ($g = 9{,}81$ m/s²) aux petits angles ? (arrondi à 0,01)
reponse: 2.01 ~0.01
= $T_0 = 2\pi\sqrt{1/9{,}81} \approx 2{,}01$ s.

? Un objet de 2 kg tombe avec un frottement $\vec f = -k\vec v$, $k = 4$ kg/s. Vitesse limite en m/s ($g = 9{,}8$) ?
reponse: 4.9 ~0.01
= $v_\ell = mg/k = 2 \times 9{,}8 / 4 = 4{,}9$ m/s.
```

## Flashcards

```cartes
Principe d'inertie :: Corps isolé en référentiel galiléen : mouvement rectiligne uniforme.
PFD :: $d\vec p/dt = \sum\vec F$.
Action-réaction :: $\vec F_{A\to B} = -\vec F_{B\to A}$.
Moment cinétique :: $\vec L_O = \vec{OM} \wedge m\vec v$.
Théorème du moment cinétique :: $d\vec L_O/dt = \sum \vec{\mathcal M}_O$.
Équation du pendule (petits angles) :: $\ddot\theta + (g/\ell)\theta = 0$, période $2\pi\sqrt{\ell/g}$.
Vitesse limite avec $-k\vec v$ :: $mg/k$.
```

## QCM du chapitre

```qcm
? Le principe d'inertie sert à définir…
+ les référentiels galiléens
- la masse inerte d'un corps
- l'énergie mécanique totale
= Un référentiel est galiléen si le principe d'inertie y est vérifié.

? Le PFD s'écrit…
- $\vec F = m\vec v$
+ $m\vec\gamma = \sum\vec F$
- $\vec p = m\vec\gamma$
= À masse constante.

? La période d'un pendule simple aux petits angles dépend…
- de la masse
+ de la longueur et de $g$
- de l'amplitude
= $T_0 = 2\pi\sqrt{\ell/g}$.

? Le moment de la tension du fil d'un pendule en son point d'attache est…
+ nul
- égal à $mg\ell$
- égal à $T\ell$
= La tension passe par $O$.

? Si on quadruple la longueur d'un pendule, sa période…
- quadruple
+ double
- ne change pas
= Racine carrée de 4.

? Le moment cinétique se définit par…
+ $\vec{OM} \wedge m\vec v$
- $m\vec v \cdot \vec{OM}$
- $\vec{OM} \wedge \vec F$
= Le dernier est le moment d'une force.

? Avec un frottement $-k\vec v$, la vitesse de chute…
- croît sans limite
+ tend vers $mg/k$
- reste nulle
= L'accélération s'annule quand $kv = mg$.

? Le principe des actions réciproques dit que deux forces d'interaction…
- s'ajoutent
+ sont opposées
- sont perpendiculaires
= $\vec F_{A\to B} = -\vec F_{B\to A}$.

? Pour le pendule, projeter le PFD sur $\vec e_\theta$ permet…
+ d'éliminer la tension
- de trouver la tension
- d'éliminer le poids
= La tension est portée par $\vec e_r$.

? La quantité de mouvement est…
- $m\vec\gamma$
+ $m\vec v$
- $\frac{1}{2}mv^2$
= $\vec p = m\vec v$.
```
