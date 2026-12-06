import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { runCli, USAGE } from './cli.js';

function capture() {
  const out: string[] = [];
  const err: string[] = [];
  return { out, err, io: { out: (t: string) => out.push(t), err: (t: string) => err.push(t) } };
}

function workdir(brand: unknown) {
  const dir = mkdtempSync(join(tmpdir(), 'tokens-cli-'));
  const brandFile = join(dir, 'marca.json');
  writeFileSync(brandFile, JSON.stringify(brand));
  return { brandFile, outDir: join(dir, 'tema') };
}

describe('aleatorio-tokens', () => {
  it('build grava os arquivos da marca na pasta de saída', () => {
    const { brandFile, outDir } = workdir({
      name: 'estudantil',
      overrides: { light: { ring: '#195a71' } },
    });
    const { io, out } = capture();

    expect(runCli(['build', '--brand', brandFile, '--out', outDir], io)).toBe(0);

    expect(readdirSync(outDir).sort()).toEqual([
      'brand.css',
      'keycloak.css',
      'nativewind.cjs',
      'nativewind.css',
      'nativewind.d.ts',
      'nativewind.js',
      'tokens.css',
    ]);
    expect(readFileSync(join(outDir, 'brand.css'), 'utf8')).toContain('--ring: #195a71;');
    expect(out.join('\n')).toContain('Marca "estudantil": 7 arquivos');
  });

  it('falha com a explicação quando a marca não passa no contraste', () => {
    const { brandFile, outDir } = workdir({
      name: 'clara',
      overrides: { light: { primary: '#ffffff' } },
    });
    const { io, err } = capture();

    expect(runCli(['build', '--brand', brandFile, '--out', outDir], io)).toBe(1);
    expect(err.join('\n')).toContain('contraste abaixo do WCAG 2.1 AA');
  });

  it('falha quando o arquivo da marca não é um objeto', () => {
    const { brandFile, outDir } = workdir(['não', 'é', 'objeto']);
    const { io, err } = capture();

    expect(runCli(['build', '--brand', brandFile, '--out', outDir], io)).toBe(1);
    expect(err.join('\n')).toContain('precisa ser um objeto JSON');
  });

  it('mostra o uso quando faltam argumentos ou o comando é desconhecido', () => {
    const missing = capture();
    const unknown = capture();
    const help = capture();

    expect(runCli(['build'], missing.io)).toBe(1);
    expect(runCli(['publicar'], unknown.io)).toBe(1);
    expect(runCli(['--help'], help.io)).toBe(0);
    expect(missing.err).toEqual([USAGE]);
    expect(unknown.err).toEqual([USAGE]);
    expect(help.out).toEqual([USAGE]);
  });
});
