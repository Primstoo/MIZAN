// Contrôle qualité d'un module (chaîne de production v2, décision D34).
//
//   node scripts/controler-module.mjs reseaux-m351      (un module)
//   node scripts/controler-module.mjs --tous            (tableau de tous les modules)
//
// Ce que le script vérifie, notion par notion :
// - assez d'items VÉRIFIÉS par la page (QCM + réponses saisies + générateurs) pour que la maîtrise veuille dire quelque chose ;
// - au moins un item de niveau « appliquer » (réponse saisie ou générateur) pour les notions d'importance ≥ 4 ;
// - QCM devinables : bonne réponse nettement plus longue que les autres, mots absolus seulement dans les mauvaises
//   réponses, options en double, « Toutes / Aucune » qui n'est jamais la bonne réponse ;
// - part d'exercices auto-notés (ils ne comptent plus pour la maîtrise) ;
// - présence d'un profil d'examen (`examen` dans module.json) et d'un journal des contrôles (controles.md).
// Sortie : un rapport lisible et un code de retour 1 si une notion d'importance 5 n'atteint pas le minimum.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCES = path.join(RACINE, "content", "sources");

// Minimum d'items vérifiés par notion selon son importance (QCM + saisies + générateurs).
const MIN = { 5: { verif: 8, appliquer: 2 }, 4: { verif: 6, appliquer: 1 }, 3: { verif: 4, appliquer: 0 }, 2: { verif: 3, appliquer: 0 }, 1: { verif: 2, appliquer: 0 } };
const ABSOLU = /\b(toujours|jamais|uniquement|seulement|aucun cas|tous les cas|obligatoirement|impossible)\b/i;
const RENVOI = /^(toutes|aucune|les deux|a et b|ni l|les trois|tout cela)|ci-dessus|pr[ée]c[ée]dentes?\b/i;

const tag = (t) => { const m = /^\{(\w+)(?:@\d+)?\}\s*/.exec(t); return m ? [m[1], t.slice(m[0].length)] : [null, t]; };
const brut = (t) => t.replace(/<[^>]+>|\*\*|`|\$/g, "").trim();

function analyser(slug) {
  const dir = path.join(SOURCES, slug);
  const mod = JSON.parse(fs.readFileSync(path.join(dir, "module.json"), "utf8"));
  const fichiers = (mod.chapitres || fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort()).filter((f) => fs.existsSync(path.join(dir, f)));
  const notions = new Map();
  const declarees = mod.notions?.length ? mod.notions : null;
  const N = (id, t = id, imp = 3) => { if (!notions.has(id)) notions.set(id, { id, t, imp, qcm: 0, saisie: 0, gen: 0, auto: 0 }); return notions.get(id); };
  if (declarees) declarees.forEach((n) => N(n.id, n.t, n.imp));
  const alertes = [];
  let qcmTot = 0, plusLongue = 0, exTot = 0, exAuto = 0;

  for (const f of fichiers) {
    const txt = fs.readFileSync(path.join(dir, f), "utf8");
    const fm = /^---\n([\s\S]*?)\n---/.exec(txt)?.[1] ?? "";
    const chId = /^id:\s*(\S+)/m.exec(fm)?.[1] ?? f;
    const chImp = Number(/^importance:\s*(\d)/m.exec(fm)?.[1] ?? 3);
    const chT = /^titre:\s*(.+)$/m.exec(fm)?.[1] ?? chId;
    const def = declarees ? (notions.get(chId) ?? null) : N(chId, chT, chImp);   // comme le constructeur : un item sans {notion} appartient au chapitre
    for (const [, kind, , corps] of txt.matchAll(/```(\w+)([^\n]*)\n([\s\S]*?)```/g)) {
      if (kind === "qcm") {
        for (const bloc of corps.split(/\n(?=\? )/)) {
          const lignes = bloc.split("\n").map((l) => l.trim());
          if (!lignes[0]?.startsWith("?")) continue;
          const [nid, q] = tag(lignes[0].slice(1).trim());
          const n = nid ? N(nid) : def; if (!n) continue;
          const opts = lignes.filter((l) => /^[+-] /.test(l)).map((l) => ({ bon: l[0] === "+", t: brut(l.slice(2)), src: l.slice(2).trim() }));
          if (!opts.some((o) => o.bon)) continue;
          n.qcm++; qcmTot++;
          const bon = opts.find((o) => o.bon), autres = opts.filter((o) => !o.bon);
          const lMax = Math.max(...autres.map((o) => o.t.length));
          if (bon.t.length > lMax * 1.5 && bon.t.length - lMax > 15) { plusLongue++; alertes.push(`${f} · réponse nettement plus longue : « ${brut(q).slice(0, 70)} »`); }
          if (autres.length && autres.every((o) => ABSOLU.test(o.t)) && !ABSOLU.test(bon.t)) alertes.push(`${f} · mots absolus seulement dans les fausses : « ${brut(q).slice(0, 70)} »`);
          if (new Set(opts.map((o) => o.src.toLowerCase())).size < opts.length) alertes.push(`${f} · options en double : « ${brut(q).slice(0, 70)} »`);
          if (opts.length < 3) alertes.push(`${f} · moins de 3 options : « ${brut(q).slice(0, 70)} »`);
          if (autres.some((o) => RENVOI.test(o.t)) && !RENVOI.test(bon.t)) alertes.push(`${f} · « Toutes / Aucune » piège facile (jamais la bonne) : « ${brut(q).slice(0, 70)} »`);
        }
      } else if (kind === "exercice") {
        for (const bloc of corps.split(/\n(?=\? )/)) {
          if (!bloc.trim().startsWith("?")) continue;
          const [nid] = tag(bloc.trim().slice(1).trim());
          const n = nid ? N(nid) : def; if (!n) continue;
          exTot++;
          if (/^reponse:/m.test(bloc)) n.saisie++; else { n.auto++; exAuto++; }
        }
      } else if (kind === "outil") {
        // Générateur : un outil qui appelle noter("<notion>", …) produit des items vérifiés renouvelés.
        for (const [, nid] of corps.matchAll(/noter\(\s*["'](\w+)["']/g)) N(nid).gen += 3;
      }
    }
  }

  const lignes = [...notions.values()].map((n) => {
    const verif = n.qcm + n.saisie + n.gen, appl = n.saisie + n.gen, min = MIN[n.imp] ?? MIN[3];
    const manque = [];
    if (verif < min.verif) manque.push(`${min.verif - verif} item(s) vérifié(s)`);
    if (appl < min.appliquer) manque.push(`${min.appliquer - appl} « appliquer » (saisie/générateur)`);
    return { ...n, verif, appl, manque };
  });
  return {
    slug, titre: mod.titre, lignes, alertes, qcmTot, plusLongue, exTot, exAuto,
    examen: !!mod.examen, controles: fs.existsSync(path.join(dir, "controles.md")),
    bloquant: lignes.filter((l) => l.imp >= 5 && l.manque.length).length,
  };
}

const pc = (a, b) => (b ? Math.round((100 * a) / b) : 0) + " %";
const arg = process.argv[2];
if (!arg) { console.error("Usage : node scripts/controler-module.mjs <slug> | --tous"); process.exit(2); }

if (arg === "--tous") {
  const slugs = fs.readdirSync(SOURCES).filter((d) => fs.existsSync(path.join(SOURCES, d, "module.json"))).sort();
  console.log("module".padEnd(26) + "notions  sous-dotées  imp5 KO  QCM  réponse longue  exo auto-notés  profil exam");
  for (const s of slugs) {
    const r = analyser(s);
    console.log(s.padEnd(26) + String(r.lignes.length).padStart(7) + String(r.lignes.filter((l) => l.manque.length).length).padStart(13) + String(r.bloquant).padStart(9) + String(r.qcmTot).padStart(5) + pc(r.plusLongue, r.qcmTot).padStart(16) + pc(r.exAuto, r.exTot).padStart(16) + (r.examen ? "  oui" : "  non").padStart(13));
  }
  process.exit(0);
}

const r = analyser(arg);
console.log(`\n${r.titre} (${r.slug})\n`);
console.log("Notion".padEnd(58) + "imp  QCM  saisie  gén.  auto  → manque");
for (const l of r.lignes.sort((a, b) => b.imp - a.imp))
  console.log(`${(l.manque.length ? "✘ " : "✔ ") + l.t.slice(0, 54)}`.padEnd(58) + `${l.imp}`.padStart(3) + `${l.qcm}`.padStart(5) + `${l.saisie}`.padStart(8) + `${l.gen}`.padStart(6) + `${l.auto}`.padStart(6) + (l.manque.length ? "  → " + l.manque.join(", ") : ""));
console.log(`\nQCM : ${r.qcmTot} · réponse nettement plus longue : ${r.plusLongue} (${pc(r.plusLongue, r.qcmTot)})`);
console.log(`Exercices : ${r.exTot} · auto-notés (hors maîtrise) : ${r.exAuto} (${pc(r.exAuto, r.exTot)})`);
console.log(`Profil d'examen (module.json → examen) : ${r.examen ? "oui" : "NON : format du prof non calibré"}`);
console.log(`Journal des contrôles (controles.md) : ${r.controles ? "oui" : "non"}`);
if (r.alertes.length) { console.log(`\nQCM à reprendre (${r.alertes.length}) :`); r.alertes.slice(0, 40).forEach((a) => console.log("  - " + a)); if (r.alertes.length > 40) console.log(`  … et ${r.alertes.length - 40} autres`); }
console.log(r.bloquant ? `\n✘ ${r.bloquant} notion(s) d'importance 5 sous le minimum : module NON prêt pour la v2.` : "\n✔ Toutes les notions d'importance 5 atteignent le minimum.");
process.exit(r.bloquant ? 1 : 0);
