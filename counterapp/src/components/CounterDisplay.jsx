export function CounterDisplay({ count }) {
  return (
    <div className="counter-display" aria-live="polite" aria-atomic="true">
      <span key={count} className="counter-value">
        {count}
      </span>
    </div>
  );
}