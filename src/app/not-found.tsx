import { lienSupport } from "@/lib/contact";

export default function Introuvable() {
  return (
    <main className="err-page">
      <a href="/" className="logo">ToumaiLearn</a>
      <h1>Page introuvable</h1>
      <p className="muted">Ce lien ne mène nulle part. Il a peut-être été mal copié.</p>
      <a href="/app" className="btn">Revenir à mon espace</a>
      <a href={lienSupport("Bonjour, un lien ToumaiLearn ne marche pas : ")} target="_blank" rel="noopener noreferrer" className="lien-support">Signaler ce lien au support</a>
    </main>
  );
}
