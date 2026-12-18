import { useState } from 'react';
import { Button } from './Button';

const STEP_PRESETS = [1, 5, 10, 25];

export function SettingsPanel({
  step,
  onStepChange,
  initialValue,
  onApplyInitialValue,
  preventNegative,
  onTogglePreventNegative,
}) {
  const [draftInitial, setDraftInitial] = useState(String(initialValue));

  const handleSubmit = (e) => {
    e.preventDefault();
    onApplyInitialValue(draftInitial);
  };

  return (
    <section className="settings-panel" aria-label="Counter settings">
      {/* Step Value */}
      <div className="setting-group">
        <label className="setting-label" htmlFor="custom-step">
          Step Value
        </label>
        <div className="step-row">
          <div className="preset-group">
            {STEP_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                className={`chip ${step === preset ? 'chip--active' : ''}`}
                onClick={() => onStepChange(preset)}
              >
                {preset}
              </button>
            ))}
          </div>
          <input
            id="custom-step"
            type="number"
            min="1"
            className="input-field input-field--sm"
            value={step}
            onChange={(e) => {
              const val = Math.max(1, Number(e.target.value) || 1);
              onStepChange(val);
            }}
          />
        </div>
      </div>

      {/* Custom Initial Value */}
      <form className="setting-group" onSubmit={handleSubmit}>
        <label className="setting-label" htmlFor="initial-value">
          Initial Value
        </label>
        <div className="initial-row">
          <input
            id="initial-value"
            type="number"
            className="input-field"
            value={draftInitial}
            onChange={(e) => setDraftInitial(e.target.value)}
          />
          <Button type="submit" variant="secondary">
            Set
          </Button>
        </div>
      </form>

      {/* Non-Negative Toggle */}
      <div className="setting-group setting-group--inline">
        <label className="setting-label" htmlFor="prevent-negative">
          Prevent negative values
        </label>
        <input
          id="prevent-negative"
          type="checkbox"
          className="toggle-checkbox"
          checked={preventNegative}
          onChange={onTogglePreventNegative}
        />
      </div>
    </section>
  );
}