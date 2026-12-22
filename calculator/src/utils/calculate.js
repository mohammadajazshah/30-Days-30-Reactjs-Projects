export const performCalculation = (firstValue, secondValue, operator) => {
  const a = parseFloat(firstValue);
  const b = parseFloat(secondValue);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return { result: null, error: 'Invalid input' };
  }

  let rawResult;

  switch (operator) {
    case '+':
      rawResult = a + b;
      break;
    case '-':
      rawResult = a - b;
      break;
    case '*':
      rawResult = a * b;
      break;
    case '/':
      if (b === 0) {
        return { result: null, error: 'Cannot divide by zero' };
      }
      rawResult = a / b;
      break;
    default:
      return { result: secondValue, error: null };
  }

  // Mitigate JavaScript floating-point artifacts (e.g., 0.1 + 0.2 = 0.30000000000000004)
  const rounded = parseFloat(rawResult.toPrecision(12));

  return {
    result: String(rounded),
    error: null,
  };
};

export const getOperatorSymbol = (operator) => {
  switch (operator) {
    case '+':
      return '+';
    case '-':
      return '−';
    case '*':
      return '×';
    case '/':
      return '÷';
    default:
      return '';
  }
};