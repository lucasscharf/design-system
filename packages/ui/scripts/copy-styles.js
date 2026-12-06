// O tsc não copia CSS. Em dist/, o `@source './'` de styles.css passa a apontar para o JS compilado.
import { copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
copyFileSync(join(root, 'src', 'styles.css'), join(root, 'dist', 'styles.css'));
console.log('ui: styles.css copiado para dist/');
