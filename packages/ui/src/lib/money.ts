/**
 * Dinheiro como string decimal (`"1234.56"`), igual à API. Nada de `number` para valores:
 * todas as operações são feitas em texto ou em centavos `bigint`.
 */

const DECIMAL_PATTERN = /^(-)?(\d+)(?:\.(\d{1,2}))?$/;
/** Espaço não separável entre "R$" e o número, como no `Intl` em pt-BR. */
export const NBSP = ' ';
/** NUMERIC(14,2): até 12 dígitos inteiros e 2 decimais. */
export const MAX_MONEY_DIGITS = 14;

/** Converte `"1234.5"` em centavos (`123450n`). Retorna `null` se a string não for um decimal válido. */
export function decimalToCents(value: string): bigint | null {
  const match = DECIMAL_PATTERN.exec(value.trim());
  if (!match) return null;
  const [, sign, integer = '0', fraction = ''] = match;
  const cents = BigInt(integer) * 100n + BigInt(fraction.padEnd(2, '0'));
  return sign ? -cents : cents;
}

/** Converte centavos em string decimal com 2 casas (`123450n` vira `"1234.50"`). */
export function centsToDecimal(cents: bigint): string {
  const negative = cents < 0n;
  const abs = negative ? -cents : cents;
  const integer = (abs / 100n).toString();
  const fraction = (abs % 100n).toString().padStart(2, '0');
  return `${negative ? '-' : ''}${integer}.${fraction}`;
}

/** Normaliza para 2 casas (`"10"` vira `"10.00"`). Retorna `null` se inválido. */
export function normalizeDecimal(value: string): string | null {
  const cents = decimalToCents(value);
  return cents === null ? null : centsToDecimal(cents);
}

function groupThousands(integer: string): string {
  const parts: string[] = [];
  for (let end = integer.length; end > 0; end -= 3)
    parts.unshift(integer.slice(Math.max(0, end - 3), end));
  return parts.join('.');
}

/** `"1234.5"` vira `"1.234,50"` (sem símbolo). Retorna `null` se inválido. */
export function formatDecimalPtBR(value: string): string | null {
  const normalized = normalizeDecimal(value);
  if (normalized === null) return null;
  const negative = normalized.startsWith('-');
  const [integer = '0', fraction = '00'] = normalized.replace('-', '').split('.');
  return `${negative ? '-' : ''}${groupThousands(integer)},${fraction}`;
}

/** `"-1234.5"` vira `"-R$ 1.234,50"`, no mesmo formato do `Intl.NumberFormat('pt-BR')`. */
export function formatBRL(value: string): string | null {
  const formatted = formatDecimalPtBR(value);
  if (formatted === null) return null;
  return formatted.startsWith('-') ? `-R$${NBSP}${formatted.slice(1)}` : `R$${NBSP}${formatted}`;
}

/**
 * Converte o texto digitado num campo de dinheiro em string decimal, tratando os dígitos como
 * centavos (como em apps de banco): `"R$ 12,345"` vira `"123.45"`. Texto sem dígitos vira `""`.
 */
export function typedTextToDecimal(text: string, maxDigits = MAX_MONEY_DIGITS): string {
  const digits = text.replace(/\D/g, '').replace(/^0+/, '').slice(0, maxDigits);
  return digits ? centsToDecimal(BigInt(digits)) : '';
}
