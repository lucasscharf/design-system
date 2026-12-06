import { react } from '@aleatoriosolucoes/config/eslint';

export default [
  ...react,
  {
    // Componentes do shadcn/ui exportam variantes (cva) junto com o componente.
    files: ['src/components/**/*.tsx'],
    rules: { 'react/display-name': 'off' },
  },
  {
    // O pacote é publicado compilado: um import pelo próprio nome só resolve depois do build.
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@aleatoriosolucoes/ui', '@aleatoriosolucoes/ui/*'],
              message: 'Dentro do pacote, use import relativo com extensão .js.',
            },
          ],
        },
      ],
    },
  },
];
