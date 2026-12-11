---
id: pompes-centrifuges
titre: Pompes centrifuges · HMT, puissance, rendement
seance: Chapitre 3 (notes de cours)
importance: 4
---

## Avant de commencer

Il faut connaître la charge $H = \frac{P}{\rho g} + z + \frac{U^2}{2g}$ (chapitre précédent).

```exercice Vérifie ton prérequis
? Charge (en m) d'un point à la cote z = 3 m, pression effective nulle, vitesse nulle ?
reponse: 3
= Seule la cote compte : $H = 3$ m.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « la pompe ajoute des mètres ».** Une pompe donne au liquide une hauteur supplémentaire, la HMT : $H_2 = H_1 + HMT$.

> [!piege] Confondre puissance hydraulique et puissance électrique. La pompe consomme plus qu'elle ne donne au liquide : $W_E > W_H$.

À la fin, tu sais calculer la HMT, la puissance hydraulique, la puissance consommée et lire un point de fonctionnement.

## Idée 1 · Le rôle de la pompe

```html
<svg viewBox="0 0 300 140" style="width:100%;max-width:380px;display:block;margin:10px auto" role="img" aria-label="Pompe centrifuge entre un réservoir bas et un réservoir haut : aspiration, refoulement, HMT">
<g font-family="sans-serif" font-size="12" fill="currentColor">
<rect x="10" y="95" width="60" height="35" fill="none" stroke="currentColor" stroke-width="2"/><text x="18" y="125">bassin 1</text>
<rect x="230" y="10" width="60" height="35" fill="none" stroke="currentColor" stroke-width="2"/><text x="236" y="40">bassin 2</text>
<path d="M40 100 L40 80 L110 80" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="125" cy="80" r="15" fill="none" stroke="#D9824F" stroke-width="3"/><text x="118" y="84" fill="#D9824F">P</text>
<path d="M140 80 L200 80 L200 25 L235 25" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="60" y="72">aspiration</text><text x="150" y="72">refoulement</text>
</g></svg>
```

Bernoulli avec pompe entre le bassin 1 et le bassin 2 :

$$H_1 + HMT = H_2 + \Delta H_{totale}$$

Entre deux bassins ouverts (vitesses nulles, pressions atmosphériques) : $HMT = (z_2 - z_1) + \Delta H$, la hauteur à monter plus les pertes.

## Idée 2 · Puissances et rendement

$$W_H = \rho\,g\,Q\,HMT \qquad \eta = \frac{W_H}{W_E}$$

$W_H$ : puissance hydraulique (donnée au liquide). $W_E$ : puissance électrique absorbée. D'après les notes de cours, $\eta$ est souvent entre 40 et 60 % pour l'ensemble moteur + pompe.

```etapes Exemple chiffré
Données :: $Q = 40$ L/s $= 0{,}04$ m³/s, $HMT = 20$ m, $\eta = 0{,}7$.
Puissance hydraulique :: $W_H = 1000 \times 9{,}81 \times 0{,}04 \times 20 = 7848$ W.
Puissance électrique :: $W_E = 7848/0{,}7 \approx 11\,211$ W, soit environ 11,2 kW.
```

## Idée 3 · Courbes caractéristiques et point de fonctionnement

- **courbe de la pompe** $H_p(Q)$ (fournie par le constructeur) : la hauteur fournie **diminue** quand le débit augmente ;
- **courbe du réseau** $H_r(Q) = \Delta z + k\,Q^2$ : la hauteur demandée **augmente** avec le débit (pertes en $Q^2$).

> [!retenir] Le **point de fonctionnement** est l'intersection des deux courbes : c'est le débit que la pompe débite réellement dans ce réseau.

**Montage en dépression** (pompe au-dessus du bassin d'aspiration) : la pression à l'entrée de la pompe est inférieure à la pression atmosphérique. Si elle descend trop bas, l'eau se vaporise (cavitation) : il faut limiter la hauteur d'aspiration et les pertes à l'aspiration.

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni : ce qui suit s'appuie sur les séries de TD 1 et 2. L'examen est fait de problèmes chiffrés. Le correcteur regarde la loi posée, les conversions d'unités et le résultat avec son unité : une valeur juste sans unité perd des points. Exercice type : calculer la hauteur manométrique totale d'une pompe, puis sa puissance hydraulique et sa puissance consommée.

```etapes
HMT :: Bernoulli entre l'aspiration et le refoulement, la pompe ajoutant la hauteur $H$
Puissance hydraulique :: $W_H = \rho g Q H$
Rendement :: $\eta = \frac{W_H}{W_E}$, toujours inférieur à 1
Puissance consommée :: $W_E = \frac{W_H}{\eta}$
```

> [!astuce] Vérifie l'ordre de grandeur : pour de l'eau, $\rho g \approx 10^4$, donc $W_H \approx 10^4\, Q\, H$ watts. Un débit de 10 L/s monté de 20 m demande environ 2 kW au liquide.

> [!attention] Ce qui coûte des points : un débit en L/s ou en m³/h non converti, et un rendement appliqué dans le mauvais sens.

## S'exercer

```exercice Exercices types
? Puissance hydraulique (en W) : Q = 0,01 m³/s, HMT = 30 m, g = 9,81 ?
reponse: 2943
= $1000 \times 9{,}81 \times 0{,}01 \times 30 = 2943$ W.

? Même pompe, rendement 60 % : puissance électrique en W (à l'unité) ?
reponse: 4905 ~1
= $2943/0{,}6 = 4905$ W.

? Deux bassins ouverts, dénivelé 15 m, pertes totales 2,5 m : HMT en m ?
reponse: 17.5
= $HMT = 15 + 2{,}5 = 17{,}5$ m.
```

## Flashcards

```cartes
Rôle de la pompe :: $H_2 = H_1 + HMT$.
HMT entre bassins ouverts :: dénivelé + pertes de charge.
Puissance hydraulique :: $W_H = \rho g Q\,HMT$.
Rendement :: $\eta = W_H/W_E$.
Point de fonctionnement :: intersection courbe pompe / courbe réseau.
Cavitation :: vaporisation à l'aspiration quand la pression devient trop faible.
```

## QCM du chapitre

```qcm
? La HMT s'exprime en…
+ mètres
- watts
- m³/s
= Hauteur de liquide.

? La puissance hydraulique vaut…
- $\rho Q\,HMT$
+ $\rho g Q\,HMT$
- $g Q/HMT$
= Débit de poids × hauteur.

? Le rendement d'une pompe est…
+ $W_H/W_E$
- $W_E/W_H$
- $W_H \times W_E$
= Toujours inférieur à 1.

? Si le débit augmente, la hauteur fournie par une pompe centrifuge…
- augmente
+ diminue
- reste constante
= Courbe caractéristique descendante.

? La courbe du réseau croît avec Q parce que…
+ les pertes varient comme $Q^2$
- la pompe s'use
- le dénivelé augmente
= $H_r = \Delta z + kQ^2$.

? Le point de fonctionnement est…
- le débit maximal de la pompe
+ l'intersection des courbes pompe et réseau
- le point de rendement nul
= Équilibre entre ce que fournit la pompe et ce que demande le réseau.

? Avec $W_H = 7848$ W et $\eta = 0{,}7$, $W_E$ vaut environ…
- 5,5 kW
+ 11,2 kW
- 7,8 kW
= $7848/0{,}7$.

? Une pompe « en dépression » est placée…
+ au-dessus du bassin d'aspiration
- sous le bassin d'aspiration
- dans le bassin de refoulement
= Elle doit aspirer le liquide.

? La cavitation apparaît quand…
- la pression à l'aspiration est trop forte
+ la pression à l'aspiration devient trop faible
- le débit est nul
= L'eau se vaporise.

? Entre deux bassins ouverts, la HMT est égale à…
+ dénivelé + pertes de charge
- dénivelé seul
- pertes seules
= Les termes de pression et de vitesse s'annulent.
```
