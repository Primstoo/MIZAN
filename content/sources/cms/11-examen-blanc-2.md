---
id: examen-blanc-2
titre: Examen blanc n°2 · étude de cas, corrigé et barème
seance: Révision finale · décembre 2026
importance: 5
---

Un second examen blanc, plus exigeant que celui du chapitre Révision : au lieu de réciter des listes, tu dois **les appliquer à un cas** (choisir un CMS pour un client, diagnostiquer une installation, sécuriser et monter une boutique). C'est exactement ce qui sépare un 14 d'un 18 chez un correcteur pointilleux. Fais-le **en temps réel, 1 heure, sans document et sur papier**, puis corrige-toi avec le barème.

## Avant de commencer

Il faut avoir travaillé les neuf chapitres et leurs parties « Niveau examen ».

```exercice Vérifie ton prérequis
? Dans une grille de choix pondérée, un critère de poids 3 noté 4/5 rapporte combien de points ?
reponse: 12
= 3 × 4 = <b>12</b>. Si tu as hésité, relis la méthode de la grille au chapitre Choisir un CMS.
```

## Comment aborder ce chapitre

> [!astuce] Le correcteur note la **justification**. Chaque fois que tu choisis (un CMS, une formule, un type de serveur, une étape), ajoute « parce que » suivi d'un élément de l'énoncé. Une bonne réponse sans raison vaut souvent la moitié des points.

> [!piege] Recopier la liste du cours sans l'adapter au cas. Si l'énoncé parle d'une boutique d'huile d'argan, tes étapes doivent parler d'huile d'argan.

À la fin, tu sais répondre à une étude de cas en reliant les chapitres entre eux.

## Idée 1 · Le sujet (1 heure, sans document, 20 points)

**Énoncé commun.** La coopérative Tafraout Bio (Béni Mellal) vend de l'huile d'argan et des amlou. Elle veut un site avec un blog de recettes, une page « Qui sommes-nous », et la vente en ligne (pots de 250 g et 500 g), paiement à la livraison et par carte. Budget limité, pas de développeur dans l'équipe, mais un étudiant stagiaire pendant deux mois.

1. **(3 pts)** Définissez un CMS et expliquez, en trois arguments liés à l'énoncé, pourquoi la coopérative a intérêt à en utiliser un plutôt qu'un site codé à la main.
2. **(4 pts)** La coopérative hésite entre Wix et WordPress. Construisez une grille pondérée sur trois critères du cours, notez les deux CMS sur 5, calculez les totaux et concluez.
3. **(3 pts)** WordPress.org ou WordPress.com ? Choisissez et justifiez. Précisez les trois prérequis à réunir.
4. **(4 pts)** Le stagiaire installe WordPress en local avec XAMPP. Apache refuse de démarrer, puis, une fois Apache lancé, la page affiche « Erreur lors de la connexion à la base de données ». Donnez la cause probable de chaque panne et sa correction.
5. **(3 pts)** Organisez le contenu : recettes, « Qui sommes-nous », mots-clés comme « sans gluten ». Dans quels menus, sous quelle forme (article, page, catégorie, étiquette) ?
6. **(3 pts)** Avant d'ouvrir la boutique, décrivez la mise en place de WooCommerce (type de produit pour les pots) et la sécurisation SSL, avec l'étape que les débutants oublient.

## Idée 2 · Le barème

| Question | Points | Ce qui rapporte |
|---|---|---|
| 1 | 3 | Définition exacte (1) ; trois arguments liés au cas (2) |
| 2 | 4 | Trois critères du cours avec des poids (1) ; notes justifiées (1) ; calculs justes (1) ; conclusion argumentée (1) |
| 3 | 3 | Choix .org justifié par la boutique et le contrôle (1,5) ; trois prérequis (1,5) |
| 4 | 4 | Deux causes (2) ; deux corrections précises (2) |
| 5 | 3 | Article, page, catégorie, étiquette bien placés (2) ; menu cité (1) |
| 6 | 3 | Produit variable (1) ; quatre étapes SSL (1) ; contenu mixte cité comme oubli (1) |

## Idée 3 · Le corrigé détaillé

```exercice Corrigé · questions 1 à 3
? **Q1.** Définition et trois arguments.
= Un CMS est un logiciel qui aide à créer, gérer et modifier le contenu d'un site web <b>sans connaissances techniques spécialisées</b>.<br>Arguments liés au cas : 1) <b>pas de développeur</b> : l'équipe publie elle-même les recettes grâce à la séparation contenu / conception ; 2) <b>budget limité</b> : un CMS libre est gratuit, avec des milliers de thèmes et d'extensions ; 3) <b>vente en ligne</b> : une extension (WooCommerce) ajoute la boutique sans coder. Bonus : autorisations d'accès pour le stagiaire.
? **Q2.** Grille pondérée Wix / WordPress.
= Exemple de grille (d'autres poids sont acceptés s'ils sont justifiés) : Prix, poids 3 ; Facilité d'utilisation, poids 2 ; Développement de fonctionnalités, poids 3.<br>Wix : prix 3 (abonnement mensuel), facilité 5, fonctionnalités 2 (boutique limitée par l'offre) : 3×3 + 2×5 + 3×2 = 9 + 10 + 6 = <b>25/40</b>.<br>WordPress : prix 4 (gratuit, mais hébergement), facilité 3, fonctionnalités 5 (WooCommerce, extensions) : 3×4 + 2×3 + 3×5 = 12 + 6 + 15 = <b>33/40</b>.<br>Conclusion : WordPress, parce que la boutique et le budget pèsent plus que la simplicité, et que le stagiaire peut l'installer.
? **Q3.** .org ou .com et prérequis.
= <b>WordPress.org</b> : la coopérative veut WooCommerce et des extensions choisies librement, avec le contrôle du site ; .org l'autorise sans dépendre des offres de WordPress.com.<br>Prérequis : un <b>nom de domaine</b> (tafraoutbio.ma, par exemple), un <b>serveur</b> qui fait tourner PHP et MySQL, un <b>hébergeur</b> (serveur partagé pour démarrer, vu le budget).
```

```exercice Corrigé · questions 4 à 6
? **Q4.** Les deux pannes.
= Panne 1 : Apache ne démarre pas. Cause probable : le <b>port 80 est déjà utilisé</b> par un autre logiciel. Correction : fermer ce logiciel ou faire écouter Apache sur un autre port (8080) et ouvrir http://localhost:8080/dossier.<br>Panne 2 : « Erreur lors de la connexion à la base de données ». Cause : <b>MySQL arrêté</b> ou valeurs de <b>wp-config.php</b> (DB_NAME, DB_USER, DB_PASSWORD, DB_HOST) qui ne correspondent pas à la base créée dans phpMyAdmin. Correction : démarrer MySQL, comparer lettre par lettre le nom de la base, utilisateur root et mot de passe vide en local, hôte localhost.
? **Q5.** Organisation du contenu.
= Les recettes sont des <b>articles</b> (Articles, Ajouter) : datées, elles alimentent le blog. On les range dans des <b>catégories</b> (Recettes salées, Recettes sucrées). « Sans gluten » est une <b>étiquette</b> : un mot-clé transversal. « Qui sommes-nous » est une <b>page</b> (Pages, Ajouter) : contenu fixe hors chronologie.
? **Q6.** WooCommerce et SSL.
= WooCommerce : Extensions, Ajouter, puis activer WooCommerce. Les pots sont un <b>produit variable</b> avec un attribut « poids » et deux variations (250 g, 500 g), chacune avec son prix et son stock. Paiements : à la livraison et par carte ; expédition par zones.<br>SSL : 1) obtenir et installer un certificat (Let's Encrypt via l'hébergeur), 2) passer les URL en https dans Réglages, Général et forcer la redirection 301 dans .htaccess, 3) <b>vérifier les éléments mixtes</b> (images encore en http, Really Simple SSL) : c'est l'oubli classique, 4) tester avec SSL Labs. Le SSL est indispensable car on saisit des données de paiement.
```

## Ce qui tombe à l'examen

> [!prof] Pas d'annale du Pr Falih disponible : ce sujet transforme les questions de cours en étude de cas. Si l'examen réel est fait de questions directes, tu auras appris plus que nécessaire ; s'il contient un cas, tu seras prêt.

> [!retenir] Les trois réflexes qui rapportent : **justifier chaque choix par l'énoncé**, **relier les chapitres** (extension, prérequis, SSL), **nommer précisément** (menu exact, nom de constante, type de produit).

## S'exercer

```exercice Variantes pour t'entraîner
? Un photographe veut un portfolio simple, sans boutique, mis à jour par lui seul, sans rien gérer côté serveur. Quelle formule ?
= WordPress.com (ou un CMS propriétaire comme Wix) : il veut la simplicité et ne gère pas l'hébergement. La boutique et le contrôle total, qui justifieraient .org, ne sont pas demandés.
? Une grille donne 33 à WordPress et 25 à Wix sur 40. En pourcentage, quel est le score de WordPress ?
reponse: 82.5
= 33 / 40 = 0,825, soit <b>82,5 %</b>.
? Le site affiche le cadenas barré sur la page d'accueil seulement. Quelle est ta première hypothèse et comment la vérifier ?
= Contenu mixte : une image ou un script de la page d'accueil est chargé en http. On ouvre les outils du navigateur (Ctrl+Maj+I), onglet Console : l'élément fautif y est signalé, puis on corrige son adresse.
```

## Flashcards

```cartes
Étude de cas : le réflexe n°1 :: Justifier chaque choix par un élément de l'énoncé (« parce que… »).
Boutique + extensions libres :: WordPress.org chez un hébergeur.
Pots de 250 g et 500 g dans WooCommerce :: Un produit variable avec deux variations.
« Sans gluten » sur des recettes :: Une étiquette (mot-clé transversal), pas une catégorie.
L'oubli classique après le certificat :: Vérifier les éléments mixtes (Really Simple SSL).
```

## QCM du chapitre

```qcm
? Dans une étude de cas, qu'est-ce qui distingue une réponse à 18 d'une réponse à 12 ?
+ La justification de chaque choix par l'énoncé
- La longueur de la copie
- Le nombre de CMS cités
- L'écriture en majuscules des mots clés
= Le correcteur note le raisonnement, pas la récitation.
? Une coopérative sans développeur veut vendre en ligne avec un petit budget. Quel couple convient ?
- Site codé à la main, serveur dédié
+ WordPress.org avec WooCommerce, serveur partagé
- WordPress.com gratuit sans extension
- Drupal sur un serveur local
= Gratuit, sans code, boutique par extension, hébergement peu cher.
? « Recettes salées » et « Recettes sucrées » sont plutôt :
+ Des catégories
- Des étiquettes
- Des pages
- Des médias
= Ce sont des rayons dans lesquels on range les articles.
? La page « Qui sommes-nous » se crée dans :
- Articles, Ajouter
+ Pages, Ajouter
- Réglages, Lecture
- Outils, Importer
= C'est un contenu fixe, hors du flux daté.
? Apache refuse de démarrer, port 80 occupé. Correction possible ?
- Changer DB_PASSWORD
+ Faire écouter Apache sur le port 8080
- Installer un certificat SSL
- Supprimer htdocs
= Un seul programme peut écouter sur un port à la fois.
? Dans la grille du corrigé, combien rapporte le critère prix (poids 3) pour WordPress noté 4 ?
- 7
+ 12
- 4
- 3
= Points = poids × note = 3 × 4.
? Pourquoi le SSL est-il indispensable pour la boutique de la coopérative ?
- Pour afficher les recettes sur la page d'accueil
+ Les clients y saisissent des données de paiement
- Pour que l'extension WooCommerce s'installe
- Pour pouvoir créer des variations de produits
= On protège les données transmises au paiement.
? Quel élément du corrigé de la question 6 correspond à l'oubli classique ?
- L'achat du certificat
+ La vérification des éléments mixtes
- Le choix du thème
- La création des comptes
= Le cadenas reste barré tant qu'un élément est chargé en http.
```

## Pour viser 18+

> [!astuce] Dans la question 2, un correcteur exigeant appréciera une phrase sur la **sensibilité** du résultat : « Même en donnant à la facilité le poids 3, WordPress garde l'avantage (3×4 + 3×3 + 3×5 = 36 contre 3×3 + 3×5 + 3×2 = 30). » Tu montres que ta conclusion ne dépend pas d'un poids choisi pour arranger le résultat.

```exercice Pour viser 18+
? La coopérative demande : « Si on commence sur WordPress.com et qu'on grandit, peut-on passer à WordPress.org ? » Réponds en deux arguments.
= Oui : c'est le même logiciel, donc on peut <b>exporter le contenu</b> (Outils, Exporter, puis Outils, Importer sur la nouvelle installation). Mais il faut alors réunir les prérequis (domaine, serveur, hébergeur), refaire la configuration (thème, extensions, SSL) et vérifier les adresses (permaliens, contenu mixte). Conclusion : migrer est possible, mais choisir .org dès le départ évite ce travail quand la boutique est déjà prévue.
```
