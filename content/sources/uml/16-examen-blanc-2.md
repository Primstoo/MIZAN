---
id: examen-blanc-2
titre: Examen blanc n°2 · étude de cas complète, corrigé et barème
seance: Révision finale · décembre 2026
importance: 5
---

Un second examen blanc, sur **un seul énoncé** qui traverse tout le module : cas d'utilisation, classes, objets, séquence et activités. C'est la forme la plus exigeante, parce qu'une erreur dans le diagramme de classes se répercute sur la séquence. Fais-le **en temps réel, 2 heures, sans document, sur papier**, puis corrige-toi avec le barème et la grille de vérification.

## Avant de commencer

Il faut avoir travaillé les chapitres 1 à 7 et leurs parties « Niveau examen ».

```exercice Vérifie ton prérequis
? {examen2} Un étudiant ne peut s'inscrire qu'une seule fois à une même session, et l'inscription porte une note. Classe-association ou classe intermédiaire ?
= <b>Classe-association</b> : le couple étudiant–session n'apparaît qu'une fois. Si l'étudiant pouvait s'inscrire plusieurs fois à la même session, il faudrait une classe intermédiaire. Si tu as hésité, relis le « test du couple » au chapitre Diagramme de classes.
```

## Comment aborder ce chapitre

> [!astuce] Commence par **le diagramme de classes**, même s'il n'est pas la première question : la séquence et les objets en dépendent. Garde-le sous les yeux pendant tout le sujet et vérifie que chaque message de ta séquence correspond à une opération.

> [!piege] Traiter chaque question comme un exercice isolé. Le correcteur vérifie la **cohérence** : une ligne de vie « : Paiement » sans classe Paiement, ou un message ajouterInscrit() absent de la classe Session, coûtent des points à deux endroits.

À la fin, tu sais mener une étude de cas UML de bout en bout, de façon cohérente.

## Idée 1 · Le sujet (2 heures, sans document, 20 points)

**Énoncé.** Le centre de formation Atlas Skills (Béni Mellal) veut informatiser ses inscriptions.

Le centre propose des **formations** (code, intitulé, prix). Chaque formation est organisée en une ou plusieurs **sessions** (numéro, date de début, nombre de places). Une session n'existe pas sans sa formation. Chaque session se déroule dans une **salle** (numéro, capacité) ; une salle accueille plusieurs sessions au fil de l'année. Chaque session est animée par **un formateur** ; un formateur anime de zéro à plusieurs sessions. Un formateur est soit **salarié** (salaire mensuel), soit **vacataire** (taux horaire) ; tout formateur a un nom et un e-mail.

Un **étudiant** (nom, e-mail) s'inscrit à des sessions. Il ne peut s'inscrire qu'**une fois** à une même session. L'inscription porte une **date** et une **note finale**.

Fonctionnement : l'étudiant consulte le catalogue et s'inscrit à une session ; il doit être **authentifié** pour s'inscrire, et l'inscription se termine **toujours** par un paiement en ligne, autorisé par le **système bancaire**. Plus tard, il consulte ses notes et, **s'il a au moins 10**, il peut demander une attestation. Le formateur saisit les notes. Le **responsable** fait tout ce que fait un formateur et, en plus, crée les sessions.

1. **(2 pts)** UML est-il une méthode ? Différence entre «include» et «extend», avec un exemple tiré de l'énoncé.
2. **(4 pts)** Diagramme de cas d'utilisation.
3. **(6 pts)** Diagramme de classes (attributs, une opération pertinente par classe, multiplicités).
4. **(2 pts)** Un diagramme d'objets montre une session s1 reliée à deux formateurs f1 et f2. Est-il conforme ? Justifiez.
5. **(4 pts)** Diagramme de séquence détaillé du cas « S'inscrire à une session » : si la session est complète, on refuse ; sinon on crée l'inscription et on paie.
6. **(2 pts)** Diagramme d'activités de l'inscription, avec couloirs Étudiant, Système, Banque, et en parallèle, après le paiement accepté : envoyer l'e-mail de confirmation et mettre à jour les places.

## Idée 2 · Le barème

| Question | Points | Ce qui rapporte |
|---|---|---|
| 1 | 2 | Langage, pas méthode (0,5) ; include toujours / extend sous condition (0,5) ; sens des flèches (0,5) ; exemples de l'énoncé (0,5) |
| 2 | 4 | Acteurs principaux et secondaire bien placés (1) ; cas corrects (1) ; include et extend justes (1) ; généralisation Responsable → Formateur (1) |
| 3 | 6 | Classes (1) ; composition Formation–Session (1) ; héritage abstrait Formateur (1) ; classe-association Inscription (1) ; multiplicités (1,5) ; opérations (0,5) |
| 4 | 2 | Non conforme (0,5) ; justification par la multiplicité 1 (1) ; correction (0,5) |
| 5 | 4 | Lignes de vie cohérentes avec les classes (1) ; alt avec garde et [else] (1) ; création de l'inscription (1) ; paiement avec la banque, retour (1) |
| 6 | 2 | Décisions avec gardes (0,5) ; bifurcation puis union (1) ; couloirs et finals (0,5) |

## Idée 3 · Le corrigé détaillé

```exercice Corrigé · questions 1 à 3
? {examen2} **Q1.** UML et include / extend.
= UML est un <b>langage de modélisation</b>, pas une méthode : il fixe la notation, pas la démarche.<br>«include» : le cas inclus est exécuté <b>à chaque fois</b> ; flèche du cas de base vers le cas inclus. Exemple : « S'inscrire à une session » «include» « S'authentifier », et «include» « Payer en ligne ».<br>«extend» : le cas est exécuté <b>sous condition</b> ; flèche de l'extension vers le cas de base, avec la condition. Exemple : « Demander une attestation » «extend» « Consulter ses notes », condition [note ≥ 10].
? {examen2} **Q2.** Diagramme de cas d'utilisation.
= Rectangle « Atlas Skills ». Acteurs principaux à gauche : Étudiant, Formateur, Responsable (avec <b>Responsable → Formateur</b>, triangle vers Formateur). Acteur secondaire à droite : Système bancaire.<br>Étudiant : Consulter le catalogue ; S'inscrire à une session ; Consulter ses notes.<br>S'inscrire «include» S'authentifier et «include» Payer en ligne ; Payer en ligne relié au Système bancaire.<br>Demander une attestation «extend» Consulter ses notes [note ≥ 10].<br>Formateur : Saisir les notes. Responsable : Créer une session (et, par héritage, Saisir les notes).
? {examen2} **Q3.** Diagramme de classes.
= <b>Formation</b> (code, intitule, prix ; +creerSession()) ◆—— <b>Session</b> (numero, dateDebut, nbPlaces ; +estComplete() : boolean) : composition, 1 côté Formation, 1..* côté Session.<br><b>Salle</b> (numero, capacite) —— Session : 1 côté Salle, 0..* côté Session (une salle accueille plusieurs sessions, une session a une salle).<br><b><i>Formateur</i></b> abstraite (nom, email ; +calculerPaie()) —— Session : 1 côté Formateur, 0..* côté Session. <b>Salarie</b> (salaireMensuel) et <b>Vacataire</b> (tauxHoraire) héritent de Formateur, {complète, disjoint} ; calculerPaie() redéfinie dans chacune.<br><b>Etudiant</b> (nom, email ; +sInscrire()) —— Session : 0..* des deux côtés, avec la classe-association <b>Inscription</b> (date, noteFinale ; +saisirNote()), car l'étudiant ne s'inscrit qu'une fois à une session donnée.
```

```exercice Corrigé · questions 4 à 6
? {examen2} **Q4.** Conformité du diagramme d'objets.
= <b>Non conforme</b>. Dans le diagramme de classes, la multiplicité côté Formateur de l'association Formateur–Session est <b>1</b> : une session est animée par exactement un formateur. s1 relié à f1 et f2 a deux liens, c'est interdit. Correction : supprimer l'un des deux liens. Remarque : f1 doit être un objet d'une sous-classe concrète (f1 : Salarie), pas de Formateur, qui est abstraite.
? {examen2} **Q5.** Séquence « S'inscrire à une session ».
= Lignes de vie : Étudiant (acteur), : Session, : Inscription (créée), : Système bancaire (acteur secondaire).<br>1. Étudiant → : Session : estComplete() ; retour (pointillé) : complète ou non.<br>alt [complète] : la session renvoie un refus à l'étudiant.<br>[else] : : Session → «create» → : Inscription (la ligne de vie commence plus bas) ; puis : Inscription → : Système bancaire : demanderAutorisation(montant) ; retour : acceptée.<br>Cohérence : estComplete() est une opération de Session, l'Inscription est une classe du diagramme. L'authentification peut être notée par un fragment <b>ref S'authentifier</b> au début.
? {examen2} **Q6.** Activités de l'inscription.
= Couloir Étudiant : nœud initial, Choisir une session. Couloir Système : Vérifier les places ; décision [complète] → Informer l'étudiant → final d'activité ; [else] → Créer l'inscription → Demander le paiement. Couloir Banque : Autoriser le paiement ; décision [refusé] → final d'activité ; [accepté] → <b>bifurcation</b> : Envoyer l'e-mail de confirmation ∥ Mettre à jour les places (couloir Système) → <b>union</b> → final d'activité.<br>Les deux décisions se referment sur des finals, jamais sur l'union : pas de blocage.
```

## Ce qui tombe à l'examen

> [!prof] Aucune annale n'est disponible pour ce module. Ce sujet suit les types d'exercices des TD et TP (un énoncé, plusieurs diagrammes). Les points se jouent sur le diagramme de classes et sur la cohérence entre diagrammes.

> [!retenir] Grille de vérification finale, en 5 minutes : chaque message reçu est une opération de la classe réceptrice ; chaque ligne de vie est une classe ou un acteur ; chaque objet respecte les multiplicités ; chaque décision se referme par une fusion ou un final, chaque bifurcation par une union ; chaque include va du cas de base vers l'inclus, chaque extend de l'extension vers la base.

## S'exercer

```exercice Variantes pour t'entraîner
? {examen2} L'énoncé change : un étudiant peut repasser la même session plusieurs fois (rattrapage), avec une note à chaque passage. Que modifies-tu dans le diagramme de classes ?
= La classe-association ne convient plus (le couple étudiant–session se répète). <b>Inscription</b> devient une classe normale, reliée à Etudiant (1 côté Etudiant, 0..* côté Inscription) et à Session (1 côté Session, 0..* côté Inscription).
? {examen2} Le responsable veut voir combien d'inscrits compte chaque session, sans le stocker. Comment le noter ?
= Un attribut <b>dérivé</b> dans Session : /nbInscrits : int, calculé à partir des inscriptions.
? {examen2} Dans la question 5, on ajoute : « si l'étudiant est boursier, on applique une remise ». Quel fragment, et où ?
= Un fragment <b>opt [étudiant boursier]</b> avant la demande de paiement, contenant le calcul de la remise (opération de Session ou d'Inscription, à ajouter au diagramme de classes).
? {examen2} Quelle multiplicité écris-tu côté Formateur sur l'association Formateur–Session ?
reponse: 1
indice: Relis : « Chaque session est animée par un formateur ».
= <b>1</b> : une session a exactement un formateur. Côté Session, <b>0..*</b> : un formateur anime de zéro à plusieurs sessions.
? {examen2} Dans la séquence détaillée de la question 5, combien de lignes de vie dessines-tu (acteurs compris) ?
reponse: 4
= <b>4</b> : Étudiant, : Session, : Inscription (créée en cours de route) et : Système bancaire.
```

## Flashcards

```cartes
{examen2} Étude de cas UML : par quel diagramme commencer ? :: Le diagramme de classes : la séquence et les objets en dépendent.
{examen2} Inscription unique par couple étudiant–session :: Classe-association.
{examen2} Inscription répétable (rattrapages) :: Classe intermédiaire reliée aux deux classes.
{examen2} « Toujours » / « s'il… » dans un énoncé de cas :: include / extend.
{examen2} Formateur « soit salarié, soit vacataire » :: Classe abstraite Formateur, héritage {complète, disjoint}.
```

## QCM du chapitre

```qcm
? {examen2} Dans l'énoncé, quelle relation lie Formation et Session ?
- Une agrégation
+ Une composition
- Un héritage
- Une dépendance
= « Une session n'existe pas sans sa formation » : composition, losange plein côté Formation.
? {examen2} Quelle multiplicité écrire côté Formateur sur l'association Formateur–Session ?
+ 1
- 0..*
- 1..*
- 0..1
= Chaque session est animée par exactement un formateur.
? {examen2} « Payer en ligne » est exécuté à chaque inscription. Quelle relation ?
- S'inscrire «extend» Payer
+ S'inscrire «include» Payer
- Payer hérite de S'inscrire
- Une association simple
= Toujours exécuté : include, du cas de base vers l'inclus.
? {examen2} Pourquoi Formateur est-il abstraite ?
- Parce qu'il possède un nom et un e-mail
+ Un formateur est soit salarié, soit vacataire
- Parce qu'il anime plusieurs sessions
- Parce qu'il n'a aucune opération propre
= Aucun formateur n'est « seulement » formateur.
? {examen2} Le Système bancaire, dans le diagramme de cas d'utilisation, est…
- l'acteur principal
+ un acteur secondaire
- un cas d'utilisation
- une classe du système
= Il est extérieur et sollicité pendant le paiement.
? {examen2} Dans la séquence, qui reçoit estComplete() ?
+ : Session
- : Inscription
- : Système bancaire
- L'étudiant
= L'opération appartient à Session, qui connaît son nombre de places.
? {examen2} Après le paiement accepté, l'e-mail et la mise à jour des places se font en parallèle. Que dessiner ?
- Une décision puis une fusion
+ Une bifurcation puis une union
- Deux finals de flot sans union
- Une décision puis une union
= Ce qu'une bifurcation ouvre, une union le referme.
? {examen2} Un rattrapage est désormais possible. Inscription devient…
- une classe-association, comme avant
+ une classe reliée à Etudiant et à Session
- un simple attribut de la classe Session
- une interface réalisée par Etudiant
= Le couple étudiant–session se répète.
```

## Pour viser 18+

> [!astuce] Une copie à 18+ montre le **polymorphisme** là où l'énoncé l'appelle : calculerPaie() est abstraite dans Formateur et redéfinie dans Salarie (salaire mensuel) et Vacataire (taux horaire × heures). Une ligne sur le diagramme, et le correcteur voit que tu as compris pourquoi l'héritage est là.

```exercice Pour viser 18+
? {examen2} Le vacataire est payé selon ses heures. Où placer le nombre d'heures, sachant qu'il dépend de chaque session animée ?
= Le nombre d'heures dépend du couple vacataire–session : c'est un attribut de lien. On ajoute une classe-association sur l'association Formateur–Session, par exemple <b>Animation</b> (nbHeures), ou bien un attribut <b>dureeHeures</b> dans Session si la durée est la même quel que soit le formateur. La seconde option est plus simple et suffit si l'énoncé ne dit pas que la durée varie selon le formateur : justifie ton choix par l'énoncé.
```
