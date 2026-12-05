import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "content/**", "public/**", "tutor/**", "scripts/**", "next-env.d.ts"] },
  // Règles apparues avec Next 16 / React 19 : signalées, sans bloquer la CI, le temps de reprendre le code concerné.
  {
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/immutability": "warn",
      "@next/next/no-html-link-for-pages": "warn",
    },
  },
];
