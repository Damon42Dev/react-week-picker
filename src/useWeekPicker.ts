import { useCallback, useEffect, useMemo, useState } from 'react';
import { addMonths, parseISO, startOfDay, startOfMonth, subMonths } from 'date-fns';
import { buildMonthGrid, getWeek, toDateString } from './calendar';
import type { CalendarDay, Week } from './types';

interface Options {
  dateValue?: string;
  invalidDays: string[];
  onPageChange: (date: string) => void;
}

function parseInitial(dateValue?: string): Date {
  if (dateValue) {
    const parsed = parseISO(dateValue);
    if (!Number.isNaN(parsed.getTime())) return startOfDay(parsed);
  }
  return startOfDay(new Date());
}

export function useWeekPicker({ dateValue, invalidDays, onPageChange }: Options) {
  const [date, setDate] = useState(() => parseInitial(dateValue));
  const [week, setWeek] = useState<Week>(() => getWeek(parseInitial(dateValue)));

  // Re-sync when the parent supplies a different initial date.
  useEffect(() => {
    const next = parseInitial(dateValue);
    setDate(next);
    setWeek(getWeek(next));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateValue]);

  const weeks = useMemo(
    () => buildMonthGrid(date, week, invalidDays),
    [date, week, invalidDays],
  );

  const changeMonth = useCallback(
    (delta: 1 | -1) => {
      const next = startOfMonth(delta === 1 ? addMonths(date, 1) : subMonths(date, 1));
      onPageChange(toDateString(next));
      setDate(next);
    },
    [date, onPageChange],
  );

  const onDayClick = useCallback((day: CalendarDay) => {
    if (day.isInvalidDay) return;
    // The displayed month is kept as-is, even when a leading/trailing day is clicked.
    setWeek(getWeek(parseISO(day.date)));
  }, []);

  const handleCurrentWeekClick = useCallback(() => {
    const today = startOfDay(new Date());
    const month = startOfMonth(today);
    if (month.getTime() !== startOfMonth(date).getTime()) {
      onPageChange(toDateString(month));
      setDate(month);
    }
    setWeek(getWeek(today));
  }, [date, onPageChange]);

  const today = new Date();
  const isCurrentWeek =
    toDateString(week.firstDay) === toDateString(getWeek(today).firstDay) &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  return {
    date,
    week,
    weeks,
    onDayClick,
    handlePrevMonthClick: () => changeMonth(-1),
    handleNextMonthClick: () => changeMonth(1),
    handleCurrentWeekClick,
    isCurrentWeek,
  };
}
