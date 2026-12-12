import { admin } from "@/lib/acces";
import { offresActives, offreDe, RANG } from "@/lib/offres";
import { botActif, envoyer } from "@/lib/telegram";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Publication automatique (Miroir Darija) : un seul message Telegram par lot, pas un par annonce.
export async function prevenirLot(etabId: string, semestre: string | null, textes: string[]) {
  if (!textes.length || !botActif()) return;
  const db = admin();
  const { data: profils } = await db.from("profiles").select("user_id, semestre").eq("etablissement_id", etabId);
  const cibles = (profils ?? []).filter((p) => !semestre || !p.semestre || p.semestre === semestre).map((p) => p.user_id as string);
  if (!cibles.length) return;
  const { data: liens } = await db.from("telegram_links").select("user_id, chat_id").eq("actif", true).not("chat_id", "is", null).in("user_id", cibles);
  const site = process.env.SITE_URL || "https://toumailearn.app";
  const titre = `📢 <b>${textes.length} nouvelle${textes.length > 1 ? "s" : ""} info${textes.length > 1 ? "s" : ""} de ta fac</b>`;
  const limites = await offresActives();
  for (const l of liens ?? []) {
    try {
      const complet = !limites || RANG[(await offreDe(l.user_id)).plan] >= 2;
      const corps = complet
        ? textes.slice(0, 8).map((t) => "• " + esc(t.length > 220 ? t.slice(0, 217) + "…" : t)).join("\n") + (textes.length > 8 ? `\n… et ${textes.length - 8} autre(s)` : "")
        : "Le texte complet est inclus dans les offres Essentiel et Premium.";
      await envoyer(l.chat_id, `${titre}\n${corps}`, { t: complet ? "Toutes les infos" : "Voir les offres", url: `${site}/app/${complet ? "infos" : "offres"}` });
    } catch (e) { console.error("[infos] telegram", l.user_id, String(e)); }
  }
}
