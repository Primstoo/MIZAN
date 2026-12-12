---
id: metabolisme-lipidique
titre: Métabolisme des lipides
seance: β-oxydation, corps cétoniques, cholestérol
importance: 5
---

## Avant de commencer

Il faut se souvenir que l'oxaloacétate est le point de départ du cycle de Krebs (il se combine à l'acétyl-CoA).

```exercice Vérifie ton prérequis
? Que donne acétyl-CoA + oxaloacétate ?
= Du citrate : c'est la première réaction du cycle de Krebs.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « à jeun, le foie gère ».** Sans glucose, le foie brûle les acides gras, fabrique du glucose (néoglucogenèse) et des corps cétoniques pour les autres organes.

> [!piege] Dire que le cholestérol cellulaire stimule sa propre synthèse. C'est l'inverse : il **inhibe** l'HMG-CoA réductase et la production de récepteurs LDL.

À la fin, tu sais expliquer la formation des corps cétoniques à jeun et la régulation du cholestérol.

## Idée 1 · La β-oxydation

Dans la matrice mitochondriale, l'acide gras activé (acyl-CoA) est coupé de 2 carbones à chaque tour : acétyl-CoA + NADH + FADH₂.

## Idée 2 · À jeun : les corps cétoniques

```etapes La logique de l'examen 2020 (question 13)
1. Sans glucose, les acides gras sont oxydés : beaucoup d'acétyl-CoA et de NADH dans la mitochondrie.
2. Le NADH abondant pousse l'oxaloacétate vers le malate : l'oxaloacétate chute.
3. Le malate sort de la mitochondrie pour fabriquer du glucose (néoglucogenèse).
4. Sans assez d'oxaloacétate, Krebs ralentit ; l'acétyl-CoA est dirigé vers les corps cétoniques.
5. Le foie fournit glucose et corps cétoniques aux autres organes.
```

```html
<svg viewBox="0 0 320 100" role="img" aria-label="Acétyl-CoA : vers le cycle de Krebs si oxaloacétate, sinon vers les corps cétoniques" style="max-width:380px;width:100%">
<g fill="none" stroke="currentColor" stroke-width="2"><path d="M110 50h40l40-25h40M150 50l40 25h40" /><path d="M190 75h40" stroke="#D9824F"/></g>
<g fill="currentColor" font-size="10"><text x="20" y="54">acétyl-CoA</text><text x="235" y="28">Krebs</text><text x="235" y="80">corps cétoniques</text></g>
</svg>
```

## Idée 3 · Le cholestérol

Synthèse à partir d'acétyl-CoA ; étape limitante : **HMG-CoA réductase** (cible des statines). Le cholestérol libre intracellulaire : inhibe l'HMG-CoA réductase, réduit la synthèse des récepteurs LDL, stimule son estérification (stockage en stérides).

## Niveau examen · bilan de la β-oxydation et logique du jeûne

**1. Compter l'ATP d'un acide gras saturé à n carbones (n pair).**

```etapes La méthode en quatre lignes
Nombre de tours :: n/2 − 1 (un tour coupe 2 carbones, le dernier tour libère deux acétyl-CoA)
Produits :: n/2 acétyl-CoA, et un FADH₂ + un NADH par tour
Énergie :: acétyl-CoA × 10, FADH₂ × 1,5, NADH × 2,5
Activation :: retirer 2 ATP (ATP → AMP + PPi coûte deux liaisons riches)
```

| Acide gras | Tours | Acétyl-CoA | Bilan net |
|---|---|---|---|
| palmitique C16:0 | 7 | 8 | 80 + 10,5 + 17,5 − 2 = **106 ATP** |
| stéarique C18:0 | 8 | 9 | 90 + 12 + 20 − 2 = **120 ATP** |
| oléique C18:1 | 8 | 9 | 120 − 1,5 = **118,5 ATP** (une double liaison économise une étape à FAD) |

> [!astuce] Comparaison qui marque le correcteur : un palmitate (16 C) donne 106 ATP, un glucose (6 C) en donne 32. Par carbone, les lipides donnent plus, parce qu'ils sont plus réduits. C'est pourquoi ils sont la réserve d'énergie à long terme.

**2. Le passage dans la mitochondrie.** L'acyl-CoA à longue chaîne ne traverse pas la membrane interne : il passe par la **navette carnitine** (carnitine palmitoyl-transférase I, puis II). Le **malonyl-CoA**, premier intermédiaire de la synthèse des acides gras, **inhibe** la CPT I : la cellule ne synthétise pas et ne dégrade pas les acides gras en même temps.

| | Synthèse des acides gras | β-oxydation |
|---|---|---|
| lieu | cytosol | matrice mitochondriale |
| transporteur d'électrons | NADPH (consommé) | FAD et NAD⁺ (réduits) |
| intermédiaire clé | malonyl-CoA | acyl-CoA |
| enzyme limitante | acétyl-CoA carboxylase | CPT I (entrée) |
| hormone qui stimule | insuline | glucagon, adrénaline |

**3. Pourquoi des corps cétoniques à jeun** (question 13 de 2020, à savoir réciter).

> [!retenir] Les acides gras ne peuvent pas donner de glucose : l'acétyl-CoA ne repasse pas en pyruvate. Seul le **glycérol** des triglycérides est glucoformateur. Le foie détourne son oxaloacétate vers la néoglucogenèse, Krebs ralentit, l'acétyl-CoA s'accumule et part en corps cétoniques.

Les trois corps cétoniques : **acétoacétate**, **β-hydroxybutyrate**, **acétone** (éliminée par les poumons, odeur fruitée de l'haleine). Ils sont fabriqués dans les mitochondries du **foie**, mais le foie ne les utilise pas (il lui manque l'enzyme qui les réactive, la thiophorase) : il les exporte vers le muscle, le cœur et, après quelques jours de jeûne, le cerveau.

**4. La régulation du cholestérol, en trois effets** (question 14 de 2020). Le cholestérol libre dans la cellule : inhibe l'**HMG-CoA réductase** (moins de synthèse), diminue la synthèse des **récepteurs LDL** (moins d'entrée), active l'**ACAT** (estérification, stockage). Les **statines** inhibent l'HMG-CoA réductase : la cellule fabrique alors plus de récepteurs LDL et retire le LDL du sang.

```exercice β-oxydation
? Combien d'ATP nets donne l'oxydation complète de l'acide myristique C14:0 (2,5 par NADH, 1,5 par FADH₂, 10 par acétyl-CoA) ?
reponse: 92
= 6 tours, 7 acétyl-CoA : 70 + 6 × 1,5 + 6 × 2,5 − 2 = 70 + 9 + 15 − 2 = 92 ATP.
```

```exercice Oui ou non · lipides
? Vrai ou faux : Les acides gras peuvent être convertis en glucose chez l'animal.
reponse: faux
= **Faux.** L'acétyl-CoA ne redonne pas de pyruvate ; seul le glycérol est glucoformateur.

? Vrai ou faux : Le foie utilise les corps cétoniques qu'il fabrique.
reponse: faux
= **Faux.** Il lui manque la thiophorase : il les exporte.

? Vrai ou faux : Le malonyl-CoA inhibe l'entrée des acides gras dans la mitochondrie.
reponse: vrai
= **Vrai.** Il inhibe la CPT I.

? Vrai ou faux : Les statines inhibent l'HMG-CoA réductase.
reponse: vrai
= **Vrai.** C'est l'enzyme limitante de la synthèse du cholestérol.

? Vrai ou faux : La synthèse des acides gras consomme du NADPH.
reponse: vrai
= **Vrai.** Fourni surtout par la voie des pentoses.
```

## Ce qui tombe à l'examen

> [!prof] Examen 2020 : la question 13 (5 phrases) déroule la logique du jeûne, de l'oxaloacétate jusqu'aux corps cétoniques, et la question 14 (3 phrases) la régulation du cholestérol libre. Dans notre corrigé, les huit réponses de ces deux questions sont « oui » : connaître la logique suffit.

> [!retenir] Le cholestérol libre intracellulaire fait trois choses : il **inhibe** l'HMG-CoA réductase, il **réduit** les récepteurs LDL, il **stimule** son estérification. Toute phrase qui dit qu'il stimule sa propre synthèse est fausse.

> [!astuce] Un acide gras pair à n carbones donne n/2 acétyl-CoA en n/2 − 1 tours de β-oxydation : le dernier tour libère deux acétyl-CoA d'un coup.

## S'exercer

```exercice Application
? Pourquoi un diabétique non traité peut-il produire beaucoup de corps cétoniques ?
= Sans insuline, ses cellules utilisent mal le glucose : elles brûlent les acides gras, l'oxaloacétate manque et l'acétyl-CoA part vers les corps cétoniques.

? Combien de tours de β-oxydation pour un acide gras à 16 carbones ?
= 7 tours, qui donnent 8 acétyl-CoA.
reponse: 7
```

## Flashcards

```cartes
β-oxydation :: Matrice mitochondriale, 2 C par tour.
Corps cétoniques :: Faits par le foie à jeun quand l'oxaloacétate manque.
HMG-CoA réductase :: Étape limitante de la synthèse du cholestérol, inhibée par le cholestérol.
Statines :: Inhibiteurs de l'HMG-CoA réductase.
```

## QCM du chapitre

```qcm
? La β-oxydation a lieu dans :
+ la matrice mitochondriale
- le cytosol
- le noyau
= Comme Krebs.

? À jeun, l'oxaloacétate mitochondrial chute car :
+ il est transformé en malate
- il est stocké
- il devient du cholestérol
= NADH abondant.

? À jeun, l'acétyl-CoA en excès forme :
+ des corps cétoniques
- du glycogène
- de l'amidon
= Cétogenèse.

? L'organe qui fournit glucose et corps cétoniques à jeun :
+ le foie
- le muscle
- le cerveau
= Rôle central.

? Le cholestérol libre :
+ inhibe l'HMG-CoA réductase
- stimule l'HMG-CoA réductase
- n'a aucun effet
= Rétrocontrôle.

? Le cholestérol libre stimule :
+ son estérification
- la production de récepteurs LDL
- sa synthèse
= Stockage.

? Chaque tour de β-oxydation retire :
+ 2 carbones
- 1 carbone
- 4 carbones
= Acétyl-CoA.

? Les statines ciblent :
+ l'HMG-CoA réductase
- la lipase
- le récepteur LDL
= Anti-cholestérol.

? Le cycle de Krebs ralentit à jeun par manque :
+ d'oxaloacétate
- d'acétyl-CoA
- d'O₂
= Limitation.

? Le malate sorti de la mitochondrie sert à :
+ la néoglucogenèse
- la β-oxydation
- la synthèse d'ADN
= Fabrication de glucose.

? L'oxydation complète du palmitate (C16:0) donne
+ 106 ATP
- 32 ATP
- 129 ATP
- 8 ATP
= Avec les valeurs 2,5 et 1,5.

? Le nombre de tours de β-oxydation pour un acide gras à 16 carbones est
- 8
+ 7
- 16
- 4
= n/2 − 1.

? Les acides gras à longue chaîne entrent dans la mitochondrie grâce
- au malonyl-CoA
- à l'HMG-CoA
+ à la carnitine
- à l'acétoacétate
= Navette carnitine.

? La partie glucoformatrice d'un triglycéride est
- l'acide palmitique
- l'acétyl-CoA
- le malonyl-CoA
+ le glycérol
= Il rejoint la glycolyse.

? Les corps cétoniques sont synthétisés
+ dans les mitochondries du foie
- dans le cytosol du muscle
- dans le cerveau
- dans les globules rouges
= Puis exportés.

? L'acétone des corps cétoniques est éliminée surtout
- par la bile
+ par les poumons
- par les selles
- par la sueur
= Haleine à odeur fruitée.

? L'enzyme limitante de la synthèse des acides gras est
- la CPT I
- l'HMG-CoA réductase
+ l'acétyl-CoA carboxylase
- la thiophorase
= Elle forme le malonyl-CoA.

? Le cholestérol libre intracellulaire
- stimule sa propre synthèse
- augmente les récepteurs LDL
- inhibe son estérification
+ freine sa propre synthèse
= Rétrocontrôle sur l'HMG-CoA réductase.

? Une double liaison dans un acide gras fait perdre, au bilan,
+ 1,5 ATP
- 2,5 ATP
- 10 ATP
- 0 ATP
= Une étape à FAD évitée.
```

## Pour viser 18+

```exercice
? Combien de tours de β-oxydation faut-il pour dégrader complètement le palmitate (16 carbones) ?
indice: Chaque tour enlève 2 carbones, et le dernier tour coupe un fragment à 4 carbones en deux acétyl-CoA.
reponse: 7
= 16/2 − 1 = 7 tours. Ils produisent 7 NADH, 7 FADH₂ et 8 acétyl-CoA.
? Combien d'acétyl-CoA donne la β-oxydation complète du palmitate ?
indice: Un acétyl-CoA porte 2 carbones.
reponse: 8
= 16/2 = 8 acétyl-CoA. À jeun, faute d'oxaloacétate, une partie de ces acétyl-CoA part vers les corps cétoniques au lieu du cycle de Krebs.
```
