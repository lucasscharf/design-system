import { describe, expect, it } from 'vitest';

import {
  centsToDecimal,
  decimalToCents,
  formatBRL,
  normalizeDecimal,
  typedTextToDecimal,
} from './money.js';

describe('money', () => {
  it('converte decimal em centavos e volta', () => {
    expect(decimalToCents('1234.56')).toBe(123456n);
    expect(decimalToCents('10')).toBe(1000n);
    expect(decimalToCents('0.5')).toBe(50n);
    expect(decimalToCents('-80.00')).toBe(-8000n);
    expect(decimalToCents('abc')).toBeNull();
    expect(decimalToCents('1.234')).toBeNull();
    expect(centsToDecimal(5n)).toBe('0.05');
    expect(centsToDecimal(-123456n)).toBe('-1234.56');
  });

  it('não perde precisão no limite de NUMERIC(14,2)', () => {
    expect(normalizeDecimal('999999999999.99')).toBe('999999999999.99');
    expect(formatBRL('999999999999.99')).toBe('R$ 999.999.999.999,99');
  });

  it('formata igual ao Intl pt-BR', () => {
    const intl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
    for (const value of ['0', '0.05', '1', '1234.5', '-1234.56', '1000000']) {
      expect(formatBRL(value)).toBe(intl.format(Number(value)));
    }
  });

  it('interpreta dígitos digitados como centavos', () => {
    expect(typedTextToDecimal('1')).toBe('0.01');
    expect(typedTextToDecimal('R$ 12,345')).toBe('123.45');
    expect(typedTextToDecimal('R$ 0,005')).toBe('0.05');
    expect(typedTextToDecimal('R$ ')).toBe('');
    expect(typedTextToDecimal('123456', 4)).toBe('12.34');
  });
});
