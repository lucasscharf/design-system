import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { base, react } from '../eslint/index.js';

test('configs ESLint são arrays flat não vazios', () => {
  assert.ok(Array.isArray(base) && base.length > 0);
  assert.ok(Array.isArray(react) && react.length > base.length);
});

test('tsconfig base é estrito', () => {
  const tsconfig = JSON.parse(
    readFileSync(new URL('../tsconfig/base.json', import.meta.url), 'utf8'),
  );
  assert.equal(tsconfig.compilerOptions.strict, true);
  assert.equal(tsconfig.compilerOptions.noUncheckedIndexedAccess, true);
});
