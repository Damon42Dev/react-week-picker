import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { WeekPicker, type Week } from '../src';
import '../src/style.css';
import './demo.css';

const fmt = (d: Date, withYear = true) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: withYear ? 'numeric' : undefined });

// "Nov 30 – Dec 6, 2026", or "Dec 28, 2026 – Jan 3, 2027" across years.
const WeekRange = ({ week }: { week: Week }) => (
  <>
    <span>{fmt(week.firstDay, week.firstDay.getFullYear() !== week.lastDay.getFullYear())}</span>
    <span className="demo-dash">–</span>
    <span>{fmt(week.lastDay)}</span>
  </>
);

const INVALID = ['2026-12-25', '2026-12-26'];

function App() {
  const [week, setWeek] = useState<Week | null>(null);
  const [page, setPage] = useState('');

  return (
    <div style={{ maxWidth: 360, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <WeekPicker
        dateValue="2026-12-01"
        invalidDays={INVALID}
        accentColour="#51B5E5"
        hoverStyle={{ color: '#154D93' }}
        onChange={setWeek}
        onPageChange={setPage}
      />
      <dl className="demo-info">
        <div className="demo-row">
          <dt className="demo-label">Selected week<code>onChange</code></dt>
          <dd className="demo-range">{week ? <WeekRange week={week} /> : '—'}</dd>
        </div>
        <div className="demo-row">
          <dt className="demo-label">Current page<code>onPageChange</code></dt>
          <dd>{page ? <span className="demo-chip">{page}</span> : <span className="demo-muted">Not paged yet</span>}</dd>
        </div>
        <div className="demo-row">
          <dt className="demo-label">Unavailable<code>invalidDays</code></dt>
          <dd>{INVALID.map((d) => <span className="demo-chip" key={d}>{d}</span>)}</dd>
        </div>
      </dl>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
