/**
 * @file         Header.jsx
 * @description  Shared navigation header component containing logo,
 *               mobile menu toggle, account dropdown, and cart drawer toggle.
 *
 * @module       components/layout/Header
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link, useNavigate)
 *   - store/authStore
 *   - store/cartStore
 *   - constants/routes
 *
 * @notes
 *   - Sticky positioning applied globally
 */

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import useCartStore from '../../store/cartStore';
import ROUTES from '../../constants/routes';

/**
 * @component Header
 * @description Main application navigation bar.
 *
 * @returns {JSX.Element} Global header layout
 *
 * @example
 *   <Header />
 */
const Header = () => {
  const { isLoggedIn, user, logout } = useAuthStore();
  const { getTotals } = useCartStore();
  const { totalItems } = getTotals();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to={ROUTES.HOME} className="flex flex-col">
          <span className="font-heading text-3xl font-bold tracking-wider uppercase">Duo Designs</span>
          <span className="text-xs text-gray-500 uppercase tracking-widest mt-[-4px]">Custom Prints</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to={ROUTES.HOME} className={`text-sm font-medium hover:text-accent transition-colors ${location.pathname === ROUTES.HOME ? 'text-accent' : ''}`}>Home</Link>
          <Link to={ROUTES.SHOP} className={`text-sm font-medium hover:text-accent transition-colors ${location.pathname.startsWith('/shop') ? 'text-accent' : ''}`}>Shop</Link>
          <Link to={ROUTES.OFFERS} className={`text-sm font-medium hover:text-accent transition-colors ${location.pathname === ROUTES.OFFERS ? 'text-accent' : ''}`}>Offers</Link>
          <Link to={ROUTES.TRACK_ORDER} className={`text-sm font-medium hover:text-accent transition-colors ${location.pathname === ROUTES.TRACK_ORDER ? 'text-accent' : ''}`}>Track Order</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link to={ROUTES.ACCOUNT.ROOT} className="text-sm font-medium hover:text-accent whitespace-nowrap">
                Hi, {user?.name?.split(' ')[0] || 'User'}
              </Link>
              <button 
                onClick={logout}
                className="text-xs border border-black rounded-md px-2 py-1 hover:bg-black hover:text-white transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to={ROUTES.LOGIN} className="text-sm font-medium hover:text-accent whitespace-nowrap">Login</Link>
          )}
          
          <Link to={ROUTES.CART} className="relative p-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-accent text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center transform translate-x-1 -translate-y-1">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
