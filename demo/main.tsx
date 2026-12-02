import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { WeekPicker, type Week } from '../src';
import '../src/style.css';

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
      <pre>
        {week ? `${week.firstDay.toDateString()} → ${week.lastDay.toDateString()}` : ''}
        {'\n'}last page: {page || '-'}
        {'\n'}invalid: {INVALID.join(', ')}
      </pre>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
