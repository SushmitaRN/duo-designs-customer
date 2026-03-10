/**
 * @file         OrderCardSkeleton.jsx
 * @description  Skeleton loader for an order item in the account list.
 */

import React from 'react';
import PropTypes from 'prop-types';

const OrderCardSkeleton = ({ count = 2 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="order-card animate-pulse" style={{ background: 'white', padding: '24px', borderRadius: '8px', marginBottom: '16px', border: '1px solid #ddd' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div style={{ background: '#eee', height: '20px', width: '150px', borderRadius: '4px' }}></div>
            <div style={{ background: '#e0e0e0', height: '24px', width: '80px', borderRadius: '12px' }}></div>
          </div>
          <div style={{ background: '#f5f5f5', height: '60px', borderRadius: '4px', marginBottom: '16px' }}></div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <div style={{ background: '#eee', height: '36px', width: '120px', borderRadius: '4px' }}></div>
            <div style={{ background: '#e8ff3b', height: '36px', width: '120px', borderRadius: '4px', opacity: 0.5 }}></div>
          </div>
        </div>
      ))}
    </>
  );
};

OrderCardSkeleton.propTypes = {
  count: PropTypes.number
};

export default OrderCardSkeleton;
