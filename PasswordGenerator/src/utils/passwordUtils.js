export const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

/**
 * Generates a cryptographically strong random integer between 0 and max - 1.
 */
function getSecureRandomIndex(max) {
  if (window.crypto && window.crypto.getRandomValues) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
  }
  return Math.floor(Math.random() * max);
}

/**
 * Fisher-Yates shuffle using secure random indices.
 */
function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = getSecureRandomIndex(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Generates a random password based on length and selected character sets.
 */
export function generateSecurePassword(length, options) {
  const activeKeys = Object.keys(options).filter((key) => options[key]);

  if (activeKeys.length === 0) {
    return '';
  }

  let charPool = '';
  const guaranteedChars = [];

  activeKeys.forEach((key) => {
    const set = CHAR_SETS[key];
    charPool += set;
    // Guarantee at least one character from each selected set
    guaranteedChars.push(set[getSecureRandomIndex(set.length)]);
  });

  const remainingLength = Math.max(0, length - guaranteedChars.length);
  const randomChars = [];

  for (let i = 0; i < remainingLength; i++) {
    randomChars.push(charPool[getSecureRandomIndex(charPool.length)]);
  }

  return shuffleArray([...guaranteedChars, ...randomChars]).join('');
}

/**
 * Evaluates password strength based on length and character variety.
 */
export function calculatePasswordStrength(password, options) {
  if (!password) {
    return { label: 'None', score: 0, color: '#52525b' };
  }

  const activeTypesCount = Object.values(options).filter(Boolean).length;
  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  score += Math.min(activeTypesCount, 4);

  if (score <= 2) {
    return { label: 'Weak', score: 1, color: '#ef4444' };
  }
  if (score <= 4) {
    return { label: 'Fair', score: 2, color: '#f59e0b' };
  }
  if (score <= 5) {
    return { label: 'Strong', score: 3, color: '#10b981' };
  }
  return { label: 'Very Strong', score: 4, color: '#059669' };
}