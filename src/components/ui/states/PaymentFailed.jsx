/**
 * @file         PaymentFailed.jsx
 * @description  State shown when Razorpay/payment fails.
 */

import React from 'react';
import PropTypes from 'prop-types';

const PaymentFailed = ({ onRetry, errorMsg }) => {
  return (
    <div style={{ textAlign: 'center', padding: '64px 24px' }}>
      <div style={{ fontSize: '4rem', marginBottom: '24px' }}>❌</div>
      <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Payment Failed</h2>
      <p style={{ color: 'var(--gray)', marginBottom: '8px' }}>We couldn't process your payment right now.</p>
      {errorMsg && <p style={{ color: 'var(--error)', fontSize: '0.9rem', marginBottom: '32px' }}>Reason: {errorMsg}</p>}
      
      <button 
        onClick={onRetry} 
        style={{ display: 'inline-block', padding: '12px 32px', background: 'var(--black)', color: 'var(--white)', textDecoration: 'none', borderRadius: '4px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
        Retry Payment
      </button>
    </div>
  );
};

PaymentFailed.propTypes = {
  onRetry: PropTypes.func.isRequired,
  errorMsg: PropTypes.string
};

export default PaymentFailed;
