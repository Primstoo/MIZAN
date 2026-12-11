---
id: ecoulements-charge
titre: Écoulement permanent en charge · débit, Reynolds, Bernoulli
seance: Chapitre 2 (notes de cours du 21/10/2026)
importance: 5
---

## Avant de commencer

Il faut savoir calculer l'aire d'un disque à partir de son diamètre : $S = \pi D^2/4$.

```exercice Vérifie ton prérequis
? Aire (en cm², arrondie à l'unité) d'une conduite de diamètre 10 cm ?
reponse: 79 ~1
= $\pi \times 10^2/4 \approx 78{,}5$ cm².
```

## Comment aborder ce chapitre

> [!astuce] **Pense « le débit se conserve ».** Dans une conduite sans fuite, ce qui entre ressort : si la section diminue, la vitesse augmente.

> [!piege] Mettre le diamètre en mm ou en cm dans $Re$ ou dans $Q = U S$. Tout passe en **mètres** et en **m³/s** avant de calculer.

À la fin, tu sais calculer un débit, une vitesse moyenne, le nombre de Reynolds, trouver le régime d'écoulement et appliquer Bernoulli avec pertes de charge.

## Idée 1 · Débit volumique et débit massique

Une conduite est **en charge** quand le liquide la remplit entièrement (pas de surface libre). L'écoulement est **permanent** quand vitesse et pression ne varient pas dans le temps.

$$Q = U\,S \quad (\text{m}^3/\text{s}) \qquad \dot m = \rho\,Q \quad (\text{kg/s}) \qquad S = \frac{\pi D^2}{4}$$

$U$ est la vitesse **moyenne** dans la section.

**Exemple.** $Q = 40$ L/s dans une conduite de 175 mm : $S = \pi \times 0{,}175^2/4 = 0{,}02405$ m², donc $U = 0{,}04/0{,}02405 \approx 1{,}66$ m/s.

## Idée 2 · Équation de continuité

```html
<svg viewBox="0 0 300 110" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Conduite qui se rétrécit : section S1 grande avec vitesse U1 faible, section S2 petite avec vitesse U2 plus grande">
<g font-family="sans-serif" font-size="13" fill="currentColor">
<path d="M10 20 L130 20 L180 40 L290 40" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M10 90 L130 90 L180 70 L290 70" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="40" y1="55" x2="80" y2="55" stroke="#D9824F" stroke-width="3"/><polygon points="80,50 90,55 80,60" fill="#D9824F"/><text x="40" y="45">U1, S1</text>
<line x1="210" y1="55" x2="270" y2="55" stroke="#D9824F" stroke-width="3"/><polygon points="270,50 282,55 270,60" fill="#D9824F"/><text x="210" y="35" font-size="12">U2 > U1</text>
</g></svg>
```

Pour un liquide incompressible : $Q = U_1 S_1 = U_2 S_2$.

**Exemple.** Le diamètre passe de 20 cm à 10 cm : la section est divisée par 4, la vitesse est **multipliée par 4**.

## Idée 3 · Nombre de Reynolds et régime

$$Re = \frac{U\,D}{\nu} \qquad (\nu \text{ viscosité cinématique, eau à 20 °C} \approx 10^{-6}\ \text{m}^2/\text{s})$$

| Re | Régime (notes de cours) |
|---|---|
| $Re < 3000$ | laminaire : filets parallèles |
| $Re > 3000$ | turbulent : mélange, tourbillons |

> [!attention] Le cours fixe la valeur critique à **3000**. Beaucoup de manuels donnent 2000 (ou 2300) pour la limite laminaire, avec une zone de transition jusqu'à 3000-4000. À l'examen, utilise la valeur de ton prof : 3000.

**Exemple.** $U = 1{,}66$ m/s, $D = 0{,}175$ m, $\nu = 10^{-6}$ : $Re \approx 291\,000$, régime **turbulent** (c'est le cas de presque toutes les conduites d'eau).

## Idée 4 · Bernoulli et charge

Pour un fluide parfait, la **charge** (énergie par unité de poids, en mètres) se conserve le long d'une ligne de courant :

$$H = \frac{P}{\rho g} + z + \frac{U^2}{2g} = \text{constante}$$

Les trois termes : hauteur de pression, cote, hauteur de vitesse. Pour un fluide réel, la charge **diminue** dans le sens de l'écoulement : $H_1 = H_2 + \Delta H_{1 \to 2}$.

```etapes Méthode Bernoulli
Choisir deux points :: un point où tout est connu (surface libre d'un réservoir : $P = P_{atm}$, $U \approx 0$) et le point cherché.
Écrire la charge en chaque point :: $\frac{P}{\rho g} + z + \frac{U^2}{2g}$.
Ajouter les pertes et la pompe :: $H_1 + HMT = H_2 + \Delta H$.
Résoudre :: une seule inconnue à la fois.
```

**Exemple (Torricelli).** Réservoir ouvert, orifice 5 m sous la surface : $U = \sqrt{2 g h} = \sqrt{2 \times 9{,}81 \times 5} \approx 9{,}90$ m/s.

## Idée 5 · Pertes de charge

- **linéaires** (le long des tuyaux) : proportionnelles à la longueur et à $U^2$. Le TD les écrit $\Delta H = \frac{4}{\Phi} K\,V^2\,L$ ;
- **singulières** (coude, vanne, clapet, crépine, entrée) : $\Delta H_s = \xi \frac{U^2}{2g}$, avec $\xi$ donné pour chaque accident.

**Exemple.** Coude ($\xi = 0{,}5$) à $U = 1{,}66$ m/s : $\Delta H_s = 0{,}5 \times 1{,}66^2/19{,}62 \approx 0{,}07$ m.

> [!prof] Données de l'exercice 5 du TD : crépine 3,5 ; coude 0,5 ; clapet 1,5 ; vanne 0,2 ; entrée en B 1 ; $K = 4 \times 10^{-4}$. Somme des $\xi$ d'une conduite = on additionne les accidents qu'elle contient.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur les séries de TD 1 et 2. L'examen est fait de problèmes chiffrés. Le correcteur regarde la loi posée, les conversions d'unités et le résultat avec son unité : une valeur juste sans unité perd des points. Exercice type (TD 2) : calculer un débit, un nombre de Reynolds, puis appliquer Bernoulli avec pertes de charge entre deux points d'une conduite.

```etapes
Débit :: $Q = U S$, d'où la vitesse $U = \frac{4Q}{\pi D^2}$
Régime :: $Re = \frac{U D}{\nu}$, laminaire en dessous d'environ 2000
Pertes singulières :: $\Delta H = \xi \frac{U^2}{2g}$, en additionnant les $\xi$ des accidents
Bernoulli :: $z_1 + \frac{p_1}{\rho g} + \frac{U_1^2}{2g} = z_2 + \frac{p_2}{\rho g} + \frac{U_2^2}{2g} + \Delta H_{1 \to 2}$
```

> [!astuce] Choisis les points 1 et 2 là où tu connais le plus de termes : à la surface libre d'un réservoir, la pression vaut $p_{atm}$ et la vitesse est presque nulle.

> [!attention] Ce qui coûte des points : un diamètre laissé en mm, et des pertes de charge ajoutées du mauvais côté de l'égalité.

## S'exercer

```exercice Exercices types
? Vitesse moyenne (m/s, à 0,01 près) pour Q = 40 L/s dans une conduite de 175 mm ?
reponse: 1.66 ~0.01
= $U = 0{,}04/(\pi \times 0{,}175^2/4) \approx 1{,}66$ m/s.

? Le diamètre est divisé par 2 : par combien la vitesse est-elle multipliée ?
reponse: 4
= La section est divisée par 4.

? Re pour U = 0,02 m/s, D = 0,05 m, ν = 10⁻⁶ m²/s ?
reponse: 1000
= $Re = 0{,}02 \times 0{,}05/10^{-6} = 1000$ : laminaire.

? Vitesse de sortie (m/s, à 0,01 près) d'un orifice 5 m sous la surface d'un réservoir ouvert ?
reponse: 9.90 ~0.02
= $\sqrt{2 \times 9{,}81 \times 5} \approx 9{,}90$ m/s.
```

## Flashcards

```cartes
Débit volumique :: $Q = U S$, en m³/s.
Débit massique :: $\dot m = \rho Q$, en kg/s.
Continuité :: $U_1 S_1 = U_2 S_2$.
Reynolds :: $Re = U D/\nu$, sans unité.
Re critique (cours) :: 3000 : laminaire en dessous, turbulent au-dessus.
Charge :: $H = P/(\rho g) + z + U^2/(2g)$, en mètres.
Torricelli :: $U = \sqrt{2 g h}$.
Perte singulière :: $\xi\,U^2/(2g)$.
```

## QCM du chapitre

```qcm
? Une conduite « en charge » est…
+ entièrement remplie de liquide
- à moitié pleine
- reliée à une pompe
= Pas de surface libre.

? Le débit massique vaut…
- $Q/\rho$
+ $\rho Q$
- $U/S$
= $\dot m = \rho Q$.

? Si la section double, la vitesse moyenne…
- double
+ est divisée par 2
- reste la même
= $U S$ = constante.

? Selon le cours, l'écoulement est laminaire si…
+ $Re < 3000$
- $Re > 3000$
- $Re > 10^5$
= Valeur critique du cours : 3000.

? Le nombre de Reynolds a pour unité…
- m/s (une vitesse)
- m²/s (une viscosité)
+ aucune (sans dimension)
= $U D/\nu$ : (m/s × m)/(m²/s).

? Dans l'eau d'une conduite de distribution, le régime est presque toujours…
- laminaire
+ turbulent
- critique
= $Re$ de l'ordre de $10^5$.

? Le terme $U^2/(2g)$ est…
+ la hauteur de vitesse
- la hauteur de pression
- la cote
= Énergie cinétique par unité de poids.

? Pour un fluide réel, la charge le long de l'écoulement…
- augmente
+ diminue
- reste constante
= Les pertes de charge dissipent de l'énergie.

? Une perte de charge singulière est due…
- à la longueur du tuyau
+ à un accident (coude, vanne…)
- à la gravité
= Linéaire = longueur ; singulière = accident.

? La vitesse de Torricelli vaut…
+ $\sqrt{2 g h}$
- $2 g h$
- $g h/2$
= Bernoulli entre la surface et l'orifice.
```
