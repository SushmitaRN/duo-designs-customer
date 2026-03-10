/**
 * @file         NoOrders.jsx
 * @description  Error/Empty state for Account Orders list.
 */

import React from 'react';
import { Link } from 'react-router-dom';

const NoOrders = () => {
  return (
    <div style={{ textAlign: 'center', padding: '48px 24px', backgroundColor: '#fafaf5', borderRadius: '8px', border: '1px dashed #ccc' }}>
      <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📦</div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>No orders yet</h3>
      <p style={{ color: 'var(--gray)', marginBottom: '24px' }}>You haven't placed any custom print orders yet.</p>
      <Link to="/category" style={{ color: 'var(--black)', fontWeight: 'bold', textDecoration: 'underline' }}>
        Browse Products
      </Link>
    </div>
  );
};

export default NoOrders;
