import type { MascotteId } from "@/components/Mascotte";

// Étapes de la visite guidée et du tour « Quoi de neuf ».
// cible : sélecteurs essayés dans l'ordre (le premier trouvé est mis en évidence ; aucun = bulle seule).
// libre : l'élément montré reste utilisable (ex. « Activer les rappels ») et on avance avec « Suivant ».
//         Sinon, la visite n'avance que si l'élève appuie sur l'élément montré.
export type Etape = { cible?: string[]; libre?: boolean; textes: Record<MascotteId, string> };

// Visite complète, une seule fois après l'inscription (relançable depuis Moi).
export const VISITE: Etape[] = [
  {
    textes: {
      toumai: "Salut {p}. Moi c'est Toumaï, 7 millions d'années. Des examens, j'en ai vu passer. Je te montre l'appli en une minute.",
      fenna: "Hé {p} ! Moi c'est Fenna. J'ai de grandes oreilles et peu de patience : visite express, une minute.",
      kouri: "Bonjour {p}. Moi c'est Kouri. Je ne cours pas, mais j'arrive toujours. Je te montre le chemin, pas à pas.",
    },
  },
  {
    cible: [".tl-seance .tl-btn"],
    textes: {
      toumai: "Ce gros bouton, c'est ta séance du jour. Tu appuies, tu révises. Après ton premier quiz, je t'affiche ta note prévue.",
      fenna: "Ce bouton lance ta séance du jour. Un appui et c'est parti. Après un quiz, je te dis quelle note tu aurais demain.",
      kouri: "Ce bouton, c'est ta séance du jour. Un pas par jour. Après ton premier quiz, tu vois ta note prévue.",
    },
  },
  {
    cible: ['.nav a[href="/app/modules"]'],
    textes: {
      toumai: "Ici, les cours de ton établissement d'abord. Le bouton « Tout le catalogue » montre ceux des autres facs. Tu avances chapitre par chapitre.",
      fenna: "Là, les cours de ta fac en premier. Tu veux fouiller ailleurs ? « Tout le catalogue ». Puis chapitre par chapitre.",
      kouri: "Ici, les cours de ton établissement. « Tout le catalogue » pour voir le reste. Tu en choisis un et tu le fais sans sauter de chapitre.",
    },
  },
  {
    textes: {
      toumai: "Dans un cours, « Poser une question » appelle le tuteur. Il connaît le cours, et il écrit les formules proprement.",
      fenna: "Dans un cours, « Poser une question » appelle le tuteur. Un calcul pas clair ? Tu demandes, il te répond formules à l'appui.",
      kouri: "Dans un cours, « Poser une question » appelle le tuteur. Tu bloques ? Tu demandes. On ne reste pas planté.",
    },
  },
  {
    cible: [".rappel-bandeau"],
    libre: true,
    textes: {
      toumai: "Active les rappels : je te préviens le soir avant les examens de ta fac. Moi, j'oublie rien. Toi, peut-être.",
      fenna: "Active les rappels ! Je te préviens avant les examens de ta fac, comme ça pas de surprise.",
      kouri: "Active les rappels. Je te préviens avant les examens de ta fac. Qui connaît la date n'est jamais surpris.",
    },
  },
  {
    cible: ['.nav a[href="/app/moi"]'],
    textes: {
      toumai: "Ici, ton compte : tes examens, les infos de ta fac, ton offre. Et si le cours de ton prof manque, tu le déposes là.",
      fenna: "Ton coin à toi : examens, infos de la fac, ton offre. Le cours de ton prof manque ? Tu le déposes ici.",
      kouri: "Ici, ton compte : examens, infos de la fac, offre. Si le cours de ton prof manque, tu le déposes là.",
    },
  },
  {
    cible: [".installer"],
    libre: true,
    textes: {
      toumai: "Dernier conseil : installe l'appli sur ton téléphone, c'est plus rapide. Si tu m'oublies : Moi, puis « Revoir le tutoriel ».",
      fenna: "Dernier truc : installe l'appli, elle s'ouvre en un clic. Pour me revoir : Moi, puis « Revoir le tutoriel ». File réviser !",
      kouri: "C'est bon, tu connais le terrain. Installe l'appli pour l'avoir sous la main. Pour revoir la visite : Moi, puis « Revoir le tutoriel ».",
    },
  },
];

// Tour « Quoi de neuf » : montré une fois aux élèves qui ont déjà vu la visite.
// Pour une prochaine mise à jour : remplacer ces étapes et augmenter VERSION_NOUVEAUTES de 1.
export const VERSION_NOUVEAUTES = 1;
export const NOUVEAUTES: Etape[] = [
  {
    cible: ['main a.tl-pastille[href="/app/infos"]', '.nav a[href="/app/moi"]'],
    textes: {
      toumai: "Re-bonjour {p}. Du neuf : les infos de ta fac. Les annonces de ta promo arrivent ici et dans Moi, « Infos de la fac ».",
      fenna: "Coucou {p}, il y a du neuf ! Les annonces de ta promo arrivent maintenant ici, et dans Moi, « Infos de la fac ».",
      kouri: "Bonjour {p}. Une nouveauté : les infos de ta fac. Les annonces de ta promo sont ici et dans Moi, « Infos de la fac ».",
    },
  },
  {
    cible: [".rappel-bandeau"],
    libre: true,
    textes: {
      toumai: "Les rappels connaissent maintenant les dates d'examen de ta fac. Active-les et je te préviens le soir.",
      fenna: "Les rappels ont les vraies dates d'examen de ta fac ! Active-les, je te préviens le soir.",
      kouri: "Les rappels suivent les dates d'examen de ta fac. Active-les : je te préviens la veille.",
    },
  },
  {
    cible: ['.nav a[href="/app/modules"]'],
    textes: {
      toumai: "Les cours de ton établissement s'affichent d'abord. Et il en arrive : EST Salé, FST Béni Mellal, des TD et annales corrigés.",
      fenna: "Plein de nouveaux cours : EST Salé, FST Béni Mellal, des TD et annales corrigés. Ceux de ta fac en premier !",
      kouri: "Ici, ceux de ton établissement d'abord. Nouveaux venus : EST Salé, FST Béni Mellal, et des TD corrigés.",
    },
  },
  {
    textes: {
      toumai: "Dernière chose : les QCM sont mélangés, plus moyen de deviner. Les annales corrigées et examens blancs sont dans Moi, « Mon offre ».",
      fenna: "Et les QCM sont mélangés maintenant, fini de retenir « c'est la B » ! Annales corrigées et examens blancs : Moi, « Mon offre ».",
      kouri: "Les QCM sont mélangés : on apprend, on ne devine pas. Annales corrigées et examens blancs : Moi, puis « Mon offre ».",
    },
  },
];
