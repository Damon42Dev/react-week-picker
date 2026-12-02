# react-week-picker-ts

A small React week picker written in TypeScript. Weeks start on Monday; clicking any day selects its whole week.

## Install

```bash
npm install react-week-picker-ts
```

Peer dependency: `react >= 17`.

## Usage

```tsx
import { WeekPicker, type Week } from 'react-week-picker-ts';
import 'react-week-picker-ts/style.css';

<WeekPicker
  dateValue="2026-12-01"
  invalidDays={['2026-12-25']}
  accentColour="#51B5E5"
  hoverStyle={{ color: '#154D93' }}
  onChange={(week: Week) => console.log(week.firstDay, week.lastDay)}
  onPageChange={(firstOfMonth) => console.log(firstOfMonth)}
/>;
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `onChange` | `(week: Week) => void` | Fires on mount and when the selected week changes. |
| `onPageChange` | `(date: string) => void` | Fires when paging months, with the 1st of the new month (`yyyy-MM-dd`). |
| `invalidDays` | `string[]` | `yyyy-MM-dd` dates that can't be selected. |
| `dateValue` | `string` | Initial date (`yyyy-MM-dd`); defaults to today. |
| `accentColour` | `string` | Selected-week / hover / caption colour. |
| `hoverStyle` | `{ color?: string }` | Dashed outline colour on a hovered week row. |

## License

MIT
