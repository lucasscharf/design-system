import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

import { defineBrand, type BrandInput } from './brand.js';
import { brandFiles } from './files.js';

export const USAGE = `Uso: aleatorio-tokens build --brand <marca.json> --out <pasta>

Gera os arquivos de tema de um produto a partir da marca descrita em <marca.json>:
  brand.css        variáveis de cor; importe depois de @aleatoriosolucoes/ui/styles.css
  tokens.css       variáveis e bloco @theme do Tailwind v4, para quem não usa o pacote de UI
  nativewind.*     preset e variáveis do NativeWind (mobile)
  keycloak.css     tema de login do Keycloak

Exemplo de <marca.json>:
  { "name": "estudantil", "palette": { "primary": { "50": "#eef2ff", ..., "950": "#1e1b4b" } } }
`;

type Output = { out: (text: string) => void; err: (text: string) => void };

const stdio: Output = {
  out: (text) => process.stdout.write(`${text}\n`),
  err: (text) => process.stderr.write(`${text}\n`),
};

function readBrand(file: string): BrandInput {
  const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'));
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`${file}: o arquivo da marca precisa ser um objeto JSON.`);
  }
  return parsed as BrandInput;
}

/** Executa a CLI e devolve o código de saída. */
export function runCli(argv: readonly string[], io: Output = stdio): number {
  const [command, ...rest] = argv;
  if (command === '--help' || command === '-h') {
    io.out(USAGE);
    return 0;
  }
  if (command !== 'build') {
    io.err(USAGE);
    return 1;
  }

  try {
    const { values } = parseArgs({
      args: [...rest],
      options: { brand: { type: 'string' }, out: { type: 'string' } },
    });
    if (!values.brand || !values.out) {
      io.err(USAGE);
      return 1;
    }

    const brand = defineBrand(readBrand(resolve(values.brand)));
    const outDir = resolve(values.out);
    mkdirSync(outDir, { recursive: true });
    const files = brandFiles(brand);
    for (const [name, content] of Object.entries(files)) {
      writeFileSync(join(outDir, name), content);
    }
    io.out(`Marca "${brand.name}": ${Object.keys(files).length} arquivos gerados em ${outDir}`);
    return 0;
  } catch (error) {
    io.err(error instanceof Error ? error.message : String(error));
    return 1;
  }
}
