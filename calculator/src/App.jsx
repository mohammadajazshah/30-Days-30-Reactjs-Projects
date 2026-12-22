import React, { useState, useEffect, useCallback } from 'react';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import Display from './components/Display';
import Keypad from './components/Keypad';
import { performCalculation, getOperatorSymbol } from './utils/calculate';
import './App.css';

function App() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [expression, setExpression] = useState('');
  const [error, setError] = useState(null);

  const handleAllClear = useCallback(() => {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
    setExpression('');
    setError(null);
  }, []);

  const handleClearEntry = useCallback(() => {
    if (error) {
      handleAllClear();
      return;
    }
    setCurrentValue('0');
    setWaitingForOperand(false);
  }, [error, handleAllClear]);

  const handleBackspace = useCallback(() => {
    if (error) {
      handleAllClear();
      return;
    }
    if (waitingForOperand) return;

    setCurrentValue((prev) => {
      if (prev.length <= 1 || (prev.length === 2 && prev.startsWith('-'))) {
        return '0';
      }
      return prev.slice(0, -1);
    });
  }, [error, waitingForOperand, handleAllClear]);

  const handleDigit = useCallback(
    (digit) => {
      if (error) {
        setError(null);
        setCurrentValue(digit);
        setPreviousValue(null);
        setOperator(null);
        setExpression('');
        setWaitingForOperand(false);
        return;
      }

      if (waitingForOperand) {
        setCurrentValue(digit);
        setWaitingForOperand(false);
      } else {
        setCurrentValue((prev) => {
          if (prev === '0') return digit;
          if (prev.replace('.', '').length >= 15) return prev;
          return prev + digit;
        });
      }
    },
    [error, waitingForOperand]
  );

  const handleDecimal = useCallback(() => {
    if (error) {
      setError(null);
      setCurrentValue('0.');
      setPreviousValue(null);
      setOperator(null);
      setExpression('');
      setWaitingForOperand(false);
      return;
    }

    if (waitingForOperand) {
      setCurrentValue('0.');
      setWaitingForOperand(false);
      return;
    }

    if (!currentValue.includes('.')) {
      setCurrentValue((prev) => prev + '.');
    }
  }, [error, waitingForOperand, currentValue]);

  const handleOperator = useCallback(
    (nextOperator) => {
      if (error) return;

      const inputValue = currentValue;

      if (previousValue === null) {
        setPreviousValue(inputValue);
        setExpression(`${inputValue} ${getOperatorSymbol(nextOperator)}`);
      } else if (operator && !waitingForOperand) {
        const { result, error: calcError } = performCalculation(
          previousValue,
          inputValue,
          operator
        );

        if (calcError) {
          setError(calcError);
          setExpression(`${previousValue} ${getOperatorSymbol(operator)} ${inputValue} =`);
          setPreviousValue(null);
          setOperator(null);
          return;
        }

        setPreviousValue(result);
        setCurrentValue(result);
        setExpression(`${result} ${getOperatorSymbol(nextOperator)}`);
      } else {
        setExpression(`${previousValue} ${getOperatorSymbol(nextOperator)}`);
      }

      setOperator(nextOperator);
      setWaitingForOperand(true);
    },
    [error, currentValue, previousValue, operator, waitingForOperand]
  );

  const handleEquals = useCallback(() => {
    if (error || operator === null || previousValue === null) return;

    const inputValue = currentValue;
    const { result, error: calcError } = performCalculation(
      previousValue,
      inputValue,
      operator
    );

    const fullExpression = `${previousValue} ${getOperatorSymbol(operator)} ${inputValue} =`;

    if (calcError) {
      setError(calcError);
      setExpression(fullExpression);
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
      return;
    }

    setExpression(fullExpression);
    setCurrentValue(result);
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  }, [error, operator, previousValue, currentValue]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        handleDigit(key);
      } else if (key === '.') {
        event.preventDefault();
        handleDecimal();
      } else if (['+', '-', '*', '/'].includes(key)) {
        event.preventDefault();
        handleOperator(key);
      } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleEquals();
      } else if (key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
      } else if (key === 'Escape') {
        event.preventDefault();
        handleAllClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleDigit,
    handleDecimal,
    handleOperator,
    handleEquals,
    handleBackspace,
    handleAllClear,
  ]);

  return (
    <main className="app-container">
      <div className="calculator-card">
        <header className="calculator-header">
          <div className="brand">
            <CalculateOutlinedIcon className="brand-icon" />
            <span>Calculator</span>
          </div>
        </header>

        <Display
          expression={expression}
          currentValue={currentValue}
          error={error}
        />

        <Keypad
          onDigit={handleDigit}
          onDecimal={handleDecimal}
          onOperator={handleOperator}
          onEquals={handleEquals}
          onClearEntry={handleClearEntry}
          onAllClear={handleAllClear}
          onBackspace={handleBackspace}
          activeOperator={waitingForOperand ? operator : null}
        />
      </div>
    </main>
  );
}

export default App;