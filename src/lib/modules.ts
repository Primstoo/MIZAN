// Catalogue des modules disponibles.
// - Modules produits depuis des sources Markdown : node scripts/construire-module.mjs <slug> (voir docs/PRODUIRE-UN-MODULE.md).
// - MANUELS : modules HTML écrits à la main (aucun aujourd'hui ; tous sont produits par le générateur).
// cles : clés localStorage du module à synchroniser ; « * » final = préfixe.
import SOURCES from "./modules-sources.json";

export type Module = {
  slug: string;
  titre: string;
  prof: string;
  semestre: string;
  fichier: string;
  resume: string;
  chapitres?: number; // nombre réel de chapitres (module.json)
  cles: string[];
  annexes?: string[];
  etablissement: string; // établissement dont le module suit le cours (sert à filtrer l'inscription guidée) ; « Cours généraliste » = proposé partout
};

// Établissements proposés à l'inscription (l'élève peut aussi en taper un autre).
export const ETABLISSEMENTS = [
  "FSABM · Béni Mellal", "FST · Béni Mellal", "ENSA · Béni Mellal", "ENCG · Béni Mellal",
  "FS · Rabat", "FSJES · Rabat", "FS Ben M'Sik · Casablanca", "FS Aïn Chock · Casablanca", "FST · Mohammedia",
  "FSSM · Marrakech", "FST · Marrakech", "FSDM · Fès", "FST · Fès", "FS · Meknès", "FS · Agadir", "FS · Kénitra",
  "FS · Tétouan", "FST · Tanger", "ENSA · Al Hoceima", "FS · Oujda", "FS · El Jadida", "FST · Settat",
];

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
// FSABM s'appelait FPBM (Faculté polydisciplinaire de Béni Mellal) : les deux noms comptent.
const ALIAS: Record<string, string[]> = {
  FSABM: ["fsabm", "fpbm", "polydisciplinaire de beni mellal", "polydisciplinaire beni mellal"],
  "FST Béni Mellal": ["fst · beni mellal", "fst beni mellal", "fst de beni mellal", "fstbm", "sciences et techniques de beni mellal", "sciences et techniques beni mellal"],
  "EST Salé": ["est sale", "est · sale", "est de sale", "technologie sale", "technologie de sale"],
  "ENSA Al Hoceima": ["ensa al hoceima", "ensa · al hoceima", "ensa d'al hoceima", "ensa al-hoceima", "ensah"],
};
// Cours généralistes (non liés à un prof) : proposés quel que soit l'établissement.
export const GENERALISTE = "Cours généraliste";
export const memeEtablissement = (saisi: string | null | undefined, code: string) =>
  code === GENERALISTE || (!!saisi && (ALIAS[code] ?? [code.toLowerCase()]).some((a) => norm(saisi).includes(a)));
export const modulesPour = (etab: string | null | undefined) => MODULES.filter((m) => memeEtablissement(etab, m.etablissement));

const MANUELS: Module[] = [];

// Modules produits par scripts/construire-module.mjs (sources dans content/sources).
// Établissement par défaut : FSABM (champ « etablissement » de module.json pour un autre).
export const MODULES: Module[] = [...MANUELS, ...(SOURCES as Omit<Module, "etablissement">[]).map((m) => ({ etablissement: "FSABM", ...m }) as Module)];
export const MODULES_SOURCES = new Set((SOURCES as { slug: string }[]).map((m) => m.slug));

export const getModule = (slug: string) => MODULES.find((m) => m.slug === slug);
