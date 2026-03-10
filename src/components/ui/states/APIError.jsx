/**
 * @file         APIError.jsx
 * @description  Generic API error state with a retry button.
 */

import React from 'react';
import PropTypes from 'prop-types';

const APIError = ({ message = "Something went wrong while fetching data.", onRetry }) => {
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #fee2e2' }}>
      <div style={{ fontSize: '3rem', marginBottom: '16px' }}>⚠️</div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '12px', color: '#b91c1c' }}>Oops! App Error</h3>
      <p style={{ color: 'var(--gray)', marginBottom: '24px' }}>{message}</p>
      {onRetry && (
        <button 
          onClick={onRetry} 
          style={{ padding: '8px 24px', background: 'transparent', border: '1px solid var(--black)', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Try Again
        </button>
      )}
    </div>
  );
};

APIError.propTypes = {
  message: PropTypes.string,
  onRetry: PropTypes.func
};

export default APIError;
