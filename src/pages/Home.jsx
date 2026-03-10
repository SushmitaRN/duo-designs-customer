/**
 * @file         Home.jsx
 * @description  Homepage of Duo Designs customer app.
 *               Displays hero section, category showcase,
 *               best sellers, offers banner and testimonials.
 *
 * @module       pages/Home
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link)
 *   - components/layout/Header
 *   - components/layout/Footer
 *   - constants/routes
 *
 * @notes
 *   - Fully mobile responsive (breakpoint: 768px)
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ROUTES from '../constants/routes';
import toast from 'react-hot-toast';
import ProductCard from '../components/ui/ProductCard';
import { Helmet } from 'react-helmet-async';
import './Home.css';

/**
 * @component Home
 * @description Main landing page component.
 *
 * @returns {JSX.Element} Full homepage layout
 *
 * @example
 *   <Home />
 */
const Home = () => {
  const [copyText, setCopyText] = useState('COPY');

  const handleCopyCode = () => {
    navigator.clipboard.writeText('FIRST10');
    setCopyText('COPIED!');
    setTimeout(() => setCopyText('COPY'), 3000);
  };

  return (
    <div className="home-page-container">
      <Helmet>
        <title>Home — Duo Designs</title>
        <meta name="description" content="Custom printed apparel and accessories. Design your own premium quality t-shirts, hoodies, and more." />
        <meta property="og:title" content="Home — Duo Designs" />
        <meta property="og:description" content="Custom printed apparel and accessories. Design your own premium quality t-shirts, hoodies, and more." />
      </Helmet>
      {/* ANNOUNCEMENT BAR */}
      <div className="announce">
        🎉 First order? Use code <span>FIRST10</span> for 10% off! &nbsp;|&nbsp; Free shipping above ₹999 &nbsp;|&nbsp; 100% Prepaid · No COD
      </div>

      {/* HERO */}
      <section>
        <div className="hero">
          <div className="hero-text">
            <span className="hero-tag">✦ Custom Printing India</span>
            <h1>WEAR<br/><span className="outline">YOUR</span><br/>VISION</h1>
            <p>Upload your design or pick from our collection. Custom T-shirts, mugs, keychains & more — printed and delivered to your door.</p>
            <div className="hero-btns">
              <Link to={ROUTES.SHOP} className="btn-primary">Design Now →</Link>
              <Link to={ROUTES.SHOP} className="btn-outline">Browse Products</Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="stat-num">500+</div>
                <div className="stat-label">Orders Delivered</div>
              </div>
              <div>
                <div className="stat-num">10+</div>
                <div className="stat-label">Product Types</div>
              </div>
              <div>
                <div className="stat-num">4.9★</div>
                <div className="stat-label">Customer Rating</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder">
              <span className="big-text">YOUR<br/>DESIGN<br/>HERE</span>
              <p>Upload PNG / JPG · Max 10MB</p>
            </div>
            <div className="hero-badge">FREE<br/>SHIPPING<br/>₹999+</div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          <span>T-SHIRTS</span><span className="dot">✦</span>
          <span>OVERSIZED</span><span className="dot">✦</span>
          <span>MUGS</span><span className="dot">✦</span>
          <span>KEYCHAINS</span><span className="dot">✦</span>
          <span>TRACKPANTS</span><span className="dot">✦</span>
          <span>CUSTOM DESIGN</span><span className="dot">✦</span>
          <span>PREPAID ONLY</span><span className="dot">✦</span>
          <span>GST INVOICE</span><span className="dot">✦</span>
          <span>T-SHIRTS</span><span className="dot">✦</span>
          <span>OVERSIZED</span><span className="dot">✦</span>
          <span>MUGS</span><span className="dot">✦</span>
          <span>KEYCHAINS</span><span className="dot">✦</span>
          <span>TRACKPANTS</span><span className="dot">✦</span>
          <span>CUSTOM DESIGN</span><span className="dot">✦</span>
          <span>PREPAID ONLY</span><span className="dot">✦</span>
          <span>GST INVOICE</span><span className="dot">✦</span>
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="section-full">
        <div className="section-header">
          <div className="section-title">SHOP BY<br/><span className="outline">CATEGORY</span></div>
          <Link to={ROUTES.SHOP} className="see-all">View All →</Link>
        </div>
        <div className="categories-grid">
          <Link to="/shop/regular-tees" className="cat-card featured" style={{textDecoration: 'none'}}>
            <span className="cat-icon">👕</span>
            <div className="cat-name">Regular T-Shirts</div>
            <div className="cat-count">12 products</div>
          </Link>
          <Link to="/shop/oversized" className="cat-card" style={{textDecoration: 'none'}}>
            <span className="cat-icon">🧥</span>
            <div className="cat-name">Oversized</div>
            <div className="cat-count">8 products</div>
          </Link>
          <Link to="/shop/trackpants" className="cat-card" style={{textDecoration: 'none'}}>
            <span className="cat-icon">👖</span>
            <div className="cat-name">Trackpants</div>
            <div className="cat-count">6 products</div>
          </Link>
          <Link to="/shop/mugs" className="cat-card" style={{textDecoration: 'none'}}>
            <span className="cat-icon">☕</span>
            <div className="cat-name">Mugs</div>
            <div className="cat-count">5 products</div>
          </Link>
          <Link to="/shop/keychains" className="cat-card" style={{textDecoration: 'none'}}>
            <span className="cat-icon">🔑</span>
            <div className="cat-name">Keychains</div>
            <div className="cat-count">4 products</div>
          </Link>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">
        <div className="section-full" style={{ paddingBottom: 0 }}>
          <div className="section-header">
            <div className="section-title">BEST<br/><span className="outline">SELLERS</span></div>
            <Link to={ROUTES.SHOP} className="see-all">View All →</Link>
          </div>
        </div>
        <div className="products-grid">
          {[
            { id: "classic-tee", imageIcon: "👕", badge: "HOT", name: "Classic Custom Tee", colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#f5f5f0', name: 'White'}, {hex: '#e8ff3b', name: 'Yellow'}, {hex: '#e05050', name: 'Red'}], price: 499, oldPrice: 699, stockWarning: "Only 4 left in Black/M" },
            { id: "oversized-tee", imageIcon: "🧥", badge: "NEW", badgeClass: "new", name: "Oversized Drop Tee", colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#888', name: 'Grey'}, {hex: '#4a7c59', name: 'Green'}], price: 699, oldPrice: 999, stockWarning: "Only 2 left in Grey/L" },
            { id: "custom-mug", imageIcon: "☕", name: "Custom Print Mug", colors: [{hex: '#f5f5f0', name: 'White'}, {hex: '#0a0a0a', name: 'Black'}], price: 349 },
            { id: "keychain", imageIcon: "🔑", badge: "SALE", name: "Keychain — Double Print", colors: [{hex: '#c0a060', name: 'Gold'}, {hex: '#888', name: 'Silver'}], price: 199, oldPrice: 299, stockWarning: "Only 6 left" }
          ].map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={() => toast.success('Added to Cart!')} 
            />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <div className="how-inner">
          <div className="how-title">HOW IT <span>WORKS</span></div>
          <div className="how-steps">
            <div className="how-step">
              <div className="step-num">01</div>
              <span className="step-icon">🎨</span>
              <div className="step-title">Pick & Customize</div>
              <p className="step-desc">Choose your product, select color and size, then upload your PNG/JPG design (max 10MB) or pick from our pre-made designs.</p>
            </div>
            <div className="how-step">
              <div className="step-num">02</div>
              <span className="step-icon">💳</span>
              <div className="step-title">Pay Securely</div>
              <p className="step-desc">Pay safely via Razorpay — UPI, cards, netbanking all accepted. 100% prepaid. GST invoice generated instantly.</p>
            </div>
            <div className="how-step">
              <div className="step-num">03</div>
              <span className="step-icon">📦</span>
              <div className="step-title">Get Delivered</div>
              <p className="step-desc">We print, pack and dispatch. You get email updates with courier name and tracking number every step of the way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OFFER BANNER */}
      <div className="offer-banner">
        <div className="offer-inner">
          <div className="offer-text">
            <h2>FIRST ORDER? GET 10% OFF!</h2>
            <p>Use this code at checkout · Valid for all products · No minimum order</p>
          </div>
          <div className="coupon-box">
            <span className="coupon-code">FIRST10</span>
            <button className="copy-btn" onClick={handleCopyCode} aria-label="Copy FIRST10 coupon code">{copyText}</button>
          </div>
          <Link to={ROUTES.SHOP} className="btn-primary" aria-label="Shop now with first order discount">Shop Now →</Link>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="section-full" style={{ paddingBottom: 0 }}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-title">WHAT CUSTOMERS<br/><span className="outline">SAY</span></div>
          </div>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">"Ordered a custom oversized tee with my own design — the print quality is insane. Delivered in 4 days. Will definitely order again!"</p>
            <div className="testimonial-author">Arjun K.</div>
            <div className="testimonial-product">Oversized T-shirt · Black · XL</div>
          </div>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">"Gifted custom mugs for my team. The double-side print keychains were a bonus. The GST invoice made it easy for reimbursement too!"</p>
            <div className="testimonial-author">Priya M.</div>
            <div className="testimonial-product">Mugs + Keychains · Bulk Order</div>
          </div>
          <div className="testimonial-card">
            <div className="stars">★★★★☆</div>
            <p className="testimonial-text">"Super easy to upload my PNG design and see a preview. The OTP login was smooth and I got my tracking number by email the same day it shipped."</p>
            <div className="testimonial-author">Rahul S.</div>
            <div className="testimonial-product">Regular T-shirt · White · M</div>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Home;
