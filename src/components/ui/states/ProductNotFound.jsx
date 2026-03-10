/**
 * @file         ProductNotFound.jsx
 * @description  State shown when a requested product ID doesn't exist.
 */

import React from 'react';
import { Link } from 'react-router-dom';

const ProductNotFound = () => {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px' }}>
      <div style={{ fontSize: '5rem', marginBottom: '24px' }}>👕❓</div>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Product Not Found</h2>
      <p style={{ color: 'var(--gray)', marginBottom: '32px', maxWidth: '400px', margin: '0 auto 32px' }}>
        The custom product you're looking for might have been sold out, removed, or the link is broken.
      </p>
      <Link to="/category" className="btn-primary" style={{ display: 'inline-block', padding: '12px 32px', background: 'var(--accent)', color: 'var(--black)', textDecoration: 'none', borderRadius: '4px', fontWeight: 'bold', border: '1px solid var(--black)' }}>
        Back to Collection
      </Link>
    </div>
  );
};

export default ProductNotFound;
