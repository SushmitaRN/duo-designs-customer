/**
 * @file         Offers.jsx
 * @description  Offers and Coupons page featuring an active sale countdown,
 *               coupon code copying functionality, and current promotions.
 *
 * @module       pages/Offers
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link)
 *   - react-hot-toast
 *   - constants/routes
 *
 * @notes
 *   - Uses setInterval for countdown timer logic
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ROUTES from '../constants/routes';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import './Offers.css';

/**
 * @component Offers
 * @description Promotions page with active countdown and copy-to-clipboard functionality.
 *
 * @returns {JSX.Element} Offers page layout
 *
 * @example
 *   <Offers />
 */
const Offers = () => {
  const [timeLeft, setTimeLeft] = useState(23 * 3600 + 45 * 60 + 12); // Initial seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`${code} copied to clipboard!`);
  };

  const pad = (num) => String(num).padStart(2, '0');
  const hours = pad(Math.floor(timeLeft / 3600));
  const mins = pad(Math.floor((timeLeft % 3600) / 60));
  const secs = pad(timeLeft % 60);

  return (
    <div className="offers-page-container">
      <Helmet>
        <title>Offers & Coupons — Duo Designs</title>
        <meta name="description" content="View active promotions, discounts, and custom print offers at Duo Designs." />
        <meta property="og:title" content="Offers & Coupons — Duo Designs" />
      </Helmet>
      {/* HERO */}
      <div className="offers-hero">
        <h1>DEALS &<br/><span>OFFERS</span></h1>
        <p>Exclusive discounts on custom prints — limited time only!</p>
      </div>

      {/* COUNTDOWN */}
      <div className="countdown-bar">
        <div className="countdown-inner">
          <div className="countdown-label">🔥 Sale ends in:</div>
          <div className="countdown-timer">
            <div className="time-block"><span className="time-num">{hours}</span><div className="time-unit">Hours</div></div>
            <div className="time-sep">:</div>
            <div className="time-block"><span className="time-num">{mins}</span><div className="time-unit">Mins</div></div>
            <div className="time-sep">:</div>
            <div className="time-block"><span className="time-num">{secs}</span><div className="time-unit">Secs</div></div>
          </div>
          <div style={{fontWeight: 800, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px'}}>Don't miss out!</div>
        </div>
      </div>

      {/* COUPON CODES */}
      <div className="section" style={{paddingBottom: 0}}>
        <div className="section-title">COUPON <span>CODES</span></div>
        <div className="section-subtitle">Copy and apply these codes at checkout</div>
        <div className="coupons-grid">

          <div className="coupon-card">
            <div className="coupon-inner-layout">
              <div className="coupon-left-col">
                <div className="coupon-left">
                  <div className="coupon-discount">10%</div>
                  <div className="coupon-type">Percentage Off</div>
                </div>
              </div>
              <div className="coupon-right-col">
                <div className="coupon-right">
                  <div className="coupon-name">FIRST ORDER</div>
                  <div className="coupon-desc">Get 10% off on your first order. No minimum purchase required. Valid once per account.</div>
                  <div className="coupon-code-box">
                    <span className="coupon-code">FIRST10</span>
                    <button className="copy-btn" onClick={() => copyCode('FIRST10')} aria-label="Copy FIRST10 coupon code">Copy</button>
                  </div>
                  <div className="coupon-expiry">Valid till <span>31 March 2025</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="coupon-card">
            <div className="coupon-inner-layout">
              <div className="coupon-left-col">
                <div className="coupon-left">
                  <div className="coupon-discount">₹100</div>
                  <div className="coupon-type">Flat Discount</div>
                </div>
              </div>
              <div className="coupon-right-col">
                <div className="coupon-right">
                  <div className="coupon-name">FLAT 100 OFF</div>
                  <div className="coupon-desc">₹100 flat discount on orders above ₹799. Applicable on all products including custom designs.</div>
                  <div className="coupon-code-box">
                    <span className="coupon-code">SAVE100</span>
                    <button className="copy-btn" onClick={() => copyCode('SAVE100')}>Copy</button>
                  </div>
                  <div className="coupon-expiry">Valid till <span>15 March 2025</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="coupon-card expired">
            <span className="expired-tag">Expired</span>
            <div className="coupon-inner-layout">
              <div className="coupon-left-col">
                <div className="coupon-left">
                  <div className="coupon-discount">20%</div>
                  <div className="coupon-type">Percentage Off</div>
                </div>
              </div>
              <div className="coupon-right-col">
                <div className="coupon-right">
                  <div className="coupon-name">LAUNCH OFFER</div>
                  <div className="coupon-desc">Launch day offer — 20% off sitewide. This offer has expired.</div>
                  <div className="coupon-code-box" style={{opacity: 0.5}}>
                    <span className="coupon-code">LAUNCH20</span>
                    <button className="copy-btn" disabled style={{background: '#ccc', cursor: 'not-allowed', color: '#666'}}>Expired</button>
                  </div>
                  <div className="coupon-expiry">Expired on <span>28 Feb 2025</span></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* CURRENT OFFERS */}
      <div className="section">
        <div className="section-title">CURRENT <span>OFFERS</span></div>
        <div className="section-subtitle">Special deals on select products and categories</div>
        <div className="offers-grid">

          <div className="offer-card featured">
            <span className="offer-tag">🔥 Limited Time</span>
            <div className="offer-title">OVERSIZED TEES — 30% OFF</div>
            <div className="offer-desc">Our bestselling oversized collection is on sale. Upload your design and save big. Offer valid while stock lasts.</div>
            <Link to={ROUTES.CATEGORY} className="offer-cta">Shop Oversized →</Link>
            <div className="offer-bg-text">30%</div>
          </div>

          <div className="offer-card">
            <span className="offer-tag">🎁 Bundle Deal</span>
            <div className="offer-title">BUY 2 MUGS, GET 1 FREE</div>
            <div className="offer-desc">Order any 2 custom mugs and get a third one absolutely free. Great for gifting! Auto-applied in cart.</div>
            <Link to={ROUTES.CATEGORY} className="offer-cta">Shop Mugs →</Link>
            <div className="offer-bg-text">B2G1</div>
          </div>

          <div className="offer-card">
            <span className="offer-tag">🚚 Shipping Offer</span>
            <div className="offer-title">FREE SHIPPING ABOVE ₹999</div>
            <div className="offer-desc">Get free standard delivery on all orders above ₹999. Automatically applied — no coupon needed.</div>
            <Link to={ROUTES.CATEGORY} className="offer-cta">Shop Now →</Link>
            <div className="offer-bg-text">FREE</div>
          </div>

          <div className="offer-card">
            <span className="offer-tag">🔑 New Arrivals</span>
            <div className="offer-title">KEYCHAINS FROM ₹149</div>
            <div className="offer-desc">Single and double-side print keychains starting at just ₹149. Custom designs welcome!</div>
            <Link to={ROUTES.CATEGORY} className="offer-cta">Shop Keychains →</Link>
            <div className="offer-bg-text">₹149</div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Offers;
