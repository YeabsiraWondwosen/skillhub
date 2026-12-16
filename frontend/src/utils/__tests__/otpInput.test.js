import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  OTP_LENGTH,
  sanitizeOtpInput,
  isOtpComplete,
  otpDigits,
  setOtpDigit,
  clearOtpDigit,
  getOtpKeyAction,
  formatResendCountdown,
} from '../otpInput.js';

describe('frontend otpInput utils', () => {
  it('OTP_LENGTH is 6', () => {
    assert.equal(OTP_LENGTH, 6);
  });

  it('sanitizeOtpInput extracts only digits and limits length', () => {
    assert.equal(sanitizeOtpInput('123'), '123');
    assert.equal(sanitizeOtpInput('12a3b'), '123');
    assert.equal(sanitizeOtpInput('123456789'), '123456');
  });

  it('sanitizeOtpInput handles pasted codes with separators', () => {
    assert.equal(sanitizeOtpInput('Your code is 123 456'), '123456');
    assert.equal(sanitizeOtpInput('123-456'), '123456');
    assert.equal(sanitizeOtpInput('  '), '');
    assert.equal(isOtpComplete(sanitizeOtpInput('123-456')), true);
  });

  it('isOtpComplete checks length', () => {
    assert.equal(isOtpComplete('123456'), true);
    assert.equal(isOtpComplete('12345'), false);
    assert.equal(isOtpComplete('12a345'), false);
  });

  it('isOtpComplete is false when a gap remains', () => {
    assert.equal(isOtpComplete('12 456'), false);
    assert.equal(isOtpComplete('1  456'), false);
  });

  it('otpDigits returns array of 6 chars with blanks', () => {
    const d = otpDigits('12345');
    assert.equal(d.length, 6);
    assert.deepEqual(d, ['1', '2', '3', '4', '5', '']);
    const full = otpDigits('654321');
    assert.deepEqual(full, ['6', '5', '4', '3', '2', '1']);
  });

  it('otpDigits reads positionally so cleared slots stay empty', () => {
    assert.deepEqual(otpDigits('12 456'), ['1', '2', '', '4', '5', '6']);
    assert.deepEqual(otpDigits('1  456'), ['1', '', '', '4', '5', '6']);
  });

  it('setOtpDigit replaces the digit at the given index', () => {
    assert.equal(setOtpDigit('123456', 0, '9'), '923456');
    assert.equal(setOtpDigit('123456', 2, '9'), '129456');
    assert.equal(setOtpDigit('123456', 5, '0'), '123450');
    assert.equal(setOtpDigit('999999', 1, '0'), '909999');
  });

  it('setOtpDigit writes a digit into an empty value at the right position', () => {
    assert.equal(setOtpDigit('', 0, '5'), '5');
    assert.equal(setOtpDigit('', 2, '5'), '  5');
    assert.deepEqual(otpDigits(setOtpDigit('', 2, '5')), ['', '', '5', '', '', '']);
  });

  it('setOtpDigit ignores invalid characters without shifting other digits', () => {
    assert.equal(setOtpDigit('123456', 2, 'a'), '12 456');
    assert.equal(setOtpDigit('123456', 2, ''), '12 456');
    assert.deepEqual(otpDigits(setOtpDigit('123456', 2, 'a')), ['1', '2', '', '4', '5', '6']);
  });

  it('clearOtpDigit clears one position without shifting the rest', () => {
    assert.equal(clearOtpDigit('123456', 2), '12 456');
    assert.deepEqual(otpDigits(clearOtpDigit('123456', 2)), ['1', '2', '', '4', '5', '6']);
    assert.equal(clearOtpDigit('12 456', 1), '1  456');
    assert.deepEqual(otpDigits(clearOtpDigit('12 456', 1)), ['1', '', '', '4', '5', '6']);
    assert.equal(clearOtpDigit('123456', 0), ' 23456');
  });

  it('setOtpDigit / clearOtpDigit ignore out-of-range indexes', () => {
    assert.equal(setOtpDigit('123456', -1, '9'), '123456');
    assert.equal(setOtpDigit('123456', 6, '9'), '123456');
    assert.equal(clearOtpDigit('123456', 99), '123456');
  });

  it('getOtpKeyAction describes backspace and arrow navigation', () => {
    assert.deepEqual(getOtpKeyAction('Backspace', 3, false), { focusIndex: 2, clearIndex: 2 });
    assert.deepEqual(getOtpKeyAction('Backspace', 0, false), { focusIndex: null, clearIndex: null });
    assert.deepEqual(getOtpKeyAction('Backspace', 3, true), { focusIndex: null, clearIndex: null });
    assert.deepEqual(getOtpKeyAction('ArrowLeft', 3, true), { focusIndex: 2, clearIndex: null });
    assert.deepEqual(getOtpKeyAction('ArrowLeft', 0, true), { focusIndex: null, clearIndex: null });
    assert.deepEqual(getOtpKeyAction('ArrowRight', 3, true), { focusIndex: 4, clearIndex: null });
    assert.deepEqual(getOtpKeyAction('ArrowRight', 5, true), { focusIndex: null, clearIndex: null });
    assert.deepEqual(getOtpKeyAction('a', 3, true), { focusIndex: null, clearIndex: null });
  });

  it('formatResendCountdown formats mm:ss', () => {
    assert.equal(formatResendCountdown(0), '0:00');
    assert.equal(formatResendCountdown(59), '0:59');
    assert.equal(formatResendCountdown(60), '1:00');
    assert.equal(formatResendCountdown(90), '1:30');
  });
});
