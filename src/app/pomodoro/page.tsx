"use client";
import { useEffect } from "react";
import { useMinuteur } from "@/lib/minuteur";

// Minuteur Pomodoro : 25 min de travail, 5 de pause (ou ?min=10 pour une petite séance).
// Même état que le mini-minuteur des modules : on peut lancer ici et continuer dans un cours.
export default function Pomodoro() {
  const m = useMinuteur();
  const { recommencer, marche } = m;
  useEffect(() => {
    const min = Number(new URLSearchParams(location.search).get("min"));
    if (min >= 1 && min <= 60 && !marche) recommencer(min);
    // Lu une seule fois à l'ouverture : un minuteur déjà lancé n'est jamais remis à zéro.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pause = m.etat.phase === "pause";
  return (
    <main className="page narrow pomo">
      <a href="/app" className="linkbtn">‹ Retour</a>
      <p className="tm-etq">{pause ? "Pause" : "Concentration"}</p>
      <p className="pomo-t" role="timer" aria-live="off">{m.texte}</p>
      <p className="muted">{pause ? "Lève-toi, bois un verre d'eau." : "Téléphone retourné, une seule tâche. Le minuteur reste visible dans tes cours."}</p>
      <div className="row" style={{ justifyContent: "center" }}>
        <button className="btn" onClick={m.marche ? m.arreter : m.demarrer}>{m.marche ? "Pause" : "Démarrer"}</button>
        <button className="btn alt" onClick={() => m.recommencer()}>Recommencer</button>
      </div>
    </main>
  );
}
