---
id: denombrement
titre: Dénombrement : compter les cas
seance: A · Bases de probabilité
importance: 2
---

```html
<p class="small muted">Source : TD 3, 4, 5 · base de tous les calculs</p>
<p>Avant de calculer une probabilité, il faut souvent <b>compter</b> les cas possibles. Trois questions décident de la formule :</p>
<ol class="steps">
<li><b>L'ordre compte-t-il ?</b> Tirer « une boule puis une autre » (ordre) ou « deux boules d'un coup » (pas d'ordre, on dit <i>simultanément</i>).</li>
<li><b>Y a-t-il remise ?</b> Avec remise, le même objet peut ressortir.</li>
<li><b>Combien d'objets</b> $n$ au total, et <b>combien</b> $p$ on en prend.</li>
</ol>
<div class="tablewrap"><table class="t"><tr><th>Situation</th><th>Nombre de cas</th><th>Exemple</th></tr>
<tr><td>Ordre + sans remise (arrangement)</td><td>$A_n^p=\dfrac{n!}{(n-p)!}$</td><td>podium de 3 parmi 10 : $A_{10}^3=720$</td></tr>
<tr><td>Ordre + avec remise</td><td>$n^p$</td><td>code à 4 chiffres : $10^4$</td></tr>
<tr><td>Sans ordre + sans remise (combinaison)</td><td>$C_n^p=\dfrac{n!}{p!\,(n-p)!}$</td><td>2 boules parmi 7 : $C_7^2=21$</td></tr>
<tr><td>Tout ranger ($p=n$)</td><td>$n!$</td><td>5 livres sur une étagère : $120$</td></tr></table></div>
<div class="box"><b>Équiprobabilité.</b> Quand tous les résultats élémentaires ont la même chance (pièce équilibrée, tirage « au hasard »), on a
$$P(A)=\frac{\text{Card}(A)}{\text{Card}(\Omega)}=\frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}.$$</div>
<h4>Exemple du TD (exercice 5)</h4>
<p>Une urne contient une boule « 0 », deux boules « 1 » et quatre boules « 3 ». On tire <b>simultanément</b> deux boules : $C_7^2=21$ paires équiprobables. La somme vaut 4 quand on tire un « 1 » et un « 3 » : $2\times4=8$ paires, donc $P(X=4)=8/21$.</p>
<div class="box trap"><b>Piège.</b> « Simultanément » = combinaisons. Ne multiplie pas par 2 pour l'ordre, sinon il faut aussi compter $\Omega$ avec ordre ($7\times6=42$) : le résultat est le même, mais mélanger les deux conventions donne une erreur.</div>
```

## Niveau examen · choisir la formule sans hésiter

Trois questions suffisent à choisir le bon outil : **l'ordre compte-t-il ?**, **y a-t-il remise ?**, **tire-t-on tout d'un coup ?**

| Situation | Ordre | Remise | Nombre de résultats |
|---|---|---|---|
| Codes, mots, tirages successifs avec remise | oui | oui | $n^p$ |
| Podium, tirages successifs sans remise | oui | non | $A_n^p=\frac{n!}{(n-p)!}$ |
| Poignée, main de cartes, tirage simultané | non | non | $C_n^p=\binom np$ |

**Exemple corrigé (style examen).** Une urne contient 5 boules rouges et 3 noires. On tire 3 boules.

1. *Tirage simultané.* $\Omega$ = ensemble des parties à 3 éléments, $\text{card}\,\Omega=\binom83=56$, résultats équiprobables (boules indiscernables au toucher). $P(\text{exactement 2 rouges})=\frac{\binom52\binom31}{56}=\frac{30}{56}=\frac{15}{28}$.
2. *Successivement sans remise.* $\text{card}\,\Omega=A_8^3=336$. On choisit la place de la noire (3 façons) : $\frac{3\times5\times4\times3}{336}=\frac{15}{28}$. **Même résultat** : l'ordre est compté au numérateur comme au dénominateur.
3. *Successivement avec remise.* Les tirages sont indépendants : $\binom32\left(\frac58\right)^2\frac38=\frac{225}{512}$.
4. *Au moins une noire* (tirage simultané) : on passe par le contraire, « aucune noire ». $1-\frac{\binom53}{56}=1-\frac{10}{56}=\frac{23}{28}$.

> [!retenir] La rédaction qui prend tous les points : (1) décrire $\Omega$ ; (2) donner $\text{card}\,\Omega$ ; (3) **justifier l'équiprobabilité** en une phrase ; (4) compter les cas favorables en expliquant chaque facteur ; (5) faire le quotient.

> [!astuce] Dès que tu lis « au moins un », pense au complémentaire « aucun ». C'est presque toujours un seul terme à calculer au lieu de plusieurs.

```exercice Entraînement niveau examen
? {denombrement} Urne de 5 rouges et 3 noires, tirage simultané de 3 boules. Probabilité d'obtenir exactement 2 rouges (en décimal, 4 chiffres) ?
reponse: 0.5357 ~0.0005
= $\frac{\binom52\binom31}{\binom83}=\frac{30}{56}=\frac{15}{28}\approx0{,}5357$.
? {denombrement} Même urne, tirages successifs **avec remise**. Probabilité d'obtenir exactement 2 rouges (4 chiffres) ?
reponse: 0.4395 ~0.0005
= $3\left(\frac58\right)^2\frac38=\frac{225}{512}\approx0{,}4395$.
```

## Ce qui tombe à l'examen

> [!prof] Les 11 sujets de la FSABM (2016 à 2024) ne posent presque pas de question à part sur ce chapitre : il sert d'outil dans les exercices sur les lois. Il doit donc être rapide et sûr, pour garder ton temps pour les questions qui rapportent le plus. Usage type : compter les cas d'un tirage pour trouver une loi, par exemple une loi hypergéométrique.

```etapes
L'ordre compte-t-il :: oui pour un tirage successif, non pour un tirage simultané
Avec ou sans remise :: avec remise, les tirages se répètent ; sans remise, le nombre de choix diminue
Choisir la formule :: $n^p$ (ordre, avec remise), $A_n^p$ (ordre, sans remise), $\binom{n}{p}$ (sans ordre, sans remise)
Probabilité :: nombre de cas favorables divisé par le nombre de cas possibles, comptés de la même façon
```

> [!astuce] Compte les cas favorables et les cas possibles avec le même modèle (les deux avec ordre, ou les deux sans ordre). Le résultat est le même, et l'erreur la plus courante disparaît.

> [!attention] Ce qui coûte des points : mélanger un comptage avec ordre au numérateur et sans ordre au dénominateur.

## Flashcards

```cartes
{denombrement@5} $C_n^p$ ? :: $\dfrac{n!}{p!(n-p)!}$ (sans ordre, sans remise)
{denombrement@6} $A_n^p$ ? :: $\dfrac{n!}{(n-p)!}$ (avec ordre, sans remise)
```

## Réponses courtes

```exercice
? {denombrement} Calcule $C_7^2$.
reponse: 21 ~0
= $C_7^2=\frac{7\times6}{2}=21$.
? {denombrement} Urne du TD (0 ; 1,1 ; 3,3,3,3), deux boules tirées simultanément. Donne $P(X=6)$ en décimal (somme = 6). Arrondis à 3 décimales.
reponse: 0.2857142857142857 ~0.002
= Il faut deux « 3 » : $C_4^2=6$ paires sur 21, soit $6/21=2/7\approx0{,}286$.
```

## QCM du chapitre

```qcm
? {denombrement} On tire simultanément 3 cartes parmi 32. Nombre de mains possibles ?
- $32^3$
- $A_{32}^3$
+ $C_{32}^3$
- $3!$
= Simultanément, sans ordre, sans remise : combinaison $C_{32}^3=4960$.

? {denombrement} On lance une pièce 3 fois. Nombre de résultats possibles ?
- 6
+ 8
- 9
- 3
= Ordre + « remise » (chaque lancer a 2 issues) : $2^3=8$.

? {denombrement} On tire simultanément 3 boules dans une urne de 8. Combien de résultats possibles ?
+ 56
- 336
- 512
- 24
= Tirage simultané : combinaisons $\binom83$.

? {denombrement} Urne : 5 rouges, 3 noires, tirage simultané de 3. $P(\text{exactement 2 rouges})$ ?
- $\frac{10}{56}$
+ $\frac{15}{28}$
- $\frac{225}{512}$
- $\frac{5}{8}$
= $\frac{\binom52\binom31}{\binom83}=\frac{30}{56}$.

? {denombrement} Même urne, 3 tirages successifs **sans remise**. $P(\text{exactement 2 rouges})$ ?
- $\frac{5}{28}$, trois fois moins
- $\frac{225}{512}$, comme avec remise
+ $\frac{15}{28}$, comme pour le tirage simultané
- $\frac{45}{28}$, trois fois plus
= L'ordre est compté au numérateur et au dénominateur : le résultat ne change pas.

? {denombrement} Même urne, tirage simultané. $P(\text{au moins une noire})$ ?
- $\frac{5}{28}$
- $\frac38$
- $\frac{3}{56}$
+ $\frac{23}{28}$
= $1-P(\text{aucune noire})=1-\frac{\binom53}{56}$.

? {denombrement} Combien de mots de 4 lettres **distinctes** avec les 26 lettres de l'alphabet ?
+ $A_{26}^4=358\,800$
- $26^4=456\,976$
- $\binom{26}4=14\,950$
- $4!=24$
= L'ordre compte, sans répétition : arrangements.

? {denombrement} Quelle étape de rédaction est la plus souvent oubliée ?
- Le calcul de $\text{card}\,\Omega$
+ La justification de l'équiprobabilité
- Le quotient final
- La simplification de la fraction
= Sans équiprobabilité, la formule cas favorables sur cas possibles ne s'applique pas.
```
