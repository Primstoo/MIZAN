import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { admin, estAdmin } from "@/lib/acces";
import { MODULES } from "@/lib/modules";
import { jourMaroc } from "@/lib/parcours";
import { botActif } from "@/lib/telegram";
import Webhook from "./Webhook";
import OffresAdmin from "./Offres";
import { dateFr, offreDe } from "@/lib/offres";
import { acces, BORNES, enPeriodeGratuite, limitesActives, quotaDuPlan } from "@/lib/reglages";
import { gererEtab } from "../fac/actions";
import { creerSession, statutReservation, majLien, majDateModule, statutDocument, reglerAcces } from "../actions";

// Suivi du pilote, réservé aux admins (ADMIN_EMAILS) : qui est entré, qui révise quoi,
// combien coûte le tuteur. Ce sont les chiffres à montrer avant de lancer une offre payante.
export const dynamic = "force-dynamic";

const estAdminEmail = (e?: string | null) => !!e && (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map((x) => x.trim()).includes(e.toLowerCase());
const jourMoins = (n: number) => jourMaroc(new Date(Date.now() - n * 864e5));

export const metadata = { title: "Suivi du pilote" };

export default async function Suivi(props: { searchParams: Promise<{ acces?: string }> }) {
  const retourAcces = (await props.searchParams).acces;
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!estAdmin(user)) notFound();
  const db = admin();
  const a = await acces();
  const quotaGratuit = a.quotas.gratuit;
  const [{ data: membres }, { data: prog }, { data: usage }, { data: invites }, { data: dates }, { data: sessions }, { data: resas }] = await Promise.all([
    db.from("members").select("user_id, email, invite_code, joined_at").order("joined_at", { ascending: false }),
    db.from("progress").select("user_id, module_slug, updated_at"),
    db.from("tutor_usage").select("user_id, day, count").gte("day", jourMoins(29)),
    db.from("invites").select("code, owner, uses, max_uses"),
    db.from("module_dates").select("module_slug, etablissement_id, exam_date, officielle, source").order("exam_date"),
    db.from("live_sessions").select("id, titre, starts_at, prix_dh, places, lien").order("starts_at", { ascending: false }).limit(20),
    db.from("live_bookings").select("session_id, user_id, email, statut, ref_paiement, created_at").order("created_at", { ascending: false }),
  ]);
  const S = sessions ?? [], R = resas ?? [];
  // Établissements pour les dates d'examen : ceux des élèves inscrits en tête, puis tous les autres validés.
  const [{ data: etabsTous }, { data: etabsEleves }] = await Promise.all([
    db.from("etablissements").select("id, nom").eq("valide", true).order("nom"),
    db.from("profiles").select("etablissement_id").not("etablissement_id", "is", null),
  ]);
  const nomEtab = new Map((etabsTous ?? []).map((e) => [e.id as string, e.nom as string]));
  const idsEleves = new Set((etabsEleves ?? []).map((e) => e.etablissement_id as string));
  const etabsTries = [...(etabsTous ?? []).filter((e) => idsEleves.has(e.id)), ...(etabsTous ?? []).filter((e) => !idsEleves.has(e.id))];
  const { data: tgs } = await db.from("telegram_links").select("chat_id");
  const { data: notes } = await db.from("notes_reelles").select("user_id, module_slug, note, note_prevue");
  const N = (notes ?? []).filter((n) => n.note_prevue !== null);
  const ecart = N.length ? Math.round((N.reduce((t, n) => t + Math.abs(Number(n.note) - Number(n.note_prevue)), 0) / N.length) * 10) / 10 : null;
  const { data: docs } = await db.from("documents").select("id, email, type, module_slug, module_libre, etablissement, chemin, nom_fichier, statut, created_at, analyse, partage, semestre").order("created_at", { ascending: false }).limit(50);
  const liens = new Map<string, string>();
  for (const d of (docs ?? []).filter((x) => x.statut === "recu")) {
    const { data: u } = await db.storage.from("documents").createSignedUrl(d.chemin, 3600);
    if (u?.signedUrl) liens.set(d.id, u.signedUrl);
  }
  const [{ data: abos }, { data: codesO }] = await Promise.all([
    db.from("abonnements").select("user_id, plan, plan_until, plan_source, bonus_plan, bonus_until, referred_by"),
    db.from("codes_offre").select("code, plan, jours, lot, created_at, used_by, used_at").order("created_at", { ascending: false }).limit(30),
  ]);
  const { data: etabs } = await db.from("etablissements").select("id, nom, ville, valide, created_at").order("nom");
  const E = etabs ?? [];
  const { data: lieux } = await db.from("profiles").select("etablissement, ville");
  const parEtab = new Map<string, number>();
  for (const l of (lieux ?? []) as { etablissement?: string | null; ville?: string | null }[]) {
    const k = l.etablissement ? `${l.etablissement}${l.ville ? ` (${l.ville})` : ""}` : "Non renseigné";
    parEtab.set(k, (parEtab.get(k) ?? 0) + 1);
  }
  const maintenant = new Date().toISOString();
  const abosActifs = (abos ?? []).filter((a) => a.plan !== "free" && a.plan_until > maintenant);
  const encaisse = R.filter((r) => r.statut === "payee").reduce((t, r) => t + (S.find((s) => s.id === r.session_id)?.prix_dh ?? 0), 0);
  const attente = R.filter((r) => r.statut === "en_attente");
  const M = membres ?? [], P = prog ?? [], U = usage ?? [], I = invites ?? [];
  const actifs7 = new Set(P.filter((p) => p.updated_at >= jourMoins(6)).map((p) => p.user_id));
  const questions = (n: number) => U.filter((u) => u.day >= jourMoins(n - 1)).reduce((s, u) => s + u.count, 0);
  const emailDe = new Map(M.map((m) => [m.user_id, m.email]));
  const parUser = new Map<string, { modules: number; derniere: string; q: number }>();
  for (const p of P) {
    const x = parUser.get(p.user_id) ?? { modules: 0, derniere: "", q: 0 };
    x.modules++; if (p.updated_at > x.derniere) x.derniere = p.updated_at;
    parUser.set(p.user_id, x);
  }
  for (const u of U) {
    const x = parUser.get(u.user_id) ?? { modules: 0, derniere: "", q: 0 };
    x.q += u.count; parUser.set(u.user_id, x);
  }
  const fr = (d: string) => (d ? new Date(d).toLocaleDateString("fr-FR") : "—");
  // ---------- Consommation du tuteur ----------
  const CAPACITE_IA = Number(process.env.TUTOR_CAPACITE_ESTIMEE) || 650; // estimation du 12/12/2026, offres gratuites Gemini + Groq
  const jourJ = jourMoins(0);
  const auj = U.filter((u) => u.day === jourJ).reduce((t, u) => t + u.count, 0);
  const utilisateursAuj = new Set(U.filter((u) => u.day === jourJ && u.count > 0).map((u) => u.user_id)).size;
  const parJour = Array.from({ length: 14 }, (_, k) => {
    const d = jourMoins(k);
    const lignes = U.filter((u) => u.day === d && u.count > 0);
    return [d, lignes.reduce((t, u) => t + u.count, 0), lignes.length] as [string, number, number];
  });
  const maxJour = Math.max(...parJour.map((x) => x[1]));
  const idsConso = Array.from(new Set(U.map((u) => u.user_id)));
  const conso = (await Promise.all(idsConso.map(async (id) => {
    const lignes = U.filter((u) => u.user_id === id);
    const somme = (n: number) => lignes.filter((u) => u.day >= jourMoins(n - 1)).reduce((t, u) => t + u.count, 0);
    const actifs = lignes.filter((u) => u.count > 0).length;
    const plan = limitesActives(a) ? (await offreDe(id)).plan : null;
    const chefLigne = estAdminEmail(emailDe.get(id));
    return { id, quota: chefLigne ? "illimité" as const : quotaDuPlan(a, plan), auj: somme(1), j7: somme(7), j30: somme(30), moy: actifs ? Math.round((somme(30) / actifs) * 10) / 10 : 0 };
  }))).sort((x, y) => y.auj - x.auj || y.j7 - x.j7);
  const auPlafond = conso.filter((c) => typeof c.quota === "number" && c.auj >= c.quota);

  return (
    <main className="page">
      <h1 className="page-title">Suivi du pilote</h1>
      <p><a href="/app/admin/infos" className="btn alt small">Infos de la fac à valider</a></p>

      <section className="bloc" id="acces">
        <h2>Accès et limites</h2>
        <p className={`alert ${limitesActives(a) ? "" : "ok"} small`} role="status">
          {enPeriodeGratuite(a)
            ? <>Période gratuite en cours jusqu&apos;au <strong>{dateFr(a.gratuit_jusqu!)}</strong> : tout est ouvert, tuteur limité à <strong>{quotaGratuit} questions par personne et par jour</strong>. Ensuite, les limites reviennent toutes seules.</>
            : limitesActives(a)
              ? <>Limites actives : Gratuit {a.quotas.free} questions/jour, Essentiel {a.quotas.essentiel}, Premium {a.quotas.premium} ; annales, examens blancs et infos complètes réservés aux offres payantes.</>
              : <>Tout est ouvert, sans date de fin. Tuteur limité à <strong>{quotaGratuit} questions par personne et par jour</strong>.</>}
        </p>
        {retourAcces === "ok" && <p className="alert ok small">Réglage enregistré. Les élèves le voient immédiatement (quelques minutes pour les visiteurs sans compte).</p>}
        {retourAcces === "date" && <p className="alert bad small">Choisis une date.</p>}
        {retourAcces === "passe" && <p className="alert bad small">Cette date est déjà passée.</p>}
        {retourAcces === "table" && <p className="alert bad small">Enregistrement impossible : la table « reglages » manque. Colle supabase/migration-2026-12-reglages-acces.sql dans le SQL Editor de Supabase.</p>}
        <form action={reglerAcces} className="row" style={{ flexWrap: "wrap", gap: 8, alignItems: "flex-end" }}>
          <input type="hidden" name="action" value="gratuit" />
          <label className="small">Tout gratuit jusqu&apos;au (inclus)<input type="date" name="jusqu" required defaultValue={a.gratuit_jusqu ? a.gratuit_jusqu.slice(0, 10) : jourMaroc(new Date(Date.now() + 14 * 864e5))} /></label>
          <button className="btn small">{enPeriodeGratuite(a) ? "Modifier la date" : "Lancer la période gratuite"}</button>
        </form>
        <div className="row" style={{ flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          <form action={reglerAcces}><input type="hidden" name="action" value="limites" /><button className="btn alt small" disabled={limitesActives(a)}>Remettre les limites maintenant</button></form>
          <form action={reglerAcces}><input type="hidden" name="action" value="ouvert" /><button className="btn alt small" disabled={!a.limites && !a.gratuit_jusqu}>Tout ouvert sans date de fin</button></form>
        </div>
        {retourAcces === "quota" && <p className="alert bad small">Quota invalide : nombre entier entre les bornes indiquées.</p>}
        <h3>Quotas du tuteur</h3>
        <p className="muted small">Questions par personne et par jour (heure du Maroc). Le plafond global limite le total de toute l&apos;appli par jour (0 = aucun) : il protège le quota gratuit des IA, estimé à environ 650 questions par jour.</p>
        <form action={reglerAcces} className="row" style={{ flexWrap: "wrap", gap: 8, alignItems: "flex-end" }}>
          <input type="hidden" name="action" value="quotas" />
          {([["gratuit", "Période gratuite / tout ouvert"], ["free", "Offre Gratuit"], ["essentiel", "Essentiel"], ["premium", "Premium"], ["global", "Plafond global / jour"]] as const).map(([k, libelle]) => (
            <label key={k} className="small">{libelle}<input type="number" name={k} min={BORNES[k][0]} max={BORNES[k][1]} step={1} defaultValue={a.quotas[k]} style={{ width: 110 }} /></label>
          ))}
          <button className="btn small">Enregistrer les quotas</button>
        </form>
      </section>
      <div className="kpis">
        <div className="card kpi"><strong>{M.length}</strong>membres</div>
        <div className="card kpi"><strong>{actifs7.size}</strong>actifs sur 7 jours</div>
        <div className="card kpi"><strong>{questions(1)}</strong>questions au tuteur aujourd&apos;hui</div>
        <div className="card kpi"><strong>{questions(30)}</strong>questions sur 30 jours</div>
        <div className="card kpi"><strong>{encaisse} DH</strong>encaissés (lives)</div>
        <div className="card kpi"><strong>{attente.length}</strong>paiements à valider</div>
        <div className="card kpi"><strong>{(docs ?? []).filter((d) => d.statut === "recu").length}</strong>documents à vérifier</div>
      </div>

      <section className="bloc" id="conso">
        <h2>Consommation du tuteur</h2>
        <div className="kpis">
          <div className="card kpi"><strong>{auj}{a.quotas.global ? ` / ${a.quotas.global}` : ""}</strong>questions aujourd&apos;hui{a.quotas.global ? " (plafond)" : ""}</div>
          <div className="card kpi"><strong>{Math.round((auj / CAPACITE_IA) * 100)} %</strong>de la capacité IA estimée (~{CAPACITE_IA}/jour)</div>
          <div className="card kpi"><strong>{utilisateursAuj}</strong>élèves l&apos;ont utilisé aujourd&apos;hui</div>
          <div className="card kpi"><strong>{auPlafond.length}</strong>au plafond de leur quota aujourd&apos;hui</div>
        </div>
        <h3>14 derniers jours</h3>
        <div className="tabw"><table className="tab"><tbody>
          {parJour.map(([d, total, nb]) => (
            <tr key={d}><td className="small">{d}</td><td style={{ width: "60%" }}><div className="bar"><i style={{ width: `${Math.min(100, (total / Math.max(1, maxJour)) * 100)}%` }} /></div></td><td className="small">{total} questions · {nb} élève{nb > 1 ? "s" : ""}</td></tr>
          ))}
        </tbody></table></div>
        <h3>Par élève</h3>
        <div className="tabw"><table className="tab"><thead><tr><th>Élève</th><th>Quota / jour (hors bonus)</th><th>Aujourd&apos;hui</th><th>7 jours</th><th>30 jours</th><th>Moyenne / jour actif</th></tr></thead><tbody>
          {conso.length === 0 && <tr><td className="muted small" colSpan={6}>Personne n&apos;a encore utilisé le tuteur.</td></tr>}
          {conso.map((c) => (
            <tr key={c.id}><td>{emailDe.get(c.id) ?? c.id.slice(0, 8)}</td><td>{c.quota}</td><td><strong>{c.auj}</strong>{typeof c.quota === "number" && c.auj >= c.quota ? <span className="chip bad"> plafond</span> : null}</td><td>{c.j7}</td><td>{c.j30}</td><td>{c.moy}</td></tr>
          ))}
        </tbody></table></div>
      </section>

      <section className="bloc">
        <h2>Dates d&apos;examen</h2>
        <p className="muted small">Une date vaut pour un module <strong>dans une seule fac</strong> : elle remplace l&apos;estimation chez les élèves de cette fac uniquement. Pour la retirer, renvoie le formulaire avec une date vide.</p>
        <div className="tabw"><table className="tab dates"><tbody>
          {!(dates ?? []).length && <tr><td className="muted small">Aucune date commune.</td></tr>}
          {(dates ?? []).map((d) => (
            <tr key={d.module_slug + d.etablissement_id}>
              <td>{MODULES.find((m) => m.slug === d.module_slug)?.titre ?? d.module_slug}</td>
              <td className="small">{nomEtab.get(d.etablissement_id) ?? "?"}</td>
              <td>{d.exam_date}{d.officielle ? " · officielle" : ""}</td>
              <td className="small muted">{d.source}</td>
            </tr>
          ))}
        </tbody></table></div>
        <form action={majDateModule} className="dates-form">
          <select name="module" required defaultValue=""><option value="" disabled>Module</option>{MODULES.map((m) => <option key={m.slug} value={m.slug}>{m.titre} ({m.etablissement})</option>)}</select>
          <select name="etablissement_id" required defaultValue=""><option value="" disabled>Établissement</option>{etabsTries.map((e) => <option key={e.id} value={e.id}>{idsEleves.has(e.id) ? "● " : ""}{e.nom}</option>)}</select>
          <input type="date" name="date" />
          <label className="row small"><input type="checkbox" name="officielle" /> officielle</label>
          <input name="source" placeholder="Source (ex. affichage fac)" />
          <button className="btn alt small">Enregistrer</button>
        </form>
      </section>

      <section className="bloc">
        <h2>Paiements à valider</h2>
        {!attente.length && <p className="muted small">Rien en attente.</p>}
        <div className="tabw"><table className="tab"><tbody>
          {attente.map((r) => (
            <tr key={r.session_id + r.user_id}>
              <td>{r.email}</td><td>{S.find((s) => s.id === r.session_id)?.titre}</td><td>{r.ref_paiement ?? ""}</td>
              <td className="row">
                <form action={statutReservation}><input type="hidden" name="session" value={r.session_id} /><input type="hidden" name="user" value={r.user_id} /><input type="hidden" name="statut" value="payee" /><button className="btn small">Payé ✓</button></form>
                <form action={statutReservation}><input type="hidden" name="session" value={r.session_id} /><input type="hidden" name="user" value={r.user_id} /><input type="hidden" name="statut" value="annulee" /><button className="btn alt small">Annuler</button></form>
              </td>
            </tr>
          ))}
        </tbody></table></div>
      </section>

      <section className="bloc">
        <h2>Note prévue ou note réelle</h2>
        <p className="small muted">L&apos;indicateur clé du pilote : la note prévue par ToumaiLearn est-elle proche de la vraie ?</p>
        {N.length ? (
          <>
            <p><strong>Écart moyen : {String(ecart).replace(".", ",")} point{ecart !== 1 ? "s" : ""}</strong> sur {N.length} note{N.length > 1 ? "s" : ""}.</p>
            <div className="tabw"><table className="tab"><thead><tr><th>Élève</th><th>Module</th><th>Prévue</th><th>Réelle</th></tr></thead><tbody>
              {N.map((n) => <tr key={n.user_id + n.module_slug}><td>{emailDe.get(n.user_id) ?? "toi"}</td><td>{MODULES.find((m) => m.slug === n.module_slug)?.titre}</td><td>{String(n.note_prevue)}</td><td>{String(n.note)}</td></tr>)}
            </tbody></table></div>
          </>
        ) : <p className="small muted">Aucune note réelle saisie pour l&apos;instant. Les élèves la saisissent dans « Ma progression » après leur examen.</p>}
      </section>

      <section className="bloc">
        <h2>Bot Telegram</h2>
        {botActif() ? <><p className="small muted">{(tgs ?? []).filter((t) => t.chat_id).length} élève(s) relié(s). Rappel envoyé chaque jour vers 8 h (heure du Maroc).</p><Webhook /></> : <p className="small muted">Pas encore configuré : ajoute TELEGRAM_BOT_TOKEN, TELEGRAM_BOT_USERNAME, TELEGRAM_WEBHOOK_SECRET et CRON_SECRET dans Vercel (voir docs/DEPLOIEMENT.md).</p>}
      </section>

      <section className="bloc">
        <h2>Établissements ajoutés par les élèves</h2>
        {!E.some((e) => !e.valide) && <p className="muted small">Rien à vérifier ({E.length} établissement(s)).</p>}
        <ul className="list-plain">
          {E.filter((e) => !e.valide).map((e) => (
            <li key={e.id} className="card">
              <span className="t">{e.nom}</span><span className="small muted">{e.ville ?? "ville non précisée"} · {(lieux ?? []).filter((l) => l.etablissement === e.nom).length} élève(s)</span>
              <div className="row">
                <form action={gererEtab}><input type="hidden" name="id" value={e.id} /><button className="btn small">Valider</button></form>
                <form action={gererEtab} className="row"><input type="hidden" name="id" value={e.id} />
                  <select name="vers" required defaultValue=""><option value="" disabled>Doublon de…</option>{E.filter((x) => x.id !== e.id).map((x) => <option key={x.id} value={x.id}>{x.nom}</option>)}</select>
                  <button className="btn alt small">Fusionner</button></form>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bloc">
        <h2>Documents reçus</h2>
        {!(docs ?? []).some((d) => d.statut === "recu") && <p className="muted small">Rien à vérifier.</p>}
        <ul className="list-plain">
          {(docs ?? []).filter((d) => d.statut === "recu").map((d) => (
            <li key={d.id} className="card">
              <div className="row between"><a href={liens.get(d.id)} target="_blank" rel="noopener noreferrer" className="t">{d.nom_fichier}</a><span className="chip">{d.type}</span></div>
              {d.analyse !== "aucune" && <a href={`/app/cours/${d.id}`} className="small">Voir la fiche générée ({d.analyse}{d.semestre ? ` · ${d.semestre}` : ""}{d.partage ? " · partagée" : ""}) →</a>}
              <span className="small muted">{d.email} · {MODULES.find((m) => m.slug === d.module_slug)?.titre ?? d.module_libre ?? "—"} · {d.etablissement ?? ""}</span>
              <div className="row">
                <form action={statutDocument}><input type="hidden" name="id" value={d.id} /><input type="hidden" name="statut" value="accepte" /><button className="btn small">Accepter</button></form>
                <form action={statutDocument} className="row"><input type="hidden" name="id" value={d.id} /><input type="hidden" name="statut" value="refuse" /><input name="note" placeholder="Raison (facultatif)" /><button className="btn alt small">Refuser</button></form>
              </div>
            </li>
          ))}
        </ul>
        <p className="small muted">{(docs ?? []).filter((d) => d.statut === "accepte").length} accepté(s) au total.</p>
      </section>

      <section className="bloc">
        <h2>Séances live</h2>
        <div className="tabw"><table className="tab"><thead><tr><th>Séance</th><th>Date</th><th>Payés / places</th><th>Lien visio</th></tr></thead><tbody>
          {S.map((s) => (
            <tr key={s.id}>
              <td>{s.titre}</td>
              <td>{new Date(s.starts_at).toLocaleString("fr-FR", { timeZone: "Africa/Casablanca", dateStyle: "short", timeStyle: "short" })}</td>
              <td>{R.filter((r) => r.session_id === s.id && r.statut === "payee").length} / {s.places}</td>
              <td><form action={majLien} className="row"><input type="hidden" name="session" value={s.id} /><input name="lien" defaultValue={s.lien ?? ""} placeholder="https://meet.google.com/…" /><button className="btn alt small">OK</button></form></td>
            </tr>
          ))}
        </tbody></table></div>
        <details className="bloc">
          <summary><strong>Programmer une séance</strong></summary>
          <form action={creerSession} className="stack form-grid">
            <input name="titre" placeholder="Titre (ex. Limites et continuité)" required />
            <select name="module" defaultValue=""><option value="">Module (facultatif)</option>{MODULES.map((m) => <option key={m.slug} value={m.slug}>{m.titre}</option>)}</select>
            <label>Date et heure (heure du Maroc)<input type="datetime-local" name="quand" required /></label>
            <label>Durée (min)<input type="number" name="duree" defaultValue={90} /></label>
            <label>Prix (DH)<input type="number" name="prix" defaultValue={25} /></label>
            <label>Places<input type="number" name="places" defaultValue={15} /></label>
            <input name="animateurs" placeholder="Animateurs (ex. Patrick et Youssef, 17/20)" />
            <input name="lien" placeholder="Lien visio (peut être ajouté plus tard)" />
            <button className="btn">Programmer</button>
          </form>
        </details>
      </section>

      <section className="bloc">
        <h2>Modules</h2>
        <div className="tabw"><table className="tab"><thead><tr><th>Module</th><th>Élèves</th><th>Actifs 7 j</th></tr></thead><tbody>
          {MODULES.map((m) => {
            const l = P.filter((p) => p.module_slug === m.slug);
            return <tr key={m.slug}><td>{m.titre}</td><td>{l.length}</td><td>{l.filter((p) => p.updated_at >= jourMoins(6)).length}</td></tr>;
          })}
        </tbody></table></div>
      </section>

      <section className="bloc">
        <h2>Membres</h2>
        <div className="tabw"><table className="tab"><thead><tr><th>E-mail</th><th>Entré le</th><th>Code</th><th>Modules</th><th>Dernière activité</th><th>Questions 30 j</th></tr></thead><tbody>
          {M.map((m) => {
            const x = parUser.get(m.user_id);
            return <tr key={m.user_id}><td>{m.email}</td><td>{fr(m.joined_at)}</td><td>{m.invite_code}</td><td>{x?.modules ?? 0}</td><td>{fr(x?.derniere ?? "")}</td><td>{x?.q ?? 0}</td></tr>;
          })}
        </tbody></table></div>
      </section>

      <section className="bloc">
        <h2>Offres</h2>
        <p className="muted small">Les codes et activations fonctionnent même pendant une période gratuite (les jours achetés comptent dès maintenant). Réglage des limites : section « Accès et limites » en haut.</p>
        <OffresAdmin />
        <h3>Abonnés en cours ({abosActifs.length})</h3>
        <div className="tabw"><table className="tab"><thead><tr><th>Élève</th><th>Offre</th><th>Jusqu&apos;au</th><th>Origine</th><th>Invité par</th></tr></thead><tbody>
          {abosActifs.map((a) => <tr key={a.user_id}><td>{emailDe.get(a.user_id) ?? a.user_id.slice(0, 8)}</td><td>{a.plan}</td><td>{fr(a.plan_until)}</td><td>{a.plan_source}</td><td>{a.referred_by ? emailDe.get(a.referred_by) ?? "—" : "—"}</td></tr>)}
        </tbody></table></div>
        <h3>Derniers codes</h3>
        <div className="tabw"><table className="tab"><thead><tr><th>Code</th><th>Offre</th><th>Lot</th><th>Utilisé par</th></tr></thead><tbody>
          {(codesO ?? []).map((c) => <tr key={c.code}><td><code className="code">{c.code}</code></td><td>{c.plan} · {c.jours} j</td><td>{c.lot ?? "—"}</td><td>{c.used_by ? `${emailDe.get(c.used_by) ?? "?"} (${fr(c.used_at)})` : "libre"}</td></tr>)}
        </tbody></table></div>
      </section>

      <section className="bloc">
        <h2>Établissements des élèves</h2>
        <p className="muted small">Pour choisir les prochains établissements à couvrir.</p>
        <div className="tabw"><table className="tab"><thead><tr><th>Établissement</th><th>Élèves</th></tr></thead><tbody>
          {Array.from(parEtab).sort((a, b) => b[1] - a[1]).map(([k, n]) => <tr key={k}><td>{k}</td><td>{n}</td></tr>)}
        </tbody></table></div>
      </section>

      <section className="bloc">
        <h2>Codes d&apos;invitation</h2>
        <div className="tabw"><table className="tab"><thead><tr><th>Code</th><th>Créé par</th><th>Utilisations</th></tr></thead><tbody>
          {I.map((i) => <tr key={i.code}><td><code className="code">{i.code}</code></td><td>{i.owner === user!.id ? "toi" : emailDe.get(i.owner) ?? "—"}</td><td>{i.uses} / {i.max_uses}</td></tr>)}
        </tbody></table></div>
      </section>
    </main>
  );
}
