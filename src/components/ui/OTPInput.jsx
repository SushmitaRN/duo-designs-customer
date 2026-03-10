/**
 * @file         OTPInput.jsx
 * @description  Reusable UI component for multi-digit OTP inputs.
 *               Manages focus shifting, backspace behavior, and pasting.
 *
 * @module       components/ui/OTPInput
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-10
 *
 * @dependencies
 *   - react (useState, useRef, useEffect)
 */

import React, { useRef, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

/**
 * @component OTPInput
 * @description Multi-segment OTP input field.
 *
 * @param {Object} props
 * @param {number} props.length - Number of OTP digits (default: 6)
 * @param {Array<string>} props.value - Array of string values for the input
 * @param {Function} props.onChange - Callback triggered on any change
 *
 * @returns {JSX.Element} OTP Input layout
 */
const OTPInput = ({ length = 6, value, onChange }) => {
  const [otp, setOtp] = useState(Array(length).fill(''));
  const inputs = useRef([]);

  useEffect(() => {
    if (value && Array.isArray(value)) {
      setOtp(value);
    }
  }, [value]);

  const handleChange = (e, index) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (onChange) onChange(newOtp);

    if (val && index < length - 1) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, length);
    if (!pastedData) return;

    const newOtp = [...otp];
    let focusIndex = -1;

    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
      focusIndex = i;
    }
    
    setOtp(newOtp);
    if (onChange) onChange(newOtp);

    if (focusIndex >= 0 && focusIndex < length) {
      const nextIndex = focusIndex < length - 1 ? focusIndex + 1 : focusIndex;
      inputs.current[nextIndex].focus();
    }
  };

  return (
    <div className="otp-inputs" onPaste={handlePaste}>
      {otp.map((v, i) => (
        <input
          key={i}
          type="text"
          maxLength="1"
          className="otp-input"
          value={v}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          ref={(el) => (inputs.current[i] = el)}
        />
      ))}
    </div>
  );
};

OTPInput.propTypes = {
  length: PropTypes.number,
  value: PropTypes.arrayOf(PropTypes.string),
  onChange: PropTypes.func
};

export default OTPInput;
