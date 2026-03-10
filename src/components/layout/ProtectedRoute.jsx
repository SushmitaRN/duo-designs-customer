/**
 * @file         ProtectedRoute.jsx
 * @description  Route wrapper component that ensures only authenticated
 *               users can access specific routes (e.g., Account).
 *               Redirects to /login if unauthenticated.
 *
 * @module       components/layout/ProtectedRoute
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Navigate, Outlet)
 *   - store/authStore
 *   - constants/routes
 */

import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import ROUTES from '../../constants/routes';
import PropTypes from 'prop-types';

/**
 * @component ProtectedRoute
 * @description Wrapper component for authenticated routes.
 *              Redirects unauthenticated users to the login page.
 *
 * @returns {JSX.Element} Child routes (Outlet) or Navigate to login
 *
 * @example
 *   <Route element={<ProtectedRoute />}>
 *     <Route path={ROUTES.ACCOUNT} element={<Account />} />
 *   </Route>
 */
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const location = useLocation();

  if (!isLoggedIn) {
    // Redirect to login page and preserve the intended destination
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return children ? children : <Outlet />;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node
};

export default ProtectedRoute;
