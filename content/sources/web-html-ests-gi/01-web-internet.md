---
id: web-internet
titre: Internet et le Web · serveur, navigateur, URL, HTTP
seance: Cours HTML, partie I « Généralités »
importance: 4
---

## Avant de commencer

Il faut savoir ce qu'est un réseau : des machines reliées qui échangent des données.

```exercice Vérifie ton prérequis
? Combien de lettres dans le sigle « WWW » ?
reponse: 3
= World Wide Web.
```

## Comment aborder ce chapitre

> [!astuce] **Pense « la route et les lettres ».** Internet est le réseau de routes ; le Web est un des services qui y circulent (comme le mail ou le FTP). Une page web est une lettre envoyée par un serveur à ton navigateur.

> [!piege] Dire « Internet » et « Web » comme si c'était la même chose. Le Web n'est qu'**un service** d'Internet.

À la fin, tu sais définir les mots du cours et découper une URL.

## Idée 1 · Les définitions du cours

| Terme | Définition courte |
|---|---|
| Internet | réseau informatique mondial de réseaux interconnectés (protocole IP) |
| Web (WWW) | système de pages reliées par des liens hypertextes, consultées avec un navigateur |
| serveur | machine et logiciel qui répondent aux requêtes des clients |
| navigateur | client HTTP qui demande les pages et les affiche (Firefox, Chrome, Safari) |
| page web | document écrit en HTML, identifié par une URL |
| site web | ensemble de pages reliées, sous une même adresse |

```flux Modèle client / serveur
navigateur (client) -> requête HTTP -> serveur web -> réponse : page HTML -> affichage
```

## Idée 2 · URI, URL, URN

L'**URL** (Uniform Resource Locator) dit **où** trouver une ressource ; c'est un type d'**URI** (identifiant). L'URN donne un nom permanent sans dire où.

```grille https://www.ests.um5.ac.ma:443/formations/gi.html?annee=1#programme
#cols: protocole hôte port chemin requête ancre
#rows: partie
*https !www.ests.um5.ac.ma 443 ~/formations/gi.html annee=1 *programme
```

> [!attention] L'adresse ci-dessus sert d'exemple de découpage ; elle n'a pas été vérifiée en ligne.

## Idée 3 · Les protocoles

| Protocole | Usage |
|---|---|
| HTTP | transfert des pages web (port 80) |
| HTTPS | HTTP chiffré (port 443) : cadenas du navigateur |
| FTP | transfert de fichiers (port 21) |
| FTPS / SFTP | transfert de fichiers chiffré |

## Ce qui tombe à l'examen

> [!prof] Aucun sujet d'examen n'a été fourni pour ce module : ce qui suit s'appuie sur les TP de la filière. Attends-toi à quelques définitions (Internet, Web, URL, HTTP) puis surtout à écrire du code HTML à la main : structure d'une page, listes, liens, tableau avec fusions, formulaire. Sur papier, chaque balise mal fermée se voit et coûte des points. Questions de cours probables : définir Internet, le Web, une URL, le protocole HTTP, un serveur et un navigateur.

```etapes
Internet :: le réseau mondial qui relie les machines
Web :: un service d'Internet, fait de pages reliées par des liens
URL :: l'adresse d'une ressource : protocole, nom de domaine, chemin
HTTP :: le protocole qui transporte les pages entre serveur et navigateur
```

> [!astuce] Décompose une URL réelle dans ta réponse, par exemple https://www.exemple.ma/cours/index.html : protocole, domaine, chemin. Un exemple découpé vaut mieux qu'une définition récitée.

> [!attention] Ce qui coûte des points : dire qu'Internet et le Web sont la même chose, et confondre le serveur (il envoie les pages) et le navigateur (il les affiche).

## S'exercer

```exercice Exercices types
? Port par défaut de HTTPS ?
reponse: 443
= HTTP utilise 80.

? Port par défaut de HTTP ?
reponse: 80
= Standard.

? Combien de parties principales dans « protocole://hôte/chemin » ?
reponse: 3
= Protocole, hôte, chemin.
```

## Flashcards

```cartes
Internet :: réseau mondial de réseaux interconnectés.
Web :: service d'Internet : pages HTML reliées par des liens.
Navigateur :: client HTTP qui affiche les pages.
URL :: adresse qui localise une ressource (protocole, hôte, chemin…).
HTTPS :: HTTP chiffré, port 443.
FTP :: protocole de transfert de fichiers.
```

## QCM du chapitre

```qcm
? Le Web est…
- un synonyme d'Internet
+ un service d'Internet
- un navigateur
= Il circule sur Internet, comme le mail.

? Le navigateur est…
+ un client HTTP
- un serveur
- un langage
= Il envoie des requêtes.

? Dans une URL, la partie après `#` désigne…
- le port
+ une ancre dans la page
- le protocole
= Position dans la page.

? HTTPS se distingue de HTTP par…
+ le chiffrement
- la vitesse
- le langage HTML
= S pour Secure.

? FTP sert à…
- afficher des pages
+ transférer des fichiers
- envoyer des mails
= File Transfer Protocol.

? Une page web est écrite en…
+ HTML
- HTTP
- URL
= HTTP la transporte.

? Un site web est…
- une seule page
+ un ensemble de pages reliées
- un serveur physique
= Sous une même adresse.

? L'URL est un cas particulier de…
+ URI
- URN
- HTTP
= Identifiant qui localise.

? Le serveur web…
- affiche la page à l'écran
+ répond aux requêtes et envoie les pages
- tape l'adresse
= Modèle client-serveur.

? Dans `https://site.ma/a/b.html?x=1`, la requête est…
- `/a/b.html`
+ `x=1`
- `site.ma`
= Après le `?`.
```
