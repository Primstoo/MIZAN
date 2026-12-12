import { afterEach, describe, expect, it } from "vitest";
import { enPeriodeGratuite, limitesActives, lireAcces, lireQuotas, quotaDuPlan } from "@/lib/reglages";

const dans = (jours: number) => new Date(Date.now() + jours * 864e5).toISOString();

describe("réglage d'accès (Suivi admin)", () => {
  afterEach(() => { delete process.env.OFFRES_ACTIVES; });

  it("retombe sur OFFRES_ACTIVES si la ligne est absente ou illisible", () => {
    expect(lireAcces(null)).toMatchObject({ gratuit_jusqu: null, limites: false });
    process.env.OFFRES_ACTIVES = "1";
    expect(lireAcces(undefined).limites).toBe(true);
    expect(lireAcces({ plan: "premium" }).limites).toBe(true); // forme inattendue : valeur par défaut
  });

  it("ouvre tout pendant la période gratuite, même avec les limites activées", () => {
    const a = lireAcces({ gratuit_jusqu: dans(14), limites: true });
    expect(enPeriodeGratuite(a)).toBe(true);
    expect(limitesActives(a)).toBe(false);
  });

  it("remet les limites d'elles-mêmes une fois la date passée", () => {
    const a = lireAcces({ gratuit_jusqu: dans(-1), limites: true });
    expect(enPeriodeGratuite(a)).toBe(false);
    expect(limitesActives(a)).toBe(true);
    expect(limitesActives(a, Date.now() - 3 * 864e5)).toBe(false); // trois jours plus tôt : encore gratuit
  });

  it("« tout ouvert sans date » laisse les limites coupées", () => {
    expect(limitesActives(lireAcces({ gratuit_jusqu: null, limites: false }))).toBe(false);
  });

  it("ignore une date illisible", () => {
    expect(lireAcces({ gratuit_jusqu: "n'importe quoi", limites: true }).gratuit_jusqu).toBeNull();
  });

  it("quotas : défauts, valeurs réglées, valeurs invalides ignorées", () => {
    expect(lireQuotas(null)).toEqual({ gratuit: 10, free: 5, essentiel: 20, premium: 100, global: 0 });
    expect(lireQuotas({ gratuit: 15, global: 600 })).toMatchObject({ gratuit: 15, global: 600, free: 5 });
    expect(lireQuotas({ gratuit: 0, free: -3, essentiel: 2.5, premium: "x" })).toMatchObject({ gratuit: 10, free: 5, essentiel: 20, premium: 100 });
  });

  it("quota appliqué : unique en période gratuite, celui de l'offre sinon", () => {
    const quotas = { gratuit: 12, free: 5, essentiel: 20, premium: 100, global: 0 };
    const gratuit = lireAcces({ gratuit_jusqu: dans(3), limites: true, quotas });
    expect(quotaDuPlan(gratuit, "premium")).toBe(12);
    const limites = lireAcces({ gratuit_jusqu: null, limites: true, quotas });
    expect(quotaDuPlan(limites, "free")).toBe(5);
    expect(quotaDuPlan(limites, "premium")).toBe(100);
  });
});
