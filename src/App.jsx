import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ROUTES from './constants/routes';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import PageLoader from './components/ui/skeletons/PageLoader';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const Category = React.lazy(() => import('./pages/Category'));
const Product = React.lazy(() => import('./pages/Product'));
const Cart = React.lazy(() => import('./pages/Cart'));
const Checkout = React.lazy(() => import('./pages/Checkout'));
const Login = React.lazy(() => import('./pages/Login'));
const Account = React.lazy(() => import('./pages/Account'));
const TrackOrder = React.lazy(() => import('./pages/TrackOrder'));
const Offers = React.lazy(() => import('./pages/Offers'));
const Help = React.lazy(() => import('./pages/Help'));
const OrderSuccess = React.lazy(() => import('./pages/OrderSuccess'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

// Wrapper for pages with Header and Footer
const Layout = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Header />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public Routes */}
          <Route path={ROUTES.HOME} element={<Layout><Home /></Layout>} />
          <Route path={ROUTES.SHOP} element={<Layout><Category /></Layout>} />
          <Route path={ROUTES.CATEGORY} element={<Layout><Category /></Layout>} />
          <Route path={ROUTES.PRODUCT} element={<Layout><Product /></Layout>} />
          <Route path={ROUTES.CART} element={<Layout><Cart /></Layout>} />
          <Route path={ROUTES.CHECKOUT} element={<Layout><Checkout /></Layout>} />
          <Route path={ROUTES.LOGIN} element={<Layout><Login /></Layout>} />
          <Route path={ROUTES.TRACK_ORDER} element={<Layout><TrackOrder /></Layout>} />
          <Route path={ROUTES.OFFERS} element={<Layout><Offers /></Layout>} />
          <Route path={ROUTES.HELP} element={<Layout><Help /></Layout>} />
          <Route path={ROUTES.ORDER_SUCCESS} element={<Layout><OrderSuccess /></Layout>} />

          {/* Protected Account Routes */}
          <Route path={ROUTES.ACCOUNT.ROOT} element={<ProtectedRoute><Layout><Account /></Layout></ProtectedRoute>} />
          <Route path={ROUTES.ACCOUNT.ORDERS} element={<ProtectedRoute><Layout><Account section="orders" /></Layout></ProtectedRoute>} />
          <Route path={ROUTES.ACCOUNT.PROFILE} element={<ProtectedRoute><Layout><Account section="profile" /></Layout></ProtectedRoute>} />
          <Route path={ROUTES.ACCOUNT.ADDRESSES} element={<ProtectedRoute><Layout><Account section="addresses" /></Layout></ProtectedRoute>} />

          {/* 404 Route */}
          <Route path={ROUTES.NOT_FOUND} element={<Layout><NotFound /></Layout>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
