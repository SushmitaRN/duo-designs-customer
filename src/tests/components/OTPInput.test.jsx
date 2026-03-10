import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import OTPInput from '../../src/components/ui/OTPInput';

describe('OTPInput Component', () => {
  it('renders correct number of inputs based on length prop', () => {
    render(<OTPInput length={4} />);
    const inputs = screen.getAllByRole('textbox');
    expect(inputs.length).toBe(4);
  });

  it('calls onChange with updated array when typed into', () => {
    const handleChange = vi.fn();
    const values = ['', '', '', ''];
    render(<OTPInput length={4} value={values} onChange={handleChange} />);
    
    const inputs = screen.getAllByRole('textbox');
    fireEvent.change(inputs[0], { target: { value: '1' } });
    
    // It should call onChange with ['1', '', '', '']
    expect(handleChange).toHaveBeenCalledWith(['1', '', '', '']);
  });
});
