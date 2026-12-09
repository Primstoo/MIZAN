// Ordre d'essai des modèles du tuteur, tous fournisseurs confondus.
// Sans photo : on alterne les fournisseurs (1er modèle de chacun, puis 2e…), pour ne pas attendre
// deux fois le même fournisseur en panne. Avec une photo : d'abord les fournisseurs qui lisent l'image,
// puis les autres en dernier recours (ils répondent sans la photo).
export type Essai<F extends string = string> = { f: F; m: string };

type Source<F extends string> = { id: F; modeles: string[]; vision?: boolean };

function alterner<F extends string>(sources: Source<F>[]): Essai<F>[] {
  const out: Essai<F>[] = [];
  const max = Math.max(0, ...sources.map((s) => s.modeles.length));
  for (let i = 0; i < max; i++) for (const s of sources) if (s.modeles[i]) out.push({ f: s.id, m: s.modeles[i] });
  return out;
}

export function ordreDesEssais<F extends string>(sources: Source<F>[], avecImage: boolean): Essai<F>[] {
  if (!avecImage) return alterner(sources);
  return [...alterner(sources.filter((s) => s.vision)), ...alterner(sources.filter((s) => !s.vision))];
}

/** Ancienne signature (Gemini + Groq seulement), gardée pour compatibilité. */
export function ordreDesModeles(gemini: string[], groq: string[], avecImage: boolean): Essai<"gemini" | "groq">[] {
  if (avecImage) return [...gemini.map((m) => ({ f: "gemini" as const, m })), ...groq.map((m) => ({ f: "groq" as const, m }))];
  return ordreDesEssais<"gemini" | "groq">([{ id: "gemini", modeles: gemini }, { id: "groq", modeles: groq }], false);
}
