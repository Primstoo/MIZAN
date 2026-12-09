"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Mascotte, { type MascotteId } from "@/components/Mascotte";
import { createClient } from "@/lib/supabase/client";
import { VISITE, NOUVEAUTES, VERSION_NOUVEAUTES, type Etape } from "@/components/nouveautes";

// Visite guidée, une seule fois après l'inscription : le guide choisi présente chaque bouton, avec son ton à lui.
// Les élèves qui l'ont déjà vue reçoivent une fois le tour « Quoi de neuf » (VERSION_NOUVEAUTES).
// Relançables depuis Moi › Réglages : /app?visite=1 et /app?nouveautes=1.
const CLE = "tl-visite";
const CLE_NEUF = "tl-nouveautes";

type Tour = { etapes: Etape[]; titre: string };

export default function Visite({ mascotte, prenom, vue: dejaVue, nouveautes: neufVu }: { mascotte: MascotteId; prenom: string; vue: boolean; nouveautes: number }) {
  const chemin = usePathname();
  const [tour, setTour] = useState<Tour | null>(null);
  const [etape, setEtape] = useState(-1); // -1 = fermée
  const [zone, setZone] = useState<{ h: number; g: number; l: number; t: number } | null>(null);

  useEffect(() => {
    if (chemin !== "/app") return;
    const q = new URLSearchParams(window.location.search);
    let vue = dejaVue, neuf = neufVu;
    try {
      vue = vue || localStorage.getItem(CLE) === "1";
      neuf = Math.max(neuf, Number(localStorage.getItem(CLE_NEUF) || 0));
    } catch {}
    let choisi: Tour | null = null;
    if (q.get("visite") === "1" || !vue) choisi = { etapes: VISITE, titre: "Visite guidée" };
    else if (q.get("nouveautes") === "1" || neuf < VERSION_NOUVEAUTES) choisi = { etapes: NOUVEAUTES, titre: "Quoi de neuf" };
    if (!choisi) return;
    setTour(choisi);
    setEtape(0);
    // Notée comme vue dès qu'elle s'ouvre, sur le compte (et pas seulement sur ce téléphone) :
    // elle ne revient plus après une reconnexion, sur un autre appareil ou dans l'appli installée.
    // La visite complète couvre aussi les nouveautés du moment.
    try { localStorage.setItem(CLE, "1"); localStorage.setItem(CLE_NEUF, String(VERSION_NOUVEAUTES)); } catch {}
    if (!dejaVue || neufVu < VERSION_NOUVEAUTES) createClient().auth.updateUser({ data: { visite: true, nouveautes: VERSION_NOUVEAUTES } }).catch(() => {});
  }, [chemin, dejaVue, neufVu]);

  // Étape avec un élément montré : tout le reste est flouté. Sans « libre », la visite n'avance que si l'élève appuie dessus.
  useEffect(() => {
    setZone(null);
    if (etape < 0 || !tour) return;
    const e = tour.etapes[etape];
    let el: HTMLElement | null = null;
    for (const s of e?.cible ?? []) { el = document.querySelector<HTMLElement>(s); if (el) break; }
    if (!el) return;
    const cible = el;
    cible.classList.add("tl-cible");
    cible.scrollIntoView({ block: "center" });
    const mesurer = () => {
      if (!cible.isConnected) { setZone(null); return; } // ex. bandeau des rappels disparu une fois activés
      const r = cible.getBoundingClientRect();
      setZone({ h: r.top - 8, g: r.left - 8, l: r.width + 16, t: r.height + 16 });
    };
    const appui = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); setEtape((x) => x + 1); };
    mesurer();
    const t = setTimeout(mesurer, 300);
    const i = e.libre ? setInterval(mesurer, 500) : undefined;
    if (!e.libre) cible.addEventListener("click", appui, true);
    window.addEventListener("scroll", mesurer, true);
    window.addEventListener("resize", mesurer);
    return () => {
      clearTimeout(t);
      if (i) clearInterval(i);
      cible.classList.remove("tl-cible");
      cible.removeEventListener("click", appui, true);
      window.removeEventListener("scroll", mesurer, true);
      window.removeEventListener("resize", mesurer);
    };
  }, [etape, tour]);

  function fermer() {
    try { localStorage.setItem(CLE, "1"); localStorage.setItem(CLE_NEUF, String(VERSION_NOUVEAUTES)); } catch {}
    setEtape(-1);
    setTour(null);
    if (/[?&](visite|nouveautes)=1/.test(window.location.search)) window.history.replaceState(null, "", "/app");
  }

  if (!tour || etape < 0 || chemin !== "/app") return null;
  const etapes = tour.etapes;
  const dernier = etape === etapes.length - 1;
  const libre = etapes[etape].libre === true;
  return (
    <>
      {zone ? (
        <>
          <div className="tl-voile" style={{ top: 0, left: 0, right: 0, height: Math.max(0, zone.h) }} />
          <div className="tl-voile" style={{ top: zone.h + zone.t, left: 0, right: 0, bottom: 0 }} />
          <div className="tl-voile" style={{ top: zone.h, height: zone.t, left: 0, width: Math.max(0, zone.g) }} />
          <div className="tl-voile" style={{ top: zone.h, height: zone.t, left: zone.g + zone.l, right: 0 }} />
        </>
      ) : <div className="tl-voile" style={{ inset: 0 }} />}
      <div className="tl-visite" role="dialog" aria-label={tour.titre}>
        <Mascotte id={mascotte} taille={56} decor />
        <div className="tl-visite-bulle">
          <p aria-live="polite">{etapes[etape].textes[mascotte].replace("{p}", prenom || "toi")}</p>
          <div className="row between">
            <span className="small muted">{etape + 1} / {etapes.length}</span>
            {zone && !libre
              ? <strong className="small tl-visite-appui">Appuie dessus pour continuer</strong>
              : <span className="row">
                  {!dernier && <button type="button" className="linkbtn small" onClick={fermer}>Passer</button>}
                  <button type="button" className="btn small" onClick={() => (dernier ? fermer() : setEtape(etape + 1))}>{dernier ? "Compris" : "Suivant"}</button>
                </span>}
          </div>
        </div>
      </div>
    </>
  );
}
