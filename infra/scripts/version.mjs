// Os três pacotes publicados andam na mesma versão (ADR-0004).
//   node infra/scripts/version.mjs set 0.2.0     grava a versão nos package.json
//   node infra/scripts/version.mjs check 0.2.0   falha se algum pacote estiver em outra versão
import { readFileSync, writeFileSync } from 'node:fs';

const PACKAGES = ['design-tokens', 'ui', 'ui-native'];
const [command, version] = process.argv.slice(2);

if (!['set', 'check'].includes(command) || !/^\d+\.\d+\.\d+(-[0-9a-z.]+)?$/i.test(version ?? '')) {
  console.error('Uso: node infra/scripts/version.mjs <set|check> <x.y.z>');
  process.exit(1);
}

let mismatch = false;
for (const name of PACKAGES) {
  const file = new URL(`../../packages/${name}/package.json`, import.meta.url);
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  if (command === 'set') {
    manifest.version = version;
    writeFileSync(file, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`${manifest.name}: ${version}`);
  } else if (manifest.version !== version) {
    console.error(`${manifest.name} está em ${manifest.version}, esperado ${version}`);
    mismatch = true;
  }
}
process.exit(mismatch ? 1 : 0);
