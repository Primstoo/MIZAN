"use client";
import { useState } from "react";
import { evaluerFeynman } from "../actions";
import type { Retour } from "@/lib/feynman";

const MIN = 80, MAX = 4000;

// Deux temps : l'élève explique, le tuteur corrige et pose une question ; l'élève y répond, le tuteur réévalue l'ensemble.
export default function Exercice({ slug, notion }: { slug: string; notion: string }) {
  const [explication, setExplication] = useState("");
  const [reponse, setReponse] = useState("");
  const [retours, setRetours] = useState<Retour[]>([]);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const [restant, setRestant] = useState<number | null>(null);

  const premier = retours[0], second = retours[1];
  async function corriger(avecReponse: boolean) {
    setEnvoi(true); setErreur("");
    const r = await evaluerFeynman({ slug, notion, explication, ...(avecReponse ? { question: premier.question, reponse } : {}) })
      .catch(() => ({ erreur: "Connexion impossible. Réessaie." }));
    setEnvoi(false);
    if ("erreur" in r) { setErreur(r.erreur); return; }
    setRetours((x) => [...x, r.retour]); setRestant(r.restant);
  }

  if (!premier) {
    const n = explication.trim().length;
    return (
      <form className="bloc" onSubmit={(e) => { e.preventDefault(); corriger(false); }}>
        <div className="card">
          <p className="small" style={{ margin: 0 }}><strong>Explique cette notion à un camarade qui débute.</strong> Sans regarder le cours : des mots simples, la définition dans tes termes, un exemple concret, et à quoi ça sert.</p>
        </div>
        <textarea className="feynman-zone" value={explication} onChange={(e) => setExplication(e.target.value)} rows={10} maxLength={MAX}
          placeholder="Imagine que tu parles à quelqu'un qui n'a jamais vu ce chapitre…" aria-label="Ton explication" />
        <div className="row between">
          <span className="small muted">{n < MIN ? `Encore ${MIN - n} caractères au minimum` : `${n} caractères`}</span>
          <button className="btn" disabled={envoi || n < MIN}>{envoi ? "Le tuteur lit…" : "Faire corriger"}</button>
        </div>
        {erreur && <p className="small bad-t" role="alert">{erreur}</p>}
      </form>
    );
  }

  return (
    <div className="bloc">
      <Bilan r={premier} titre="Ton explication" />
      {!second ? (
        premier.question && (
          <form className="card" onSubmit={(e) => { e.preventDefault(); corriger(true); }}>
            <p style={{ margin: "0 0 8px" }}><strong>Ton camarade demande :</strong> « {premier.question} »</p>
            <textarea className="feynman-zone" value={reponse} onChange={(e) => setReponse(e.target.value)} rows={5} maxLength={MAX} aria-label="Ta réponse" placeholder="Réponds-lui simplement…" />
            <div className="row between">
              <a href={`/app/feynman/${slug}`} className="btn alt small">Autre notion</a>
              <button className="btn" disabled={envoi || reponse.trim().length < 20}>{envoi ? "Le tuteur lit…" : "Répondre"}</button>
            </div>
            {erreur && <p className="small bad-t" role="alert">{erreur}</p>}
          </form>
        )
      ) : (
        <>
          <Bilan r={second} titre="Après ta réponse" />
          <div className="row">
            <a href={`/app/feynman/${slug}`} className="btn">Autre notion</a>
            <a href={`/app/m/${slug}`} className="btn alt">Retour au cours</a>
          </div>
        </>
      )}
      {restant !== null && <p className="small muted">Questions au tuteur restantes aujourd&apos;hui : {restant}</p>}
    </div>
  );
}

function Bilan({ r, titre }: { r: Retour; titre: string }) {
  const ton = r.note >= 8 ? "good" : r.note >= 5 ? "amber" : "bad";
  const bloc = (t: string, l: string[], c: string) => l.length > 0 && (
    <><p className={`small ${c}`} style={{ margin: "10px 0 2px" }}><strong>{t}</strong></p><ul className="small" style={{ margin: 0 }}>{l.map((x) => <li key={x}>{x}</li>)}</ul></>
  );
  return (
    <div className="card">
      <div className="row between"><strong>{titre}</strong><span className={`chip ${ton}`}>{r.note}/10</span></div>
      {r.bilan && <p style={{ margin: "8px 0 0" }}>{r.bilan}</p>}
      {bloc("✓ Clair et juste", r.solide, "")}
      {bloc("＋ Il manque", r.manques, "")}
      {bloc("✗ À corriger", r.erreurs, "bad-t")}
    </div>
  );
}
