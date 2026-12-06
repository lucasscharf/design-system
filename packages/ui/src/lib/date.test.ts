import { describe, expect, it } from 'vitest';

import {
  addDays,
  addMonths,
  currentCompetence,
  daysInMonth,
  formatCompetence,
  formatCompetenceTitle,
  formatDate,
  formatDateTime,
  todayISO,
  weekday,
} from './date.js';

describe('datas', () => {
  it('formata data sem hora sem passar por fuso', () => {
    expect(formatDate('2026-11-01')).toBe('01/11/2026');
  });

  it('formata instante no fuso de São Paulo', () => {
    // 02:30 UTC ainda é dia 9 em São Paulo (UTC-3).
    expect(formatDate('2026-11-10T02:30:00Z')).toBe('09/11/2026');
    expect(formatDateTime('2026-11-10T17:05:00Z')).toBe('10/11/2026 às 14:05');
  });

  it('usa o texto de reserva para valores vazios ou inválidos', () => {
    expect(formatDate(null)).toBe('—');
    expect(formatDate('não é data', '-')).toBe('-');
  });

  it('calcula hoje e a competência em São Paulo', () => {
    const now = new Date('2026-12-01T01:00:00Z');
    expect(todayISO(now)).toBe('2026-11-30');
    expect(currentCompetence(now)).toBe('2026-11');
  });

  it('soma meses e dias', () => {
    expect(addMonths('2026-11', 2)).toBe('2027-01');
    expect(addMonths('2026-01', -1)).toBe('2025-12');
    expect(addDays('2026-02-27', 2)).toBe('2026-03-01');
  });

  it('escreve a competência por extenso', () => {
    expect(formatCompetence('2026-03')).toBe('março de 2026');
    expect(formatCompetenceTitle('2026-03')).toBe('Março de 2026');
  });

  it('conhece o calendário', () => {
    expect(daysInMonth('2028-02')).toBe(29);
    expect(weekday('2026-11-26')).toBe(4);
  });
});
