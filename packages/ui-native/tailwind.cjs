// Os componentes são publicados como fonte TSX. O Tailwind do app precisa ler estes arquivos
// para gerar as classes usadas aqui: some `content` ao `content` do tailwind.config do app.
const path = require('node:path');

module.exports = {
  content: path.join(__dirname, 'src/**/*.{ts,tsx}'),
};
