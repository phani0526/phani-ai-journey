const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

/** Formats "1956", "1956-06" or "1956-06-18" at the precision given. */
export function formatDate(value: string | number, precision: 'day' | 'month' | 'year' | 'decade' | 'circa' = 'day'): string {
  const [y, m, d] = String(value).split('-');
  if (precision === 'decade') return `${y.slice(0, 3)}0s`;
  if (precision === 'circa') return `c. ${y}`;
  if (precision === 'year' || !m) return y;
  if (precision === 'month' || !d) return `${MONTHS[Number(m) - 1]} ${y}`;
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatRange(date: { start: string; end?: string; precision: any }): string {
  const a = formatDate(date.start, date.precision);
  if (!date.end) return a;
  const b = formatDate(date.end, date.precision);
  return `${a} – ${b}`;
}

export function yearOf(value: string | number): number {
  return Number(String(value).slice(0, 4));
}
