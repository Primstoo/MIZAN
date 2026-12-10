import { createClient } from "@/lib/supabase/server";
import { estAdmin } from "@/lib/acces";
import { chargerParcours } from "@/lib/parcours";
import Mascotte, { estMascotte, MASCOTTES } from "@/components/Mascotte";
import Theme from "./Theme";
import Deconnexion from "../Deconnexion";
import { NOMS, offreDe } from "@/lib/offres";
import Notifications from "./Notifications";

export const metadata = { title: "Mon compte" };

// Moi = page de réglages en liste groupée (modèle Réglages iOS / Duolingo) :
// une ligne = un réglage, qui s'ouvre seul (/app/bienvenue?etape=…) sans repasser par l'inscription.
function Ligne({ href, label, valeur }: { href: string; label: string; valeur?: string }) {
  return (
    <a href={href} className="rg-ligne">
      <span>{label}</span>
      <small>{valeur ? `${valeur} ` : ""}<span aria-hidden="true">›</span></small>
    </a>
  );
}

export default async function Moi() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  const p = await chargerParcours(user!);
  const offre = await offreDe(user!.id);
  const mascotte = estMascotte(p.profil?.mascotte) ? p.profil.mascotte : "toumai";
  const nomGuide = MASCOTTES.find((m) => m.id === mascotte)?.nom ?? "";
  const minutes = p.profil?.minutes_jour ?? 60;
  const duree = minutes >= 120 ? "2 h et plus" : minutes >= 60 ? "1 h" : `${minutes} min`;

  return (
    <main className="page">
      <header className="salut">
        <Mascotte id={mascotte} taille={48} />
        <div>
          <h1>{p.profil?.prenom || "Mon compte"}</h1>
          <p className="muted small">{user?.email}{p.profil?.filiere ? ` · ${p.profil.filiere}` : ""}</p>
        </div>
      </header>

      <section className="rg" aria-labelledby="rg-etudes">
        <h2 id="rg-etudes">Mes études</h2>
        <div className="rg-carte">
          <Ligne href="/app/bienvenue?etape=etablissement" label="Établissement et semestre"
            valeur={[p.profil?.etablissement, p.profil?.semestre].filter(Boolean).join(" · ") || "À renseigner"} />
          <Ligne href="/app/bienvenue?etape=temps" label="Temps par jour" valeur={duree} />
          <Ligne href="/app/examens" label="Modules et dates d’examen" valeur={p.examens.length ? `${p.examens.length} examen${p.examens.length > 1 ? "s" : ""}` : "À ajouter"} />
        </div>
      </section>

      <section className="rg" aria-labelledby="rg-espace">
        <h2 id="rg-espace">Mon espace</h2>
        <div className="rg-carte">
          <Ligne href="/app/supports" label="Mes supports" valeur="Déposer un cours" />
          <Ligne href="/app/contribuer" label="Partager mes cours" />
          <Ligne href="/app/infos" label="Infos de la fac" />
          <Ligne href="/app/live" label="Séances live" />
          <Ligne href="/pomodoro" label="Minuteur Pomodoro" />
        </div>
      </section>

      <section className="rg" aria-labelledby="rg-compte">
        <h2 id="rg-compte">Compte</h2>
        <div className="rg-carte">
          <Ligne href="/app/offres" label="Mon offre" valeur={NOMS[offre.plan]} />
          <Ligne href="/app/bienvenue?etape=profil" label="Prénom et guide" valeur={nomGuide} />
          <div className="rg-ligne rg-bloc"><span>Apparence</span><Theme /></div>
          <div className="rg-ligne rg-bloc"><span>Notifications</span><Notifications /></div>
          <Ligne href="/app/support" label="Contacter le support" />
          <Ligne href="/app?visite=1" label="Revoir le tutoriel" />
          {estAdmin(user) && <Ligne href="/app/admin" label="Suivi admin" />}
        </div>
      </section>

      <div className="rg-fin"><Deconnexion /></div>
    </main>
  );
}
