export const OTP_LENGTH = 6;

// Placeholder used to keep the position of a cleared digit so that the
// remaining digits do not silently shift to the left.
export const OTP_PLACEHOLDER = ' ';

export function sanitizeOtpInput(value, length = OTP_LENGTH) {
  const s = String(value || '');
  const digits = s.replace(/\D/g, '');
  return digits.slice(0, length);
}

export function isOtpComplete(value, length = OTP_LENGTH) {
  return sanitizeOtpInput(value, length).length === length;
}

// Reads the value positionally (no compaction) so an empty slot stays empty.
export function otpDigits(value, length = OTP_LENGTH) {
  const s = String(value || '');
  return Array.from({ length }, (_, i) => {
    const ch = s[i];
    return ch && /\d/.test(ch) ? ch : '';
  });
}

function joinOtpDigits(digits) {
  const chars = digits.map((d) => (d && /\d/.test(d) ? d : OTP_PLACEHOLDER));
  while (chars.length && chars[chars.length - 1] === OTP_PLACEHOLDER) chars.pop();
  return chars.join('');
}

function isValidIndex(index, length) {
  return Number.isInteger(index) && index >= 0 && index < length;
}

// Replaces the digit at `index`. A non-digit (or empty) `digit` clears that
// position without shifting the other digits.
export function setOtpDigit(value, index, digit, length = OTP_LENGTH) {
  if (!isValidIndex(index, length)) return String(value || '');
  const d = String(digit || '').replace(/\D/g, '').slice(0, 1);
  const digitsArray = otpDigits(value, length);
  digitsArray[index] = d;
  return joinOtpDigits(digitsArray);
}

// Clears the digit at `index`, preserving every other position.
export function clearOtpDigit(value, index, length = OTP_LENGTH) {
  if (!isValidIndex(index, length)) return String(value || '');
  const digitsArray = otpDigits(value, length);
  digitsArray[index] = '';
  return joinOtpDigits(digitsArray);
}

// Pure description of keyboard navigation so it can be unit tested without a DOM.
export function getOtpKeyAction(key, index, hasValue, length = OTP_LENGTH) {
  if (key === 'Backspace' && !hasValue && index > 0) {
    return { focusIndex: index - 1, clearIndex: index - 1 };
  }
  if (key === 'ArrowLeft' && index > 0) {
    return { focusIndex: index - 1, clearIndex: null };
  }
  if (key === 'ArrowRight' && index < length - 1) {
    return { focusIndex: index + 1, clearIndex: null };
  }
  return { focusIndex: null, clearIndex: null };
}

export function formatResendCountdown(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}
