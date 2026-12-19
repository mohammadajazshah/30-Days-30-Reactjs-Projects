import React from 'react';

export default function Controls({
  is24Hour,
  onToggleFormat,
  showSeconds,
  onToggleSeconds,
}) {
  return (
    <div className="controls">
      <button
        type="button"
        className={`control-btn ${!is24Hour ? 'active' : ''}`}
        onClick={onToggleFormat}
        aria-pressed={!is24Hour}
      >
        {is24Hour ? 'Switch to 12-Hour' : 'Switch to 24-Hour'}
      </button>

      <button
        type="button"
        className={`control-btn ${showSeconds ? 'active' : ''}`}
        onClick={onToggleSeconds}
        aria-pressed={showSeconds}
      >
        {showSeconds ? 'Hide Seconds' : 'Show Seconds'}
      </button>
    </div>
  );
}