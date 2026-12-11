---
id: examen-blanc
titre: Examen blanc corrigé
seance: Révision · Examen de fin de semestre
importance: 5
payant: true
---

Sujet d'entraînement de 1 h 30, dans l'esprit des examens d'Analyse 1 de la FSABM. Sans calculatrice. Barème indicatif sur 20.

> [!astuce] Lis tout le sujet d'abord. Commence par l'exercice où tu te sens le plus sûr, et rédige chaque question avec hypothèses et conclusion.

## Exercice 1 · Borne supérieure (4 points)

```exercice Exercice 1
? Soit $A = \left\{ \dfrac{1}{n} + \dfrac{1}{m},\ n, m \in \mathbb N^* \right\}$. Détermine $\sup A$ et $\inf A$. Sont-ils atteints ?
indice: Majorer chaque terme par 1, minorer par 0, puis la caractérisation avec $\varepsilon$.
= Chaque élément vérifie $0 < \tfrac1n + \tfrac1m \le 2$, et 2 est atteint ($n = m = 1$) : $\max A = \sup A = 2$. 0 minore $A$. Pour $\varepsilon > 0$, avec $n = m > \tfrac2\varepsilon$ : $\tfrac2n < \varepsilon$. Donc $\inf A = 0$, non atteint (les éléments sont $> 0$).
```

## Exercice 2 · Suite récurrente (5 points)

```exercice Exercice 2
? Soit $u_0 = 1$ et $u_{n+1} = \sqrt{2 + u_n}$. (a) Montre que $1 \le u_n \le 2$. (b) Montre que $(u_n)$ est croissante. (c) Conclus et donne la limite.
indice: Récurrence ; puis $u_{n+1}^2 - u_n^2 = (2 - u_n)(1 + u_n)$.
= (a) $u_0 = 1$. Si $1 \le u_n \le 2$ : $\sqrt3 \le u_{n+1} \le 2$, donc $1 \le u_{n+1} \le 2$. (b) $u_{n+1}^2 - u_n^2 = 2 + u_n - u_n^2 = (2 - u_n)(1 + u_n) \ge 0$ ; les termes étant positifs, $u_{n+1} \ge u_n$. (c) Croissante et majorée : elle converge vers $\ell \in [1, 2]$ avec $\ell = \sqrt{2 + \ell}$, soit $\ell^2 - \ell - 2 = 0$ : $\ell = 2$.
reponse: 2
```

## Exercice 3 · Somme et critère de Cauchy (3 points)

```exercice Exercice 3
? Soit $U_n = \sum_{k=1}^{n} \dfrac{1}{\sqrt k}$. Montre que $(U_n)$ n'est pas une suite de Cauchy. Quelle est sa limite ?
= $U_{2n} - U_n = \sum_{k=n+1}^{2n}\tfrac1{\sqrt k} \ge \tfrac{n}{\sqrt{2n}} = \sqrt{\tfrac n2} \ge \tfrac1{\sqrt2}$. Avec $\varepsilon = \tfrac1{\sqrt2}$, ce n'est pas une suite de Cauchy, donc elle diverge. Croissante et divergente : non majorée, elle tend vers $+\infty$.
```

## Exercice 4 · Continuité et équation (4 points)

```exercice Exercice 4
? Soit $n \ge 1$ et $g_n(x) = x^n + \arctan x - 1$ sur $[0, +\infty[$. (a) Montre que $g_n(x) = 0$ a une unique solution $a_n$, et que $a_n \in ]0, 1[$. (b) Montre que $(a_n)$ est croissante.
indice: (b) Calcule $g_{n+1}(a_n)$ en utilisant $a_n^{n+1} < a_n^n$.
= (a) $g_n$ est continue, strictement croissante (somme de deux fonctions strictement croissantes). $g_n(0) = -1 < 0$ et $g_n(1) = \tfrac\pi4 > 0$ : par le TVI et la bijection, unique solution $a_n \in ]0, 1[$. (b) Comme $0 < a_n < 1$, $a_n^{n+1} < a_n^n$, donc $g_{n+1}(a_n) < g_n(a_n) = 0 = g_{n+1}(a_{n+1})$. $g_{n+1}$ étant strictement croissante, $a_n < a_{n+1}$.
```

## Exercice 5 · Dérivabilité et accroissements finis (4 points)

```exercice Exercice 5
? (a) $f(x) = x^2\sin\tfrac1x$ si $x \ne 0$, $f(0) = 0$. Montre que $f$ est dérivable en 0. (b) À l'aide du TAF, montre que pour $x > 0$ : $\dfrac{1}{2\sqrt{x+1}} < \sqrt{x+1} - \sqrt x < \dfrac{1}{2\sqrt x}$.
= (a) $\left|\tfrac{f(h) - f(0)}{h}\right| = |h\sin\tfrac1h| \le |h| \to 0$ : $f'(0) = 0$. (b) TAF à $\sqrt{\ }$ sur $[x, x+1]$ : $\sqrt{x+1} - \sqrt x = \tfrac{1}{2\sqrt c}$ avec $x < c < x + 1$. Comme $\sqrt x < \sqrt c < \sqrt{x+1}$, on obtient l'encadrement.
```

## Bilan

> [!retenir] Les points se perdent surtout sur les hypothèses oubliées : « continue sur un intervalle » pour le TVI, « croissante **et** majorée » pour la limite monotone, « continue sur $[a,b]$, dérivable sur $]a,b[$ » pour le TAF.

## Ce qui tombe à l'examen

> [!retenir] Ce cours ne suit pas un prof en particulier. Ce qui suit s'appuie sur l'examen blanc du module et sur le vrai contrôle FST Béni Mellal 2021 (dernier chapitre) : 1 h 30 et quatre ou cinq exercices qui mêlent définitions avec $\varepsilon$, suites, continuité et dérivation. En analyse, une réponse juste sans justification rapporte peu : chaque étape s'appuie sur un théorème que tu nommes. Fais cet examen blanc en 1 h 30, sans calculatrice et sans le corrigé, puis note-toi avec le barème.

```etapes
Lire tout :: 5 minutes, en repérant les questions de cours
Ordre :: commencer par l'exercice le plus sûr
Temps :: environ 15 à 20 minutes par exercice
Relire :: chaque théorème cité, avec ses hypothèses
```

> [!astuce] Si tu bloques sur une question, admets son résultat et passe à la suite : les questions suivantes restent notées.

> [!attention] Ce qui coûte des points : une limite calculée avant d'avoir prouvé la convergence, et un TVI sans continuité.

## Pour viser 18+ : huit questions éclair

```exercice Borne supérieure
? Quelle est la borne supérieure de $\{x \in \mathbb Q \mid x^2 < 2\}$ ? Donne une valeur à 0,001 près.
reponse: 1.414 ~0.001
= C'est $\sqrt2 \approx 1{,}414$, qui n'est pas rationnel : l'ensemble a un sup dans $\mathbb R$ mais pas dans $\mathbb Q$.
```

```exercice Point fixe
? $u_{n+1} = \frac12 u_n + 1$. Si la suite converge, quelle est sa limite ?
reponse: 2
= $\ell = \frac12\ell + 1$ donne $\ell = 2$.
```

```exercice Somme télescopique
? Quelle est la limite de $S_n = \sum_{k=1}^n \frac{1}{k(k+1)}$ ?
reponse: 1
= $\frac{1}{k(k+1)} = \frac1k - \frac1{k+1}$, donc $S_n = 1 - \frac{1}{n+1} \to 1$.
```

```exercice Équation cos x = x
? Combien de solutions réelles a l'équation $\cos x = x$ ?
reponse: 1
= $g(x) = \cos x - x$ est strictement décroissante ($g'(x) = -\sin x - 1 \le 0$, nul seulement en des points isolés), $g(0) = 1 > 0$ et $g(1) = \cos 1 - 1 < 0$. Une seule solution.
```

```exercice Quantité conjuguée
? Calcule $\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x}$.
reponse: 0.5 ~0.001
= $\frac{\sqrt{1 + x} - 1}{x} = \frac{1}{\sqrt{1 + x} + 1} \to \frac12$.
```

```exercice Autre conjuguée
? Calcule $\lim_{n \to +\infty} n\left(\sqrt{n^2 + 1} - n\right)$.
reponse: 0.5 ~0.001
= $n(\sqrt{n^2 + 1} - n) = \frac{n}{\sqrt{n^2 + 1} + n} \to \frac12$.
```

```exercice Inégalité des accroissements finis
? Le TAF appliqué à $\sqrt{\ }$ sur $[100, 101]$ majore $\sqrt{101} - 10$ par quel nombre ?
reponse: 0.05 ~0.0001
= La dérivée $\frac{1}{2\sqrt x}$ est au plus $\frac{1}{20}$ sur l'intervalle : majorant $0{,}05$.
```

```exercice Dérivabilité en 0
? Que vaut la dérivée de $x \mapsto x|x|$ en 0 ?
reponse: 0
= Le taux d'accroissement vaut $\frac{h|h|}{h} = |h| \to 0$. La fonction est dérivable en 0, de dérivée nulle.
```
