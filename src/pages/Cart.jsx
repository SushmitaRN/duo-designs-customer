/**
 * @file         Cart.jsx
 * @description  Shopping cart and checkout flow page.
 *               Handles a 3-step checkout (Cart -> Delivery -> Payment).
 *               Integrates with cartStore for state and GST calculation.
 *
 * @module       pages/Cart
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link, useNavigate)
 *   - store/cartStore
 *   - constants/routes
 *   - react-hot-toast
 *
 * @notes
 *   - Multi-step form without real routing, uses local state step
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ROUTES from '../constants/routes';
import toast from 'react-hot-toast';
import useCartStore from '../store/cartStore';
import { Helmet } from 'react-helmet-async';
import './Cart.css';

/**
 * @component Cart
 * @description Shopping cart and multi-step checkout component.
 *
 * @returns {JSX.Element} Cart and checkout page layout
 *
 * @example
 *   <Cart />
 */
const Cart = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [couponInput, setCouponInput] = useState('');
  const [couponStatus, setCouponStatus] = useState(null); // 'ok' or 'fail'
  
  // State for delivery step
  const [selectedAddr, setSelectedAddr] = useState('home');

  const { items, updateQuantity, removeItem, applyCoupon, subtotal, discount, gst, shippingCharge, finalTotal } = useCartStore();

  const handleApplyCoupon = () => {
    const code = couponInput.toUpperCase();
    if (code === 'FIRST10' || code === 'SAVE100') {
      applyCoupon(code);
      setCouponStatus('ok');
    } else {
      setCouponStatus('fail');
    }
  };

  const handlePayment = () => {
    // Implement Razorpay here
    // For now, simulate success:
    toast.success('Simulating Payment via Razorpay');
    setCurrentStep(4);
  };

  const getStepClass = (stepNum, type) => {
    if (type === 'circle') {
      if (currentStep > stepNum) return "step-circle done";
      if (currentStep === stepNum) return "step-circle active";
      return "step-circle";
    }
    if (type === 'label') {
      if (currentStep >= stepNum) return "step-label active";
      return "step-label";
    }
    if (type === 'divider') {
      if (currentStep > stepNum) return "step-divider done";
      return "step-divider";
    }
  };

  const renderStepIcon = (stepNum) => {
    if (currentStep > stepNum) return "✓";
    return stepNum;
  };

  return (
    <div className="cart-page-container">
      <Helmet>
        <title>Shopping Cart — Duo Designs</title>
        <meta name="description" content="View your cart and proceed to checkout for your custom prints." />
        <meta property="og:title" content="Shopping Cart — Duo Designs" />
      </Helmet>
      {/* STEP INDICATOR */}
      <div className="steps">
        <div className="step" onClick={() => setCurrentStep(1)}>
          <div className={getStepClass(1, 'circle')}>{renderStepIcon(1)}</div>
          <span className={getStepClass(1, 'label')}>Cart</span>
        </div>
        <div className={getStepClass(1, 'divider')}></div>
        <div className="step" onClick={() => setCurrentStep(2)}>
          <div className={getStepClass(2, 'circle')}>{renderStepIcon(2)}</div>
          <span className={getStepClass(2, 'label')}>Delivery</span>
        </div>
        <div className={getStepClass(2, 'divider')}></div>
        <div className="step" onClick={() => setCurrentStep(3)}>
          <div className={getStepClass(3, 'circle')}>{renderStepIcon(3)}</div>
          <span className={getStepClass(3, 'label')}>Payment</span>
        </div>
        <div className={getStepClass(3, 'divider')}></div>
        <div className="step">
          <div className={getStepClass(4, 'circle')}>{renderStepIcon(4)}</div>
          <span className={getStepClass(4, 'label')}>Confirm</span>
        </div>
      </div>

      <div className="page-layout">
        <div>
          {/* CART PANEL */}
          <div className={`panel ${currentStep === 1 ? 'active' : ''}`} id="panel-cart">
            <div className="panel-title">YOUR CART</div>
            <div className="panel-subtitle">{items.length} items · Review before checkout</div>

            {items.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <h3>Your cart is empty</h3>
                <Link to={ROUTES.SHOP} className="btn-proceed" style={{ display: 'inline-block', width: 'auto', marginTop: '20px', textDecoration: 'none' }}>Continue Shopping</Link>
              </div>
            ) : (
              <>
                {items.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-img">👕</div>
                    <div>
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-meta">{item.color} · Size {item.size}</div>
                      {item.customDesign && (
                        <div className="cart-design-thumb">🖼️ {item.customDesign}</div>
                      )}
                      <div className="cart-qty">
                        <button className="cart-qty-btn" onClick={() => updateQuantity(item.id, item.qty - 1)} aria-label="Decrease quantity">−</button>
                        <div className="cart-qty-num">{item.qty}</div>
                        <button className="cart-qty-btn" onClick={() => updateQuantity(item.id, item.qty + 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <button className="remove-btn" onClick={() => removeItem(item.id)}>✕ Remove</button>
                    </div>
                    <div>
                      <div className="cart-item-price">₹{item.price * item.qty}</div>
                    </div>
                  </div>
                ))}

                {/* COUPON */}
                <div style={{marginTop: '24px'}}>
                  <div style={{fontWeight: 800, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px'}}>🏷️ Have a Coupon?</div>
                  <div className="coupon-row">
                    <input type="text" className="coupon-input" placeholder="ENTER CODE" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} />
                    <button className="coupon-btn" onClick={handleApplyCoupon}>Apply</button>
                  </div>
                  {couponStatus === 'ok' && <div className="coupon-msg coupon-ok">✅ Coupon applied!</div>}
                  {couponStatus === 'fail' && <div className="coupon-msg coupon-fail">❌ Invalid or expired coupon code</div>}
                </div>

                <button className="btn-proceed" style={{marginTop: '24px'}} onClick={() => setCurrentStep(2)}>Proceed to Delivery →</button>
              </>
            )}
          </div>

          {/* DELIVERY PANEL */}
          <div className={`panel ${currentStep === 2 ? 'active' : ''}`} id="panel-delivery">
            <div className="panel-title">DELIVERY</div>
            <div className="panel-subtitle">Where should we send your order?</div>

            <div className="form-section">
              <div className="form-section-title">Saved Addresses</div>
              <div className={`saved-address ${selectedAddr === 'home' ? 'selected' : ''}`} onClick={() => setSelectedAddr('home')}>
                <input type="radio" name="address" checked={selectedAddr === 'home'} readOnly />
                <div>
                  <div className="saved-address-name">Arjun Kumar · Home</div>
                  <div className="saved-address-text">42, 3rd Cross, Indiranagar, Bengaluru, Karnataka — 560038</div>
                  <div style={{fontSize: '12px', color: 'var(--gray)', marginTop: '4px'}}>📞 +91 98765 43210</div>
                </div>
              </div>
              <div className={`saved-address ${selectedAddr === 'office' ? 'selected' : ''}`} onClick={() => setSelectedAddr('office')}>
                <input type="radio" name="address" checked={selectedAddr === 'office'} readOnly />
                <div>
                  <div className="saved-address-name">Arjun Kumar · Office</div>
                  <div className="saved-address-text">10, Whitefield Main Road, Bengaluru, Karnataka — 560066</div>
                  <div style={{fontSize: '12px', color: 'var(--gray)', marginTop: '4px'}}>📞 +91 98765 43210</div>
                </div>
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-title">+ Add New Address</div>
              <div className="form-grid">
                <div className="form-group"><label className="form-label">Full Name</label><input type="text" className="form-input" placeholder="Full name"/></div>
                <div className="form-group"><label className="form-label">Phone</label><input type="tel" className="form-input" placeholder="+91 XXXXX XXXXX"/></div>
                <div className="form-group full"><label className="form-label">Address Line 1</label><input type="text" className="form-input" placeholder="House / Flat / Block No."/></div>
                <div className="form-group full"><label className="form-label">Address Line 2</label><input type="text" className="form-input" placeholder="Street, Area, Landmark"/></div>
                <div className="form-group"><label className="form-label">City</label><input type="text" className="form-input" placeholder="City"/></div>
                <div className="form-group"><label className="form-label">Pincode</label><input type="text" className="form-input" placeholder="6-digit pincode" maxLength="6"/></div>
                <div className="form-group full"><label className="form-label">State</label>
                  <select className="form-input">
                    <option>Karnataka</option><option>Tamil Nadu</option><option>Maharashtra</option><option>Delhi</option><option>Telangana</option><option>Kerala</option><option>Andhra Pradesh</option><option>Gujarat</option><option>Rajasthan</option><option>West Bengal</option>
                  </select>
                </div>
              </div>
            </div>

            <button className="btn-proceed" onClick={() => setCurrentStep(3)}>Proceed to Payment →</button>
          </div>

          {/* PAYMENT PANEL */}
          <div className={`panel ${currentStep === 3 ? 'active' : ''}`} id="panel-payment">
            <div className="panel-title">PAYMENT</div>
            <div className="panel-subtitle">100% secure · Powered by Razorpay · Prepaid only</div>

            <div className="form-section">
              <div className="form-section-title">Delivering To</div>
              <div style={{background: 'var(--card-bg)', padding: '16px 20px', border: '1.5px solid var(--black)', marginBottom: 0, fontSize: '14px', lineHeight: 1.7}}>
                <strong>Arjun Kumar</strong> · +91 98765 43210<br/>
                {selectedAddr === 'home' ? '42, 3rd Cross, Indiranagar, Bengaluru, Karnataka — 560038' : '10, Whitefield Main Road, Bengaluru, Karnataka — 560066'}
                <button onClick={() => setCurrentStep(2)} style={{background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 700, color: 'var(--black)', borderBottom: '1.5px solid var(--accent)', marginLeft: '12px', padding: 0}}>Change</button>
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-title">Order Summary</div>
              <div style={{border: '1.5px solid var(--light-gray)', padding: '20px'}}>
                <div className="summary-row"><span className="label">{items.length} Items Subtotal</span><span className="value">₹{subtotal.toFixed(2)}</span></div>
                <div className="summary-row"><span className="label">Shipping Charge</span><span className="value">₹{shippingCharge.toFixed(2)}</span></div>
                {discount > 0 && <div className="summary-row discount"><span className="label">Coupon Applied</span><span className="value">− ₹{discount.toFixed(2)}</span></div>}
                <div style={{height: '1px', background: 'var(--light-gray)', margin: '12px 0'}}></div>
                {/* Simplified GST display, referencing gst returned from cartStore */}
                <div className="summary-row tax"><span className="label">GST (18%)</span><span className="value">₹{gst.total.toFixed(2)}</span></div>
                <div style={{height: '1.5px', background: 'var(--black)', margin: '16px 0'}}></div>
                <div className="summary-total"><span className="label">Total Payable</span><span className="value" style={{fontFamily: "'Bebas Neue', sans-serif", fontSize: '32px'}}>₹{finalTotal.toFixed(2)}</span></div>
              </div>
            </div>

            <div style={{background: 'var(--card-bg)', border: '1.5px solid var(--black)', padding: '20px', marginBottom: '24px'}}>
              <div style={{fontWeight: 800, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px'}}>🔒 No COD · Prepaid Only</div>
              <div style={{fontSize: '14px', color: '#444', lineHeight: 1.6}}>We accept UPI, Credit/Debit Cards, Net Banking and Wallets via Razorpay. Your payment is 100% secure and encrypted.</div>
              <div style={{display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap'}}>
                <span style={{background: '#fff', border: '1px solid #ddd', padding: '4px 12px', fontSize: '11px', fontWeight: 700, letterSpacing: '1px'}}>UPI</span>
                <span style={{background: '#fff', border: '1px solid #ddd', padding: '4px 12px', fontSize: '11px', fontWeight: 700, letterSpacing: '1px'}}>VISA</span>
                <span style={{background: '#fff', border: '1px solid #ddd', padding: '4px 12px', fontSize: '11px', fontWeight: 700, letterSpacing: '1px'}}>MASTERCARD</span>
                <span style={{background: '#fff', border: '1px solid #ddd', padding: '4px 12px', fontSize: '11px', fontWeight: 700, letterSpacing: '1px'}}>NET BANKING</span>
                <span style={{background: '#fff', border: '1px solid #ddd', padding: '4px 12px', fontSize: '11px', fontWeight: 700, letterSpacing: '1px'}}>WALLET</span>
              </div>
            </div>

            <button className="btn-proceed" onClick={handlePayment}>Pay ₹{finalTotal.toFixed(2)} via Razorpay →</button>
            <div style={{textAlign: 'center', marginTop: '12px', fontSize: '12px', color: 'var(--gray)'}}>🔒 256-bit SSL Encryption · GST Invoice included</div>
          </div>

          {/* SUCCESS PANEL */}
          <div className={`panel ${currentStep === 4 ? 'active' : ''}`} id="panel-success">
            <div className="success-page">
              <div className="success-icon">🎉</div>
              <div className="success-title">ORDER PLACED!</div>
              <div className="success-subtitle">Thank you, Arjun! Your order has been confirmed.</div>
              <div style={{fontSize: '14px', color: 'var(--gray)', marginBottom: '8px'}}>A confirmation email has been sent to arjun@email.com</div>
              <div className="order-id-box">#DD-2025-0049</div>
              <div style={{background: 'var(--card-bg)', border: '1.5px solid var(--black)', padding: '16px 24px', maxWidth: '400px', margin: '0 auto 32px', fontSize: '14px', lineHeight: 1.8}}>
                <strong>What's next?</strong><br/>
                We'll prepare your custom print in 1–2 days.<br/>
                You'll get an email with tracking info once dispatched.
              </div>
              <div className="success-btns">
                <a href="#" className="btn-primary" onClick={(e) => { e.preventDefault(); alert('Downloading invoice...'); }}>⬇ Download Invoice</a>
                <Link to={ROUTES.ACCOUNT} className="btn-outline">View My Orders</Link>
                <Link to={ROUTES.SHOP} className="btn-outline">Continue Shopping</Link>
              </div>
            </div>
          </div>
        </div>

        {/* ORDER SUMMARY SIDEBAR (Hide on Success step) */}
        {currentStep < 4 && (
          <div className="summary-card" id="summary-sidebar">
            <div className="summary-header">ORDER SUMMARY</div>
            <div className="summary-body">
              <div className="summary-items">
                {items.length === 0 ? (
                  <div style={{fontSize: '13px', color: 'var(--gray)'}}>No items in cart</div>
                ) : (
                  items.map(item => (
                    <div key={item.id} className="summary-item">
                      <div className="summary-item-img">👕</div>
                      <div className="summary-item-info">
                        <div className="summary-item-name">{item.name}</div>
                        <div className="summary-item-meta">{item.color} · {item.size} · Qty {item.qty}</div>
                      </div>
                      <div className="summary-item-price">₹{(item.price * item.qty).toFixed(2)}</div>
                    </div>
                  ))
                )}
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row"><span className="label">Subtotal</span><span className="value">₹{subtotal.toFixed(2)}</span></div>
              <div className="summary-row"><span className="label">Shipping</span><span className="value">₹{shippingCharge.toFixed(2)}</span></div>
              {discount > 0 && <div className="summary-row discount"><span className="label">Discount</span><span className="value">− ₹{discount.toFixed(2)}</span></div>}
              <div className="summary-divider"></div>
              <div className="summary-row tax"><span className="label">GST (18%)</span><span className="value">₹{gst.total.toFixed(2)}</span></div>
              <div className="summary-divider"></div>
              <div className="summary-total"><span className="label">Total</span><span className="value">₹{finalTotal.toFixed(2)}</span></div>
              <div className="summary-note">Incl. all taxes · GST Invoice included</div>
              <div className="secure-note">🔒 Secure payment via Razorpay</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
