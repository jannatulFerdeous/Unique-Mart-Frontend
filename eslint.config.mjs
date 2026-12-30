import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/app/global-error.tsx"],
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
  {
    files: ["src/modules/AdminPortal/partials/**/*.tsx"],
    rules: { "@next/next/no-img-element": "off" },
  },
  {
    files: ["src/modules/Category/partials/CategoryBrowser.tsx"],
    rules: { "react-hooks/exhaustive-deps": "off" },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
