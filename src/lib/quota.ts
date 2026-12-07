import type { User } from "@supabase/supabase-js";
import { estAdmin } from "@/lib/acces";
import { bonusTuteur } from "@/lib/bonus";
import { offresActives, offreDe, QUOTA_TUTEUR, type Plan } from "@/lib/offres";

const QUOTA_BASE = Number(process.env.TUTOR_DAILY_QUOTA || 40);

// Questions au tuteur par jour (le tuteur et la méthode Feynman puisent dans le même quota).
// Offres actives (OFFRES_ACTIVES=1) : selon Gratuit / Essentiel / Premium. Sinon : règle de la bêta.
export async function quotaTuteur(user: User): Promise<{ quota: number; plan: Plan | null }> {
  if (offresActives() && !estAdmin(user)) {
    const { plan } = await offreDe(user.id);
    return { quota: QUOTA_TUTEUR[plan], plan };
  }
  return { quota: QUOTA_BASE + (await bonusTuteur(user.id)), plan: null };
}
