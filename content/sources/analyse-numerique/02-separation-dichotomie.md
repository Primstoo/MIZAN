---
id: separation-dichotomie
titre: Équations f(x) = 0 · séparation des racines et dichotomie
seance: Chapitre 2 (1/3) · Résolution numérique des équations
importance: 5
---

## Avant de commencer

Il te faut le **théorème des valeurs intermédiaires** (TVI) et savoir dresser un tableau de variations.

```exercice Vérifie ton prérequis
? $f(x) = x^3 + 2x^2 - 3x - 1$. Calcule $f(1)$ et $f(2)$. Que peux-tu conclure ?
indice: Regarde les signes.
= $f(1) = -1 < 0$ et $f(2) = 9 > 0$. $f$ est continue, donc d'après le TVI il existe une racine dans $]1, 2[$.
```

## Comment aborder ce chapitre

> [!astuce] **Toujours deux volets.** D'abord le volet mathématique : existe-t-il une racine, est-elle unique, où est-elle ? Ensuite seulement le volet numérique : construire une suite $(x_n)$ qui s'en approche.

> [!piege] Appliquer la dichotomie sans avoir vérifié $f(a)f(b) < 0$ et l'unicité. Sans changement de signe, la méthode ne garantit rien ; sans monotonie, tu peux tomber sur une autre racine.

À la fin, tu sais isoler chaque racine dans un intervalle, appliquer la dichotomie et calculer à l'avance le nombre d'itérations.

## Idée 1 · Séparer les racines

```html
<svg viewBox="0 0 360 170" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Une courbe continue négative en a et positive en b coupe l'axe entre a et b">
<line x1="20" y1="100" x2="340" y2="100" stroke="currentColor" stroke-width="1.5"/>
<path d="M60 140 C 140 135, 190 110, 210 95 S 280 30, 310 20" fill="none" stroke="#D9824F" stroke-width="3"/>
<g font-family="sans-serif" font-size="13" fill="currentColor" text-anchor="middle">
<line x1="60" y1="96" x2="60" y2="104" stroke="currentColor"/><text x="60" y="120">a</text><text x="78" y="155">f(a) &lt; 0</text>
<line x1="310" y1="96" x2="310" y2="104" stroke="currentColor"/><text x="310" y="120">b</text><text x="300" y="14">f(b) &gt; 0</text>
<circle cx="214" cy="100" r="5" fill="currentColor"/><text x="214" y="122">r</text></g>
</svg>
```

> [!retenir] **TVI** : $f$ continue sur $[a,b]$ et $f(a)f(b) < 0$ ⇒ au moins une racine dans $]a,b[$. Si de plus $f$ est **strictement monotone**, la racine est **unique**.

```etapes Séparer les racines de x³ − 3x − 1 = 0 (série 2, ex. 2)
Dériver :: $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$ : $f$ croît, décroît sur $[-1,1]$, puis croît.
Valeurs clés :: $f(-1) = 1 > 0$, $f(1) = -3 < 0$, $f(-2) = -3$, $f(2) = 1$.
Conclure :: Trois racines, une dans chacun des intervalles $]-2,-1[$, $]-1,1[$ (en fait $]-1,0[$ car $f(0) = -1$), $]1,2[$.
```

## Idée 2 · La dichotomie (bissection)

On coupe l'intervalle en deux et on garde la moitié où $f$ change de signe.

```etapes Algorithme de dichotomie
Départ :: $f(a)f(b) < 0$, une seule racine $r$ dans $[a,b]$.
Milieu :: $c = \dfrac{a+b}{2}$.
Choix :: Si $f(a)f(c) \le 0$, alors $b \leftarrow c$ ; sinon $a \leftarrow c$.
Arrêt :: On recommence tant que $|b - a| > \varepsilon$.
```

```python
def dichotomie(f, a, b, eps):
    n = 0
    while b - a > eps:
        c = (a + b) / 2
        if f(a) * f(c) <= 0:
            b = c
        else:
            a = c
        n += 1
        if n <= 4:
            print(n, c, round(f(c), 4))
    return (a + b) / 2, n

r, n = dichotomie(lambda x: x**2 - 2, 1, 2, 1e-6)
print("racine ≈", round(r, 6), "après", n, "itérations")
```

```sortie
1 1.5 0.25
2 1.25 -0.4375
3 1.375 -0.1094
4 1.4375 0.0664
racine ≈ 1.414214 après 20 itérations
```

Ce sont exactement les itérés du prof : $c_1 = 1.5$, $c_2 = 1.25$, $c_3 = 1.375$, $c_4 = 1.4375$.

## Idée 3 · Combien d'itérations ?

Après $n$ itérations, l'intervalle mesure $\dfrac{b-a}{2^n}$. Pour une précision $\varepsilon$ :

$$n \ge \frac{\ln\left(\frac{b-a}{\varepsilon}\right)}{\ln 2}$$

```python
import math
for (a, b, eps) in [(1, 2, 1e-6), (2, 3, 1e-3), (4.4, 4.5, 1e-3)]:
    n = math.log((b - a) / eps) / math.log(2)
    print(a, b, eps, round(n, 2), "->", math.ceil(n))
```

```sortie
1 2 1e-06 19.93 -> 20
2 3 0.001 9.97 -> 10
4.4 4.5 0.001 6.64 -> 7
```

> [!prof] Le théorème du cours : $|c_n - r| \le \dfrac{b-a}{2^{n+1}}$. La dichotomie **converge toujours** (si $f(a)f(b) < 0$), mais **lentement** : ordre 1, on gagne un bit par itération.

Critères d'arrêt possibles : $|x_{n+1} - x_n| < \varepsilon$ ou $|f(x_n)| < \varepsilon$.

## Idée 4 · Exemple d'examen : tan x = x

Série 2, ex. 1 : $f(x) = \tan x - x$ sur $]\pi/2, 3\pi/2[$. $f'(x) = \tan^2 x \ge 0$ donc $f$ croissante, de $-\infty$ à $+\infty$ : racine unique. $f(4.4) < 0 < f(4.5)$.

```python
import math
f = lambda x: math.tan(x) - x
print(round(f(4.4), 4), round(f(4.5), 4))
a, b = 4.4, 4.5
while b - a > 1e-3:
    c = (a + b) / 2
    a, b = (a, c) if f(a) * f(c) <= 0 else (c, b)
print(round(a, 4), round(b, 4))
```

```sortie
-1.3037 0.1373
4.493 4.4938
```

Donc $\alpha \approx 4.493$ à $10^{-3}$ près (7 itérations).

## Niveau examen · la copie à 20/20 sur « existence, unicité, dichotomie »

C'est la première question de l'exercice « équation » dans les deux annales. Le correcteur attend **trois justifications** distinctes, chacune avec son théorème.

**Énoncé type.** Montre que $x^3 + x - 1 = 0$ a une unique racine $r$ dans $[0, 1]$, puis approche-la par dichotomie.

```etapes Copie modèle
Continuité :: $f(x) = x^3 + x - 1$ est un polynôme, donc **continue** sur $[0, 1]$.
Changement de signe :: $f(0) = -1 < 0$ et $f(1) = 1 > 0$, donc $f(0)f(1) < 0$.
Existence (TVI) :: Par le théorème des valeurs intermédiaires, $f$ s'annule au moins une fois sur $]0, 1[$.
Unicité :: $f'(x) = 3x^2 + 1 > 0$ : $f$ est **strictement croissante**, donc elle s'annule au plus une fois.
Conclusion :: $f$ admet une unique racine $r \in\ ]0, 1[$.
```

Puis les itérations, présentées en tableau (c'est ce que le correcteur lit) :

| $n$ | $a_n$ | $b_n$ | $c_n = \frac{a_n + b_n}{2}$ | signe de $f(c_n)$ |
|---|---|---|---|---|
| 0 | $0$ | $1$ | $0.5$ | $f(0.5) = -0.375 < 0$ |
| 1 | $0.5$ | $1$ | $0.75$ | $f(0.75) = 0.172 > 0$ |
| 2 | $0.5$ | $0.75$ | $0.625$ | $f(0.625) = -0.131 < 0$ |
| 3 | $0.625$ | $0.75$ | $0.6875$ | $f(0.6875) = 0.012 > 0$ |
| 4 | $0.625$ | $0.6875$ | $0.65625$ | $f(0.65625) = -0.061 < 0$ |

Après 5 itérations, $r \in [0.65625, 0.6875]$ (vraie valeur $r = 0.682328$).

```python
import math
f = lambda x: x**3 + x - 1
a, b = 0.0, 1.0
for n in range(5):
    c = (a + b) / 2
    print(n, a, b, c, round(f(c), 3))
    if f(a) * f(c) < 0: b = c
    else: a = c
print("n >=", round(math.log((1 - 0) / 1e-3) / math.log(2), 2))
```

```sortie
0 0.0 1.0 0.5 -0.375
1 0.5 1.0 0.75 0.172
2 0.5 0.75 0.625 -0.131
3 0.625 0.75 0.6875 0.012
4 0.625 0.6875 0.65625 -0.061
n >= 9.97
```

**Nombre d'itérations pour $10^{-3}$.** Avec la formule du cours : $n \ge \dfrac{\ln((b-a)/\varepsilon)}{\ln 2} = \dfrac{\ln 1000}{\ln 2} \approx 9.97$, donc $n = 10$. Écris le calcul, puis la conclusion avec un entier : « il faut **au moins 10** itérations ».

> [!piege] Trois erreurs qui coûtent des points : oublier de dire « continue » (le TVI ne s'applique pas sans), prouver l'unicité par « on voit sur le graphe », et arrondir $9.97$ à $9$. On arrondit **toujours au-dessus**.

> [!astuce] Si la dérivée n'a pas un signe évident, étudie la monotonie sur l'intervalle : $f'(x) = 3x^2 + 1$ ici, mais pour $e^x - 3x$ sur $[0, 1]$, $f'(x) = e^x - 3 < 0$ car $e < 3$. Une ligne suffit, à condition qu'elle soit écrite.

**Choisir le bon intervalle de départ.** Si l'énoncé ne le donne pas, tabule $f$ sur des entiers ou des demi-entiers et cherche un changement de signe, puis vérifie la monotonie sur cet intervalle. Pour $\tan x = x$ ou $e^{-x} = x$, réécris d'abord l'équation sous la forme $f(x) = 0$ avec une fonction **continue** sur l'intervalle (attention aux asymptotes de $\tan$).
```exercice Copie à rédiger
? Montre que $e^x - 3x = 0$ a une unique racine dans $[0, 1]$, puis donne le nombre d'itérations de dichotomie pour une précision $10^{-4}$.
indice: $e \approx 2.718 < 3$.
reponse: 14
= $f$ continue ; $f(0) = 1 > 0$, $f(1) = e - 3 < 0$ : TVI ⇒ au moins une racine. $f'(x) = e^x - 3 \le e - 3 < 0$ : strictement décroissante ⇒ unique. $n \ge \ln(10^4)/\ln 2 \approx 13.29$, donc $n = 14$ (racine $r \approx 0.6191$).
```

## Ce qui tombe à l'examen

> [!prof] Annale 2023/24 : l'exercice sur $f(x) = 0$ commence par la **dichotomie** et demande le nombre d'itérations $n_0$ pour une précision de $10^{-3}$. L'annale 2022/23 commence directement par le point fixe, mais il faut toujours justifier l'existence et l'unicité de la racine.

```etapes Justifier une racine unique dans [a, b] (tous les points)
Continuité :: $f$ est continue sur $[a,b]$ (somme, produit, composée de fonctions continues).
Signe :: calcule $f(a)$ et $f(b)$ et écris $f(a)f(b) < 0$ : le TVI donne l'existence.
Monotonie :: étudie le signe de $f'$ sur $[a,b]$ : strictement monotone donne l'unicité.
Conclusion :: « $f$ admet une unique racine $r \in\, ]a,b[$ ».
```

> [!retenir] Nombre d'itérations : $n \ge \dfrac{\ln((b-a)/\varepsilon)}{\ln 2}$, puis on prend l'entier **supérieur**. Écris le calcul, pas seulement le résultat.

> [!piege] Oublier la continuité dans le TVI. Avec $f(x) = 1/x$ sur $[-1, 1]$, le signe change mais il n'y a aucune racine.

## S'exercer

```exercice Exercices types
? Nombre minimal d'itérations de dichotomie sur $[1, 2]$ pour $\varepsilon = 10^{-6}$ ?
reponse: 20
= $n \ge \ln(10^6)/\ln 2 \approx 19.93$, donc $n = 20$.

? Montre que $x^4 - 3x^3 - x^2 + 3x = 0$ a trois racines dans $[-1, 2]$ et sépare-les.
indice: Factorise par $x$ puis par $(x^2 - 1)$.
= $f(x) = x(x-1)(x+1)(x-3)$. Racines $-1, 0, 1$ dans $[-1,2]$ ($3$ est hors de l'intervalle). Le signe change sur $[-1,0]$, $[0,1]$, $[1,2]$.

? Approche la plus grande racine de $x^3 - 3x - 1$ à $10^{-2}$ près par dichotomie sur $[1, 2]$.
= 7 itérations ($\ln(100)/\ln 2 \approx 6.64$) : $\alpha \in [1.875, 1.8828]$, soit $\alpha \approx 1.88$ (valeur exacte $1.8794$).
```

## Flashcards

```cartes
TVI :: $f$ continue sur $[a,b]$ et $f(a)f(b) < 0$ ⇒ au moins une racine dans $]a,b[$.
Unicité de la racine :: $f$ strictement monotone sur $[a,b]$.
Règle de choix en dichotomie :: Si $f(a)f(c) \le 0$ on garde $[a,c]$, sinon $[c,b]$.
Longueur après n itérations :: $(b-a)/2^n$.
Nombre d'itérations pour ε :: $n \ge \ln((b-a)/\varepsilon)/\ln 2$.
Ordre de la dichotomie :: 1 (linéaire) : sûre mais lente.
Deux critères d'arrêt :: $|x_{n+1} - x_n| < \varepsilon$ ou $|f(x_n)| < \varepsilon$.
```

## QCM du chapitre

```qcm
? La dichotomie exige au départ :
- $f'(a) \neq 0$
+ $f$ continue et $f(a)f(b) < 0$
- $f$ convexe
= C'est l'hypothèse du TVI.

? Pour garantir l'unicité de la racine dans $[a,b]$, il suffit que :
- $f(a)$ et $f(b)$ soient strictement positifs
+ $f$ soit strictement monotone sur $[a,b]$
- $f$ soit continue sur $[a,b]$, sans plus
= Une fonction strictement monotone coupe l'axe au plus une fois.

? Sur $[1,2]$ avec $f(x) = x^2 - 2$, le premier milieu est $c_1 = 1.5$ et $f(1.5) = 0.25$. Le nouvel intervalle est :
+ $[1, 1.5]$
- $[1.5, 2]$
- $[1.25, 1.5]$
= $f(1)f(1.5) < 0$ : la racine est à gauche.

? Après 10 itérations sur un intervalle de longueur 1, la longueur vaut :
- $1/10$
+ $1/1024$
- $1/20$
= $1/2^{10}$.

? Ordre de convergence de la dichotomie :
+ 1
- 2
- 1.618
= Linéaire : l'erreur est divisée par 2 à chaque pas.

? Nombre d'itérations pour $[2,3]$ et $\varepsilon = 10^{-3}$ :
- 3
+ 10
- 30
= $\ln(1000)/\ln 2 \approx 9.97$.

? Combien de racines réelles a $x^3 - 3x - 1$ ?
- 1
- 2
+ 3
= Maximum local $f(-1) = 1 > 0$, minimum local $f(1) = -3 < 0$.

? Pour $\tan x - x$ sur $]\pi/2, 3\pi/2[$, l'unicité vient de :
+ $f'(x) = \tan^2 x \ge 0$
- $f(4.4) < 0$
- $\tan$ est périodique
= $f$ est croissante sur l'intervalle.

? La principale qualité de la dichotomie est :
- sa rapidité
+ sa robustesse : elle converge toujours
- elle n'a pas besoin de deux points
= Sûre mais lente.

? $|c_n - r|$ est majoré par :
- $(b-a)/n$
+ $(b-a)/2^{n+1}$
- $(b-a)^n$
= Théorème du cours : $r$ est dans un intervalle de longueur $(b-a)/2^n$ dont $c_n$ est le milieu.

? Pour justifier l'**existence** d'une racine de $f$ sur $[a, b]$, il faut :
+ $f$ continue et $f(a)f(b) < 0$
- $f$ dérivable et $f'(a)f'(b) < 0$
- $f$ monotone et $f(a) > 0$
- $f(a)f(b) > 0$ et $f$ continue
= C'est le théorème des valeurs intermédiaires. La monotonie sert à l'unicité, pas à l'existence.

? Pour l'**unicité** de la racine de $x^3 + x - 1$ sur $[0, 1]$, on écrit :
- $f(0)f(1) < 0$, donc une seule racine
+ $f'(x) = 3x^2 + 1 > 0$, $f$ strictement croissante
- $f$ est continue sur $[0, 1]$
- $f''(x) = 6x \ge 0$, $f$ convexe
= Le changement de signe donne au moins une racine, pas une seule. La convexité ne suffit pas non plus.

? Dichotomie sur $[0, 1]$ pour $x^3 + x - 1$ : après $c_0 = 0.5$ et $c_1 = 0.75$, le point $c_2$ vaut :
- $0.875$
- $0.5625$
+ $0.625$
- $0.6875$
= $f(0.5) < 0$ donne $[0.5, 1]$ ; $f(0.75) > 0$ donne $[0.5, 0.75]$ ; milieu $0.625$.

? Formule du cours : itérations pour $\varepsilon = 10^{-3}$ sur un intervalle de longueur 1 :
- $9$
- $3$
- $1000$
+ $10$
= $\ln 1000/\ln 2 \approx 9.97$, arrondi **au-dessus**.

? La formule $|c_n - r| \le (b-a)/2^{n+1}$ donne, pour $10^{-3}$ sur $[0, 1]$ :
+ $n \ge 8.97$, donc $n = 9$
- $n \ge 9.97$, donc $n = 10$
- $n \ge 10.97$, donc $n = 11$
- $n \ge 4.98$, donc $n = 5$
= $2^{n+1} \ge 1000 \Leftrightarrow n \ge 9.97 - 1$. Une itération de moins que la formule avec $2^n$ : sur ta copie, dis laquelle des deux tu utilises.

? Que perd-on si l'on oublie « $f$ est continue » dans la justification ?
- L'unicité de la racine
+ Le droit d'appliquer le TVI
- La vitesse de la dichotomie
- Rien, c'est implicite
= Sans continuité, $f$ peut changer de signe en sautant par-dessus 0 (pense à $\tan x$ autour de $\pi/2$).

? La dichotomie converge à quel ordre ?
- Ordre 2
- Ordre $1.618$
+ Ordre 1, rapport $1/2$
- Ordre 1, rapport $1/10$
= On gagne un bit, soit environ $0.3$ chiffre décimal, par itération.

? Pour $e^x - 3x$ sur $[0, 1]$, l'unicité vient de :
- $f(0) = 1 > 0$
- $f''(x) = e^x > 0$
- $e^x$ est toujours positive
+ $f'(x) = e^x - 3 < 0$ sur $[0, 1]$
= $e^x \le e < 3$ sur $[0, 1]$ : $f$ est strictement décroissante.

? Sur $[1, 2]$, on cherche une précision de $10^{-6}$ par dichotomie (formule $2^n$). Il faut :
+ $20$ itérations
- $6$ itérations
- $19$ itérations
- $1\,000\,000$ itérations
= $\ln(10^6)/\ln 2 \approx 19.93$, donc $20$.
```

## Pour viser 18+

```exercice Dichotomie
? Dichotomie sur $[0, 1]$ avec $\varepsilon = 10^{-4}$ : nombre minimal d'itérations ?
reponse: 14
= $n \ge \ln(10^4)/\ln 2 \approx 13.29$, donc $n = 14$. Retiens qu'on gagne environ 3,3 itérations par chiffre décimal.
? $f(x) = x^3 - x - 2$ sur $[1, 2]$. Donne le 3e milieu $c_3$ calculé par la dichotomie.
indice: $f(1.5) < 0$ et $f(1.75) > 0$.
reponse: 1.625
= $c_1 = 1.5$ ($f < 0$, on garde $[1.5, 2]$), $c_2 = 1.75$ ($f > 0$, on garde $[1.5, 1.75]$), $c_3 = 1.625$.
```
