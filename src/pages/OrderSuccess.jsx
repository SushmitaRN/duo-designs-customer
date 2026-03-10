/**
 * @file         OrderSuccess.jsx
 * @description  Confirmation page shown after a successful checkout.
 *               Displays order summary and allows printing of GST invoice.
 *
 * @module       pages/OrderSuccess
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link, useNavigate)
 *   - store/authStore
 *   - constants/routes
 *
 * @notes
 *   - Invoice printing uses native window.print()
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ROUTES from '../constants/routes';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import './OrderSuccess.css';

/**
 * @component OrderSuccess
 * @description Order confirmation and invoice view.
 *
 * @returns {JSX.Element} Success layout with printable invoice
 *
 * @example
 *   <OrderSuccess />
 */
const OrderSuccess = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  // In a real app, you'd fetch this order data based on an ID from the URL params
  // const { id } = useParams();

  const handlePrint = () => {
    window.print();
  };

  const scrollToInvoice = () => {
    document.getElementById('invoice-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="order-success-container">
      <Helmet>
        <title>Order Confirmed — Duo Designs</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      {/* SUCCESS HERO */}
      <div className="success-hero">
        <div className="confetti">🎉 🎨 ✨ 📦 🎉</div>
        <h1>ORDER<br/><span>CONFIRMED!</span></h1>
        <p>Thank you, {user?.name ? user.name.split(' ')[0] : 'Customer'}! Your custom print is on its way to production.</p>
        <div className="order-id-display">#DD-2025-0049</div>
      </div>

      <div className="success-content">

        {/* NEXT STEPS */}
        <div className="next-steps">
          <div className="next-step">
            <div className="step-icon">📧</div>
            <div className="step-title">Check Your Email</div>
            <div className="step-desc">We've sent a confirmation to {user?.email || 'your email'} with your order details and invoice.</div>
          </div>
          <div className="next-step">
            <div className="step-icon">🎨</div>
            <div className="step-title">We're Printing</div>
            <div className="step-desc">Your custom design is being printed. This takes 2–3 business days.</div>
          </div>
          <div className="next-step">
            <div className="step-icon">🚚</div>
            <div className="step-title">We'll Notify You</div>
            <div className="step-desc">You'll get an email with courier name + tracking number once dispatched.</div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="action-row">
          <button className="btn-primary-success" onClick={scrollToInvoice}>⬇ View Invoice</button>
          <Link to={ROUTES.TRACK_ORDER} className="btn-outline-success">📍 Track Order</Link>
          <Link to={ROUTES.ACCOUNT} className="btn-outline-success">📦 My Orders</Link>
          <Link to={ROUTES.HOME} className="btn-outline-success">🛒 Continue Shopping</Link>
        </div>

        {/* ORDER DETAILS */}
        <div className="order-card-success">
          <div className="order-card-header">
            ORDER DETAILS
            <span style={{fontFamily: "'Barlow', sans-serif", fontSize: '13px', fontWeight: 600, color: '#888'}}>9 March 2025</span>
          </div>
          <div className="order-card-body">
            <div className="detail-grid">
              <div className="detail-item"><label>Order ID</label><span>#DD-2025-0049</span></div>
              <div className="detail-item"><label>Payment Status</label><span style={{color: '#3bb54a'}}>✅ Paid via Razorpay</span></div>
              <div className="detail-item"><label>Delivery Address</label><span>42, 3rd Cross, Indiranagar<br/>Bengaluru, Karnataka — 560038</span></div>
              <div className="detail-item"><label>Expected Delivery</label><span>12–16 March 2025</span></div>
            </div>

            <div className="order-items-success">
              <div className="order-item-success">
                <div className="item-img">🧥</div>
                <div style={{flex: 1}}>
                  <div className="item-name">Oversized Drop Tee</div>
                  <div className="item-meta">Black · Size L · Custom Design Upload · Qty: 1</div>
                </div>
                <div className="item-price">₹699</div>
              </div>
              <div className="order-item-success">
                <div className="item-img">🔑</div>
                <div style={{flex: 1}}>
                  <div className="item-name">Keychain — Double Print</div>
                  <div className="item-meta">Silver · Pre-made Design · Qty: 2</div>
                </div>
                <div className="item-price">₹398</div>
              </div>
            </div>

            <div className="price-summary">
              <div className="price-row"><span className="label">Subtotal</span><span className="value">₹1,097</span></div>
              <div className="price-row"><span className="label">Shipping</span><span className="value">₹80</span></div>
              <div className="price-row discount"><span className="label">Coupon FIRST10</span><span className="value">− ₹109.70</span></div>
              <div className="price-divider"></div>
              <div className="price-row tax"><span className="label">CGST @ 9%</span><span className="value">₹96.93</span></div>
              <div className="price-row tax"><span className="label">SGST @ 9%</span><span className="value">₹96.93</span></div>
              <div className="price-divider"></div>
              <div className="price-total"><span className="label">Total Paid</span><span className="value">₹1,261</span></div>
            </div>
          </div>
        </div>

        {/* INVOICE PREVIEW */}
        <div className="invoice-section" id="invoice-section">
          <div className="invoice-header-bar">
            <div style={{fontFamily: "'Bebas Neue', sans-serif", fontSize: '22px', letterSpacing: '2px'}}>GST TAX INVOICE</div>
            <button className="btn-primary-success" onClick={handlePrint} style={{padding: '10px 24px', fontSize: '12px'}}>⬇ Download PDF</button>
          </div>
          <div className="invoice-preview">
            <div className="invoice-top">
              <div className="invoice-brand">
                <div className="logo-text">DUO<span>DESIGNS</span></div>
                <p>Bengaluru, Karnataka — 560038<br/>GSTIN: 29XXXXXX000X1Z5<br/>support@duodesigns.in</p>
              </div>
              <div className="invoice-meta">
                <h2>INVOICE</h2>
                <p>Invoice No: INV-2025-0049<br/>Date: 9 March 2025<br/>Order: #DD-2025-0049</p>
              </div>
            </div>

            <div className="invoice-parties">
              <div className="invoice-party">
                <h4>Bill To</h4>
                <p><strong>{user?.name || "Arjun Kumar"}</strong><br/>42, 3rd Cross, Indiranagar<br/>Bengaluru, Karnataka — 560038<br/>📞 +91 98765 43210<br/>{user?.email || "arjun@email.com"}</p>
              </div>
              <div className="invoice-party">
                <h4>Ship To</h4>
                <p><strong>{user?.name || "Arjun Kumar"}</strong><br/>42, 3rd Cross, Indiranagar<br/>Bengaluru, Karnataka — 560038<br/>Place of Supply: Karnataka (29)</p>
              </div>
            </div>

            <table className="invoice-table">
              <thead><tr><th>#</th><th>Description</th><th>HSN</th><th>Qty</th><th>Unit Price</th><th>Amount</th></tr></thead>
              <tbody>
                <tr><td>1</td><td><strong>Oversized Drop Tee</strong><br/><span style={{fontSize: '12px', color: 'var(--gray)'}}>Black · Size L · Custom Design</span></td><td>6109</td><td>1</td><td>₹699</td><td>₹699</td></tr>
                <tr><td>2</td><td><strong>Keychain — Double Print</strong><br/><span style={{fontSize: '12px', color: 'var(--gray)'}}>Silver · Pre-made Design</span></td><td>8308</td><td>2</td><td>₹199</td><td>₹398</td></tr>
                <tr><td>3</td><td>Shipping Charges</td><td>9965</td><td>1</td><td>₹80</td><td>₹80</td></tr>
                <tr><td>4</td><td>Discount — Coupon FIRST10</td><td>—</td><td>—</td><td>—</td><td style={{color: '#3bb54a'}}>− ₹109.70</td></tr>
              </tbody>
            </table>

            <div className="invoice-totals">
              <div className="inv-row"><span>Taxable Amount</span><span>₹1,067.30</span></div>
              <div className="inv-row"><span>CGST @ 9%</span><span>₹96.06</span></div>
              <div className="inv-row"><span>SGST @ 9%</span><span>₹96.06</span></div>
              <div className="inv-row total"><span>Total</span><span>₹1,259.42</span></div>
            </div>

            <div className="invoice-footer">
              This is a computer-generated invoice. No signature required.<br/>
              Duo Designs · GSTIN: 29XXXXXX000X1Z5 · support@duodesigns.in · Bengaluru, Karnataka<br/>
              Thank you for shopping with Duo Designs! 🎨
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;
