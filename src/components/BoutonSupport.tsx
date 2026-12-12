"use client";
import { usePathname } from "next/navigation";
import { lienSupport } from "@/lib/contact";

// Bouton « Support » présent sur toutes les pages (posé dans le layout racine) : ouvre WhatsApp
// avec un message pré-rempli qui dit sur quelle page l'élève se trouve. Marche avec ou sans compte.
// Placé en bas à gauche pour ne pas couvrir le bouton du tuteur (en bas à droite dans les modules),
// et au-dessus de la barre d'onglets sur téléphone.
export default function BoutonSupport() {
  const p = usePathname() || "/";
  // La page Support a déjà son formulaire et son lien WhatsApp.
  if (p === "/app/support") return null;
  const texte = `Bonjour, j'ai besoin d'aide sur ToumaiLearn (page ${p}) : `;
  return (
    <a href={lienSupport(texte)} target="_blank" rel="noopener noreferrer" className="bouton-support" aria-label="Contacter le support sur WhatsApp">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3M12 16.5h.01" />
      </svg>
      <span>Support</span>
    </a>
  );
}
