import { describe, it, expect } from 'vitest';
import { isValidEmail, isValidPhone, isValidPincode, isValidOTP } from '../../src/utils/validators';

describe('Validators', () => {
  it('validates email correctly', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
  });

  it('validates phone numbers correctly (Indian)', () => {
    expect(isValidPhone('9876543210')).toBe(true);
    expect(isValidPhone('12345')).toBe(false);
  });

  it('validates 6-digit pincode correctly', () => {
    expect(isValidPincode('560001')).toBe(true);
    expect(isValidPincode('060001')).toBe(false); // Can't start with 0
  });

  it('validates 6-digit OTP correctly', () => {
    expect(isValidOTP('123456')).toBe(true);
    expect(isValidOTP('12ab56')).toBe(false);
  });
});
