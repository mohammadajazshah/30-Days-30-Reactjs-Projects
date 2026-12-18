import { useCounter } from './hooks/useCounter';
import { CounterDisplay } from './components/CounterDisplay';
import { CounterControls } from './components/CounterControls';
import { SettingsPanel } from './components/SettingsPanel';

export function App() {
  const {
    count,
    initialValue,
    step,
    preventNegative,
    isDecrementDisabled,
    setStep,
    increment,
    decrement,
    reset,
    applyInitialValue,
    togglePreventNegative,
  } = useCounter(0);

  return (
    <main className="app-card">
      <header className="app-header">
        <h1>Counter App</h1>
        <p>React.js state, custom hooks & reusable components</p>
      </header>

      <CounterDisplay count={count} />

      <CounterControls
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
        step={step}
        isDecrementDisabled={isDecrementDisabled}
      />

      <SettingsPanel
        step={step}
        onStepChange={setStep}
        initialValue={initialValue}
        onApplyInitialValue={applyInitialValue}
        preventNegative={preventNegative}
        onTogglePreventNegative={togglePreventNegative}
      />

      {/* <p className="shortcut-hint">
        Shortcuts: <kbd>↑</kbd> / <kbd>↓</kbd> to change, <kbd>R</kbd> to reset
      </p> */}
    </main>
  );
}

export default App;