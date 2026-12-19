import React from 'react';

export default function DateDisplay({ time }) {
  const dayOfWeek = time.toLocaleDateString(undefined, { weekday: 'long' });
  const fullDate = time.toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <div className="date-display">
      <p className="day-name">{dayOfWeek}</p>
      <p className="full-date">{fullDate}</p>
      <span className="timezone-badge">{timeZone}</span>
    </div>
  );
}