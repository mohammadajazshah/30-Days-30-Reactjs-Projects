import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import CloseIcon from '@mui/icons-material/Close';
import BackspaceOutlinedIcon from '@mui/icons-material/BackspaceOutlined';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import Button from './Button';

const Keypad = ({
  onDigit,
  onDecimal,
  onOperator,
  onEquals,
  onClearEntry,
  onAllClear,
  onBackspace,
  activeOperator,
}) => {
  return (
    <div className="calculator-keypad">
      {/* Row 1: Reset, Clear Entry, Backspace, Divide */}
      <Button variant="utility" onClick={onAllClear} ariaLabel="All Clear (Escape)">
        <RestartAltIcon fontSize="small" />
        <span className="btn-subtext">AC</span>
      </Button>

      <Button variant="utility" onClick={onClearEntry} ariaLabel="Clear Entry">
        C
      </Button>

      <Button variant="utility" onClick={onBackspace} ariaLabel="Delete Last Digit (Backspace)">
        <BackspaceOutlinedIcon fontSize="small" />
      </Button>

      <Button
        variant="operator"
        onClick={() => onOperator('/')}
        ariaLabel="Divide"
        className={activeOperator === '/' ? 'is-active' : ''}
      >
        <span className="operator-glyph">÷</span>
      </Button>

      {/* Row 2: 7 8 9 × */}
      <Button onClick={() => onDigit('7')} ariaLabel="7">7</Button>
      <Button onClick={() => onDigit('8')} ariaLabel="8">8</Button>
      <Button onClick={() => onDigit('9')} ariaLabel="9">9</Button>
      <Button
        variant="operator"
        onClick={() => onOperator('*')}
        ariaLabel="Multiply"
        className={activeOperator === '*' ? 'is-active' : ''}
      >
        <CloseIcon fontSize="small" />
      </Button>

      {/* Row 3: 4 5 6 − */}
      <Button onClick={() => onDigit('4')} ariaLabel="4">4</Button>
      <Button onClick={() => onDigit('5')} ariaLabel="5">5</Button>
      <Button onClick={() => onDigit('6')} ariaLabel="6">6</Button>
      <Button
        variant="operator"
        onClick={() => onOperator('-')}
        ariaLabel="Subtract"
        className={activeOperator === '-' ? 'is-active' : ''}
      >
        <RemoveIcon fontSize="small" />
      </Button>

      {/* Row 4: 1 2 3 + */}
      <Button onClick={() => onDigit('1')} ariaLabel="1">1</Button>
      <Button onClick={() => onDigit('2')} ariaLabel="2">2</Button>
      <Button onClick={() => onDigit('3')} ariaLabel="3">3</Button>
      <Button
        variant="operator"
        onClick={() => onOperator('+')}
        ariaLabel="Add"
        className={activeOperator === '+' ? 'is-active' : ''}
      >
        <AddIcon fontSize="small" />
      </Button>

      {/* Row 5: 0 . = */}
      <Button
        onClick={() => onDigit('0')}
        ariaLabel="0"
        className="calc-btn--wide"
      >
        0
      </Button>
      <Button onClick={onDecimal} ariaLabel="Decimal Point">.</Button>
      <Button variant="equals" onClick={onEquals} ariaLabel="Equals (Enter)">
        =
      </Button>
    </div>
  );
};

export default Keypad;