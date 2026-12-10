"use client";
import { createClient } from "@/lib/supabase/client";

export default function Deconnexion() {
  return (
    <button type="button" className="linkbtn danger" onClick={async () => { await createClient().auth.signOut(); window.location.href = "/"; }}>
      Se déconnecter
    </button>
  );
}
