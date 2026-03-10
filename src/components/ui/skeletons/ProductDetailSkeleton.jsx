/**
 * @file         ProductDetailSkeleton.jsx
 * @description  Skeleton loader for the product details page.
 */

import React from 'react';

const ProductDetailSkeleton = () => {
  return (
    <div className="product-layout animate-pulse" style={{ display: 'flex', gap: '48px', alignItems: 'flex-start', maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
      <div style={{ flex: 1, background: '#eee', height: '600px', borderRadius: '8px' }}></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ background: '#eee', height: '40px', width: '80%', borderRadius: '4px' }}></div>
        <div style={{ background: '#eee', height: '32px', width: '40%', borderRadius: '4px' }}></div>
        <div style={{ background: '#eee', height: '100px', width: '100%', borderRadius: '4px' }}></div>
        <div style={{ background: '#eee', height: '60px', width: '100%', borderRadius: '4px' }}></div>
        <div style={{ background: '#e0e0e0', height: '56px', width: '100%', borderRadius: '4px', marginTop: '32px' }}></div>
      </div>
    </div>
  );
};

export default ProductDetailSkeleton;
