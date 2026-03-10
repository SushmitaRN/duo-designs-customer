/**
 * @file         formatters.js
 * @description  Utility functions for formatting data (currency, dates, sizes).
 */

/**
 * Format an amount to Indian Rupee (INR) format.
 * @param {number} amount - The amount to format
 * @returns {string} Formatted string (e.g., ₹1,00,000)
 */
export const formatCurrency = (amount) => {
  if (isNaN(amount) || amount === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

/**
 * Format a date string or object to DD MMM YYYY.
 * @param {string|Date} dateVal - Date to format
 * @returns {string} Formatted date (e.g., 09 Mar 2025)
 */
export const formatDate = (dateVal) => {
  if (!dateVal) return '';
  const date = new Date(dateVal);
  if (isNaN(date)) return '';
  
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

/**
 * Format a 10-digit phone number.
 * @param {string|number} phone - Phone number
 * @returns {string} Formatted phone (e.g., +91 98765 43210)
 */
export const formatPhone = (phone) => {
  const p = String(phone).replace(/\D/g, '');
  if (p.length === 10) {
    return `+91 ${p.slice(0, 5)} ${p.slice(5)}`;
  }
  return phone; // Return as is if not standard 10 digit
};

/**
 * Format an order ID to standard format.
 * @param {string|number} id - Order internal ID
 * @returns {string} Formatted ID (e.g., #DD-2025-0049)
 */
export const formatOrderId = (id) => {
  if (!id) return '';
  const str = String(id);
  if (str.startsWith('DD-') || str.startsWith('#DD-')) return str.startsWith('#') ? str : `#${str}`;
  return `#DD-2025-${str.padStart(4, '0')}`;
};

/**
 * Format file size in bytes to human readable format.
 * @param {number} bytes - Size in bytes
 * @returns {string} Formatted size (e.g., 4.2 MB)
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};
