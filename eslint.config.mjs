// eslint.config.mjs
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import prettier from "eslint-config-prettier";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

// Base Next.js + TypeScript config
const eslintConfig = [
  // Extends old-style configs in FlatCompat
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  // Ignore build/system files
  {
    ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts"],
  },

  // Add Prettier + custom rules
  {
    rules: {
      ...prettier.rules, // disables ESLint rules that conflict with Prettier
      "no-unused-vars": "warn", // warn instead of error
    },
  },
];

export default eslintConfig;
