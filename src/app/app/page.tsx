import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { chargerParcours, chargerMaitrise, missionPerso } from "@/lib/parcours";
import { notePrevue } from "@/lib/maitrise";
import Installer from "./Installer";
import Notifications from "./moi/Notifications";
import Toumai from "@/components/Toumai";
import { cartesDuJour, type Carte } from "@/lib/conseils";
import { estMascotte } from "@/components/Mascotte";
import { admin } from "@/lib/acces";
import { apercu, LIBELLE_INFO, type TypeInfo } from "@/lib/infos";

// « Aujourd'hui » : la note prévue comme boussole, la séance du jour, puis ce qui coûte des points.
export const metadata = { title: "Aujourd’hui" };

type InfoFac = { type: TypeInfo; texte_fr: string };
async function derniereInfo(etab: string | null | undefined, semestre: string | null | undefined): Promise<InfoFac | null> {
  if (!etab) return null;
  const depuis = new Date(Date.now() - 14 * 864e5).toISOString();
  let req = admin().from("fac_infos").select("type, texte_fr").eq("etablissement_id", etab).eq("statut", "publiee").gte("created_at", depuis);
  if (semestre && /^[SM]\d{1,2}$/.test(semestre)) req = req.or(`semestre.is.null,semestre.eq.${semestre}`);
  const { data } = await req.order("created_at", { ascending: false }).limit(1);
  return (data?.[0] as InfoFac | undefined) ?? null;
}

export default async function Aujourdhui() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user) return <Visiteur />;
  const [p, maitrise] = await Promise.all([chargerParcours(user!), chargerMaitrise(user!)]);
  if (!p.profil) redirect("/app/bienvenue");

  const cible = p.examens[0];
  const mc = cible ? maitrise[cible.module_slug] : undefined;
  const mission = cible ? missionPerso(p.profil.minutes_jour, cible.reste, mc, cible.module_slug) : null;
  const fait = cible ? p.faitAujourdhui.has(cible.module_slug) : false;
  const note = mc && mc.testes ? notePrevue(mc) : null;
  const appli = Array.isArray(user!.user_metadata?.appli) ? (user!.user_metadata.appli as unknown[]).filter((x): x is string => typeof x === "string") : [];
  const nf = (n: number) => String(n).replace(".", ",");
  const titre = cible ? cible.module!.titre.split(" (")[0] : "";
  const mascotte = estMascotte(p.profil.mascotte) ? p.profil.mascotte : "toumai";
  const salut = p.profil.prenom ? `Salut ${p.profil.prenom}` : "Salut";
  // Cartes de la mascotte selon la situation.
  const faible = mc?.faibles.find((f) => f.statut === "fragile") ?? mc?.faibles[0];
  const cartes: Carte[] = !cible ? cartesDuJour()
    : !note ? [{ etiquette: "Toumaï te dit", texte: "Un premier quiz de 5 minutes, et je te dis où tu en es.", action: { label: "Faire un quiz", href: `/app/m/${cible.module_slug}` } }, ...cartesDuJour()]
    : [...(faible ? [{ etiquette: "Toumaï te dit", texte: faible.statut === "fragile" ? `${faible.t} te coûte des points : ${Math.round((faible.score ?? 0) * 100)} % de réussite. On le revoit 10 minutes ?` : `${faible.t} n'est pas encore vu. On s'y met 10 minutes ?`, action: { label: "Revoir maintenant", href: `/app/module/${cible.module_slug}` } }] : []), ...(fait ? cartesDuJour() : [])];
  // Dernière info de la fac (Miroir Darija) des 14 derniers jours, pour son établissement et son semestre.
  const info = await derniereInfo(p.profil.etablissement_id, p.profil.semestre);
  const duree = p.profil.minutes_jour >= 120 ? "2 h" : p.profil.minutes_jour + " min";

  return (
    <main className="page tl">
      <header className="tl-haut">
        {cible ? <a href={`/app/module/${cible.module_slug}`} className="tl-pastille">{titre} ›</a> : <h1 className="tl-salut">{salut}</h1>}
        {cible && <a href="/app/examens" className="tl-compte" aria-label={`Examen dans ${cible.reste} jours : voir ou modifier mes dates`}>Examen {cible.estimee ? "≈ " : ""}dans {cible.reste} jour{cible.reste > 1 ? "s" : ""} ›</a>}
      </header>
      <Notifications bandeau />
      {/* Raccourci permanent vers Infos de la fac : la dernière annonce s'il y en a une, sinon comment les recevoir. */}
      <a href="/app/infos" className="tl-pastille" style={{ display: "block", padding: "10px 16px", margin: "12px 0", fontWeight: 400 }}>
        {info ? <>
          <strong>Infos de la fac · {LIBELLE_INFO[info.type]}</strong><br />
          <span className="small">{apercu(info.texte_fr)}</span> <span className="small muted">Tout voir ›</span>
        </> : <>
          <strong>Infos de la fac</strong><br />
          <span className="small">Les annonces de ta promo, traduites en français.</span> <span className="small muted">Comment les recevoir ›</span>
        </>}
      </a>

      {cible && (
        <section className="tl-note">
          <p className="tl-lbl">Ta note prévue si l&apos;examen était demain</p>
          {note ? (
            <>
              <div className="tl-note-ligne">
                <span className="tl-chiffre">{nf(note.note)}</span><span className="tl-sur">/ 20</span>
              </div>
            </>
          ) : (
            <p className="tl-vide">Elle s&apos;affichera après ton premier quiz.</p>
          )}
        </section>
      )}

      {cible && mission ? (
        <section className="tl-seance">
          <div className="tl-seance-haut"><span>{fait ? "Séance du jour, déjà commencée" : "Séance du jour"}</span><span>{duree}</span></div>
          <h2>{titre}</h2>
          {mission.urgent && <p className="tl-seance-info">Examen dans moins de deux semaines : place aux conditions réelles.</p>}
          <a href={`/app/m/${cible.module_slug}`} className="tl-btn sombre">{fait ? "Continuer" : "Commencer"}</a>
        </section>
      ) : (
        <>
          <Toumai cartes={cartes} mascotte={mascotte} />
          <section className="tl-seance">
            <p className="tl-seance-haut"><span>Pour commencer</span></p>
            <h2>Ajoute ta date d&apos;examen</h2>
            <p className="tl-seance-info">Je calcule ta note prévue et je prépare ta séance chaque jour.</p>
            <a href="/app/bienvenue?etape=examens&retour=/app/examens" className="tl-btn sombre">Ajouter ma date</a>
          </section>
        </>
      )}

      {cible && <Toumai cartes={cartes} mascotte={mascotte} />}
      <Installer deja={appli} />
    </main>
  );
}

// Visiteur (« Découvrir sans compte ») : conseils de la mascotte, la note prévue comme raison de s'inscrire.
function Visiteur() {
  return (
    <main className="page tl">
      <header className="tl-haut"><h1 className="tl-salut">Bienvenue</h1><a href="/login?mode=connexion" className="tl-cnx">Se connecter</a></header>
      <Toumai cartes={cartesDuJour(true)} />
      <section className="tl-seance">
        <p className="tl-seance-haut"><span>Ta note prévue</span></p>
        <h2>Crée ton compte pour la voir</h2>
        <p className="tl-seance-info">Compte à rebours, séance du jour et points faibles, calculés pour toi.</p>
        <a href="/login?mode=inscription" className="tl-btn sombre">Créer mon compte</a>
      </section>
    </main>
  );
}
