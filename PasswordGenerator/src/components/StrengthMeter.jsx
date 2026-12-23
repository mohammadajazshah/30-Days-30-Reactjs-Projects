import React from 'react';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';

export default function StrengthMeter({ strength }) {
  const totalBars = 4;

  return (
    <div className="strength-meter">
      <div className="strength-label-group">
        <ShieldOutlinedIcon
          fontSize="small"
          style={{ color: strength.color }}
        />
        <span className="strength-heading">Strength</span>
      </div>
      <div className="strength-indicator">
        <span className="strength-text" style={{ color: strength.color }}>
          {strength.label}
        </span>
        <div className="strength-bars" aria-hidden="true">
          {Array.from({ length: totalBars }).map((_, index) => (
            <span
              key={index}
              className="strength-bar"
              style={{
                backgroundColor:
                  index < strength.score ? strength.color : 'var(--surface-elevated)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}