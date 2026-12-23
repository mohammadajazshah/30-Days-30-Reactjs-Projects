import React from 'react';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';

const OPTION_ITEMS = [
  { key: 'uppercase', label: 'Uppercase Letters', sample: 'A–Z' },
  { key: 'lowercase', label: 'Lowercase Letters', sample: 'a–z' },
  { key: 'numbers', label: 'Numbers', sample: '0–9' },
  { key: 'symbols', label: 'Symbols & Special', sample: '!@#$%' },
];

export default function CharacterOptions({ options, onToggle }) {
  return (
    <div className="options-grid">
      {OPTION_ITEMS.map(({ key, label, sample }) => {
        const isChecked = options[key];
        return (
          <label
            key={key}
            className={`option-card ${isChecked ? 'active' : ''}`}
          >
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => onToggle(key)}
              className="sr-only"
            />
            <span className="option-icon">
              {isChecked ? (
                <CheckBoxIcon fontSize="small" />
              ) : (
                <CheckBoxOutlineBlankIcon fontSize="small" />
              )}
            </span>
            <span className="option-text">
              <span className="option-title">{label}</span>
              <span className="option-sample">{sample}</span>
            </span>
          </label>
        );
      })}
    </div>
  );
}