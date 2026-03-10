/**
 * @file         PageLoader.jsx
 * @description  Full page Suspense loader.
 */

import React from 'react';
import { APP_NAME } from '../../../constants/app';

const PageLoader = () => {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--white)' }}>
      <div className="animate-spin" style={{ fontSize: '3rem', marginBottom: '16px' }}>⚙️</div>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '2px', opacity: 0.8 }}>{APP_NAME}</h2>
      <p style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Loading experience...</p>
    </div>
  );
};

export default PageLoader;
