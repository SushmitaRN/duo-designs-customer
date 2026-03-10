/**
 * @file         validators.js
 * @description  Validation utilities for forms (email, phone, pincode).
 */

export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const isValidPhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  return re.test(phone);
};

export const isValidPincode = (pincode) => {
  const re = /^[1-9][0-9]{5}$/;
  return re.test(pincode);
};

export const isValidOTP = (otp) => {
  return otp && otp.length === 6 && /^\d+$/.test(otp);
};
