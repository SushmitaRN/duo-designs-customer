/**
 * @file         EmptyCart.jsx
 * @description  Error/Empty state for Cart page.
 */

import React from 'react';
import { Link } from 'react-router-dom';

const EmptyCart = () => {
  return (
    <div style={{ textAlign: 'center', padding: '64px 24px', backgroundColor: 'var(--white)' }}>
      <div style={{ fontSize: '4rem', marginBottom: '24px' }}>🛒</div>
      <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Your cart is empty</h2>
      <p style={{ color: 'var(--gray)', marginBottom: '32px' }}>Looks like you haven't added anything to your cart yet.</p>
      <Link to="/category" className="btn-primary" style={{ display: 'inline-block', padding: '12px 32px', background: 'var(--black)', color: 'var(--white)', textDecoration: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
        Start Shopping
      </Link>
    </div>
  );
};

export default EmptyCart;
