import { FlatCompat } from "@eslint/eslintrc";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
const compatibility = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });
const config = [
  { ignores: [".next/**", "next-env.d.ts"] },
  ...compatibility.extends("next/core-web-vitals", "next/typescript"),
];

export default config;
