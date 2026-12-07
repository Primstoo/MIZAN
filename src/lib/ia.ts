import { ordreDesModeles } from "@/lib/tuteur-ordre";

// Appels aux modèles d'IA (Gemini d'abord, Groq en secours), partagés par le tuteur et la méthode Feynman.
// Les clés restent côté serveur (décision D8).
// Les modèles gratuits sont souvent retirés (gemini-2.5-flash fermé le 16/10/2026,
// llama-3.3-70b chez Groq le 16/08/2026). On essaie donc une liste, alias « latest » d'abord.
const liste = (v: string | undefined, def: string[]) => (v ? v.split(",").map((x) => x.trim()).filter(Boolean) : def);
export const GEMINI_MODELS = liste(process.env.GEMINI_MODEL, ["gemini-3.1-flash-lite", "gemini-flash-latest"]);
export const GROQ_MODELS = liste(process.env.GROQ_MODEL, ["openai/gpt-oss-120b", "openai/gpt-oss-20b"]);

export type Img = { mime: string; data: string };
type Part = { text?: string; inline_data?: { mime_type: string; data: string } };

export const DELAI = Number(process.env.TUTOR_TIMEOUT_MS || 15000);
async function appel(url: string, init: RequestInit) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), DELAI);
  try { return await fetch(url, { ...init, signal: ctl.signal }); }
  catch (e) { throw new Error((e as Error).name === "AbortError" ? `délai dépassé (${DELAI / 1000} s)` : String(e)); }
  finally { clearTimeout(t); }
}

// ---------- Réponse en continu (le texte s'affiche pendant qu'il s'écrit) ----------
export type Flux = AsyncGenerator<string, { truncated: boolean }>;

// Un flux qui s'arrête au milieu (aucun octet pendant DELAI) est coupé : sinon la fonction attend jusqu'à maxDuration.
async function* lignesSSE(r: Response): AsyncGenerator<string> {
  const dec = new TextDecoder(); const rd = r.body!.getReader(); let buf = "";
  for (;;) {
    let t: ReturnType<typeof setTimeout> | undefined;
    const { value, done } = await Promise.race([
      rd.read(),
      new Promise<never>((_, ko) => { t = setTimeout(() => { ko(new Error(`flux interrompu (${DELAI / 1000} s sans données)`)); rd.cancel().catch(() => {}); }, DELAI); }),
    ]).finally(() => clearTimeout(t));
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i; while ((i = buf.indexOf("\n")) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (l.startsWith("data:")) yield l.slice(5).trim(); }
  }
}

export async function* geminiFlux(model: string, system: string, msgs: { role: string; text: string }[], images: Img[]): Flux {
  const key = process.env.GEMINI_API_KEY; if (!key) throw new Error("GEMINI_API_KEY absente");
  const contents = msgs.map((m, i) => {
    const parts: Part[] = [{ text: m.text }];
    if (i === msgs.length - 1) images.forEach((im) => parts.push({ inline_data: { mime_type: im.mime, data: im.data } }));
    return { role: m.role === "assistant" ? "model" : "user", parts };
  });
  const corps = (rapide: boolean) => JSON.stringify({ contents, ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
    generationConfig: { maxOutputTokens: 1500, ...(rapide ? { thinkingConfig: { thinkingBudget: 0 } } : {}) } });
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`;
  const init = (rapide: boolean): RequestInit => ({ method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: corps(rapide) });
  let r = await appel(url, init(true));
  if (r.status === 400) r = await appel(url, init(false));
  if (!r.ok) throw new Error(`Gemini ${model} ${r.status} ${(await r.text()).slice(0, 200)}`);
  let truncated = false;
  for await (const d of lignesSSE(r)) {
    try { const j = JSON.parse(d); const c = j.candidates?.[0]; if (c?.finishReason === "MAX_TOKENS") truncated = true;
      const t = (c?.content?.parts ?? []).map((p: Part) => p.text ?? "").join(""); if (t) yield t; } catch {}
  }
  return { truncated };
}

export async function* groqFlux(model: string, system: string, msgs: { role: string; text: string }[]): Flux {
  const key = process.env.GROQ_API_KEY; if (!key) throw new Error("GROQ_API_KEY absente");
  const r = await appel("https://api.groq.com/openai/v1/chat/completions", { method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, stream: true, max_tokens: 1500, messages: [...(system ? [{ role: "system", content: system }] : []),
      ...msgs.map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text }))] }) });
  if (!r.ok) throw new Error(`Groq ${model} ${r.status} ${(await r.text()).slice(0, 200)}`);
  let truncated = false;
  for await (const d of lignesSSE(r)) {
    if (d === "[DONE]") break;
    try { const j = JSON.parse(d); const c = j.choices?.[0]; if (c?.finish_reason === "length") truncated = true; const t = c?.delta?.content; if (t) yield t; } catch {}
  }
  return { truncated };
}


// Réponse complète (sans affichage en continu) : on essaie les modèles dans l'ordre jusqu'à obtenir un texte.
export async function generer(system: string, msgs: { role: string; text: string }[]): Promise<string> {
  const erreurs: string[] = [];
  for (const e of ordreDesModeles(GEMINI_MODELS, GROQ_MODELS, false)) {
    try {
      const g = e.f === "gemini" ? geminiFlux(e.m, system, msgs, []) : groqFlux(e.m, system, msgs);
      let t = "";
      for (let r = await g.next(); !r.done; r = await g.next()) t += r.value;
      if (t.trim()) return t;
      erreurs.push(`${e.m} : réponse vide`);
    } catch (x) { erreurs.push(String((x as Error).message)); }
  }
  throw new Error(erreurs.join(" | "));
}
