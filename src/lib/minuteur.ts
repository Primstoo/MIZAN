"use client";
import { useCallback, useEffect, useState } from "react";

// Minuteur Pomodoro partagé : la page /pomodoro et la barre des modules lisent le même état.
// On garde l'heure de fin (et non un compte à rebours) dans le localStorage : le minuteur continue
// quand on change de page ou de module, et deux onglets restent d'accord.
export type Phase = "travail" | "pause";
export type Etat = { phase: Phase; travail: number; fin: number | null; reste: number };

const CLE = "tl-minuteur";
const PAUSE = 5;
const defaut = (travail = 25): Etat => ({ phase: "travail", travail, fin: null, reste: travail * 60 });

function lire(): Etat {
  try {
    const e = JSON.parse(localStorage.getItem(CLE) || "null");
    if (e && (e.phase === "travail" || e.phase === "pause") && e.travail >= 1 && e.travail <= 60) return e;
  } catch { /* stockage indisponible */ }
  return defaut();
}
function ecrire(e: Etat) {
  try { localStorage.setItem(CLE, JSON.stringify(e)); } catch { /* stockage indisponible */ }
}

// Secondes restantes à l'instant t.
export const restant = (e: Etat, t = Date.now()) => (e.fin ? Math.max(0, Math.ceil((e.fin - t) / 1000)) : e.reste);

// Fin de phase : on enchaîne sur l'autre phase, à l'arrêt (l'élève relance quand il est prêt).
function suivante(e: Etat): Etat {
  const phase: Phase = e.phase === "travail" ? "pause" : "travail";
  return { phase, travail: e.travail, fin: null, reste: (phase === "travail" ? e.travail : PAUSE) * 60 };
}

export function useMinuteur() {
  const [etat, setEtat] = useState<Etat>(defaut);
  const [, tic] = useState(0);
  const maj = useCallback((e: Etat) => { ecrire(e); setEtat(e); }, []);

  useEffect(() => {
    setEtat(lire());
    const ecoute = (ev: StorageEvent) => { if (ev.key === CLE) setEtat(lire()); };
    window.addEventListener("storage", ecoute);
    return () => window.removeEventListener("storage", ecoute);
  }, []);

  useEffect(() => {
    if (!etat.fin) return;
    const t = setInterval(() => {
      if (restant(etat) > 0) { tic((n) => n + 1); return; }
      try { navigator.vibrate?.(400); } catch { /* sans vibreur */ }
      // Un seul onglet enchaîne : les autres relisent l'état écrit.
      const actuel = lire();
      maj(actuel.fin === etat.fin ? suivante(actuel) : actuel);
    }, 1000);
    return () => clearInterval(t);
  }, [etat, maj]);

  const s = restant(etat);
  return {
    etat,
    secondes: s,
    texte: `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`,
    marche: !!etat.fin,
    demarrer: () => maj({ ...etat, fin: Date.now() + restant(etat) * 1000 }),
    arreter: () => maj({ ...etat, fin: null, reste: restant(etat) }),
    recommencer: (travail = etat.travail) => maj(defaut(travail)),
  };
}
