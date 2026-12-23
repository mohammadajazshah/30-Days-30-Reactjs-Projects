import React, { useState, useEffect, useCallback } from 'react';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';

import PasswordDisplay from './components/PasswordDisplay';
import LengthSlider from './components/LengthSlider';
import CharacterOptions from './components/CharacterOptions';
import StrengthMeter from './components/StrengthMeter';
import {
  generateSecurePassword,
  calculatePasswordStrength,
} from './utils/passwordUtils';
import './App.css';

const INITIAL_OPTIONS = {
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
};

export default function App() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState(INITIAL_OPTIONS);
  const [password, setPassword] = useState('');

  const hasSelectedOption = Object.values(options).some(Boolean);

  const handleGenerate = useCallback(() => {
    if (!hasSelectedOption) {
      setPassword('');
      return;
    }
    const newPassword = generateSecurePassword(length, options);
    setPassword(newPassword);
  }, [length, options, hasSelectedOption]);

  useEffect(() => {
    handleGenerate();
  }, [handleGenerate]);

  const handleToggleOption = (key) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const strength = calculatePasswordStrength(password, options);

  return (
    <main className="app-shell">
      <section className="card" aria-labelledby="app-title">
        <header className="card-header">
          <div className="brand-badge">
            <LockOutlinedIcon fontSize="medium" />
          </div>
          <div>
            <h1 id="app-title" className="app-title">
              KeyForge
            </h1>
          </div>
        </header>

        <PasswordDisplay
          password={password}
          onRegenerate={handleGenerate}
          disabled={!hasSelectedOption}
        />

        {!hasSelectedOption && (
          <div className="validation-alert" role="alert">
            <WarningAmberRoundedIcon fontSize="small" />
            <span>Please select at least one character type to generate a password.</span>
          </div>
        )}

        <div className="controls-panel">
          <LengthSlider length={length} onChange={setLength} />
          <CharacterOptions options={options} onToggle={handleToggleOption} />
          <StrengthMeter strength={strength} />

          <button
            type="button"
            className="generate-btn"
            onClick={handleGenerate}
            disabled={!hasSelectedOption}
          >
            <AutoAwesomeIcon fontSize="small" />
            <span>Generate Password</span>
          </button>
        </div>
      </section>
    </main>
  );
}