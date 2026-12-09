// Clés et fournisseurs d'IA du tuteur : plusieurs clés par fournisseur, rotation, mise à l'écart des clés saturées.
//
// Variables d'environnement (toutes facultatives sauf au moins un fournisseur) :
//   GEMINI_API_KEYS, GROQ_API_KEYS, OPENROUTER_API_KEYS, AI_GATEWAY_API_KEYS, CEREBRAS_API_KEYS, MISTRAL_API_KEYS
//   = plusieurs clés séparées par des virgules. L'ancienne variable au singulier (GEMINI_API_KEY…) reste lue.
//   <FOURNISSEUR>_MODEL = liste de modèles séparés par des virgules (sinon les valeurs par défaut ci-dessous).
//   AI_GATEWAY_OIDC=1 = Vercel AI Gateway sans clé, avec le jeton OIDC que Vercel donne à chaque requête.
//   TUTEUR_FOURNISSEURS = ordre de préférence (défaut : gemini,groq,openrouter,gateway,cerebras,mistral).
// Un fournisseur sans clé est simplement ignoré.

export type IdFournisseur = "gemini" | "groq" | "openrouter" | "gateway" | "cerebras" | "mistral";

export type Fournisseur = {
  id: IdFournisseur;
  url: string;          // point d'appel (Gemini : base, le modèle est ajouté dans l'URL)
  modeles: string[];
  cles: string[];
  vision: boolean;      // le fournisseur reçoit la photo de l'élève
};

type Def = { url: string; modeles: string[]; vision: boolean; env: string };

// Les modèles gratuits sont souvent retirés : chaque liste se règle par variable d'environnement.
export const DEFS: Record<IdFournisseur, Def> = {
  gemini: { env: "GEMINI", vision: true, url: "https://generativelanguage.googleapis.com/v1beta/models",
    modeles: ["gemini-3.1-flash-lite", "gemini-flash-latest"] },
  groq: { env: "GROQ", vision: false, url: "https://api.groq.com/openai/v1/chat/completions",
    modeles: ["openai/gpt-oss-120b", "openai/gpt-oss-20b"] },
  // Modèles « :free » d'OpenRouter : 50 requêtes/jour par compte (1 000 après un achat de 10 $ de crédits).
  openrouter: { env: "OPENROUTER", vision: true, url: "https://openrouter.ai/api/v1/chat/completions",
    modeles: ["google/gemma-4-31b-it:free", "nvidia/nemotron-3-ultra-550b-a55b:free"] },
  // Vercel AI Gateway : 5 $ de crédit offert chaque mois à l'équipe Vercel, puis payant. Gardé en fin de liste.
  gateway: { env: "AI_GATEWAY", vision: true, url: "https://ai-gateway.vercel.sh/v1/chat/completions",
    modeles: ["google/gemini-2.5-flash-lite", "openai/gpt-oss-120b"] },
  cerebras: { env: "CEREBRAS", vision: false, url: "https://api.cerebras.ai/v1/chat/completions",
    modeles: ["gpt-oss-120b"] },
  mistral: { env: "MISTRAL", vision: true, url: "https://api.mistral.ai/v1/chat/completions",
    modeles: ["mistral-small-latest"] },
};

const ORDRE_DEFAUT: IdFournisseur[] = ["gemini", "groq", "openrouter", "gateway", "cerebras", "mistral"];

export const liste = (v: string | undefined): string[] =>
  (v ?? "").split(/[,\s]+/).map((x) => x.trim()).filter(Boolean);

/** Clés d'un fournisseur : variable au pluriel puis au singulier, sans doublon. */
export function clesDe(env: Record<string, string | undefined>, prefixe: string): string[] {
  return [...new Set([...liste(env[`${prefixe}_API_KEYS`]), ...liste(env[`${prefixe}_API_KEY`])])];
}

/**
 * Fournisseurs configurés (au moins une clé), dans l'ordre de préférence.
 * `jetonVercel` : jeton OIDC de la requête (en-tête x-vercel-oidc-token). Avec AI_GATEWAY_OIDC=1, il sert de clé
 * Vercel AI Gateway quand aucune clé AI_GATEWAY_API_KEYS n'est donnée : aucune clé à créer, le projet Vercel suffit.
 */
export function fournisseurs(env: Record<string, string | undefined> = process.env, jetonVercel?: string | null): Fournisseur[] {
  const ordre = liste(env.TUTEUR_FOURNISSEURS).filter((x): x is IdFournisseur => x in DEFS);
  return (ordre.length ? ordre : ORDRE_DEFAUT).flatMap((id) => {
    const d = DEFS[id];
    let cles = clesDe(env, d.env);
    if (id === "gateway" && !cles.length && env.AI_GATEWAY_OIDC === "1" && jetonVercel) cles = [jetonVercel];
    if (!cles.length) return [];
    const m = liste(env[`${d.env}_MODEL`]);
    return [{ id, url: d.url, vision: d.vision, cles, modeles: m.length ? m : d.modeles }];
  });
}

// ---------- Rotation et mise à l'écart ----------
// Mémoire de l'instance serveur (elle survit entre deux requêtes tant que la fonction Vercel reste chaude).
const tour = new Map<string, number>();
// « modèle|clé » -> instant (ms) jusqu'auquel on ne l'essaie plus en premier.
// Par modèle : chez Gemini et Groq, le quota du jour est compté modèle par modèle.
const repos = new Map<string, number>();

/**
 * Ordre d'essai des clés : on commence par une clé différente à chaque appel (répartit la consommation),
 * et les clés saturées récemment passent en dernier (elles restent essayées si toutes le sont).
 */
export function ordreDesCles(f: string, cles: string[], modele = "", maintenant = Date.now()): string[] {
  if (cles.length <= 1) return cles;
  const n = tour.get(f) ?? 0;
  tour.set(f, n + 1);
  const tournees = cles.map((_, i) => cles[(n + i) % cles.length]);
  const auRepos = (k: string) => (repos.get(`${modele}|${k}`) ?? 0) > maintenant;
  const libres = tournees.filter((k) => !auRepos(k));
  const saturees = tournees.filter(auRepos);
  return [...libres, ...saturees];
}

/** Met une clé à l'écart pendant `ms` pour un modèle (quota atteint, clé refusée). */
export function mettreAuRepos(cle: string, ms: number, modele = "", maintenant = Date.now()) {
  repos.set(`${modele}|${cle}`, maintenant + ms);
}

/**
 * Faut-il essayer la clé suivante du même fournisseur ?
 * Oui pour un quota atteint (429) ou une clé refusée (401, 403, 402 crédit épuisé) : une autre clé peut passer.
 * Non pour une panne du modèle (5xx, 404, délai) : toutes les clés échoueraient, on passe au modèle suivant.
 */
export const erreurDeCle = (status: number) => status === 429 || status === 401 || status === 403 || status === 402;

/** Durée de mise à l'écart : Retry-After s'il est donné, sinon 1 min pour un 429 et 1 h pour une clé refusée. */
export function dureeRepos(status: number, retryAfter: string | null): number {
  const s = Number(retryAfter);
  if (status === 429) return Number.isFinite(s) && s > 0 ? Math.min(s, 3600) * 1000 : 60_000;
  return 3_600_000;
}

/** Nom court d'une clé pour les journaux (jamais la clé elle-même). */
export const nomCle = (f: string, cles: string[], cle: string) => `${f}#${cles.indexOf(cle) + 1}`;

/** Pour les tests. */
export function _reinitialiser() { tour.clear(); repos.clear(); }
