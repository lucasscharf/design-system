// Configuração ESLint (flat config) dos pacotes do design system.
import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Pastas nunca analisadas. */
export const ignores = {
  ignores: [
    '**/dist/**',
    '**/node_modules/**',
    '**/.turbo/**',
    '**/coverage/**',
    '**/generated/**',
    '**/*.gen.ts',
  ],
};

/** Base para qualquer pacote TypeScript (bibliotecas, scripts, Node). */
export const base = tseslint.config(
  ignores,
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.node },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      eqeqeq: ['error', 'always'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    files: ['**/scripts/**', '**/*.config.{js,mjs,ts}'],
    rules: { 'no-console': 'off' },
  },
);

/** Base + React 19 (jsx-runtime) + regras de hooks. */
export const reactConfig = tseslint.config(
  ...base,
  {
    files: ['**/*.{jsx,tsx}'],
    ...react.configs.flat.recommended,
  },
  {
    files: ['**/*.{jsx,tsx}'],
    ...react.configs.flat['jsx-runtime'],
  },
  reactHooks.configs.flat.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      'react/prop-types': 'off',
    },
  },
);

export { reactConfig as react };

export default base;
