import { notFound } from "next/navigation";
import { getModule, MODULES } from "@/lib/modules";
import Inscription from "../Inscription";

export function generateStaticParams() { return MODULES.map((m) => ({ slug: m.slug })); }
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const m = getModule(params.slug);
  return { title: m ? `${m.titre} (essai)` : "Module", description: m?.resume, alternates: { canonical: `/decouvrir/${params.slug}` } };
}

export default async function ModuleVisiteur(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const m = getModule(params.slug);
  if (!m) notFound();
  return (
    <main className="module">
      <header className="top slim">
        <a href="/decouvrir" className="back">← Modules</a>
        <strong>{m.titre}</strong>
        <Inscription />
      </header>
      <iframe src={`/decouvrir/fichier/${m.fichier}`} title={m.titre} className="frame" />
    </main>
  );
}
