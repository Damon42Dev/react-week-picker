export interface Week {
  firstDay: Date;
  lastDay: Date;
}

export interface CalendarDay {
  /** Day of month (1-31). */
  day: number;
  /** Which month the cell belongs to, relative to the displayed month. */
  month: 'prev' | 'current' | 'next';
  /** ISO date string, `yyyy-MM-dd`. */
  date: string;
  isSelectedWeek: boolean;
  isFirstDayOfTheWeek: boolean;
  isLastDayOfTheWeek: boolean;
  isInvalidDay: boolean;
}

export interface WeekPickerProps {
  /** Called on mount and whenever the selected week changes. */
  onChange?: (week: Week) => void;
  /** Called with the first day of the newly displayed month (`yyyy-MM-dd`) when the user pages months. */
  onPageChange?: (date: string) => void;
  /** Dates (`yyyy-MM-dd`) that cannot be selected. */
  invalidDays?: string[];
  /** Initial date (`yyyy-MM-dd`). Defaults to today. */
  dateValue?: string;
  /** Colour used for the selected week, hover and month caption. */
  accentColour?: string;
  /** Colour of the dashed outline shown around a hovered week row. */
  hoverStyle?: { color?: string };
}
