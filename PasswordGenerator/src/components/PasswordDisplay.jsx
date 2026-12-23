import React, { useState } from 'react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import RefreshIcon from '@mui/icons-material/Refresh';

export default function PasswordDisplay({ password, onRegenerate, disabled }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy password:', err);
    }
  };

  return (
    <div className="password-display">
      <input
        type="text"
        className="password-output"
        value={password}
        placeholder="Select at least one option"
        readOnly
        aria-label="Generated password"
      />
      <div className="display-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onRegenerate}
          disabled={disabled}
          title="Generate new password"
          aria-label="Generate new password"
        >
          <RefreshIcon fontSize="small" />
        </button>
        <button
          type="button"
          className={`icon-btn copy-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          disabled={!password}
          title={copied ? 'Copied!' : 'Copy to clipboard'}
          aria-label={copied ? 'Copied to clipboard' : 'Copy password to clipboard'}
        >
          {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
          <span className="btn-label">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </div>
  );
}