// Só para os testes: o preset do NativeWind compila as classes dos componentes no Jest.
const { preset } = require('@aleatoriosolucoes/design-tokens/nativewind');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset'), preset],
};
