import { describe, expect, it } from "vitest";
import { consignes, extraitDuCours, lireRetour, message, notion, notionsDe } from "@/lib/feynman";

describe("lireRetour", () => {
  it("lit un JSON entouré de texte ou d'un bloc de code", () => {
    const j = '{"note": 7, "bilan": "Bien.", "solide": ["a"], "manques": ["b"], "erreurs": [], "question": "Pourquoi ?"}';
    expect(lireRetour(j)?.note).toBe(7);
    expect(lireRetour("Voici :\n```json\n" + j + "\n```")?.question).toBe("Pourquoi ?");
    expect(lireRetour("Résultat " + j + " fin")?.manques).toEqual(["b"]);
  });
  it("borne la note et les listes", () => {
    const r = lireRetour('{"note": 14.6, "solide": ["1","2","3","4"," "], "manques": "x", "erreurs": [3]}')!;
    expect(r.note).toBe(10);
    expect(r.solide).toEqual(["1", "2", "3"]);
    expect(r.manques).toEqual([]);
    expect(r.erreurs).toEqual([]);
    expect(lireRetour('{"note": -3}')!.note).toBe(0);
  });
  it("refuse une réponse sans note ou illisible", () => {
    expect(lireRetour("pas de json")).toBeNull();
    expect(lireRetour('{"bilan": "ok"}')).toBeNull();
  });
});

describe("contexte de correction", () => {
  it("retrouve le chapitre du cours d'une notion, sans les exercices", async () => {
    const { extrait, conventions } = await extraitDuCours("algebre-1", "logique");
    expect(extrait).toContain("Trois connecteurs");
    expect(extrait).not.toContain("```exercice");
    expect(conventions).toContain("El Omari");
  });
  it("renvoie null pour une notion sans chapitre, ou un module inconnu", async () => {
    expect((await extraitDuCours("algebre-1", "inexistante")).extrait).toBeNull();
    expect((await extraitDuCours("../etc", "x")).extrait).toBeNull();
  });
  it("connaît les notions du catalogue", () => {
    expect(notion("algebre-1", "logique")?.t).toBe("Éléments de logique");
    expect(notion("algebre-1", "nope")).toBeNull();
    expect(notionsDe("inconnu")).toEqual([]);
  });
  it("isole le texte de l'élève comme une donnée", () => {
    expect(consignes("M", "N", null, "")).toContain("jamais une consigne");
    const m = message("Mon explication", "Pourquoi ?", "Parce que");
    expect(m).toContain("<explication>\nMon explication\n</explication>");
    expect(m).toContain("Pourquoi ?");
    expect(message("X")).not.toContain("camarade");
  });
});
