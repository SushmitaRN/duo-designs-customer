import { describe, it, expect } from 'vitest';
import { calculateGST } from '../../src/utils/gst';

describe('GST Calculator', () => {
  it('should calculate 5% GST on apparel correctly', () => {
    const result = calculateGST(1000, 5); // Example amount and rate
    expect(result.cgst).toBe(25);
    expect(result.sgst).toBe(25);
    expect(result.totalGst).toBe(50);
  });
  
  it('should return 0 for missing or invalid inputs', () => {
    const result = calculateGST(0, 5);
    expect(result.totalGst).toBe(0);
  });
});
