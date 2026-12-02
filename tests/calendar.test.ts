import { describe, expect, it } from 'vitest';
import { buildMonthGrid, getWeek } from '../src/calendar';

describe('buildMonthGrid', () => {
  it('starts weeks on Monday and uses 5 rows when possible (Dec 2026)', () => {
    const rows = buildMonthGrid(new Date(2026, 11, 1), getWeek(new Date(2026, 11, 1)));
    expect(rows).toHaveLength(5);
    expect(rows[0][0].date).toBe('2026-11-30');
    expect(rows[0][0].month).toBe('prev');
    expect(rows[0][1].date).toBe('2026-12-01');
    expect(rows[4][6].date).toBe('2027-01-03');
    expect(rows[4][6].month).toBe('next');
  });

  it('uses 6 rows when the month needs them (March 2026 starts on Sunday)', () => {
    const rows = buildMonthGrid(new Date(2026, 2, 1), getWeek(new Date(2026, 2, 1)));
    expect(rows).toHaveLength(6);
    expect(rows[0][0].date).toBe('2026-02-23');
  });

  it('marks selected week, invalid days and week edges', () => {
    const rows = buildMonthGrid(new Date(2026, 11, 1), getWeek(new Date(2026, 11, 9)), ['2026-12-25']);
    const flat = rows.flat();
    expect(flat.filter((d) => d.isSelectedWeek).map((d) => d.date)).toEqual([
      '2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13',
    ]);
    expect(flat.find((d) => d.date === '2026-12-25')!.isInvalidDay).toBe(true);
    expect(flat.find((d) => d.date === '2026-12-07')!.isFirstDayOfTheWeek).toBe(true);
    expect(flat.find((d) => d.date === '2026-12-13')!.isLastDayOfTheWeek).toBe(true);
  });

  it('handles leap-year February correctly', () => {
    const feb = buildMonthGrid(new Date(2028, 1, 1), getWeek(new Date(2028, 1, 1))).flat();
    expect(feb.filter((d) => d.month === 'current')).toHaveLength(29);
  });
});
