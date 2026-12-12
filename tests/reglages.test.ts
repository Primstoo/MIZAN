import { afterEach, describe, expect, it } from "vitest";
import { enPeriodeGratuite, limitesActives, lireAcces } from "@/lib/reglages";

const dans = (jours: number) => new Date(Date.now() + jours * 864e5).toISOString();

describe("réglage d'accès (Suivi admin)", () => {
  afterEach(() => { delete process.env.OFFRES_ACTIVES; });

  it("retombe sur OFFRES_ACTIVES si la ligne est absente ou illisible", () => {
    expect(lireAcces(null)).toEqual({ gratuit_jusqu: null, limites: false });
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
});
