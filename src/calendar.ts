import {
  addDays,
  differenceInCalendarDays,
  endOfMonth,
  endOfWeek,
  format,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import type { CalendarDay, Week } from './types';

export const DATE_FORMAT = 'yyyy-MM-dd';
const WEEK_OPTIONS = { weekStartsOn: 1 } as const;

export const toDateString = (date: Date): string => format(date, DATE_FORMAT);

export const getWeek = (date: Date): Week => ({
  firstDay: startOfWeek(date, WEEK_OPTIONS),
  lastDay: endOfWeek(date, WEEK_OPTIONS),
});

/**
 * Builds the month grid (Monday first) as rows of 7 days: 5 rows, or 6 when
 * the month needs them.
 */
export function buildMonthGrid(
  viewDate: Date,
  week: Week,
  invalidDays: string[] = [],
): CalendarDay[][] {
  const monthStart = startOfMonth(viewDate);
  const gridStart = startOfWeek(monthStart, WEEK_OPTIONS);
  const leading = differenceInCalendarDays(monthStart, gridStart);
  const total = leading + endOfMonth(viewDate).getDate() > 35 ? 42 : 35;
  const invalid = new Set(invalidDays);
  const firstTime = week.firstDay.getTime();
  const lastTime = week.lastDay.getTime();

  const rows: CalendarDay[][] = [];
  for (let i = 0; i < total; i++) {
    const d = addDays(gridStart, i);
    const date = toDateString(d);
    const cell: CalendarDay = {
      day: d.getDate(),
      month:
        d.getMonth() === viewDate.getMonth() && d.getFullYear() === viewDate.getFullYear()
          ? 'current'
          : d < monthStart
            ? 'prev'
            : 'next',
      date,
      isSelectedWeek: d.getTime() >= firstTime && d.getTime() <= lastTime,
      isFirstDayOfTheWeek: d.getDay() === 1,
      isLastDayOfTheWeek: d.getDay() === 0,
      isInvalidDay: invalid.has(date),
    };
    (rows[Math.floor(i / 7)] ||= []).push(cell);
  }
  return rows;
}
