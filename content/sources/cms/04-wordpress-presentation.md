---
id: wordpress-presentation
titre: WordPress · pourquoi lui, ce qu'il est, son histoire
seance: Partie 1 · WordPress
importance: 5
---

## Avant de commencer

Tu dois savoir ce qu'est un CMS libre et pourquoi le prof en choisit un pour la formation (chapitres 2 et 3).

```exercice Vérifie ton prérequis
? WordPress est-il un CMS propriétaire ou libre ? Cite un autre CMS de la même famille.
= **Libre** (open source). De la même famille : PrestaShop, Joomla, Drupal, Magento.
```

## Comment aborder ce chapitre

> [!astuce] **Retiens trois mots : PHP, MySQL, extensions.** WordPress est écrit en PHP, range ses données dans MySQL, et se complète avec des extensions et des thèmes. Le reste du chapitre habille ces trois mots.

> [!piege] Ne dis pas « WordPress sert à faire des blogs ». C'était vrai **à ses débuts**. Aujourd'hui, c'est un CMS capable de gérer n'importe quel type de site, y compris une boutique en ligne.

À la fin, tu sais justifier le choix de WordPress en six arguments, le présenter techniquement et dérouler son historique.

## Idée 1 · Six raisons de choisir WordPress

```html
<svg viewBox="0 0 360 150" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Six raisons de choisir WordPress autour du logo : communauté, facilité, extensions, thèmes, part de marché, emploi">
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<circle cx="180" cy="75" r="30" fill="none" stroke="#D9824F" stroke-width="3"/><text x="180" y="79" fill="#D9824F" font-weight="700">WordPress</text>
<rect x="6" y="8" width="100" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="56" y="25">Communauté</text>
<rect x="130" y="4" width="100" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="180" y="21">Facilité</text>
<rect x="254" y="8" width="100" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="304" y="25">Extensions</text>
<rect x="6" y="116" width="100" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="56" y="133">Thèmes</text>
<rect x="130" y="120" width="100" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="180" y="137">Part de marché</text>
<rect x="254" y="116" width="100" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="304" y="133">Emploi</text>
</g>
</svg>
```

| Raison | Ce que dit le cours |
|---|---|
| **Communauté** | Le nombre d'utilisateurs croît sans cesse. En cas de problème, une aide est toujours accessible, et le **coût de maintenance** du site est moins élevé. |
| **Facilité** | Pas besoin de maîtriser HTML/CSS ou PHP, contrairement à d'autres CMS plus complexes. Simple pour les utilisateurs et pour les développeurs de thèmes et d'extensions. |
| **Système d'extensions** | On ajoute des fonctions au site en installant des extensions (plugins). |
| **Système de thèmes** | On change l'apparence du site en changeant de thème. |
| **Part de marché** | Plus de **43 %** des parts de marché, loin devant **Joomla (3 %)** et **Drupal (4 %)**. Le reste : des solutions sur mesure. |
| **Emploi** | Les profils WordPress sont très recherchés par les entreprises et les startups, pour des sites vitrines comme pour des boutiques en ligne. |

> [!attention] Les diapos donnent deux chiffres : WordPress « utilisé sur environ **30 %** des sites Internet » (diapo Communauté) et « plus de **43 %** des parts de marché » (diapo Part de marché). Ce n'est pas forcément une contradiction : les deux chiffres ne datent pas de la même année, et le second est le plus récent. En examen, cite le chiffre de la question posée ; par défaut, **43 %**.

## Idée 2 · La carte d'identité de WordPress

```flux Comment WordPress fabrique une page
Visiteur demande une page -> PHP (le code de WordPress) -> MySQL (les contenus) -> Page HTML envoyée au visiteur
```

Les cinq phrases de présentation du cours :

- WordPress est une plateforme de création de sites web **gratuite et open source**.
- C'est un CMS **écrit en PHP** qui utilise une base de données **MySQL**.
- C'est le créateur de blogs et de sites web **le plus simple et le plus puissant** qui existe aujourd'hui.
- C'est une excellente plateforme pour une **variété de sites web**.
- C'est un CMS **polyvalent**, conçu pour l'**accessibilité** et la **flexibilité**, bon pour les sites simples comme pour les sites complexes.

Deux précisions à connaître :

- WordPress était **orienté blog à ses débuts**, puis il est devenu un CMS puissant, capable de gérer n'importe quel type de site.
- WordPress est un **« début de site Internet »** : il faut le compléter avec des **extensions**, des **thèmes** et des **développements personnalisés**.

> [!retenir] WordPress = **PHP + MySQL**, gratuit, open source. Livré comme un « début de site », à compléter par extensions, thèmes et développements.

## Idée 3 · L'historique en six dates

```html
<svg viewBox="0 0 360 96" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Frise : 2003 lancement, 2008, 2010, 2012, 2014 numéro un mondial, 2018 Gutenberg">
<line x1="14" y1="48" x2="346" y2="48" stroke="currentColor" stroke-width="2"/>
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<circle cx="30" cy="48" r="5" fill="#D9824F"/><text x="30" y="34" font-weight="700">2003</text><text x="30" y="70" font-size="9">v0.7</text>
<circle cx="90" cy="48" r="5" fill="currentColor"/><text x="90" y="34">2008</text><text x="90" y="70" font-size="9">v2.5</text>
<circle cx="150" cy="48" r="5" fill="currentColor"/><text x="150" y="34">2010</text><text x="150" y="70" font-size="9">v3.0</text>
<circle cx="210" cy="48" r="5" fill="currentColor"/><text x="210" y="34">2012</text><text x="210" y="70" font-size="9">v3.x</text>
<circle cx="270" cy="48" r="5" fill="#D9824F"/><text x="270" y="34" font-weight="700">2014</text><text x="270" y="70" font-size="9">v4.0</text>
<circle cx="330" cy="48" r="5" fill="#D9824F"/><text x="330" y="34" font-weight="700">2018</text><text x="330" y="70" font-size="9">v5.0</text>
</g>
</svg>
```

| Année | Version | Événement |
|---|---|---|
| **2003** | v0.7 | **Lancement** de WordPress |
| 2008 | v2.5 | Presque **5 millions** de téléchargements depuis sa sortie |
| 2010 | v3.0 | **10 millions** de téléchargements depuis 2003 |
| 2012 | v3.x | **50 millions** de téléchargements depuis 2003 |
| **2014** | v4.0 | « Explosion » : WordPress devient **numéro 1 mondial** des plateformes de gestion de contenu |
| **2018** | v5.0 | Nouvel éditeur par blocs, le **Block Editor (Gutenberg)**, pour une construction de site plus intuitive |

```etapes Mémoriser la frise
Les trois dates clés :: **2003** naissance, **2014** numéro 1 mondial, **2018** Gutenberg. Ce sont celles qui tombent.
Les téléchargements :: 5 millions (2008), 10 millions (2010), 50 millions (2012). Ça double, puis ça fait fois cinq.
Les versions :: Le premier chiffre suit presque les événements : 0.7, 2.5, 3.0, 3.x, 4.0, 5.0.
Le mot à ne pas oublier :: **Gutenberg** = l'éditeur par blocs arrivé avec la version 5.0.
```

## Niveau examen · présenter WordPress en une réponse structurée

La question « Présentez WordPress » attend une réponse en trois blocs, dans cet ordre : **ce que c'est**, **comment il est fait**, **pourquoi il domine**. Voici le plan qui rapporte tous les points, avec ce qu'il faut savoir expliquer derrière chaque mot.

```etapes Plan de réponse « Présentez WordPress »
Définition :: CMS libre et gratuit (licence GPL), qui permet de créer des sites, des blogs et des boutiques sans coder.
Technique :: Écrit en PHP, il stocke son contenu dans une base MySQL (ou MariaDB). Il tourne sur un serveur web comme Apache.
Architecture :: Un cœur (les fichiers de WordPress), des thèmes (l'apparence) et des extensions (les fonctions en plus). On ne modifie jamais le cœur : on ajoute.
Historique :: Les dates clés du cours (2003, version 0.7 : lancement). Précision hors diapos, utile pour enrichir : WordPress est né d'une reprise du logiciel de blog b2/cafelog par Matt Mullenweg et Mike Little.
Raisons du succès :: Les six raisons du cours, chacune avec un exemple.
```

> [!retenir] Pourquoi « ne jamais modifier le cœur » ? Parce qu'une **mise à jour** de WordPress remplace les fichiers du cœur : toute modification serait effacée. C'est pour ça que tout passe par les thèmes et les extensions, qui survivent aux mises à jour. Une phrase comme celle-ci montre au correcteur que tu as compris l'architecture.

**Thème et extension : la différence en une ligne.** Le thème décide **à quoi ressemble** le site ; l'extension décide **ce qu'il sait faire**. Changer de thème garde tous les articles ; désactiver une extension retire sa fonction (le formulaire de contact disparaît, par exemple), sans supprimer le contenu.

> [!piege] Confondre WordPress et WooCommerce, ou WordPress et un hébergeur. WordPress est le logiciel ; WooCommerce est une extension de WordPress ; l'hébergeur fournit le serveur. Trois rôles distincts.

> [!prof] Les parts de marché et les dates des diapos datent. Cite-les telles que le cours les donne, et ajoute « selon le cours » : tu montres que tu sais d'où vient le chiffre.

## Ce qui tombe à l'examen

> [!prof] Trois questions reviennent sur WordPress : pourquoi le choisir (six raisons), comment il est fait (PHP, MySQL, open source, gratuit) et son historique (2003, 2014, 2018).

> [!retenir] Fiche d'identité en une ligne : WordPress, CMS **gratuit** et **open source**, écrit en **PHP**, base **MySQL**, lancé en **2003**, n° 1 mondial depuis **2014** (version 4.0), éditeur **Gutenberg** en **2018** (version 5.0), plus de **43 %** de parts de marché.

> [!astuce] Pour les six raisons, pense à un étudiant qui choisit une filière : beaucoup de monde (communauté), facile, on peut ajouter des options (extensions) et changer de look (thèmes), c'est le leader (part de marché), et ça embauche (emploi).

> [!piege] Mélanger les deux pourcentages du cours (30 % des sites, 43 % de parts de marché). Cite celui de la diapo « Part de marché » quand on te demande la part de marché.

## S'exercer

```exercice Questions types
? Donne quatre raisons de choisir WordPress.
= Au choix parmi : sa communauté (aide accessible, maintenance moins chère), sa facilité (pas besoin de maîtriser HTML/CSS/PHP), son système d'extensions, son système de thèmes, sa part de marché (plus de 43 %), l'emploi (profils très recherchés).

? Avec quel langage WordPress est-il écrit, et quelle base de données utilise-t-il ?
= Il est écrit en **PHP** et utilise une base de données **MySQL**.

? Que signifie « WordPress est un début de site Internet » ?
= WordPress seul ne suffit pas : il faut le compléter via des extensions, des thèmes et des développements personnalisés.

? Qu'apporte la version 5.0 de 2018 ?
= Le nouvel éditeur par blocs, **Block Editor (Gutenberg)**, pour une expérience de construction de site plus intuitive.
```

## Flashcards

```cartes
Langage et base de données de WordPress :: Écrit en PHP, base de données MySQL.
Année de lancement de WordPress :: 2003 (version 0.7).
Que se passe-t-il en 2014 (v4.0) ? :: « Explosion » de WordPress, qui devient numéro 1 mondial des plateformes de gestion de contenu.
Que se passe-t-il en 2018 (v5.0) ? :: Arrivée de l'éditeur par blocs : Block Editor (Gutenberg).
Part de marché de WordPress selon le cours :: Plus de 43 %, devant Joomla (3 %) et Drupal (4 %).
À quoi WordPress était-il destiné à ses débuts ? :: Au blog. Il est devenu ensuite un CMS capable de gérer tout type de site.
« WordPress est un début de site Internet » :: Il faut le compléter par des extensions, des thèmes et des développements personnalisés.
Avantage de la grande communauté WordPress :: Une aide toujours accessible et un coût de maintenance moins élevé.
Téléchargements de WordPress : 2008, 2010, 2012 :: Presque 5 millions, 10 millions, 50 millions.
```

## QCM du chapitre

```qcm
? WordPress est écrit en :
- Java
+ PHP
- Python
= Et il utilise une base de données MySQL.

? Quelle base de données WordPress utilise-t-il ?
+ MySQL
- MongoDB
- Oracle
= WordPress = PHP + MySQL.

? En quelle année WordPress a-t-il été lancé ?
- 1999
+ 2003
- 2008
= Version 0.7, en 2003.

? Que s'est-il passé en 2014 avec la version 4.0 ?
- WordPress est devenu payant pour les entreprises
+ WordPress est devenu le CMS n° 1 dans le monde
- WordPress a abandonné PHP pour un autre langage
= Le cours parle d'« explosion » de WordPress.

? Quel est le nom de l'éditeur par blocs arrivé avec la version 5.0 ?
- Elementor
- Classic Editor
+ Gutenberg
= Block Editor (Gutenberg), en 2018.

? À ses débuts, WordPress était orienté principalement :
+ blog
- e-commerce
- réseaux sociaux
= Il a ensuite évolué en CMS capable de gérer n'importe quel type de site.

? Selon la diapo « Part de marché », WordPress occupe :
- environ 4 % des parts de marché
- environ 20 % des parts de marché
+ plus de 43 % des parts de marché
= Joomla et Drupal occupent respectivement 3 % et 4 %.

? Pourquoi la communauté est-elle un argument pour WordPress ?
- Elle finance WordPress en le rendant payant
+ On trouve de l'aide facilement, et la maintenance coûte moins cher
- Elle interdit les extensions qui ne sont pas officielles
= Plus il y a d'utilisateurs, plus il est facile de trouver une solution.

? Que veut dire « WordPress est un début de site Internet » ?
- Il ne permet de créer que la page d'accueil du site
+ On le complète avec des thèmes, des extensions et du code
- Il est encore en version d'essai, pas en version finale
= WordPress fournit la base ; le reste s'ajoute.

? Combien de fois WordPress avait-il été téléchargé en 2012, depuis 2003 ?
- 5 millions
- 10 millions
+ 50 millions
= 5 millions en 2008, 10 millions en 2010, 50 millions en 2012.

? En quel langage WordPress est-il écrit ?
- Java
+ PHP
- Python
- C#
= PHP s'exécute sur le serveur et produit le HTML envoyé au navigateur.

? Quel type de base de données WordPress utilise-t-il ?
+ MySQL ou MariaDB
- Oracle Database
- Un fichier Excel
- Des fichiers HTML statiques
= Les articles, les comptes et les réglages sont dans une base MySQL ou MariaDB.

? Pourquoi ne faut-il jamais modifier les fichiers du cœur de WordPress ?
- Parce que c'est interdit par la GPL
+ Parce qu'une mise à jour les remplace
- Parce qu'ils sont chiffrés
- Parce qu'ils sont en lecture seule sur tous les serveurs
= Les modifications seraient perdues à la mise à jour suivante ; on passe par un thème ou une extension.

? On change de thème. Que deviennent les articles ?
+ Ils restent, seule l'apparence change
- Ils sont supprimés
- Ils doivent être réécrits
- Ils passent en brouillon
= Contenu et présentation sont séparés.

? On désactive l'extension qui gère le formulaire de contact. Que se passe-t-il ?
- Le site entier devient inaccessible aux visiteurs
+ Le formulaire disparaît, le reste du site fonctionne
- Les articles publiés sont effacés de la base
- Le thème est remplacé par celui par défaut
= Une extension ajoute une fonction ; la retirer enlève seulement cette fonction.

? De quel logiciel WordPress est-il issu ?
- Joomla
+ b2/cafelog
- Drupal
- PrestaShop
= WordPress est né en 2003 d'une reprise (un « fork ») de b2/cafelog. C'est une précision hors diapos.

? Quel élément décide de ce que le site sait faire (boutique, formulaire, référencement) ?
- Le thème
+ Les extensions
- Le nom de domaine
- Le certificat SSL
= Thème = apparence ; extensions = fonctions.

? Quelle phrase est juste ?
- WooCommerce est un CMS concurrent de WordPress
+ WooCommerce est une extension de WordPress
- WordPress est une extension de WooCommerce
- WordPress est un hébergeur
= WooCommerce ajoute une boutique à un site WordPress.
```

## Pour viser 18+

```exercice Dates et chiffres
? En quelle année WordPress a-t-il été lancé ?
reponse: 2003
= **2003**. Il servait d'abord à faire des blogs.
? En quel langage WordPress est-il écrit ?
reponse: PHP
= En **PHP**, avec une base de données MySQL.
? Comment s'appelle l'éditeur de blocs arrivé avec WordPress 5.0 en 2018 ?
reponse: Gutenberg
= **Gutenberg**, l'éditeur par blocs.
```
