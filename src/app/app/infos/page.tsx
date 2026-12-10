import { createClient } from "@/lib/supabase/server";
import { admin, estAdmin } from "@/lib/acces";
import { rangEffectif } from "@/lib/offres";
import { BOT_WHATSAPP } from "@/lib/contact";
import { apercu, LIBELLE_INFO, TYPES_INFO, type TypeInfo } from "@/lib/infos";

// Infos de la fac : les annonces des groupes de promo (souvent en darija), traduites en français.
// Tout l'historique reste consultable (recherche + « voir plus »).
// Offres Essentiel et Premium : texte complet. Offre gratuite : le début seulement.
export const metadata = { title: "Infos de la fac" };
export const dynamic = "force-dynamic";

type Info = { id: string; type: TypeInfo; texte_fr: string; date_evenement: string | null; semestre: string | null; publiee_le: string | null; created_at: string };
const jour = (d: string) => new Date(d).toLocaleDateString("fr-FR", { timeZone: "Africa/Casablanca", weekday: "long", day: "numeric", month: "long" });
const jourAn = (d: string) => new Date(d).toLocaleDateString("fr-FR", { timeZone: "Africa/Casablanca", weekday: "long", day: "numeric", month: "long", year: "numeric" });
const PAGE = 40;

export default async function Infos(props: { searchParams: Promise<{ q?: string; type?: string; n?: string }> }) {
  const searchParams = await props.searchParams;
  const { data: { user } } = await (await createClient()).auth.getUser();
  const db = admin();
  const { data: p } = await db.from("profiles").select("etablissement_id, etablissement, semestre").eq("user_id", user!.id).maybeSingle();
  const complet = (await rangEffectif(user!.id, estAdmin(user))) >= 2;
  const q = String(searchParams.q ?? "").trim().slice(0, 60);
  const type = (TYPES_INFO as readonly string[]).includes(String(searchParams.type)) ? (searchParams.type as TypeInfo) : null;
  const n = Math.min(Math.max(Number(searchParams.n) || PAGE, PAGE), 1000);

  let infos: Info[] = [];
  let encore = false;
  if (p?.etablissement_id) {
    let req = db.from("fac_infos").select("id, type, texte_fr, date_evenement, semestre, publiee_le, created_at")
      .eq("etablissement_id", p.etablissement_id).eq("statut", "publiee");
    // Annonces de son semestre et celles de tout l'établissement.
    if (p.semestre && /^[SM]\d{1,2}$/.test(p.semestre)) req = req.or(`semestre.is.null,semestre.eq.${p.semestre}`);
    if (type) req = req.eq("type", type);
    if (q && complet) req = req.ilike("texte_fr", `%${q.replace(/[%_\\]/g, (c) => "\\" + c)}%`);
    const { data } = await req.order("created_at", { ascending: false }).limit(n + 1);
    infos = (data ?? []) as Info[];
    encore = infos.length > n;
    infos = infos.slice(0, n);
  }
  // Regroupement par jour de publication.
  const jours = new Map<string, Info[]>();
  for (const i of infos) {
    const k = new Date(i.publiee_le ?? i.created_at).toLocaleDateString("fr-CA", { timeZone: "Africa/Casablanca" });
    jours.set(k, [...(jours.get(k) ?? []), i]);
  }
  const anneeCourante = new Date().getFullYear().toString();
  const lien = (extra: Record<string, string | number | null>) => {
    const u = new URLSearchParams();
    const v = { q: q || null, type, ...extra };
    for (const [k, x] of Object.entries(v)) if (x !== null && x !== "") u.set(k, String(x));
    const s = u.toString();
    return "/app/infos" + (s ? "?" + s : "");
  };

  return (
    <main className="page narrow-m">
      <header>
        <p className="eyebrow">{p?.etablissement ?? "Ton établissement"}</p>
        <h1>Infos de la fac</h1>
        <p className="muted small">Les annonces des groupes de ta promo, traduites en français : dates d&apos;examen, séances déplacées, documents à récupérer. Le groupe d&apos;origine fait foi.</p>
      </header>
      <ModeEmploi ouvert={!infos.length} etabOk={!!p?.etablissement_id} />
      {p?.etablissement_id && (
        <form action="/app/infos" className="stack bloc" role="search">
          <input type="search" name="q" defaultValue={q} placeholder={complet ? "Chercher : salle, contrôle, rattrapage…" : "Recherche incluse dans les offres Essentiel et Premium"} disabled={!complet} aria-label="Chercher dans les infos" />
          {type && <input type="hidden" name="type" value={type} />}
          <div className="row" style={{ flexWrap: "wrap", gap: 6 }}>
            <a href={lien({ type: null })} className={`chip ${!type ? "on" : ""}`} aria-current={!type ? "page" : undefined}>Tout</a>
            {TYPES_INFO.filter((t) => t !== "autre").map((t) => (
              <a key={t} href={lien({ type: t })} className={`chip ${type === t ? "on" : ""}`} aria-current={type === t ? "page" : undefined}>{LIBELLE_INFO[t]}</a>
            ))}
          </div>
        </form>
      )}
      {p?.etablissement_id && !infos.length && (
        <div className="card soft"><p><strong>{q || type ? "Aucune info ne correspond." : "Rien pour l'instant."}</strong></p>
          <p className="muted small">{q || type ? <a href="/app/infos">Tout afficher</a> : "Dès qu'une annonce tombe dans un groupe de ta fac, elle apparaît ici en français."}</p></div>
      )}
      {!complet && infos.length > 0 && (
        <div className="card hi stack">
          <p><strong>{infos.length}{encore ? "+" : ""} info{infos.length > 1 ? "s" : ""} pour ta fac.</strong> Le texte complet et la recherche sont inclus dans les offres Essentiel et Premium.</p>
          <a href="/app/offres" className="btn inv">Voir les offres</a>
        </div>
      )}
      {Array.from(jours.entries()).map(([k, liste]) => (
        <section key={k} className="stack bloc">
          <h2 className="small muted" style={{ textTransform: "capitalize" }}>{(k.startsWith(anneeCourante) ? jour : jourAn)(k + "T12:00:00Z")}</h2>
          {liste.map((i) => (
            <article key={i.id} className="card">
              <span className={`chip ${i.type === "examen" ? "amber" : ""}`}>{LIBELLE_INFO[i.type] ?? "Info"}{i.semestre ? ` · ${i.semestre}` : ""}</span>
              {i.date_evenement && <p className="small"><strong>Date : {jour(i.date_evenement + "T12:00:00Z")}</strong></p>}
              <p style={{ whiteSpace: "pre-wrap" }}>{complet ? i.texte_fr : apercu(i.texte_fr)}</p>
            </article>
          ))}
        </section>
      ))}
      {encore && <p className="bloc"><a href={lien({ n: n + PAGE })} className="btn alt">Voir les infos plus anciennes</a></p>}
    </main>
  );
}

// Mode d'emploi : comment les annonces de la promo arrivent ici (bot WhatsApp Miroir Darija).
// Le numéro du bot est dans src/lib/contact.ts (NEXT_PUBLIC_BOT_WHATSAPP pour le changer sans code).
function ModeEmploi({ ouvert, etabOk }: { ouvert: boolean; etabOk: boolean }) {
  const numero = BOT_WHATSAPP;
  return (
    <details className="mode-emploi" open={ouvert}>
      <summary>Comment recevoir les infos de ta fac</summary>
      <ol>
        <li>
          <strong>Renseigne ton établissement et ton semestre.</strong>{" "}
          {etabOk ? <span className="small muted">C&apos;est fait.</span> : <a href="/app/bienvenue?etape=etablissement&amp;retour=/app/infos">Le faire maintenant</a>}
        </li>
        <li>
          <strong>Ajoute le bot ToumaiLearn au groupe WhatsApp de ta promo.</strong>{" "}
          {numero
            ? <>Enregistre le numéro <strong>{numero}</strong> dans tes contacts, puis dans le groupe : nom du groupe › Ajouter des participants. Si seuls les admins peuvent ajouter, demande au délégué.</>
            : <span className="small muted">Le numéro du bot sera affiché ici très bientôt.</span>}
        </li>
        <li>
          <strong>C&apos;est tout.</strong> Chaque annonce du groupe (dates d&apos;examen, séances déplacées, documents) apparaît ici, traduite en français. Le groupe d&apos;origine fait foi.
        </li>
      </ol>
    </details>
  );
}
