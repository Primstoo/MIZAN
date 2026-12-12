---
id: proprietaire-libre
titre: CMS propriétaire ou CMS libre
seance: Introduction · Quel CMS choisir ?
importance: 5
---

## Avant de commencer

Tu dois savoir ce qu'est le **code source** d'un logiciel : le texte écrit par les développeurs, que l'on peut lire et modifier si on y a accès.

```exercice Vérifie ton prérequis
? Tu utilises un logiciel dont tu ne peux ni lire ni modifier le code. Peux-tu corriger toi-même un défaut de ce logiciel ?
= Non. Sans accès au code source, tu dépends de l'entreprise qui le développe. C'est exactement la différence entre un CMS propriétaire et un CMS libre.
```

## Comment aborder ce chapitre

> [!astuce] **Pose toujours la même question : qui a la main sur le code ?** Si c'est une entreprise, c'est propriétaire. Si c'est tout le monde, c'est libre. Licence, coût, support, personnalisation : toutes les lignes du tableau se déduisent de cette réponse.

> [!piege] « Libre » ne veut pas dire « zéro dépense ». Le logiciel est gratuit, mais l'hébergement, le développement sur mesure et le support technique peuvent coûter.

À la fin, tu sais remplir le tableau comparatif du prof de mémoire et classer un CMS dans la bonne famille.

## Idée 1 · Deux familles, une seule différence de départ

```html
<svg viewBox="0 0 360 130" style="width:100%;max-width:460px;display:block;margin:10px auto" role="img" aria-label="Deux familles de CMS : propriétaire avec code fermé, libre avec code ouvert">
<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="currentColor">
<rect x="10" y="10" width="160" height="110" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="90" y="32" font-weight="700">Propriétaire</text><text x="90" y="54">code fermé</text><text x="90" y="72">licence à acheter</text><text x="90" y="90">support du vendeur</text><text x="90" y="108" font-size="10">Shopify, Wix, Sitecore</text>
<rect x="190" y="10" width="160" height="110" rx="8" fill="none" stroke="#D9824F" stroke-width="3"/>
<text x="270" y="32" font-weight="700" fill="#D9824F">Libre (open source)</text><text x="270" y="54">code ouvert</text><text x="270" y="72">utilisation libre</text><text x="270" y="90">communauté active</text><text x="270" y="108" font-size="10">WordPress, PrestaShop</text>
</g>
</svg>
```

**CMS propriétaire.** Son code source est la propriété d'une entreprise ou d'un individu et **n'est pas disponible publiquement**. L'utilisation, la modification et la distribution sont restreintes par des licences. Il faut souvent acheter une licence ou un abonnement.

**CMS libre (open source).** Son code source est **disponible publiquement**. Les utilisateurs ont le droit de l'étudier, de le modifier et de le distribuer, selon la licence open source. Ses trois caractéristiques :

- **accès au code source** : on modifie et on adapte à ses besoins ;
- **licences open source** : liberté d'utilisation, de modification, de distribution ;
- **communauté active** : elle développe et assure le support.

> [!attention] Une diapo écrit « C'est un **SMS** dont le code source… ». C'est une faute de frappe : il faut lire **CMS**.

## Idée 2 · Le tableau comparatif, ligne par ligne

| Critère | Propriétaire (payant) | Libre (open source) |
|---|---|---|
| **Licence et coûts** | Généralement payant. Licence obligatoire. Frais en plus pour mises à jour, support, personnalisations. | Généralement gratuit. Licence qui autorise utilisation, modification, distribution. Coûts possibles : hébergement, développement sur mesure, support par des tiers. |
| **Propriété du code** | Code non accessible. Il appartient à l'entreprise. Pas de permission de le modifier. | Code ouvert à tous. On peut le modifier. Une communauté de développeurs le fait évoluer. |
| **Support et maintenance** | Support technique dédié. Mises à jour et correctifs fournis par le vendeur : fiabilité et sécurité. | Support souvent par la communauté, ou par des entreprises spécialisées payantes. Mises à jour par la communauté ou les développeurs principaux. |
| **Personnalisation** | Généralement limitée, avec parfois des frais. | Flexibilité et agilité, sans restriction. Vaste gamme de plugins et d'extensions. |

```etapes Reconstruire le tableau à partir d'une seule question
Qui possède le code ? :: Propriétaire : une entreprise. Libre : tout le monde y a accès.
Donc, qui paie quoi ? :: Propriétaire : on paie la licence, puis les extras. Libre : logiciel gratuit, on paie seulement ce qui tourne autour (hébergement, sur-mesure).
Donc, qui répare ? :: Propriétaire : le vendeur, avec un support dédié. Libre : la communauté, ou un prestataire payant.
Donc, peut-on adapter ? :: Propriétaire : peu, et parfois avec des frais. Libre : oui, librement, avec beaucoup de plugins.
```

## Idée 3 · Savoir classer les exemples

| Propriétaires | Libres |
|---|---|
| Adobe Experience Manager | **WordPress** |
| Sitecore | **PrestaShop** |
| Shopify | Joomla |
| HubSpot CMS | Drupal |
| Squarespace | Magento |
| Wix | TYPO3 |
| Kentico | Concrete5 |

Qui choisit quoi, d'après le cours :

- les **propriétaires** sont souvent choisis par des entreprises qui veulent des solutions robustes et intégrées, avec support technique et fonctionnalités avancées ;
- les **libres** sont largement utilisés dans le monde entier pour tous types de projets, grâce à leur flexibilité, leur communauté et leurs extensions.

> [!attention] La diapo écrit « Kentic » : le vrai nom du CMS est **Kentico**.

> [!astuce] Pour retenir les propriétaires : ce sont ceux que tu vois en **publicité** (Wix, Shopify, Squarespace). Une entreprise paie la pub parce qu'elle vend le produit.

## Idée 4 · Avantages et inconvénients de chaque camp

| | Propriétaire | Libre |
|---|---|---|
| **Avantage** | **Contrôle total du code** par le créateur. Si tu ne veux pas que le code soit altéré ou piraté, c'est l'alternative à choisir. | La modification du code et sa qualité sont **transparentes** : prévisibilité et sécurité pour les utilisateurs. La communauté peut toujours évaluer et améliorer le code. |
| **Inconvénient** | On **ne peut pas connaître la qualité** d'un code fermé. Plus fermé au développement, il dépend uniquement de son propriétaire. | **Manque de contrôle** du code d'origine. Des copies peuvent être faites, séparées du référentiel d'origine. |

> [!retenir] Le même fait a deux faces. Code fermé : contrôle total, mais qualité invisible. Code ouvert : transparence, mais moins de contrôle sur ce que les autres en font.

Pour la formation, le prof tranche : on **opte pour un CMS libre**, et le plus intéressant est **WordPress**.

## Niveau examen · la licence, les coûts cachés et le choix argumenté

**1. Ce que « libre » veut dire exactement.** Un logiciel libre garantit quatre libertés : l'**utiliser** pour tout usage, **étudier** son code, le **modifier**, et **redistribuer** des copies, modifiées ou non. WordPress est distribué sous licence **GPL** : tu peux l'installer sur autant de sites que tu veux sans rien payer à personne.

> [!piege] Libre ne veut pas dire sans coût. Un site WordPress paie quand même son **hébergement**, son **nom de domaine**, souvent un **thème ou des extensions premium**, et surtout le **temps de maintenance** (mises à jour, sauvegardes, sécurité). Sur la copie, écris : « gratuit à l'acquisition, pas forcément gratuit à l'usage ».

**2. Ce que « propriétaire » implique.** L'éditeur garde le code fermé et vend une licence ou un abonnement. En échange, il fournit en général l'assistance, les mises à jour et l'hébergement (pour les services en ligne comme Wix ou Shopify). Le risque principal est la **dépendance à l'éditeur** : s'il augmente ses prix ou ferme, il est difficile de partir avec son site.

| Coût sur 3 ans | CMS libre auto-hébergé | CMS propriétaire en ligne |
|---|---|---|
| Logiciel | 0 | inclus dans l'abonnement |
| Hébergement et domaine | à payer | souvent inclus (domaine parfois en plus) |
| Thèmes et extensions | gratuits ou payants | marché de l'éditeur, souvent payant |
| Maintenance et sécurité | à ta charge (ou à un prestataire) | assurée par l'éditeur |
| Sortir du système | facile : on exporte la base et les fichiers | difficile : export limité |

**3. Rédiger une comparaison qui rapporte tous les points.** Le correcteur attend un **critère par ligne**, avec les deux camps en face, puis une **conclusion** qui dépend du besoin. Exemple de conclusion : « Pour une petite association sans budget mais avec un bénévole technique, un CMS libre comme WordPress. Pour un commerçant seul qui veut une boutique sans gérer de serveur, une solution propriétaire hébergée. » Sans conclusion, la comparaison reste incomplète.

> [!astuce] Retiens le couple **liberté / responsabilité** : le libre donne la liberté (code, hébergeur, extensions) et la responsabilité (sécurité, mises à jour) ; le propriétaire enlève les deux.

## Ce qui tombe à l'examen

> [!prof] Le tableau comparatif propriétaire / libre est le cœur du chapitre : il peut tomber en entier (« Comparez… ») ou en classement d'exemples.

**Méthode pour « Comparez » :** un tableau à trois colonnes (critère, propriétaire, libre) et au moins quatre lignes : licence et coûts, code source, support, personnalisation. Un tableau se corrige plus vite qu'un paragraphe, et le correcteur voit tout de suite les lignes justes.

> [!astuce] Pour classer un CMS inconnu, cherche s'il faut créer un compte chez une entreprise pour s'en servir (Wix, Shopify, Squarespace : propriétaires) ou si on peut télécharger le code et l'installer chez soi (WordPress, Joomla, Drupal, PrestaShop : libres).

> [!piege] Confondre « libre » et « gratuit pour toujours » : l'hébergement, le développement sur mesure et le support restent à payer.

## S'exercer

```exercice Classer et justifier
? Classe ces CMS en deux familles : Drupal, Wix, Shopify, Joomla, Magento, Squarespace.
= **Libres** : Drupal, Joomla, Magento. **Propriétaires** : Wix, Shopify, Squarespace.

? Une PME dit : « Nous prenons un CMS libre, donc notre site ne coûtera rien. » Corrige cette phrase.
indice: Que reste-t-il à payer quand le logiciel est gratuit ?
= Le logiciel est gratuit, mais il peut y avoir des coûts d'hébergement, de développement personnalisé et de support technique (fourni par des tiers).

? Donne un avantage et un inconvénient du CMS propriétaire.
= Avantage : contrôle total du code source par le créateur (code protégé contre l'altération). Inconvénient : on ne peut pas connaître la qualité d'un code fermé, et le CMS dépend uniquement de son propriétaire.
```

## Flashcards

```cartes
CMS propriétaire : définition :: CMS dont le code source appartient à une entreprise ou un individu et n'est pas disponible publiquement. Licence ou abonnement souvent nécessaire.
CMS libre : définition :: CMS dont le code source est disponible publiquement : on peut l'étudier, le modifier et le distribuer selon sa licence open source.
3 caractéristiques d'un CMS libre :: Accès au code source, licences open source, communauté active.
Cite 4 CMS propriétaires :: Shopify, Wix, Squarespace, Sitecore (aussi : Adobe Experience Manager, HubSpot CMS, Kentico).
Cite 4 CMS libres :: WordPress, PrestaShop, Joomla, Drupal (aussi : Magento, TYPO3, Concrete5).
Coûts possibles d'un CMS libre :: Hébergement, développement personnalisé, support technique fourni par des tiers.
Qui assure le support d'un CMS propriétaire ? :: Le vendeur, avec un support technique dédié, des mises à jour et des correctifs.
Avantage principal du CMS propriétaire :: Contrôle total du code source par le créateur.
Inconvénient du CMS libre :: Manque de contrôle du code d'origine : des copies séparées du référentiel d'origine peuvent être faites.
```

## QCM du chapitre

```qcm
? Qu'est-ce qui définit un CMS propriétaire ?
- Il est plus rapide qu'un CMS libre dans tous les cas
+ Son code appartient à une entreprise et n'est pas public
- Il ne s'installe que sur des serveurs Windows
= La propriété du code est le point de départ de toutes les autres différences.

? Lequel de ces CMS est libre (open source) ?
- Shopify
- Wix
+ Drupal
= Shopify et Wix sont propriétaires. Drupal, comme WordPress et Joomla, est libre.

? Lequel de ces CMS est propriétaire ?
- PrestaShop
+ Squarespace
- Magento
= PrestaShop et Magento sont classés libres dans le cours.

? Un CMS libre peut quand même entraîner des coûts. Lesquels, selon le cours ?
- L'achat d'une licence d'utilisation chaque année
+ L'hébergement, le développement sur mesure et le support
- Une redevance payée pour chaque visiteur du site
= Le logiciel est gratuit ; ce qui gravite autour ne l'est pas forcément.

? Qui fournit les mises à jour d'un CMS propriétaire ?
+ Le vendeur
- La communauté des utilisateurs
- L'hébergeur du site
= Le vendeur fournit mises à jour et correctifs, ce qui garantit une certaine fiabilité.

? Sur la personnalisation, le cours dit que le CMS propriétaire est :
- personnalisable sans limite, gratuitement
+ limité, avec parfois des frais en plus
- impossible à personnaliser, même en payant
= « Généralement limitée » : pas impossible, mais encadrée et parfois payante.

? Laquelle de ces caractéristiques n'appartient PAS au CMS libre ?
- Un accès libre au code source
- Une communauté active de contributeurs
+ Une licence d'utilisation à acheter
= L'achat d'une licence est la marque du CMS propriétaire.

? Quel est l'inconvénient d'un code source fermé, d'après le cours ?
- Il est plus souvent piraté que le code libre
+ On ne peut pas juger la qualité du code
- Il empêche le référencement du site sur Google
= Personne d'extérieur ne peut l'évaluer : il faut faire confiance au propriétaire.

? Quel avantage le cours attribue-t-il au CMS libre ?
- Un support technique dédié fourni par le vendeur
+ La transparence des modifications et de la qualité du code
- Un contrôle total du code par un seul créateur
= La communauté peut toujours évaluer et améliorer le code source.

? Pour la formation, quel choix fait le prof ?
- Un CMS propriétaire, pour le support
+ Un CMS libre, et plus précisément WordPress
- Aucun CMS : tout est codé à la main
= « Opter pour un CMS libre », et « le CMS libre le plus intéressant : WordPress ».

? Laquelle de ces libertés fait partie de la définition du logiciel libre ?
+ Étudier et modifier le code
- Obtenir une assistance gratuite
- Être hébergé gratuitement
- Recevoir des mises à jour automatiques
= Les quatre libertés : utiliser, étudier, modifier, redistribuer.

? Sous quelle licence WordPress est-il distribué ?
- Une licence commerciale par site
+ La GPL
- Une licence d'essai de 30 jours
- Une licence réservée aux associations
= La GPL est une licence libre : usage illimité, code ouvert.

? Quel coût un site WordPress auto-hébergé paie-t-il quand même ?
- La licence de WordPress
+ L'hébergement et le nom de domaine
- Une redevance à Automattic par visiteur
- L'accès au tableau de bord
= Le logiciel est gratuit, pas le serveur ni le domaine.

? Quel est le principal risque d'un CMS propriétaire ?
- Le code est trop facile à modifier
+ La dépendance à l'éditeur
- L'absence totale de thèmes
- L'obligation de coder en PHP
= On ne contrôle ni le code, ni les prix, ni la possibilité de partir facilement.

? Avec un CMS libre auto-hébergé, qui assure les mises à jour de sécurité ?
- L'éditeur, automatiquement et sans action
+ Le propriétaire du site ou son prestataire
- Le fournisseur du nom de domaine
- Le navigateur du visiteur
= Liberté signifie aussi responsabilité : la maintenance revient au propriétaire du site.

? Dans une comparaison libre / propriétaire, que manque-t-il le plus souvent aux copies ?
+ Une conclusion adaptée au besoin
- La date de création de WordPress
- Le nom des créateurs
- Le prix exact des licences
= Le correcteur attend qu'on choisisse selon le cas, pas seulement une liste.

? Une commerçante veut une boutique en ligne sans jamais gérer de serveur. Quel choix argumenter ?
- Un CMS libre installé sur son ordinateur
+ Une solution propriétaire hébergée
- Un site statique écrit en HTML
- XAMPP en production
= L'hébergement et la maintenance sont inclus : c'est ce qu'elle cherche.

? Pourquoi quitter un CMS libre auto-hébergé est-il plus simple ?
- Parce qu'il n'a pas de base de données
+ Parce qu'on dispose de la base et des fichiers
- Parce que l'éditeur rembourse la licence
- Parce que les thèmes sont interdits
= On peut tout copier et réinstaller chez un autre hébergeur.
```

## Pour viser 18+

```exercice Classer en un mot
? Wix est-il un CMS propriétaire ou libre ?
reponse: proprietaire | propriétaire
= **Propriétaire** : son code appartient à l'entreprise Wix, on l'utilise sur sa plateforme.
? Drupal est-il un CMS propriétaire ou libre ?
reponse: libre | open source
= **Libre** (open source) : le code est public et une communauté le développe.
? Quel type de CMS impose l'achat d'une licence d'utilisation ?
reponse: proprietaire | propriétaire | CMS propriétaire
= Le CMS **propriétaire**. Un CMS libre a une licence open source qui autorise l'utilisation, la modification et la distribution.
```
