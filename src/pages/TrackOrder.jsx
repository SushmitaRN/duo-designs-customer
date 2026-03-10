import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ROUTES from '../constants/routes';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import './TrackOrder.css';
/**
 * @file         TrackOrder.jsx
 * @description  Order tracking page allowing users to check the status
 *               of their orders using an Order ID and Email/Phone.
 *
 * @module       pages/TrackOrder
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react
 *   - react-hot-toast
 *
 * @notes
 *   - Currently uses hardcoded order ID (DD-2025-0049) for demo
 */

/**
 * @component TrackOrder
 * @description Form and timeline display for order tracking.
 *
 * @returns {JSX.Element} Order tracking page layout
 *
 * @example
 *   <TrackOrder />
 */
const TrackOrder = () => {
  const [trackId, setTrackId] = useState('');
  const [resultState, setResultState] = useState('idle'); // 'idle', 'loading', 'found', 'error'

  const handleTrack = () => {
    const val = trackId.trim().toUpperCase().replace('#', '');
    if (!val) {
      toast.error('Please enter an order ID');
      return;
    }
    
    setResultState('loading');
    
    // Simulate API call
    setTimeout(() => {
      if (val === 'DD-2025-0042' || val === 'DD20250042') {
        setResultState('found');
        setTimeout(() => {
          document.getElementById('track-result')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setResultState('error');
      }
    }, 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleTrack();
  };

  const setDemoId = () => {
    setTrackId('DD-2025-0042');
  };

  const resetTracking = () => {
    setTrackId('');
    setResultState('idle');
  };

  return (
    <div className="track-order-container">
      <Helmet>
        <title>Track Order — Duo Designs</title>
        <meta name="description" content="Track your Duo Designs order status in real time." />
      </Helmet>
      {/* HERO */}
      <div className="track-hero">
        <h1>TRACK<br/><span>ORDER</span></h1>
        <p>Enter your Order ID or email to get real-time updates</p>
        <div className="track-form">
          <input 
            type="text" 
            className="track-input" 
            placeholder="DD-2025-0042" 
            maxLength="20"
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="track-btn" onClick={handleTrack}>
            {resultState === 'loading' ? 'Searching...' : 'Track Now →'}
          </button>
        </div>
        <div className="track-hint">Try: <span onClick={setDemoId}>DD-2025-0042</span> to see a demo</div>
      </div>

      {/* RESULT */}
      <div className={`track-result ${resultState === 'found' ? 'show' : ''}`} id="track-result">
        {resultState === 'found' && (
          <>
            <div className="order-info-bar">
              <div className="info-item"><label>Order ID</label><span>#DD-2025-0042</span></div>
              <div className="info-item"><label>Order Date</label><span>6 March 2025</span></div>
              <div className="info-item"><label>Courier</label><span>Delhivery</span></div>
              <div className="info-item"><label>Tracking No.</label><span>DL4892736401</span></div>
            </div>

            <div className="status-banner status-dispatched">
              <div className="status-icon">🚚</div>
              <div className="status-text">
                <h3>Out for Delivery</h3>
                <p>Your package is on its way · Expected by 9 March 2025</p>
              </div>
              <button className="track-external" onClick={() => toast.success('Opening Delhivery tracking...')}>Track on Delhivery →</button>
            </div>

            {/* TIMELINE */}
            <div className="timeline-wrap">
              <div className="timeline-header">DELIVERY TIMELINE</div>
              <div className="timeline-body">
                <div className="timeline-steps">

                  <div className="t-step done">
                    <div className="t-dot done">✓</div>
                    <div className="t-content">
                      <div className="t-title">Order Placed</div>
                      <div className="t-desc">We received your order and payment was confirmed via Razorpay.</div>
                      <div className="t-time">6 March 2025 · 02:14 PM</div>
                    </div>
                  </div>

                  <div className="t-step done">
                    <div className="t-dot done">✓</div>
                    <div className="t-content">
                      <div className="t-title">Order Confirmed</div>
                      <div className="t-desc">Your order has been confirmed and sent to our print team.</div>
                      <div className="t-time">6 March 2025 · 03:30 PM</div>
                    </div>
                  </div>

                  <div className="t-step done">
                    <div className="t-dot done">✓</div>
                    <div className="t-content">
                      <div className="t-title">Printing & Packing</div>
                      <div className="t-desc">Your custom design has been printed and packed carefully.</div>
                      <div className="t-time">7 March 2025 · 11:00 AM</div>
                    </div>
                  </div>

                  <div className="t-step done">
                    <div className="t-dot done">✓</div>
                    <div className="t-content">
                      <div className="t-title">Dispatched</div>
                      <div className="t-desc">Handed over to Delhivery · Tracking: DL4892736401</div>
                      <div className="t-time">7 March 2025 · 05:45 PM</div>
                    </div>
                  </div>

                  <div className="t-step">
                    <div className="t-dot current">🚚</div>
                    <div className="t-content">
                      <div className="t-title">Out for Delivery</div>
                      <div className="t-desc">Your package is with the delivery agent and will arrive today.</div>
                      <div className="t-time">9 March 2025 · 08:20 AM</div>
                    </div>
                  </div>

                  <div className="t-step">
                    <div className="t-dot pending">📦</div>
                    <div className="t-content">
                      <div className="t-title pending-text">Delivered</div>
                      <div className="t-desc" style={{color: '#ccc'}}>Awaiting delivery confirmation</div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* ORDER ITEMS */}
            <div className="items-wrap">
              <div className="items-header">ITEMS IN THIS ORDER</div>
              <div className="order-item-track">
                <div className="item-img">🧥</div>
                <div>
                  <div className="item-name">Oversized Drop Tee</div>
                  <div className="item-meta">Black · Size L · Custom Design · Qty: 1</div>
                </div>
                <div className="item-price">₹699</div>
              </div>
              <div className="order-item-track">
                <div className="item-img">🔑</div>
                <div>
                  <div className="item-name">Keychain — Double Print</div>
                  <div className="item-meta">Silver · Pre-made Design · Qty: 2</div>
                </div>
                <div className="item-price">₹398</div>
              </div>
              <div style={{padding: '16px 28px', borderTop: '1.5px solid var(--black)', background: 'var(--card-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px'}}>
                <div style={{fontSize: '13px', color: 'var(--gray)'}}>Delivering to: 42, 3rd Cross, Indiranagar, Bengaluru — 560038</div>
                <div style={{fontFamily: "'Bebas Neue', sans-serif", fontSize: '28px', letterSpacing: '1px'}}>Total: ₹1,197</div>
              </div>
            </div>

            <div style={{textAlign: 'center'}}>
              <button onClick={resetTracking} style={{background: 'none', border: '1.5px solid var(--black)', padding: '12px 28px', fontFamily: "'Barlow', sans-serif", fontWeight: 800, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', cursor: 'pointer', marginRight: '12px'}}>Track Another Order</button>
              <Link to={ROUTES.ACCOUNT} style={{display: 'inline-block', background: 'var(--black)', color: 'var(--white)', border: '2px solid var(--black)', padding: '12px 28px', fontFamily: "'Barlow', sans-serif", fontWeight: 800, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', textDecoration: 'none'}}>View All Orders →</Link>
            </div>
          </>
        )}
      </div>

      {/* NOT FOUND */}
      <div className={`not-found ${resultState === 'error' ? 'show' : ''}`} id="not-found">
        <div style={{fontSize: '64px', marginBottom: '16px'}}>🔍</div>
        <h2>ORDER NOT FOUND</h2>
        <p>We couldn't find an order with that ID. Please check and try again, or log in to view your orders.</p>
        <Link to={ROUTES.ACCOUNT} className="btn-back-track">View My Orders</Link>
      </div>
    </div>
  );
};

export default TrackOrder;
