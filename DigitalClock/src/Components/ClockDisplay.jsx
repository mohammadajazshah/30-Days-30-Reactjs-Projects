import React from 'react';

export default function ClockDisplay({ time, is24Hour, showSeconds }) {
  const formattedTime = time.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
    hour12: !is24Hour,
  });

  // Separate AM/PM indicator if present (in 12-hour format)
  const parts = formattedTime.split(' ');
  const timeString = parts[0];
  const period = parts[1] || '';

  return (
    <div className="clock-display" aria-live="polite">
      <span className="time-digits">{timeString}</span>
      {!is24Hour && period && <span className="time-period">{period}</span>}
    </div>
  );
}