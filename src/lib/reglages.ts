import { cache } from "react";
import { admin } from "@/lib/acces";

// Réglage d'accès piloté depuis Suivi admin (table public.reglages, ligne « acces »), sans redéployer :
// - gratuit_jusqu : tant que cette date n'est pas passée, tout est gratuit (annales, examens blancs, infos complètes),
//   seul le quota quotidien du tuteur s'applique, le même pour tout le monde ;
// - limites : offres Gratuit / Essentiel / Premium appliquées une fois la période gratuite finie.
// Table absente ou illisible : on retombe sur la variable OFFRES_ACTIVES, comme avant.
// Quotas du tuteur (questions par personne et par jour) et plafond global (toute l'appli, 0 = aucun).
export type Quotas = { gratuit: number; free: number; essentiel: number; premium: number; global: number };
export type Acces = { gratuit_jusqu: string | null; limites: boolean; quotas: Quotas };

const n = (v: string | undefined, d: number) => (v && Number.isFinite(Number(v)) ? Number(v) : d);
// Valeurs par défaut : variables Vercel si posées, sinon les chiffres ci-dessous.
export const quotasParDefaut = (): Quotas => ({
  gratuit: n(process.env.TUTOR_DAILY_QUOTA, 10),
  free: n(process.env.TUTOR_QUOTA_FREE, 5),
  essentiel: n(process.env.TUTOR_QUOTA_ESSENTIEL, 20),
  premium: n(process.env.TUTOR_QUOTA_PREMIUM, 100),
  global: n(process.env.TUTOR_GLOBAL_QUOTA, 0),
});
export const BORNES: Record<keyof Quotas, [number, number]> = { gratuit: [1, 500], free: [1, 500], essentiel: [1, 500], premium: [1, 1000], global: [0, 100000] };

// Un quota illisible ou hors bornes garde sa valeur par défaut.
export function lireQuotas(v: unknown): Quotas {
  const d = quotasParDefaut();
  if (!v || typeof v !== "object") return d;
  const o = v as Record<string, unknown>;
  const out = { ...d };
  for (const k of Object.keys(BORNES) as (keyof Quotas)[]) {
    const x = Number(o[k]);
    if (o[k] !== undefined && o[k] !== null && Number.isInteger(x) && x >= BORNES[k][0] && x <= BORNES[k][1]) out[k] = x;
  }
  return out;
}

const parDefaut = (): Acces => ({ gratuit_jusqu: null, limites: process.env.OFFRES_ACTIVES === "1", quotas: quotasParDefaut() });

export function lireAcces(valeur: unknown): Acces {
  const v = valeur as Partial<Acces> | null | undefined;
  if (!v || typeof v !== "object") return parDefaut();
  const quotas = lireQuotas(v.quotas);
  if (typeof v.limites !== "boolean") return { ...parDefaut(), quotas };
  const fin = typeof v.gratuit_jusqu === "string" && !Number.isNaN(Date.parse(v.gratuit_jusqu)) ? v.gratuit_jusqu : null;
  return { gratuit_jusqu: fin, limites: v.limites, quotas };
}

// Quota quotidien d'un élève selon le moment : période gratuite / tout ouvert = quota unique, sinon celui de son offre.
export const quotaDuPlan = (a: Acces, plan: "free" | "essentiel" | "premium" | null) =>
  plan && limitesActives(a) ? a.quotas[plan] : a.quotas.gratuit;

// Lu une seule fois par requête.
export const acces = cache(async (): Promise<Acces> => {
  try {
    const { data, error } = await admin().from("reglages").select("valeur").eq("cle", "acces").maybeSingle();
    if (error || !data) return parDefaut();
    return lireAcces((data as { valeur?: unknown }).valeur);
  } catch {
    return parDefaut();
  }
});

export const enPeriodeGratuite = (a: Acces, maintenant = Date.now()) => !!a.gratuit_jusqu && Date.parse(a.gratuit_jusqu) > maintenant;

// Les offres (limites payantes) s'appliquent-elles en ce moment ?
export const limitesActives = (a: Acces, maintenant = Date.now()) => a.limites && !enPeriodeGratuite(a, maintenant);
