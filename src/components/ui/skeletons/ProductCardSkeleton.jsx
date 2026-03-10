/**
 * @file         ProductCardSkeleton.jsx
 * @description  Skeleton loading state for ProductCard.
 */

import React from 'react';
import PropTypes from 'prop-types';

const ProductCardSkeleton = ({ count = 4 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="product-card animate-pulse" style={{ background: '#eee', borderRadius: '8px', overflow: 'hidden', padding: '16px' }}>
          <div style={{ background: '#e0e0e0', height: '240px', borderRadius: '4px', marginBottom: '16px' }}></div>
          <div style={{ background: '#e0e0e0', height: '20px', width: '80%', borderRadius: '4px', marginBottom: '12px' }}></div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
             <div style={{ background: '#e0e0e0', height: '16px', width: '16px', borderRadius: '50%' }}></div>
             <div style={{ background: '#e0e0e0', height: '16px', width: '16px', borderRadius: '50%' }}></div>
             <div style={{ background: '#e0e0e0', height: '16px', width: '16px', borderRadius: '50%' }}></div>
          </div>
          <div style={{ background: '#e0e0e0', height: '24px', width: '40%', borderRadius: '4px', marginBottom: '16px' }}></div>
          <div style={{ background: '#d0d0d0', height: '40px', width: '100%', borderRadius: '4px' }}></div>
        </div>
      ))}
    </>
  );
};

ProductCardSkeleton.propTypes = {
  count: PropTypes.number
};

export default ProductCardSkeleton;
