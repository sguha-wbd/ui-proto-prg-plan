import { useMemo, useRef, useState } from 'react';
import { BryntumSchedulerPro } from '@bryntum/schedulerpro-react';
import SchedulerPro from './components/SchedulerPro';
import { schedulerProProps } from './schedulerProConfig';
import scheduleData from './data/schedule-summary.json';
import './App.css';

const DAY_PARTS = [
  { id: 'prime', label: 'Prime Time (8:00-12:00 PM)', fromHour: 8, toHour: 12 },
];

function App() {
  const schedulerRef = useRef<BryntumSchedulerPro>(null);
  const [dayPart] = useState(DAY_PARTS[0].id);
  const [tooltipEnabled, setTooltipEnabled] = useState(true);

  const workingTime = useMemo(() => {
    const part = DAY_PARTS.find((p) => p.id === dayPart) ?? DAY_PARTS[0];
    return {
      fromDay: 0,
      toDay: 6,
      fromHour: part.fromHour,
      toHour: part.toHour,
    };
  }, [dayPart]);

  const scrollTimeline = (direction: -1 | 1) => {
    const instance = schedulerRef.current?.instance;
    if (instance) {
      void instance.shift(direction, 'week');
    }
  };

  const statusCounts = scheduleData.statusCounts;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <button type="button" className="icon-btn round" title="Undo" aria-label="Undo">
            ↶
          </button>
          <button type="button" className="icon-btn round" title="Redo" aria-label="Redo">
            ↷
          </button>
          <button type="button" className="icon-btn" title="Search" aria-label="Search">
            ⌕
          </button>
          <button type="button" className="icon-btn" title="Calendar" aria-label="Calendar">
            📅
          </button>
        </div>

        <div className="header-center">
          <div className="day-part-select">
            <span>Day Part :</span>
            <span className="day-part-value">Prime Time (8:00-12:00 PM)</span>
            <span className="chevron">▾</span>
          </div>
        </div>

        <div className="header-right">
          <label className="toggle">
            <input
              type="checkbox"
              checked={tooltipEnabled}
              onChange={(e) => setTooltipEnabled(e.target.checked)}
            />
            <span className="toggle-track" />
            <span>Tooltip</span>
          </label>
          <button type="button" className="icon-btn" title="Delete" aria-label="Delete">
            🗑
          </button>
          <button type="button" className="icon-btn" title="History" aria-label="History">
            ⟳
          </button>
          <div className="avatar avatar-photo" title="User" />
          <div className="avatar" title="User">CN</div>
          <span className="chevron">▾</span>
        </div>
      </header>

      <main className="scheduler-container">
        <SchedulerPro
          ref={schedulerRef}
          workingTime={workingTime}
          eventTooltipFeature={
            tooltipEnabled ? schedulerProProps.eventTooltipFeature : false
          }
        />
      </main>

      <footer className="app-footer">
        <div className="footer-left">
          <span>Hours Count :</span>
        </div>

        <div className="footer-tags">
          <span className="tag">
            Borrow <em className="count-blue">{statusCounts.borrow}</em>
          </span>
          <span className="tag">
            Return <em className="count-green">{statusCounts.return}</em>
          </span>
          <span className="tag">
            New <em className="count-orange">{statusCounts.new}</em>
          </span>
          <span className="tag">Special/One-Off</span>
          <span className="tag">TBD</span>
        </div>

        <div className="footer-right">
          <div className="scroll-track">
            <div className="scroll-thumb" />
          </div>
          <div className="nav-pill">
            <button
              type="button"
              className="nav-btn"
              aria-label="Scroll left"
              onClick={() => scrollTimeline(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="nav-btn"
              aria-label="Scroll right"
              onClick={() => scrollTimeline(1)}
            >
              ›
            </button>
          </div>
          <button type="button" className="restart-btn">Restart</button>
        </div>
      </footer>
    </div>
  );
}

export default App;
