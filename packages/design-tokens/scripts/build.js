// Grava em dist/ os arquivos da marca padrão, a partir dos geradores compilados pelo tsc.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { brandFiles } from '../dist/files.js';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
mkdirSync(dist, { recursive: true });

// brand.css só faz sentido para uma marca própria: a padrão já está em tokens.css.
const files = Object.entries(brandFiles()).filter(([name]) => name !== 'brand.css');
for (const [name, content] of files) {
  writeFileSync(join(dist, name), content);
}

console.log(`design-tokens: ${files.length} arquivos gerados em dist/`);
