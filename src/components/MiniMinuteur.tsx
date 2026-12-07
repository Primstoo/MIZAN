"use client";
import { useMinuteur } from "@/lib/minuteur";

// Minuteur Pomodoro dans la barre d'un module : il tourne pendant que l'élève lit le cours.
export default function MiniMinuteur() {
  const m = useMinuteur();
  const pause = m.etat.phase === "pause";
  return (
    <button type="button" className={`mini-minuteur${m.marche ? " actif" : ""}${pause ? " pause" : ""}`}
      onClick={m.marche ? m.arreter : m.demarrer}
      title={m.marche ? "Mettre en pause" : pause ? "Lancer la pause" : "Lancer un pomodoro"}
      aria-label={`${pause ? "Pause" : "Concentration"} : ${m.texte}. ${m.marche ? "Mettre en pause" : "Démarrer"}`}>
      <span aria-hidden="true">{m.marche ? "⏸" : "▶"}</span> {pause ? "☕ " : "🍅 "}{m.texte}
    </button>
  );
}
