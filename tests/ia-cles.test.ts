import { beforeEach, describe, expect, it } from "vitest";
import { _reinitialiser, clesDe, dureeRepos, erreurDeCle, fournisseurs, mettreAuRepos, ordreDesCles } from "@/lib/ia-cles";
import { ordreDesEssais } from "@/lib/tuteur-ordre";

beforeEach(() => _reinitialiser());

describe("clés d'IA", () => {
  it("lit la variable au pluriel et l'ancienne au singulier, sans doublon", () => {
    expect(clesDe({ GEMINI_API_KEYS: "a, b ,c", GEMINI_API_KEY: "a" }, "GEMINI")).toEqual(["a", "b", "c"]);
    expect(clesDe({ GEMINI_API_KEY: "seule" }, "GEMINI")).toEqual(["seule"]);
    expect(clesDe({}, "GEMINI")).toEqual([]);
  });

  it("ignore les fournisseurs sans clé et respecte l'ordre demandé", () => {
    const env = { GROQ_API_KEY: "g", OPENROUTER_API_KEYS: "o1,o2", TUTEUR_FOURNISSEURS: "openrouter,groq,gemini" };
    expect(fournisseurs(env).map((f) => f.id)).toEqual(["openrouter", "groq"]);
    expect(fournisseurs(env)[0].cles).toEqual(["o1", "o2"]);
  });

  it("prend les modèles de la variable d'environnement", () => {
    expect(fournisseurs({ GROQ_API_KEY: "g", GROQ_MODEL: "m1,m2" })[0].modeles).toEqual(["m1", "m2"]);
  });

  it("fait tourner la première clé d'un appel à l'autre", () => {
    const c = ["k1", "k2", "k3"];
    expect(ordreDesCles("gemini", c)[0]).toBe("k1");
    expect(ordreDesCles("gemini", c)[0]).toBe("k2");
    expect(ordreDesCles("gemini", c)[0]).toBe("k3");
    expect(ordreDesCles("gemini", c)).toEqual(["k1", "k2", "k3"]);
  });

  it("met en dernier une clé saturée pour ce modèle seulement, puis la reprend", () => {
    mettreAuRepos("k1", 60_000, "m", 1000);
    expect(ordreDesCles("groq", ["k1", "k2"], "m", 2000)).toEqual(["k2", "k1"]);
    _reinitialiser(); mettreAuRepos("k1", 60_000, "m", 1000);
    expect(ordreDesCles("groq", ["k1", "k2"], "autre", 2000)).toEqual(["k1", "k2"]);
    _reinitialiser(); mettreAuRepos("k1", 60_000, "m", 1000);
    expect(ordreDesCles("groq", ["k1", "k2"], "m", 70_000)).toEqual(["k1", "k2"]);
  });

  it("change de clé sur quota ou clé refusée, pas sur panne du modèle", () => {
    expect([429, 401, 403, 402].every(erreurDeCle)).toBe(true);
    expect([500, 503, 404, 400].some(erreurDeCle)).toBe(false);
    expect(dureeRepos(429, "30")).toBe(30_000);
    expect(dureeRepos(429, null)).toBe(60_000);
    expect(dureeRepos(401, null)).toBe(3_600_000);
  });
});

describe("ordre des essais entre fournisseurs", () => {
  const S = [
    { id: "gemini", modeles: ["g1", "g2"], vision: true },
    { id: "groq", modeles: ["q1"], vision: false },
    { id: "gateway", modeles: ["v1", "v2"], vision: true },
  ];
  it("alterne les fournisseurs sans photo", () => {
    expect(ordreDesEssais(S, false).map((e) => e.m)).toEqual(["g1", "q1", "v1", "g2", "v2"]);
  });
  it("met d'abord ceux qui lisent la photo", () => {
    expect(ordreDesEssais(S, true).map((e) => e.m)).toEqual(["g1", "v1", "g2", "v2", "q1"]);
  });
});

describe("Vercel AI Gateway sans clé", () => {
  it("utilise le jeton OIDC seulement si AI_GATEWAY_OIDC=1 et sans clé donnée", () => {
    expect(fournisseurs({ AI_GATEWAY_OIDC: "1" }, "jeton").map((f) => [f.id, f.cles])).toEqual([["gateway", ["jeton"]]]);
    expect(fournisseurs({}, "jeton")).toEqual([]);
    expect(fournisseurs({ AI_GATEWAY_OIDC: "1" }, null)).toEqual([]);
    expect(fournisseurs({ AI_GATEWAY_OIDC: "1", AI_GATEWAY_API_KEYS: "k" }, "jeton")[0].cles).toEqual(["k"]);
  });
});
