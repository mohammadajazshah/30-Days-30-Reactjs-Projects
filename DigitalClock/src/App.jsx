import { useState } from 'react';
import { useClock } from './hooks/useClock';
import ClockDisplay from './components/ClockDisplay';
import DateDisplay from './components/DateDisplay';
import Controls from './components/Controls';
import './App.css';

export default function App() {
  const currentTime = useClock();
  const [is24Hour, setIs24Hour] = useState(false);
  const [showSeconds, setShowSeconds] = useState(true);

  return (
    <main className="app-container">
      <section className="clock-card" aria-label="Digital Clock">
        <header className="clock-header">
          <span className="status-dot" aria-hidden="true" />
          <h1>Live Local Time</h1>
        </header>

        <ClockDisplay
          time={currentTime}
          is24Hour={is24Hour}
          showSeconds={showSeconds}
        />

        <DateDisplay time={currentTime} />

        <Controls
          is24Hour={is24Hour}
          onToggleFormat={() => setIs24Hour((prev) => !prev)}
          showSeconds={showSeconds}
          onToggleSeconds={() => setShowSeconds((prev) => !prev)}
        />
      </section>
    </main>
  );
}