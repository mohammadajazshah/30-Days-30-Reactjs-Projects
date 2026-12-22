import React from 'react';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const Display = ({ expression, currentValue, error }) => {
  return (
    <div className="calculator-display" role="region" aria-live="polite">
      <div className="display-expression" title={expression}>
        {expression || '\u00A0'}
      </div>

      {error ? (
        <div className="display-error">
          <ErrorOutlineIcon fontSize="small" />
          <span>{error}</span>
        </div>
      ) : (
        <div
          className={`display-value ${
            currentValue.length > 12 ? 'display-value--compact' : ''
          }`}
        >
          {currentValue}
        </div>
      )}
    </div>
  );
};

export default Display;