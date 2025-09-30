// @ts-check
import eslint from "@eslint/js";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: ["eslint.config.mjs"],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: "commonjs",
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "double"],
      indent: ["error", 2, { ignoredNodes: ["PropertyDefinition"], SwitchCase: 1 }],
      "brace-style": ["error", "1tbs"],
      "max-len": ["error", { code: 160 }],
      "no-multiple-empty-lines": [
        "error",
        {
          max: 1,
        },
      ],
      "object-curly-spacing": ["error", "always"],
      "no-multi-spaces": "error",
      "keyword-spacing": "error",
      "import/order": ["error", { groups: ["builtin", "external", "internal", "parent", "sibling", "index"], "newlines-between": "always" }],
      "@typescript-eslint/no-empty-function": [
        "error",
        {
          allow: ["functions", "constructors"],
        },
      ],
      "@typescript-eslint/ban-ts-comment": "off",
    },
  },
);
