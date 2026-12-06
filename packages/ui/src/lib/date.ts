/**
 * Datas para a interface: `dd/MM/yyyy`, fuso `America/Sao_Paulo`, competências `YYYY-MM`.
 * Datas sem hora da API (`"2026-11-10"`) são formatadas como texto, sem passar por fuso.
 */

export const APP_TIME_ZONE = 'America/Sao_Paulo';

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;
const YEAR_MONTH = /^(\d{4})-(\d{2})$/;

const MONTHS = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
] as const;

function parts(date: Date, withTime: boolean): Record<string, string> {
  const formatter = new Intl.DateTimeFormat('pt-BR', {
    timeZone: APP_TIME_ZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' as const } : {}),
  });
  return Object.fromEntries(formatter.formatToParts(date).map((p) => [p.type, p.value]));
}

/** `"2026-11-10"` ou um instante ISO vira `"10/11/2026"`. Valor inválido vira `fallback`. */
export function formatDate(value: string | null | undefined, fallback = '—'): string {
  if (!value) return fallback;
  const dateOnly = DATE_ONLY.exec(value);
  if (dateOnly) return `${dateOnly[3]}/${dateOnly[2]}/${dateOnly[1]}`;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;
  const p = parts(date, false);
  return `${p['day']}/${p['month']}/${p['year']}`;
}

/** Instante ISO vira `"10/11/2026 às 14:05"` no fuso de São Paulo. */
export function formatDateTime(value: string | null | undefined, fallback = '—'): string {
  if (!value) return fallback;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return fallback;
  const p = parts(date, true);
  return `${p['day']}/${p['month']}/${p['year']} às ${p['hour']}:${p['minute']}`;
}

/** Data de hoje em São Paulo, como `"2026-11-26"`. */
export function todayISO(now: Date = new Date()): string {
  const p = parts(now, false);
  return `${p['year']}-${p['month']}-${p['day']}`;
}

/** Competência (mês) de hoje em São Paulo, como `"2026-11"`. */
export function currentCompetence(now: Date = new Date()): string {
  return todayISO(now).slice(0, 7);
}

/** Soma meses a uma competência: `addMonths("2026-11", 2)` vira `"2027-01"`. */
export function addMonths(competence: string, months: number): string {
  const match = YEAR_MONTH.exec(competence);
  if (!match) return competence;
  const index = Number(match[1]) * 12 + Number(match[2]) - 1 + months;
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return `${year}-${String(month).padStart(2, '0')}`;
}

/** Soma dias a uma data `YYYY-MM-DD` (calendário, sem fuso). */
export function addDays(date: string, days: number): string {
  const match = DATE_ONLY.exec(date);
  if (!match) return date;
  const utc = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + days));
  return utc.toISOString().slice(0, 10);
}

/** `"2026-11"` vira `"novembro de 2026"`. */
export function formatCompetence(competence: string | null | undefined, fallback = '—'): string {
  const match = competence ? YEAR_MONTH.exec(competence) : null;
  if (!match) return fallback;
  return `${MONTHS[Number(match[2]) - 1]} de ${match[1]}`;
}

/** `"2026-11"` vira `"Novembro de 2026"` (início de frase ou título). */
export function formatCompetenceTitle(
  competence: string | null | undefined,
  fallback = '—',
): string {
  const text = formatCompetence(competence, fallback);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Nome do mês de uma competência: `"2026-11"` vira `"novembro"`. */
export function monthName(competence: string): string {
  const match = YEAR_MONTH.exec(competence);
  return match ? (MONTHS[Number(match[2]) - 1] ?? '') : '';
}

/** Quantidade de dias do mês de uma competência. */
export function daysInMonth(competence: string): number {
  const match = YEAR_MONTH.exec(competence);
  if (!match) return 30;
  return new Date(Date.UTC(Number(match[1]), Number(match[2]), 0)).getUTCDate();
}

/** Dia da semana (0 = domingo) de uma data `YYYY-MM-DD`. */
export function weekday(date: string): number {
  const match = DATE_ONLY.exec(date);
  if (!match) return 0;
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))).getUTCDay();
}
