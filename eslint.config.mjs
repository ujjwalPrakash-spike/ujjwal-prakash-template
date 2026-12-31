// ESLint configuration for authored Next.js and TypeScript source.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // TinaCMS emits precompiled vendor assets that are not authored project code.
    "public/admin/assets/**",
    "tina/__generated__/**",
  ]),
]);

export default eslintConfig;
