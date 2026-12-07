import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { admin } from "@/lib/acces";
import { getModule } from "@/lib/modules";
import { notion, notionsDe } from "@/lib/feynman";
import Exercice from "./Exercice";

export const dynamic = "force-dynamic";
export const maxDuration = 60; // la correction peut essayer plusieurs modèles à la suite

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  return { title: `Méthode Feynman · ${getModule(params.slug)?.titre.split(" (")[0] ?? ""}` };
}

// Méthode Feynman : choisir une notion du module, puis l'expliquer comme à un camarade.
export default async function Feynman(props: { params: Promise<{ slug: string }>; searchParams: Promise<{ n?: string }> }) {
  const [{ slug }, { n: id }] = await Promise.all([props.params, props.searchParams]);
  const m = getModule(slug);
  if (!m || !notionsDe(slug).length) notFound();
  const titre = m.titre.split(" (")[0];
  const choisie = id ? notion(slug, id) : null;

  if (choisie) {
    return (
      <main className="page narrow-m">
        <a href={`/app/feynman/${slug}`} className="small muted">← Autres notions</a>
        <span className="k bloc">{titre} · Méthode Feynman</span>
        <h1 className="page-title" style={{ margin: "2px 0 8px" }}>{choisie.t}</h1>
        <Exercice slug={slug} notion={choisie.id} />
      </main>
    );
  }

  const { data: { user } } = await (await createClient()).auth.getUser();
  const { data: essais } = await admin().from("feynman").select("notion, note").eq("user_id", user!.id).eq("module_slug", slug).order("created_at", { ascending: false });
  const derniere = new Map<string, number>();
  for (const e of essais ?? []) if (!derniere.has(e.notion as string)) derniere.set(e.notion as string, e.note as number);
  const notions = [...notionsDe(slug)].sort((a, b) => b.imp - a.imp);

  return (
    <main className="page narrow-m">
      <a href={`/app/m/${slug}`} className="small muted">← {titre}</a>
      <h1 className="page-title" style={{ margin: "6px 0 4px" }}>Méthode Feynman</h1>
      <p className="muted">On n&apos;a vraiment compris que ce qu&apos;on sait expliquer simplement. Choisis une notion, explique-la avec tes mots comme à un camarade de première année : le tuteur te dit ce qui est clair, ce qui manque et ce qui est faux, puis te pose une question pour creuser.</p>
      <p className="small muted">Chaque correction compte comme une question au tuteur.</p>
      <ul className="list-plain faibles">
        {notions.map((x) => {
          const note = derniere.get(x.id);
          return (
            <li key={x.id} className="card">
              <a href={`/app/feynman/${slug}?n=${encodeURIComponent(x.id)}`} className="row between" style={{ textDecoration: "none", color: "inherit" }}>
                <span className="t">{x.t}</span>
                {note !== undefined
                  ? <span className={`chip ${note >= 8 ? "good" : note >= 5 ? "amber" : "bad"}`}>{note}/10</span>
                  : <span className="small muted">{"★".repeat(x.imp)}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
