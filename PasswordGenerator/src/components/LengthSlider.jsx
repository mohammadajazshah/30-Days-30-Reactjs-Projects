import React from 'react';

export default function LengthSlider({ length, onChange, min = 6, max = 32 }) {
  const percentage = ((length - min) / (max - min)) * 100;

  return (
    <div className="control-group">
      <div className="label-row">
        <label htmlFor="length-slider" className="control-label">
          Password Length
        </label>
        <span className="length-badge">{length}</span>
      </div>
      <input
        id="length-slider"
        type="range"
        min={min}
        max={max}
        value={length}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider"
        style={{
          background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${percentage}%, var(--surface-elevated) ${percentage}%, var(--surface-elevated) 100%)`,
        }}
      />
      <div className="range-labels">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}