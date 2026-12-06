import { react } from '@aleatoriosolucoes/config/eslint';

export default [
  ...react,
  {
    // Arquivos de configuração em CommonJS (Babel, Jest, Tailwind).
    files: ['*.js', '*.cjs'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    // Componentes do React Native Reusables exportam variantes (cva) junto com o componente.
    files: ['src/components/**/*.tsx'],
    rules: { 'react/display-name': 'off' },
  },
];
