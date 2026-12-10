import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { chargerMaitrise, chargerParcours } from "@/lib/parcours";
import { notePrevue } from "@/lib/maitrise";

// Onglet Examens : toutes les dates au même endroit, modifiables en un toucher,
// avec la note prévue de chaque module et l'accès aux examens blancs.
export const metadata = { title: "Mes examens" };

export default async function Examens() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  const [p, maitrise] = await Promise.all([chargerParcours(user!), chargerMaitrise(user!)]);
  if (!p.profil) redirect("/app/bienvenue");
  const modifier = "/app/bienvenue?etape=examens&retour=/app/examens";
  const jourFr = (x: string) => new Date(x + "T12:00:00Z").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  const nf = (n: number) => String(n).replace(".", ",");
  const premier = p.examens[0];

  return (
    <main className="page">
      <header>
        <p className="eyebrow">{[p.profil.semestre, p.profil.etablissement].filter(Boolean).join(" · ")}</p>
        <h1>Mes examens</h1>
      </header>

      {p.examens.length ? (
        <ul className="ex-liste">
          {p.examens.map((e) => {
            const mc = maitrise[e.module_slug];
            const np = mc && mc.testes ? notePrevue(mc) : null;
            const titre = e.module!.titre.split(" (")[0];
            return (
              <li key={e.module_slug} className="ex-carte">
                <a href={`/app/module/${e.module_slug}`} className="ex-infos">
                  <strong>{titre}</strong>
                  <span className="small muted">{jourFr(e.exam_date)} · J-{e.reste}</span>
                  <span className={`chip ${e.estimee ? "amber" : ""}`}>{e.estimee ? "Date estimée" : "Date confirmée"}</span>
                </a>
                <div className="ex-note">
                  <strong>{np ? nf(np.note) : "–"}</strong>
                  <span className="small muted">note prévue</span>
                </div>
                <a href={modifier} className="ex-modif" aria-label={`Modifier la date de ${titre}`}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" /></svg>
                </a>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="card soft stack">
          <p><strong>Aucune date d&apos;examen pour l&apos;instant.</strong></p>
          <p className="small muted">Ajoute-en une : je calcule ta note prévue et je prépare ta séance chaque jour.</p>
        </div>
      )}

      <a href={modifier} className="ex-ajout">{p.examens.length ? "+ Ajouter ou retirer un module" : "+ Ajouter une date d’examen"}</a>

      <section className="rg" aria-labelledby="ex-entrainer">
        <h2 id="ex-entrainer">S&apos;entraîner</h2>
        <div className="rg-carte">
          {premier && <a href={`/app/blanc/${premier.module_slug}`} className="rg-ligne"><span>Examen blanc chronométré</span><small>{premier.module!.titre.split(" (")[0]} <span aria-hidden="true">›</span></small></a>}
          <a href="/app/progres" className="rg-ligne"><span>Ma progression détaillée</span><small><span aria-hidden="true">›</span></small></a>
        </div>
      </section>
    </main>
  );
}
