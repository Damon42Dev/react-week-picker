import { useEffect, type CSSProperties } from 'react';
import { useWeekPicker } from './useWeekPicker';
import type { WeekPickerProps } from './types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const NO_DAYS: string[] = [];
const NOOP = () => {};

const Chevron = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
    <path d={direction === 'left' ? 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z' : 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z'} />
  </svg>
);

export function WeekPicker({
  onChange = NOOP,
  onPageChange = NOOP,
  invalidDays = NO_DAYS,
  dateValue,
  accentColour = '',
  hoverStyle,
}: WeekPickerProps) {
  const {
    date,
    week,
    weeks,
    onDayClick,
    handlePrevMonthClick,
    handleNextMonthClick,
    handleCurrentWeekClick,
    isCurrentWeek,
  } = useWeekPicker({ dateValue, invalidDays, onPageChange });

  useEffect(() => {
    onChange(week);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [week]);

  const style = {
    '--wp-accent': accentColour || undefined,
    '--wp-hover-border': hoverStyle?.color || undefined,
  } as CSSProperties;

  return (
    <div className="wp-root" style={style}>
      <div className="wp-title">
        <div className="wp-caption">{`${MONTHS[date.getMonth()]} ${date.getFullYear()}`}</div>
        <button
          type="button"
          className="wp-today"
          onClick={handleCurrentWeekClick}
          disabled={isCurrentWeek}
        >
          This week
        </button>
        <div className="wp-arrows">
          <button type="button" className="wp-arrow" aria-label="Previous month" onClick={handlePrevMonthClick}>
            <Chevron direction="left" />
          </button>
          <button type="button" className="wp-arrow" aria-label="Next month" onClick={handleNextMonthClick}>
            <Chevron direction="right" />
          </button>
        </div>
      </div>

      <div className="wp-dow">
        {DAY_LABELS.map((label, i) => (
          <div className="wp-dow-cell" key={i}>{label}</div>
        ))}
      </div>

      <div className="wp-weeks">
        {weeks.map((row) => (
          <div className="wp-row" key={row[0].date}>
            {row.map((day) => {
              const cls = ['wp-day'];
              if (day.isSelectedWeek) cls.push('wp-selected');
              if (day.isFirstDayOfTheWeek) cls.push('wp-first');
              if (day.isLastDayOfTheWeek) cls.push('wp-last');
              if (day.isInvalidDay) cls.push('wp-invalid');
              if (day.month !== 'current') cls.push('wp-outside');
              return (
                <div
                  key={day.date}
                  className={cls.join(' ')}
                  role="button"
                  aria-disabled={day.isInvalidDay}
                  aria-pressed={day.isSelectedWeek}
                  data-date={day.date}
                  onClick={() => onDayClick(day)}
                >
                  {day.day}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeekPicker;
