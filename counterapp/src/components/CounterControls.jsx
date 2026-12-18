import { Button } from './Button';

export function CounterControls({
  onIncrement,
  onDecrement,
  onReset,
  step,
  isDecrementDisabled,
}) {
  return (
    <div className="counter-controls">
      <Button
        variant="secondary"
        onClick={onDecrement}
        disabled={isDecrementDisabled}
        ariaLabel={`Decrement by ${step}`}
      >
        − {step}
      </Button>

      <Button
        variant="ghost"
        onClick={onReset}
        ariaLabel="Reset counter to initial value"
      >
        Reset
      </Button>

      <Button
        variant="primary"
        onClick={onIncrement}
        ariaLabel={`Increment by ${step}`}
      >
        + {step}
      </Button>
    </div>
  );
}