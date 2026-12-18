import { useState, useEffect, useCallback } from 'react';

export function useCounter(defaultInitial = 0) {
  const [initialValue, setInitialValue] = useState(defaultInitial);
  const [count, setCount] = useState(defaultInitial);
  const [step, setStep] = useState(1);
  const [preventNegative, setPreventNegative] = useState(true);

  const increment = useCallback(() => {
    setCount((prev) => prev + step);
  }, [step]);

  const decrement = useCallback(() => {
    setCount((prev) => {
      const next = prev - step;
      return preventNegative ? Math.max(0, next) : next;
    });
  }, [step, preventNegative]);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  const applyInitialValue = useCallback(
    (newVal) => {
      const parsed = Number(newVal);
      if (Number.isNaN(parsed)) return;
      const safeVal = preventNegative ? Math.max(0, parsed) : parsed;
      setInitialValue(safeVal);
      setCount(safeVal);
    },
    [preventNegative]
  );

  // Enforce non-negative immediately when toggled on
  const togglePreventNegative = useCallback(() => {
    setPreventNegative((prev) => {
      const next = !prev;
      if (next && count < 0) {
        setCount(0);
      }
      return next;
    });
  }, [count]);

  // Keyboard shortcuts (ignored when typing inside an input)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return;

      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        e.preventDefault();
        increment();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        e.preventDefault();
        decrement();
      } else if (e.key.toLowerCase() === 'r') {
        reset();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [increment, decrement, reset]);

  const isDecrementDisabled = preventNegative && count <= 0;

  return {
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
  };
}