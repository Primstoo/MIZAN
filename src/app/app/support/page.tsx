import { envoyerSupport } from "../actions";
import { lienWhatsApp, SUPPORT_WHATSAPP } from "@/lib/contact";

// Contacter le support : un formulaire simple ; le message arrive sur le téléphone de l'équipe.
export const metadata = { title: "Contacter le support" };

const SUJETS = ["Un bug", "Mon compte ou mon offre", "Un cours ou un module", "Infos de la fac", "Une idée", "Autre"];

export default async function Support(props: { searchParams: Promise<{ ok?: string; erreur?: string }> }) {
  const { ok, erreur } = await props.searchParams;
  return (
    <main className="page narrow-m">
      <a href="/app/moi" className="small muted">‹ Moi</a>
      <h1>Contacter le support</h1>
      {ok ? (
        <div className="card soft stack" role="status">
          <p><strong>Message envoyé.</strong> On te répond au plus vite, en général dans la journée.</p>
          <a href="/app/moi" className="btn alt" style={{ alignSelf: "flex-start" }}>Retour</a>
        </div>
      ) : (
        <form action={envoyerSupport} className="stack" style={{ marginTop: 12 }}>
          <p className="muted small">Un souci, une question, une idée ? Écris-nous ici, le message arrive directement sur notre téléphone.</p>
          <label htmlFor="sujet">Sujet</label>
          <select id="sujet" name="sujet" defaultValue="Un bug">{SUJETS.map((s) => <option key={s}>{s}</option>)}</select>
          <label htmlFor="message">Ton message</label>
          <textarea id="message" name="message" rows={6} maxLength={1500} required minLength={3} placeholder="Explique ce qui se passe, sur quelle page, et ce que tu attendais." />
          {erreur && <p className="alert bad" role="alert">Écris au moins quelques mots.</p>}
          <button className="btn big">Envoyer</button>
          <p className="small muted">Tu préfères WhatsApp ? <a href={lienWhatsApp(SUPPORT_WHATSAPP, "[Support ToumaiLearn] ")}>Écris-nous directement</a>.</p>
        </form>
      )}
    </main>
  );
}
