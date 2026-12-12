---
id: point-fixe
titre: Méthode du point fixe (approximations successives)
seance: Chapitre 2 (2/3) · Résolution numérique des équations
importance: 5
---

## Avant de commencer

Il te faut savoir dériver et majorer $|g'(x)|$ sur un intervalle, et connaître le théorème des accroissements finis : $|g(x) - g(y)| = |g'(c)|\,|x - y|$.

```exercice Vérifie ton prérequis
? Majore $|g'(x)|$ pour $g(x) = e^{-x}$ sur $[0.5, \ln 2]$.
indice: $g'(x) = -e^{-x}$ ; $e^{-x}$ décroît.
= $|g'(x)| = e^{-x} \le e^{-0.5} \approx 0.607 < 1$ sur cet intervalle.
```

## Comment aborder ce chapitre

> [!astuce] **Tout se joue sur le choix de $g$.** La même équation $f(x) = 0$ peut s'écrire $x = g(x)$ de plusieurs façons : certaines convergent, d'autres divergent. Ton travail est de choisir $g$ et l'intervalle.

> [!piege] Vérifier seulement $|g'| < 1$ en un point. Le théorème demande **deux** conditions sur tout l'intervalle $I$ : $g(I) \subset I$ (stabilité) **et** $\sup_I |g'| = k < 1$ (contraction).

À la fin, tu sais transformer une équation en $x = g(x)$, prouver la convergence, calculer les itérés et donner l'ordre de convergence.

## Idée 1 · Le principe : $x_{n+1} = g(x_n)$

Un point fixe de $g$ est un $r$ tel que $g(r) = r$. On transforme $f(x) = 0$ en $x = g(x)$, puis on itère.

```html
<svg viewBox="0 0 320 220" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Escalier entre la courbe y = g(x) et la droite y = x qui converge vers le point fixe">
<line x1="30" y1="200" x2="310" y2="200" stroke="currentColor"/><line x1="30" y1="200" x2="30" y2="10" stroke="currentColor"/>
<line x1="30" y1="200" x2="220" y2="10" stroke="currentColor" stroke-dasharray="5 4"/>
<path d="M30 110 C 100 90, 180 70, 300 55" fill="none" stroke="#D9824F" stroke-width="3"/>
<path d="M270 200 L270 60 L60 60 L60 104 L104 104 L104 93 L93 93" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g font-family="sans-serif" font-size="12" fill="currentColor"><text x="272" y="214">x0</text><text x="226" y="18">y = x</text><text x="250" y="48" fill="#D9824F">y = g(x)</text><circle cx="97" cy="97" r="4" fill="#D9824F"/><text x="108" y="130">r</text></g>
</svg>
```

## Idée 2 · Le théorème du point fixe

> [!retenir] Si $g(I) \subset I$ (avec $I = [a,b]$) et s'il existe $k < 1$ tel que $|g'(x)| \le k$ sur $I$, alors $g$ est **contractante** : $|g(x) - g(y)| \le k|x - y|$. Elle a un unique point fixe $r$ dans $I$, et pour tout $x_0 \in I$ : $|x_n - r| \le k^n |x_0 - r| \le k^n (b-a)$.

```grille Que dit |g'(r)| ?
#cols: Cas Comportement
*|g'(r)| < 1 convergence (locale), linéaire en général
|g'(r)| = 1 cas douteux : lent ou oscillations
!|g'(r)| > 1 divergence
```

> [!attention] La fiche « Things you'll need » écrit « $|F'(x)| < 1 \Rightarrow$ contractante ». Il faut en fait une **borne uniforme** : $\sup_I |F'| = k < 1$ sur un intervalle fermé (sinon $k$ peut valoir 1).

Exemples du cours avec $x^2 - 2x - 3 = 0$ (racines $-1$ et $3$) :

- $g(x) = \sqrt{2x+3}$ : $g'(3) = 1/3 < 1$, convergence vers 3.
- $g(x) = (x^2 - 3)/2$ : $g'(3) = 3$, divergence autour de 3 ; $g'(-1) = -1$, cas limite, convergence très lente vers $-1$.

```python
import math
x = 4.0
for n in range(1, 6):
    x = math.sqrt(2*x + 3)
    print(n, round(x, 5))
y = 0.0
for n in range(1, 2001):
    y = (y*y - 3) / 2
print("g2 après 2000 itérations :", round(y, 4))
```

```sortie
1 3.31662
2 3.10375
3 3.03439
4 3.01144
5 3.00381
g2 après 2000 itérations : -0.9682
```

## Idée 3 · Exemple complet : $x = e^{-x}$ (série 2, ex. 3)

```etapes Méthode type d'examen
Existence/unicité :: $f(x) = x - e^{-x}$, $f' = 1 + e^{-x} > 0$, $f(0) = -1 < 0$, $f(1) \approx 0.63 > 0$ : racine unique $\alpha \in ]0,1[$.
Pas contractante sur [0,1] :: $|F'(0)| = e^0 = 1$ : pas de $k < 1$.
Réduire l'intervalle :: $f(1/2) < 0$ et $f(\ln 2) = \ln 2 - 1/2 > 0$, donc $\alpha \in [1/2, \ln 2]$.
Contraction :: Sur $[1/2, \ln 2]$, $|F'(x)| \le e^{-1/2} \approx 0.607 = k < 1$.
Stabilité :: $F$ décroissante : $F([1/2, \ln 2]) = [1/2, e^{-1/2}] \subset [1/2, \ln 2]$ car $e^{-0.5} \approx 0.607 < 0.693$.
Conclure :: Pour tout $x_0 \in [1/2, \ln 2]$, $x_{n+1} = e^{-x_n}$ converge vers $\alpha$.
```

```python
import math
x = 0.5
for n in range(1, 5):
    x = math.exp(-x)
    print(f"x{n} = {x:.6f}")
for n in range(5, 40):
    x = math.exp(-x)
print("alpha ≈", round(x, 6))
```

```sortie
x1 = 0.606531
x2 = 0.545239
x3 = 0.579703
x4 = 0.560065
alpha ≈ 0.567143
```

## Idée 4 · Ordre de convergence

La méthode est d'ordre $p$ si $\lim \dfrac{|x_{n+1} - r|}{|x_n - r|^p} = C \neq 0$.

Pour le point fixe : $x_{n+1} - r = g(x_n) - g(r) \approx g'(r)(x_n - r)$. Donc **ordre 1** si $g'(r) \neq 0$, avec $C = |g'(r)|$ ; ordre $\ge 2$ si $g'(r) = 0$ (c'est le cas de Newton).

```python
import math
r = 0.5671432904097838
x = 0.5
for n in range(6):
    xn = math.exp(-x)
    print(n, round(abs(xn - r) / abs(x - r), 4))
    x = xn
print("|g'(r)| =", round(math.exp(-r), 4))
```

```sortie
0 0.5866
1 0.5561
2 0.5734
3 0.5636
4 0.5692
5 0.566
|g'(r)| = 0.5671
```

Le rapport des erreurs tend vers $|g'(\alpha)| = \alpha \approx 0.567$ : convergence linéaire.

## Niveau examen · choisir la bonne fonction et compter les itérations

L'annale 2022/23 propose **deux fonctions $g$** et demande laquelle converge ; celle de 2023/24 demande en plus **le nombre d'itérations**. Voici la démarche complète sur l'équation $x^3 + x - 1 = 0$ (racine $r \approx 0.6823$).

Trois réécritures possibles de $f(x) = 0$ en $x = g(x)$ :

| $g$ | $g'(x)$ | $|g'(r)|$ | Verdict |
|---|---|---|---|
| $g_1(x) = 1 - x^3$ | $-3x^2$ | $1.397$ | **diverge** près de $r$ |
| $g_2(x) = (1 - x)^{1/3}$ | $-\frac13(1 - x)^{-2/3}$ | $0.716$ | converge près de $r$, mais $|g_2'| \to \infty$ quand $x \to 1$ |
| $g_3(x) = \dfrac{1}{1 + x^2}$ | $\dfrac{-2x}{(1 + x^2)^2}$ | $0.40$ | **contraction sur tout $[0, 1]$** |

```etapes Copie modèle : convergence de g3 sur [0, 1]
Stabilité :: $g_3$ est décroissante sur $[0, 1]$, $g_3(0) = 1$, $g_3(1) = 0.5$, donc $g_3([0, 1]) = [0.5, 1] \subset [0, 1]$.
Contraction :: $|g_3'(x)| = \frac{2x}{(1 + x^2)^2}$ est maximal en $x = 1/\sqrt3$, où il vaut $\frac{3\sqrt3}{8} \approx 0.6495$. Donc $|g_3'(x)| \le k = 0.65 < 1$ sur $[0, 1]$.
Théorème :: $g_3$ est contractante de $[0, 1]$ dans lui-même : unique point fixe $r$, et la suite $x_{n+1} = g_3(x_n)$ converge vers $r$ pour tout $x_0 \in [0, 1]$.
Nombre d'itérations :: $|x_n - r| \le k^n (b - a) = 0.65^n \le 10^{-3}$ ⇔ $n \ge \frac{\ln 10^{-3}}{\ln 0.65} \approx 16.04$, donc $n_0 = 17$.
```

```python
import math
g = lambda x: 1 / (1 + x * x)
gp = lambda x: 2 * x / (1 + x * x) ** 2
k = max(gp(i / 10000) for i in range(10001))
print("k =", round(k, 4), " 3*sqrt(3)/8 =", round(3 * math.sqrt(3) / 8, 4))
print("n0 >=", round(math.log(1e-3) / math.log(0.65), 2))
x, r = 0.5, 0.6823278038
for n in range(1, 18):
    x = g(x)
    if n in (1, 2, 3, 12, 17):
        print(n, round(x, 6), "erreur", f"{abs(x - r):.1e}")
```

```sortie
k = 0.6495  3*sqrt(3)/8 = 0.6495
n0 >= 16.04
1 0.8 erreur 1.2e-01
2 0.609756 erreur 7.3e-02
3 0.728968 erreur 4.7e-02
12 0.681547 erreur 7.8e-04
17 0.682409 erreur 8.1e-05
```

La borne garantit $10^{-3}$ en 17 itérations ; en réalité 12 suffisent. **C'est normal** : la borne est une majoration, et le correcteur attend la borne, pas le vrai nombre.

> [!piege] « $|g_2'(r)| = 0.72 < 1$, donc $g_2$ converge sur $[0, 1]$ » est faux. La condition en $r$ seul donne une convergence **locale** (si $x_0$ est assez proche). Pour conclure sur tout l'intervalle, il faut $|g'| \le k < 1$ **partout** et $g(I) \subset I$. Or $|g_2'(x)| \to \infty$ quand $x \to 1$.

> [!astuce] Les itérés de $g_3$ **oscillent** autour de $r$ ($0.8$, $0.61$, $0.73$...) parce que $g_3' < 0$. Avec $g' > 0$, ils approchent d'un seul côté, en escalier. Cela te permet de vérifier tes trois premiers itérés en un coup d'œil : le signe de $g'$ prédit le dessin.

**Si l'énoncé donne $|x_1 - x_0|$.** Une autre majoration du cours est $|x_n - r| \le \dfrac{k^n}{1 - k}\,|x_1 - x_0|$. Ici $x_0 = 0.5$, $x_1 = 0.8$ : $\frac{0.65^n}{0.35} \times 0.3 \le 10^{-3}$ donne $n \ge 15.7$, donc $16$. Utilise la formule que l'énoncé suggère ; sans indication, $k^n(b - a)$ est la plus rapide à écrire.
```exercice Le choix de g (style 2022/23)
? Pour $x = e^{-x}$ sur $[0.5, 0.7]$, on pose $g(x) = e^{-x}$. Donne $k = \max|g'|$ sur l'intervalle à $10^{-2}$ près, puis $n_0$ tel que $k^{n_0} \times 0.2 \le 10^{-4}$.
indice: Calcule d'abord $g(0.7)$ : est-il dans l'intervalle ?
reponse: 16
= $g$ décroissante, $g(0.5) = 0.607$ et $g(0.7) = 0.497$... or $0.497 < 0.5$ : $g([0.5, 0.7]) \not\subset [0.5, 0.7]$ ! Il faut prendre $[0.49, 0.7]$ par exemple. Sur cet intervalle, $k = e^{-0.49} \approx 0.61$, et $0.61^n \times 0.21 \le 10^{-4}$ ⇔ $n \ge 15.5$, donc $n_0 = 16$. Leçon : vérifie toujours la stabilité avant de calculer $k$.
```

## Ce qui tombe à l'examen

> [!prof] Le point fixe est dans **les deux annales** : deux fonctions $g_1$, $g_2$ à comparer en 2022/23, et une méthode de point fixe à justifier en 2023/24. C'est la question la plus fréquente sur les équations.

```etapes Justifier la convergence du point fixe
Stabilité :: montre que $g(I) \subset I$ (souvent : $g$ monotone, on calcule $g$ aux bornes).
Contraction :: calcule $g'$ et majore $|g'(x)| \le k < 1$ sur tout $I$.
Conclusion :: unique point fixe $r$ dans $I$ et convergence pour tout $x_0 \in I$.
Erreur :: $|x_n - r| \le k^n |x_0 - r|$, d'où le nombre d'itérations.
```

> [!retenir] Pour choisir entre $g_1$ et $g_2$ : compare $|g'(r)|$. La plus petite donne la convergence la plus rapide ; si $|g'(r)| > 1$, la méthode diverge.

> [!piege] Vérifier seulement $|g'(r)| < 1$ au point fixe. Le théorème du cours exige la majoration **sur tout l'intervalle** et la stabilité $g(I) \subset I$.

## S'exercer

```exercice Exercices de la série 2
? Ex. 5 : $g(x) = \ln(1+x) + 0.2$. Montre que $x_{n+1} = g(x_n)$ converge sur $[0.1, 5]$.
indice: $g'(x) = 1/(1+x)$.
= Sur $[0.1, 5]$ : $|g'(x)| \le 1/1.1 \approx 0.909 < 1$. $g$ croissante, $g(0.1) \approx 0.295$, $g(5) \approx 1.992$ : $g([0.1,5]) \subset [0.1,5]$. Donc convergence vers l'unique point fixe $r \approx 0.77225$ (constante $k \approx 0.909$, mais près de $r$ le rapport des erreurs vaut $g'(r) \approx 0.56$).

> [!attention] L'énoncé demande $x_n = 0.77228$. Le calcul (Python) donne un point fixe $0.772250$ : avec $x_0 = 4$, on a $x_n = 0.77225$ à $10^{-5}$ près dès $n = 22$. La valeur $0.77228$ de l'énoncé est probablement une coquille.

? Ex. 7 : $g(x) = xe^{-x} + 1$, $x_0 = 1.5$. Calcule $x_1$ à $10^{-3}$ près.
reponse: 1.335 ~0.001
= $x_1 = 1.5\,e^{-1.5} + 1 \approx 1.335$. Puis $x_2 \approx 1.351$, $x_3 \approx 1.350$, $x_4 \approx 1.350$ : $\alpha \approx 1.349$.

? Ex. 8 : pour $x^3 - x - 1 = 0$ ($\alpha \approx 1.3247$), lequel de $F(x) = x^3 - 1$, $H(x) = (x+1)^{1/3}$ converge ?
= $F'(\alpha) = 3\alpha^2 \approx 5.3 > 1$ : diverge. $H'(\alpha) = \frac{1}{3}(\alpha+1)^{-2/3} \approx 0.19 < 1$ : converge.
```

## Flashcards

```cartes
Point fixe de g :: Un réel $r$ tel que $g(r) = r$.
Deux hypothèses du théorème du point fixe :: $g(I) \subset I$ et $\sup_I |g'| = k < 1$.
Majoration de l'erreur :: $|x_n - r| \le k^n|x_0 - r|$.
|g'(r)| > 1 :: Divergence : l'itération s'éloigne de $r$.
Ordre du point fixe si g'(r) ≠ 0 :: 1 (linéaire), constante $|g'(r)|$.
Définition de l'ordre p :: $\lim |x_{n+1} - r| / |x_n - r|^p = C \neq 0$.
Pourquoi e^{-x} n'est pas contractante sur [0,1] :: $|g'(0)| = 1$ : aucune constante $k < 1$.
```

## QCM du chapitre

```qcm
? Un point fixe de $g$ vérifie :
- $g(r) = 0$
+ $g(r) = r$
- $g'(r) = 0$
= Par définition.

? Pour $g(x) = \sqrt{2x+3}$, $g'(3)$ vaut :
+ $1/3$
- $3$
- $1$
= $g'(x) = 1/\sqrt{2x+3}$, et $\sqrt 9 = 3$.

? Avec $g(x) = (x^2-3)/2$ près de $r = 3$ :
- convergence rapide
+ divergence car $|g'(3)| = 3 > 1$
- convergence lente
= $g'(x) = x$.

? Le théorème du point fixe demande :
- $|g'(r)| < 1$ au point fixe, sans autre condition
+ $g(I) \subset I$ et $|g'| \le k < 1$ sur $I$
- $g$ croissante et continue sur $I$
= Stabilité de l'intervalle et contraction uniforme.

? $e^{-x}$ est contractante sur :
- $[0, 1]$
+ $[1/2, \ln 2]$
- $[-1, 0]$
= Sur $[0,1]$, $|g'(0)| = 1$.

? En général, le point fixe converge à l'ordre :
+ 1
- 2
- 3
= Ordre 1 sauf si $g'(r) = 0$.

? Si $|g'| \le 0.5$ sur $I$ et $|x_0 - r| \le 1$, alors $|x_{10} - r| \le$ :
- $0.05$, soit $0.5 / 10$
+ $0.5^{10} \approx 10^{-3}$
- $10^{-10}$, soit $0.1^{10}$
= $k^n|x_0 - r|$.

? Pour $x^3 - x - 1 = 0$, quelle écriture converge près de $1.32$ ?
- $x = x^3 - 1$
+ $x = (x+1)^{1/3}$
- $x = 1/(x^2 - 1)$
= $|H'(\alpha)| \approx 0.19 < 1$ ; les deux autres ont $|g'(\alpha)| > 1$.

? Le rapport $|x_{n+1} - r|/|x_n - r|$ tend vers :
- 0
+ $|g'(r)|$
- 1
= Développement de Taylor à l'ordre 1.

? Le point fixe d'ordre 2 apparaît quand :
+ $g'(r) = 0$
- $g'(r) = 1$
- $g(r) = 0$
= Le terme d'ordre 1 disparaît : c'est le cas de Newton.

? Pour conclure que $x_{n+1} = g(x_n)$ converge pour **tout** $x_0 \in I$, il faut :
+ $g(I) \subset I$ et $|g'| \le k < 1$ sur $I$
- $|g'(r)| < 1$ seulement
- $g$ continue et $g(I) \subset I$ seulement
- $|g'| < 1$ en $x_0$
= Stabilité et contraction sur tout l'intervalle. $|g'(r)| < 1$ ne donne qu'une convergence locale.

? $g_1(x) = 1 - x^3$ pour $x^3 + x - 1 = 0$ :
- converge car $g_1(r) = r$
+ diverge car $|g_1'(r)| \approx 1.4 > 1$
- converge lentement, $|g_1'(r)| \approx 0.7$
- diverge car $g_1$ n'est pas continue
= Tout $g$ construit à partir de $f$ vérifie $g(r) = r$ : ce n'est pas un argument de convergence.

? Max de $\left|\dfrac{-2x}{(1+x^2)^2}\right|$ sur $[0, 1]$ :
- $\frac12$, en $x = 1$
- $2$, en $x = 1$
+ $\approx 0.65$, en $x = 1/\sqrt3$
- $0$, en $x = 0$
= Ne prends pas la valeur au bord par réflexe : ici le maximum est intérieur. Dérive $\frac{2x}{(1+x^2)^2}$ et annule.

? Avec $k = 0.65$, $b - a = 1$ et $\varepsilon = 10^{-3}$, $n_0$ vaut :
- $16$
- $3$
- $12$
+ $17$
= $\ln(10^{-3})/\ln(0.65) \approx 16.04$, arrondi au-dessus. $12$ est le nombre réellement nécessaire, que la borne ne donne pas.

? Pourquoi les itérés de $g_3(x) = 1/(1+x^2)$ oscillent-ils autour de $r$ ?
+ Parce que $g_3' < 0$
- Parce que $|g_3'| > 1$
- Parce que $x_0$ est mal choisi
- Parce que $g_3$ est convexe
= Dérivée négative : chaque pas fait passer de l'autre côté de $r$ (spirale). Dérivée positive : escalier d'un seul côté.

? Plus $k$ est petit, plus le point fixe converge :
- Lentement
+ Vite
- Dans une seule direction
- Vers une autre racine
= L'erreur est multipliée par environ $|g'(r)|$ à chaque pas. Si $g'(r) = 0$, la convergence est d'ordre au moins 2 (c'est le cas de Newton).

? $g_2(x) = (1-x)^{1/3}$, $|g_2'(r)| \approx 0.72$. Que peut-on affirmer ?
- Convergence pour tout $x_0 \in [0, 1]$
- Divergence pour tout $x_0$
+ Convergence si $x_0$ est assez proche de $r$
- Convergence quadratique
= Résultat local seulement : $|g_2'|$ explose près de $x = 1$, donc pas de contraction sur tout $[0, 1]$.

? Si la borne donne $n_0 = 17$ mais que 12 itérations suffisent en pratique, la copie doit écrire :
- $n_0 = 12$, la vraie valeur
- La borne est fausse
- $n_0 = 14$, la moyenne des deux
+ $n_0 = 17$, valeur garantie par la majoration
= La question demande un $n$ **garanti** : c'est la borne. Tu peux ajouter que le calcul montre une convergence plus rapide.

? Première chose à vérifier avant de calculer $k$ :
+ $g(I) \subset I$
- $g'(r) = 0$
- $g(a)g(b) < 0$
- $g$ est un polynôme
= Sans stabilité, un itéré peut sortir de $I$ et la majoration de $|g'|$ ne sert plus. $g(a)g(b) < 0$ est la condition de la dichotomie, pas du point fixe.
```

## Pour viser 18+

```exercice Point fixe
? $g(x) = \sqrt{x + 2}$, $x_0 = 0$. Donne $x_2$ à $10^{-3}$ près.
reponse: 1.848 ~0.001
= $x_1 = \sqrt{2} \approx 1.414$, $x_2 = \sqrt{3.414} \approx 1.848$. La suite monte vers le point fixe $r = 2$ (solution de $x^2 = x + 2$).
? Si $|g'| \le 0.5$ sur $I$ et $|x_0 - r| \le 1$, combien d'itérations garantissent $|x_n - r| \le 10^{-3}$ ?
reponse: 10
= Il faut $0.5^n \le 10^{-3}$ : $2^{9} = 512$ ne suffit pas, $2^{10} = 1024$ oui. Donc $n = 10$.
```
