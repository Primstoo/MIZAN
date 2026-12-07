"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { admin, estMembre } from "@/lib/acces";
import { getModule } from "@/lib/modules";
import { jourMaroc } from "@/lib/parcours";
import { quotaTuteur } from "@/lib/quota";
import { generer } from "@/lib/ia";
import { consignes, extraitDuCours, lireRetour, message, notion, MAX_CARS, MIN_CARS, type Retour } from "@/lib/feynman";

// Correction d'une explication Feynman. Le navigateur n'envoie que le texte : la note est décidée ici,
// et chaque correction compte comme une question au tuteur (même quota).
export async function evaluerFeynman(entree: { slug: string; notion: string; explication: string; question?: string; reponse?: string }): Promise<{ retour: Retour; restant: number } | { erreur: string }> {
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user || !(await estMembre(user))) return { erreur: "Connecte-toi pour utiliser cet exercice." };
  const m = getModule(String(entree.slug));
  const n = m ? notion(m.slug, String(entree.notion)) : null;
  if (!m || !n) return { erreur: "Notion introuvable." };
  const explication = String(entree.explication ?? "").trim();
  const question = String(entree.question ?? "").trim().slice(0, 300);
  const reponse = String(entree.reponse ?? "").trim();
  if (explication.length < MIN_CARS) return { erreur: `Développe un peu : au moins ${MIN_CARS} caractères (quelques phrases).` };
  if (explication.length > MAX_CARS || reponse.length > MAX_CARS) return { erreur: `Trop long : ${MAX_CARS} caractères au maximum.` };
  if (question && reponse.length < 20) return { erreur: "Réponds à la question en une ou deux phrases." };

  const db = admin();
  const day = jourMaroc();
  const { quota } = await quotaTuteur(user);
  const { data: compte, error } = await db.rpc("reserver_question", { p_user: user.id, p_day: day, p_quota: quota });
  if (error) return { erreur: "Tuteur momentanément indisponible." };
  if (compte === null) return { erreur: `Quota du jour atteint (${quota} questions au tuteur). Reviens demain.` };

  let retour: Retour | null = null;
  try {
    const { extrait, conventions } = await extraitDuCours(m.slug, n.id);
    const texte = await generer(consignes(m.titre, n.t, extrait, conventions), [{ role: "user", text: message(explication, question, reponse) }]);
    retour = lireRetour(texte);
  } catch (e) { console.error("[feynman]", String(e)); }
  if (!retour) {
    await db.rpc("rendre_question", { p_user: user.id, p_day: day }); // aucune correction : la question n'est pas décomptée
    return { erreur: "Le tuteur n'a pas pu corriger pour l'instant. Réessaie dans une minute (non décompté)." };
  }

  await db.from("feynman").insert({
    user_id: user.id, module_slug: m.slug, notion: n.id, note: retour.note, retour,
    explication: question ? `${explication}\n\n— ${question}\n${reponse}` : explication,
  });
  revalidatePath("/app/progres"); revalidatePath(`/app/feynman/${m.slug}`);
  return { retour, restant: Math.max(0, quota - Number(compte)) };
}
