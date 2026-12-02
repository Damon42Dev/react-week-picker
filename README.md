# react-week-picker-ts

A small React week picker written in TypeScript. Weeks start on Monday; clicking any day selects its whole week.

<p align="center">
  <img src="https://raw.githubusercontent.com/Damon42Dev/react-week-picker/main/docs/demo.png" alt="react-week-picker-ts demo: December 2026 with the week of Nov 30 – Dec 6 selected" width="380" />
</p>

- Click any day to select its whole week (Monday–Sunday)
- "This week" button jumps back to today's week
- Page between months; days outside the month are dimmed
- Mark dates as unavailable with `invalidDays`
- One accent colour drives the selection, hover tint and caption

## Demo

The screenshot above is the demo app in [`demo/`](https://github.com/Damon42Dev/react-week-picker/tree/main/demo). To run it locally:

```bash
git clone https://github.com/Damon42Dev/react-week-picker.git
cd react-week-picker
npm install
npm run dev
```

Then open http://localhost:5173.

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
