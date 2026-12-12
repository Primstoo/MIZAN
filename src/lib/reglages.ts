import { cache } from "react";
import { admin } from "@/lib/acces";

// Réglage d'accès piloté depuis Suivi admin (table public.reglages, ligne « acces »), sans redéployer :
// - gratuit_jusqu : tant que cette date n'est pas passée, tout est gratuit (annales, examens blancs, infos complètes),
//   seul le quota quotidien du tuteur s'applique, le même pour tout le monde ;
// - limites : offres Gratuit / Essentiel / Premium appliquées une fois la période gratuite finie.
// Table absente ou illisible : on retombe sur la variable OFFRES_ACTIVES, comme avant.
export type Acces = { gratuit_jusqu: string | null; limites: boolean };

const parDefaut = (): Acces => ({ gratuit_jusqu: null, limites: process.env.OFFRES_ACTIVES === "1" });

export function lireAcces(valeur: unknown): Acces {
  const v = valeur as Partial<Acces> | null | undefined;
  if (!v || typeof v !== "object" || typeof v.limites !== "boolean") return parDefaut();
  const fin = typeof v.gratuit_jusqu === "string" && !Number.isNaN(Date.parse(v.gratuit_jusqu)) ? v.gratuit_jusqu : null;
  return { gratuit_jusqu: fin, limites: v.limites };
}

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
