/**
 * @file         NotFound.jsx
 * @description  Standard 404 Error page shown for unmatched routes.
 *               Provides quick links to navigate back to active pages.
 *
 * @module       pages/NotFound
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link)
 *   - constants/routes
 */

import React from 'react';
import { Link } from 'react-router-dom';
import ROUTES from '../constants/routes';
import { Helmet } from 'react-helmet-async';
import './NotFound.css';

/**
 * @component NotFound
 * @description 404 error page.
 *
 * @returns {JSX.Element} Not found layout
 *
 * @example
 *   <NotFound />
 */
const NotFound = () => {
  return (
    <div className="notfound-container">
      <Helmet>
        <title>Page Not Found — Duo Designs</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="error-main">
        <div className="bg-404">404</div>
        <div className="error-content">
          <span className="error-tag">Error 404</span>
          <div className="error-title">PAGE<br/><span>NOT FOUND</span></div>
          <p className="error-desc">Looks like this page went missing — just like that limited edition drop that sold out in minutes. Let's get you back on track.</p>
          <div className="error-actions">
            <Link to={ROUTES.HOME} className="btn-primary-404">← Go to Homepage</Link>
            <Link to={ROUTES.CATEGORY} className="btn-outline-404">Browse Products</Link>
          </div>
          <div className="quick-links">
            <Link to={ROUTES.CATEGORY} className="quick-link"><span className="ql-icon">👕</span>Shop</Link>
            <Link to={ROUTES.TRACK_ORDER} className="quick-link"><span className="ql-icon">📦</span>Track Order</Link>
            <Link to={ROUTES.ACCOUNT} className="quick-link"><span className="ql-icon">👤</span>My Account</Link>
            <Link to={ROUTES.OFFERS} className="quick-link"><span className="ql-icon">🏷️</span>Offers</Link>
            <Link to={ROUTES.HELP} className="quick-link"><span className="ql-icon">❓</span>Help</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
