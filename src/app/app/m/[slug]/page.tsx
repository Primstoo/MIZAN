import { notFound } from "next/navigation";
import { getModule } from "@/lib/modules";
import ModuleFrame from "@/components/ModuleFrame";
import MiniMinuteur from "@/components/MiniMinuteur";

// Le module d'origine (HTML autonome) est affiché en plein écran.
// ModuleFrame synchronise sa progression ; le pont (public/mizan-bridge.js) lui fournit le tuteur.
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  return { title: getModule(params.slug)?.titre ?? "Module" };
}

export default async function ModulePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const m = getModule(params.slug);
  if (!m) notFound();
  return (
    <main className="module">
      <header className="top slim">
        <a href="/app/modules" className="back">← Cours</a>
        <strong>{m.titre}</strong>
        <a href={`/app/feynman/${m.slug}`} className="back small">Expliquer</a>
        <MiniMinuteur />
      </header>
      <ModuleFrame slug={m.slug} fichier={m.fichier} titre={m.titre} cles={m.cles} />
    </main>
  );
}
