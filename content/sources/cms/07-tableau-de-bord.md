---
id: tableau-de-bord
titre: Le tableau de bord de WordPress, menu par menu
seance: Partie 1 · WordPress · Dashboard
importance: 5
---

## Avant de commencer

Tu dois avoir un WordPress installé (chapitre 6) et savoir que le contenu et la forme sont séparés (chapitre 1).

```exercice Vérifie ton prérequis
? Dans WordPress, qu'est-ce qui change l'apparence du site, et qu'est-ce qui lui ajoute des fonctions ?
= Les **thèmes** changent l'apparence. Les **extensions** (plugins) ajoutent des fonctions. Ces deux mots correspondent à deux menus du tableau de bord.
```

## Comment aborder ce chapitre

> [!astuce] **Classe les menus en trois familles.** Ce que j'écris (Articles, Médias, Pages, Commentaires). Ce que je règle sur le site (Apparence, Extensions). Ce que j'administre (Comptes, Outils, Réglages). Dix menus, trois tiroirs.

> [!piege] **Article et page ne sont pas la même chose**, et **catégorie et étiquette non plus**. Ce sont les deux confusions classiques de l'examen.

À la fin, tu sais dire dans quel menu se fait n'importe quelle action, et citer les sous-menus importants.

## Idée 1 · Dix menus, trois familles

```grille Les menus du tableau de bord
#cols: Contenu | Site | Administration
*Articles | !Apparence | Comptes
*Médias | !Extensions | Outils
*Pages | ~ | Réglages
*Commentaires | ~ | ~
```

Tout en haut, le menu **Tableau de bord** lui-même contient deux entrées : **Accueil** et **Mises à jour**.

| Dans Accueil | Rôle |
|---|---|
| **Vue d'ensemble** | Statistiques globales du site : nombre d'articles, de pages, de commentaires |
| **Activité** | Derniers articles, commentaires et autres activités récentes |
| **Brouillon rapide** | Créer rapidement un brouillon d'article |
| **État de santé du site** | Informe sur les performances et les aspects techniques à améliorer |

**Mises à jour** : vérifie les mises à jour disponibles pour WordPress, les thèmes et les plugins.

## Idée 2 · La famille « contenu »

**Articles (Posts)**

| Sous-menu | Rôle |
|---|---|
| Tous les articles | Liste les articles : les éditer, les supprimer, changer leur statut |
| Ajouter | Créer un article avec l'éditeur **Gutenberg** |
| **Catégories** | Classer les articles en **groupes** |
| **Étiquettes** | **Mots-clés** qui décrivent les articles en détail |

```html
<svg viewBox="0 0 360 110" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Une catégorie range l'article dans un groupe, les étiquettes sont des mots-clés accrochés à l'article">
<g font-family="sans-serif" font-size="11" text-anchor="middle" fill="currentColor">
<rect x="8" y="14" width="150" height="86" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><text x="83" y="30" font-weight="700">Catégorie : Sport</text>
<rect x="28" y="42" width="110" height="44" rx="6" fill="none" stroke="#D9824F" stroke-width="3"/><text x="83" y="62" fill="#D9824F" font-weight="700">Article</text><text x="83" y="77" font-size="10">Finale de la CAN</text>
<rect x="200" y="18" width="70" height="22" rx="11" fill="none" stroke="currentColor" stroke-width="2"/><text x="235" y="33">football</text>
<rect x="278" y="48" width="70" height="22" rx="11" fill="none" stroke="currentColor" stroke-width="2"/><text x="313" y="63">Maroc</text>
<rect x="200" y="78" width="70" height="22" rx="11" fill="none" stroke="currentColor" stroke-width="2"/><text x="235" y="93">CAN</text>
</g>
<path d="M138 56L200 30M138 64L278 60M138 72L200 88" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
</svg>
```

> [!retenir] **Catégorie = le groupe** où l'on range l'article (un rayon de bibliothèque). **Étiquette = un mot-clé** qui le décrit en détail (un post-it collé dessus).

**Médias (Media)**

- **Médiathèque** : affiche tous les fichiers multimédias téléchargés ; on peut les trier, les modifier, les supprimer.
- **Ajouter** : téléverser de nouveaux fichiers.

**Pages**

- **Toutes les pages** : liste, édition, suppression, changement de statut.
- **Ajouter** : créer une nouvelle page.

**Commentaires**

- Liste tous les commentaires du site : on peut les **approuver**, y **répondre**, les **modifier**, les **supprimer**.

> [!attention] Le cours liste les menus Articles et Pages sans expliquer leur différence. En pratique (précision de ToumaiLearn) : un **article** est un contenu daté, classé par catégories et étiquettes (actualités, blog). Une **page** est un contenu fixe, sans catégorie (« À propos », « Contact »).

## Idée 3 · La famille « site » : Apparence et Extensions

| Menu | Sous-menu | Rôle |
|---|---|---|
| **Apparence** | Thèmes | Gérer les thèmes installés : en ajouter, en activer, en supprimer |
| | Éditeur de fichier de thème | Modifier directement les fichiers du thème (**à utiliser avec précaution**) |
| **Extensions** | Extensions installées | Lister les plugins : les activer, les désactiver, les supprimer |
| | Ajouter | Ajouter de nouveaux plugins |

> [!piege] Les éditeurs de fichiers (thème et extension) modifient le code **directement sur le site**. Une erreur de PHP peut rendre le site inaccessible. D'où le « à utiliser avec précaution » du cours.

## Idée 4 · La famille « administration » : Comptes, Outils, Réglages

**Comptes**

- **Tous les comptes** : liste des utilisateurs enregistrés, à éditer ou supprimer.
- **Ajouter** : créer un nouvel utilisateur.
- **Votre profil** : modifier son propre profil (nom, mot de passe, biographie).

**Outils**

- **Outils disponibles** : des outils pour importer et exporter du contenu.
- **Importer** : importer du contenu depuis d'autres plateformes (Blogger, Tumblr).
- **Exporter** : exporter le contenu du site (articles, pages).
- **Éditeur de fichier d'extension** : modifier directement les fichiers des plugins (avec précaution).

**Réglages**, les six sous-menus :

| Sous-menu | Ce qu'on y règle |
|---|---|
| **Général** | Titre, description, adresse e-mail, fuseau horaire |
| **Écriture** | Rédaction des articles : catégorie par défaut, format par défaut |
| **Lecture** | Affichage du site : page d'accueil, nombre d'articles par page |
| **Commentaires** | Modération, notifications, avatars |
| **Médias** | Tailles des images téléversées |
| **Permaliens** | Structure des **URL** du site |

```etapes « Où est-ce que je clique ? » : la méthode
Je veux changer le titre du site :: C'est une information de base : **Réglages, Général**.
Je veux que la page d'accueil soit une page fixe :: C'est de l'affichage : **Réglages, Lecture**.
Je veux des adresses du type monsite.com/mon-article :: C'est la structure des URL : **Réglages, Permaliens**.
Je veux récupérer les articles d'un ancien blog Blogger :: **Outils, Importer**.
Je veux donner un accès à un collègue :: **Comptes, Ajouter**.
Je veux un nouveau look :: **Apparence, Thèmes**.
Je veux un formulaire de contact :: C'est une nouvelle fonction : **Extensions, Ajouter**.
```

## Niveau examen · les nuances que le correcteur attend

**1. Article ou page : la réponse complète en quatre critères.** Le cours liste les deux menus. Le correcteur pointilleux attend la **différence argumentée**. Donne-la en tableau :

| Critère | Article | Page |
|---|---|---|
| Date | Daté, il apparaît dans le flux chronologique du blog | Pas de place dans le flux, la date compte peu |
| Classement | Catégories et étiquettes | Ni catégorie ni étiquette ; une page peut avoir une page parente |
| Exemple | Actualité, billet, compte rendu | À propos, Contact, Mentions légales |
| Durée de vie | Contenu qui vieillit | Contenu fixe, mis à jour de temps en temps |

> [!retenir] Phrase type pour la copie : « Un article est un contenu daté et classé (catégories, étiquettes) qui alimente le blog ; une page est un contenu statique et hors chronologie, comme “Contact”. »

**2. Catégorie ou étiquette : le test d'un contenu.** Une catégorie répond à « **dans quel rayon** ? » (peu nombreuses, organisées, elles peuvent avoir des sous-catégories). Une étiquette répond à « **de quoi parle-t-il en détail** ? » (nombreuses, libres, sans hiérarchie). Un article a au moins une catégorie : si on n'en choisit aucune, WordPress lui donne la catégorie par défaut, réglée dans **Réglages, Écriture**.

> [!piege] Créer une catégorie pour chaque mot-clé. On obtient des dizaines de catégories d'un seul article chacune : c'est le rôle des étiquettes.

**3. Les statuts d'un contenu.** Brouillon (pas visible), En attente de relecture, Publié, Planifié (publication à une date future), Privé (visible seulement par les comptes autorisés). Ce sont les statuts qu'on change depuis « Tous les articles ».

**4. Permaliens : pourquoi ils comptent.** Le réglage **Titre de la publication** donne des adresses du type `monsite.com/finale-de-la-can/` au lieu de `monsite.com/?p=123`. Une adresse lisible aide le **référencement** et le visiteur. Côté serveur, ces adresses passent par le module de réécriture d'Apache et le fichier `.htaccess` (le même mécanisme que la redirection HTTPS du chapitre 8).

> [!astuce] Si les pages renvoient « Not Found » juste après un changement de permaliens, il suffit souvent de rouvrir **Réglages, Permaliens** et d'enregistrer : WordPress réécrit alors ses règles dans .htaccess.

**5. Pour aller plus loin (hors diapos) : les rôles des comptes.** Quand on crée un compte (Comptes, Ajouter), on choisit un rôle. Du plus au moins puissant : **Administrateur** (tout), **Éditeur** (publie et gère les contenus de tous), **Auteur** (publie ses propres articles), **Contributeur** (écrit, mais ne publie pas), **Abonné** (gère seulement son profil). Principe : donner à chacun **le rôle minimal** dont il a besoin. C'est l'avantage « autorisations d'accès » du chapitre 1, rendu concret.

## Ce qui tombe à l'examen

> [!prof] Le tableau de bord donne des questions « Dans quel menu fait-on… ? » et les deux différences classiques : article / page et catégorie / étiquette.

| Je veux… | Menu |
|---|---|
| écrire une actualité datée | Articles, Ajouter |
| créer une page « Contact » ou « À propos » | Pages |
| changer de thème | Apparence, Thèmes |
| ajouter une fonction (formulaire, boutique) | Extensions |
| créer un compte pour un rédacteur | Comptes |
| changer la structure des URL | Réglages, Permaliens |
| régler la taille des images | Réglages, Médias |

> [!astuce] Article = journal (daté, classé, dans le flux du blog). Page = panneau fixe (contact, à propos, mentions légales). Catégorie = rayon de bibliothèque. Étiquette = mot-clé collé sur le livre.

## S'exercer

```exercice Où se trouve...
? Dans quel menu approuve-t-on ou supprime-t-on les réactions des visiteurs ?
= Dans **Commentaires**.

? Quelle est la différence entre une catégorie et une étiquette ?
= Les **catégories** classent les articles en groupes. Les **étiquettes** sont des mots-clés qui décrivent les articles en détail.

? Cite les six sous-menus de Réglages.
indice: G, É, L, C, M, P.
= Général, Écriture, Lecture, Commentaires, Médias, Permaliens.

? Tu veux changer le nombre d'articles affichés par page. Où vas-tu ?
= **Réglages, Lecture**.

? Que contient la zone « État de santé du site » de l'accueil ?
= Des informations sur les performances du site et les aspects techniques à améliorer.
```

## Flashcards

```cartes
Les 4 zones de l'accueil du tableau de bord :: Vue d'ensemble, Activité, Brouillon rapide, État de santé du site.
Les 4 sous-menus d'Articles :: Tous les articles, Ajouter, Catégories, Étiquettes.
Catégorie vs étiquette :: Catégorie : classe les articles en groupes. Étiquette : mot-clé qui décrit l'article en détail.
Avec quel éditeur crée-t-on un article ? :: L'éditeur Gutenberg.
Menu Médias : les 2 sous-menus :: Médiathèque (voir, trier, modifier, supprimer) et Ajouter.
Que peut-on faire d'un commentaire ? :: L'approuver, y répondre, le modifier, le supprimer.
Menu Apparence :: Thèmes (ajouter, activer, supprimer) et Éditeur de fichier de thème (avec précaution).
Menu Extensions :: Extensions installées (activer, désactiver, supprimer) et Ajouter.
Menu Comptes :: Tous les comptes, Ajouter, Votre profil.
Menu Outils :: Outils disponibles, Importer, Exporter, Éditeur de fichier d'extension.
Les 6 sous-menus de Réglages :: Général, Écriture, Lecture, Commentaires, Médias, Permaliens.
À quoi servent les permaliens ? :: À définir la structure des URL du site.
Réglages, Lecture :: Page d'accueil et nombre d'articles par page.
Réglages, Général :: Titre, description, adresse e-mail, fuseau horaire.
```

## QCM du chapitre

```qcm
? Quel menu permet de classer les articles en groupes ?
- Étiquettes
+ Catégories
- Permaliens
= Les étiquettes, elles, sont des mots-clés qui décrivent les articles en détail.

? Les étiquettes (tags) sont :
+ des mots-clés qui décrivent un article
- des groupes d'utilisateurs du site
- des tailles d'images de la médiathèque
= Catégorie = groupe ; étiquette = mot-clé.

? Où règle-t-on la structure des URL du site ?
- Réglages, Général
- Réglages, Lecture
+ Réglages, Permaliens
= Permalien = lien permanent, donc l'adresse de chaque contenu.

? Où change-t-on le titre et le fuseau horaire du site ?
+ Réglages, Général
- Réglages, Écriture
- Apparence, Thèmes
= Général regroupe les paramètres de base : titre, description, e-mail, fuseau horaire.

? Où définit-on la page d'accueil et le nombre d'articles par page ?
- Réglages, Médias
+ Réglages, Lecture
- Pages, Toutes les pages
= « Lecture » concerne l'affichage du site.

? Dans quel menu active-t-on ou désactive-t-on un plugin ?
- Apparence
- Outils
+ Extensions
= Extensions installées : activer, désactiver, supprimer.

? Quel menu sert à importer du contenu depuis Blogger ou Tumblr ?
+ Outils
- Médias
- Comptes
= Outils, Importer. L'export se fait au même endroit.

? Laquelle de ces zones ne fait PAS partie de l'accueil du tableau de bord ?
- Brouillon rapide
- État de santé du site
+ Éditeur de fichier de thème
= L'éditeur de fichier de thème est dans le menu Apparence.

? Pourquoi les éditeurs de fichiers de thème et d'extension sont-ils « à utiliser avec précaution » ?
- Ils sont payants
+ Ils modifient directement les fichiers du site
- Ils suppriment les commentaires
= Une erreur dans le code peut casser le site.

? Où modifie-t-on son propre mot de passe ?
- Réglages, Général
+ Comptes, Votre profil
- Outils, Outils disponibles
= Votre profil : nom, mot de passe, biographie.

? Que règle-t-on dans Réglages, Médias ?
- Les droits des utilisateurs
+ Les tailles des images téléversées
- La modération des commentaires
= La modération des commentaires se règle dans Réglages, Commentaires.

? Où règle-t-on la catégorie attribuée par défaut aux nouveaux articles ?
- Réglages, Lecture
+ Réglages, Écriture
- Réglages, Général
- Apparence, Thèmes
= Écriture regroupe les réglages de rédaction, dont la catégorie par défaut.

? Un contenu « Mentions légales » doit-il être un article ou une page ?
- Un article, classé dans une catégorie
+ Une page, car c'est un contenu fixe
- Un commentaire épinglé
- Un média
= Les mentions légales ne font pas partie du flux daté du blog.

? Quelle différence entre une catégorie et une étiquette est juste ?
+ Les catégories peuvent être hiérarchisées, pas les étiquettes
- Les étiquettes peuvent être hiérarchisées, pas les catégories
- Une page porte des catégories, un article des étiquettes
- Elles sont identiques, seul le nom change
= Une catégorie peut avoir des sous-catégories ; les étiquettes sont des mots-clés à plat.

? Quel statut publie un article automatiquement à une date future ?
- Brouillon
- Privé
+ Planifié
- En attente de relecture
= On choisit la date ; WordPress publie à l'heure dite.

? Quel avantage donnent des permaliens de type « titre de la publication » ?
- Ils chiffrent la connexion
+ Ils rendent les adresses lisibles et aident le référencement
- Ils accélèrent la base de données
- Ils empêchent les commentaires indésirables
= monsite.com/mon-article se lit et se partage mieux que ?p=123.

? Un rédacteur doit écrire des articles sans pouvoir les publier. Quel rôle lui donner ?
- Administrateur
- Éditeur
+ Contributeur
- Auteur
= Le contributeur écrit ; un éditeur ou un administrateur publie. (Rôles : précision hors diapos.)

? Après un changement de permaliens, les articles affichent « Not Found ». Premier geste ?
+ Réenregistrer Réglages, Permaliens
- Supprimer et recréer la base de données
- Désactiver le thème et en activer un autre
- Changer DB_NAME dans wp-config.php
= WordPress régénère ses règles de réécriture en enregistrant les permaliens.

? Dans quel menu un article se retrouve-t-il s'il n'a aucune catégorie choisie ?
- Dans aucune : il reste invisible
+ Dans la catégorie par défaut
- Dans les étiquettes
- Dans les pages
= WordPress range tout article sans catégorie dans la catégorie par défaut.
```

## Pour viser 18+

```exercice Dans quel menu ?
? Dans quel menu installe-t-on une nouvelle fonction comme un formulaire de contact ?
reponse: Extensions | extension | plugins
= **Extensions** (Plugins).
? Dans quel menu change-t-on le thème du site ?
reponse: Apparence
= **Apparence**, sous-menu Thèmes.
? Dans quel sous-menu de Réglages change-t-on la structure des URL ?
reponse: Permaliens
= **Permaliens**.
```
