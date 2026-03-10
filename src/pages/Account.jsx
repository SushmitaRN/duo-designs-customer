/**
 * @file         Account.jsx
 * @description  User account portal.
 *               Contains tabs for Orders, Profile, Addresses, and Settings.
 *
 * @module       pages/Account
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link, useNavigate)
 *   - store/authStore
 *   - react-hot-toast
 *   - constants/routes
 *
 * @notes
 *   - Protected route, requires user authentication
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';
import ROUTES from '../constants/routes';
import { Helmet } from 'react-helmet-async';
import './Account.css';

/**
 * @component Account
 * @description Dashboard for logged-in users to manage their account.
 *
 * @returns {JSX.Element} Account dashboard layout
 *
 * @example
 *   <Account />
 */
const Account = () => {
  const [activePanel, setActivePanel] = useState('orders'); // orders, profile, addresses, password
  const [activeFilter, setActiveFilter] = useState('All'); // All, Active, Delivered
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate(ROUTES.HOME);
  };

  const getUserInitials = () => {
    if (!user?.name) return 'U';
    const names = user.name.split(' ');
    if (names.length > 1) return (names[0][0] + names[1][0]).toUpperCase();
    return names[0][0].toUpperCase();
  };

  return (
    <div className="account-page-container">
      <Helmet>
        <title>My Account — Duo Designs</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="account-layout">
        
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="user-card">
            <div className="user-avatar">{getUserInitials()}</div>
            <div className="user-name">{user?.name || 'User Name'}</div>
            <div className="user-email">{user?.email || 'user@email.com'}</div>
            <div className="user-since">Member since Jan 2025</div>
          </div>
          <div className="sidebar-nav">
            <button className={`sidebar-link ${activePanel === 'orders' ? 'active' : ''}`} onClick={() => setActivePanel('orders')}>
              <span className="icon">📦</span> My Orders <span className="badge">4</span>
            </button>
            <button className={`sidebar-link ${activePanel === 'profile' ? 'active' : ''}`} onClick={() => setActivePanel('profile')}>
              <span className="icon">👤</span> My Profile
            </button>
            <button className={`sidebar-link ${activePanel === 'addresses' ? 'active' : ''}`} onClick={() => setActivePanel('addresses')}>
              <span className="icon">📍</span> Saved Addresses
            </button>
            <button className={`sidebar-link ${activePanel === 'password' ? 'active' : ''}`} onClick={() => setActivePanel('password')}>
              <span className="icon">🔒</span> Change Password
            </button>
            <button className="sidebar-link" style={{color: '#e05050'}} onClick={handleLogout}>
              <span className="icon">🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main>
          {/* ORDERS PANEL */}
          <div className={`content-panel ${activePanel === 'orders' ? 'active' : ''}`} id="panel-orders">
            <div className="panel-title">MY ORDERS</div>
            <div className="panel-subtitle">Track, download invoices, and manage your orders</div>

            <div className="stats-row">
              <div className="stat-card"><div className="stat-num">4</div><div className="stat-label">Total Orders</div></div>
              <div className="stat-card"><div className="stat-num">1</div><div className="stat-label">In Transit</div></div>
              <div className="stat-card"><div className="stat-num">2</div><div className="stat-label">Delivered</div></div>
              <div className="stat-card"><div className="stat-num">₹2,840</div><div className="stat-label">Total Spent</div></div>
            </div>

            <div className="orders-filter">
              <button className={`filter-btn ${activeFilter === 'All' ? 'active' : ''}`} onClick={() => setActiveFilter('All')}>All</button>
              <button className={`filter-btn ${activeFilter === 'Active' ? 'active' : ''}`} onClick={() => setActiveFilter('Active')}>Active</button>
              <button className={`filter-btn ${activeFilter === 'Delivered' ? 'active' : ''}`} onClick={() => setActiveFilter('Delivered')}>Delivered</button>
            </div>

            {/* ORDER 1 — DISPATCHED */}
            {(activeFilter === 'All' || activeFilter === 'Active') && (
              <div className="order-card">
                <div className="order-header">
                  <div>
                    <div className="order-id">#DD-2025-0042</div>
                    <div className="order-date">Placed on 6 March 2025</div>
                  </div>
                  <span className="order-status status-dispatched">🚚 Dispatched</span>
                </div>
                <div className="order-body">
                  <div className="order-items">
                    <div className="order-item">
                      <div className="order-item-img">👕</div>
                      <div className="order-item-info">
                        <div className="order-item-name">Oversized Drop Tee</div>
                        <div className="order-item-meta">Black · Size L · Custom Design Upload · Qty: 1</div>
                      </div>
                      <div className="order-item-price">₹699</div>
                    </div>
                    <div className="order-item">
                      <div className="order-item-img">🔑</div>
                      <div className="order-item-info">
                        <div className="order-item-name">Keychain — Double Print</div>
                        <div className="order-item-meta">Silver · Qty: 2</div>
                      </div>
                      <div className="order-item-price">₹398</div>
                    </div>
                  </div>

                  <div className="tracking-info">
                    <span>🚚</span>
                    <div>
                      <div className="courier">Delhivery</div>
                      <div style={{fontSize: '12px', color: 'var(--gray)'}}>Tracking Number</div>
                    </div>
                    <div className="tracking-num">DL4892736401</div>
                    <Link to={ROUTES.TRACK_ORDER} className="track-link">Track Package →</Link>
                  </div>

                  <div className="order-timeline">
                    <div className="timeline">
                      <div className="timeline-step">
                        <div className="timeline-dot done">✓</div>
                        <div className="timeline-label done">Placed</div>
                      </div>
                      <div className="timeline-line done"></div>
                      <div className="timeline-step">
                        <div className="timeline-dot done">✓</div>
                        <div className="timeline-label done">Confirmed</div>
                      </div>
                      <div className="timeline-line done"></div>
                      <div className="timeline-step">
                        <div className="timeline-dot current">🚚</div>
                        <div className="timeline-label current">Dispatched</div>
                      </div>
                      <div className="timeline-line"></div>
                      <div className="timeline-step">
                        <div className="timeline-dot">📦</div>
                        <div className="timeline-label">Delivered</div>
                      </div>
                    </div>
                  </div>

                  <div className="order-footer">
                    <div className="order-total"><span>Total Paid</span>₹1,197</div>
                    <div className="order-actions">
                      <button className="btn-sm btn-sm-primary" onClick={() => toast.success('Invoice downloading...')}>⬇ Download Invoice</button>
                      <button className="btn-sm btn-sm-outline">View Details</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ORDER 2 — DELIVERED */}
            {(activeFilter === 'All' || activeFilter === 'Delivered') && (
              <div className="order-card">
                <div className="order-header">
                  <div>
                    <div className="order-id">#DD-2025-0031</div>
                    <div className="order-date">Placed on 18 February 2025</div>
                  </div>
                  <span className="order-status status-delivered">✅ Delivered</span>
                </div>
                <div className="order-body">
                  <div className="order-items">
                    <div className="order-item">
                      <div className="order-item-img">☕</div>
                      <div className="order-item-info">
                        <div className="order-item-name">Custom Print Mug</div>
                        <div className="order-item-meta">White · Custom Design Upload · Qty: 2</div>
                      </div>
                      <div className="order-item-price">₹698</div>
                    </div>
                  </div>
                  <div className="order-timeline">
                    <div className="timeline">
                      <div className="timeline-step"><div className="timeline-dot done">✓</div><div className="timeline-label done">Placed</div></div>
                      <div className="timeline-line done"></div>
                      <div className="timeline-step"><div className="timeline-dot done">✓</div><div className="timeline-label done">Confirmed</div></div>
                      <div className="timeline-line done"></div>
                      <div className="timeline-step"><div className="timeline-dot done">✓</div><div className="timeline-label done">Dispatched</div></div>
                      <div className="timeline-line done"></div>
                      <div className="timeline-step"><div className="timeline-dot done">✓</div><div className="timeline-label done">Delivered</div></div>
                    </div>
                  </div>
                  <div className="order-footer">
                    <div className="order-total"><span>Total Paid</span>₹778</div>
                    <div className="order-actions">
                      <button className="btn-sm btn-sm-primary" onClick={() => toast.success('Invoice downloading...')}>⬇ Download Invoice</button>
                      <button className="btn-sm btn-sm-outline">View Details</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ORDER 3 — PLACED */}
            {(activeFilter === 'All' || activeFilter === 'Active') && (
              <div className="order-card">
                <div className="order-header">
                  <div>
                    <div className="order-id">#DD-2025-0048</div>
                    <div className="order-date">Placed on 8 March 2025</div>
                  </div>
                  <span className="order-status status-confirmed">✔ Confirmed</span>
                </div>
                <div className="order-body">
                  <div className="order-items">
                    <div className="order-item">
                      <div className="order-item-img">👕</div>
                      <div className="order-item-info">
                        <div className="order-item-name">Classic Custom Tee</div>
                        <div className="order-item-meta">White · Size M · Pre-made Design · Qty: 1</div>
                      </div>
                      <div className="order-item-price">₹499</div>
                    </div>
                  </div>
                  <div className="order-timeline">
                    <div className="timeline">
                      <div className="timeline-step"><div className="timeline-dot done">✓</div><div className="timeline-label done">Placed</div></div>
                      <div className="timeline-line done"></div>
                      <div className="timeline-step"><div className="timeline-dot current">✔</div><div className="timeline-label current">Confirmed</div></div>
                      <div className="timeline-line"></div>
                      <div className="timeline-step"><div className="timeline-dot">🚚</div><div className="timeline-label">Dispatched</div></div>
                      <div className="timeline-line"></div>
                      <div className="timeline-step"><div className="timeline-dot">📦</div><div className="timeline-label">Delivered</div></div>
                    </div>
                  </div>
                  <div className="order-footer">
                    <div className="order-total"><span>Total Paid</span>₹579</div>
                    <div className="order-actions">
                      <button className="btn-sm btn-sm-primary" onClick={() => toast.success('Invoice downloading...')}>⬇ Download Invoice</button>
                      <button className="btn-sm btn-sm-outline">View Details</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* PROFILE PANEL */}
          <div className={`content-panel ${activePanel === 'profile' ? 'active' : ''}`} id="panel-profile">
            <div className="panel-title">MY PROFILE</div>
            <div className="panel-subtitle">Manage your personal information</div>
            <div className="profile-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" defaultValue={user?.name || "Arjun Kumar"}/>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" value={user?.email || "arjun@email.com"} disabled/>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input type="tel" className="form-input" defaultValue="+91 98765 43210"/>
              </div>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input type="date" className="form-input" defaultValue="1998-05-14"/>
              </div>
            </div>
            <div className="form-group" style={{maxWidth: '50%'}}>
              <label className="form-label">Gender</label>
              <select className="form-input" defaultValue="Male">
                <option>Male</option><option>Female</option><option>Prefer not to say</option>
              </select>
            </div>
            <button className="btn-save" onClick={() => toast.success('Profile updated!')}>Save Changes</button>
          </div>

          {/* ADDRESSES PANEL */}
          <div className={`content-panel ${activePanel === 'addresses' ? 'active' : ''}`} id="panel-addresses">
            <div className="panel-title">SAVED ADDRESSES</div>
            <div className="panel-subtitle">Manage your delivery addresses</div>
            <div className="addresses-grid">
              <div className="address-card default">
                <span className="address-default-badge">Default</span>
                <div className="address-name">{user?.name || "Arjun Kumar"}</div>
                <div className="address-text">42, 3rd Cross, Indiranagar<br/>Bengaluru, Karnataka — 560038</div>
                <div className="address-phone">📞 +91 98765 43210</div>
                <div style={{display: 'flex', gap: '8px'}}>
                  <button className="btn-sm btn-sm-outline">Edit</button>
                  <button className="btn-sm btn-sm-outline" style={{color: '#e05050', borderColor: '#e05050'}}>Remove</button>
                </div>
              </div>
              <div className="address-card">
                <div className="address-name">Office</div>
                <div className="address-text">10, Whitefield Main Road<br/>Bengaluru, Karnataka — 560066</div>
                <div className="address-phone">📞 +91 98765 43210</div>
                <div style={{display: 'flex', gap: '8px'}}>
                  <button className="btn-sm btn-sm-outline">Edit</button>
                  <button className="btn-sm btn-sm-primary">Set Default</button>
                  <button className="btn-sm btn-sm-outline" style={{color: '#e05050', borderColor: '#e05050'}}>Remove</button>
                </div>
              </div>
              <button className="add-address" onClick={() => toast.success('Add address clicked')}>
                <span className="add-address-icon">＋</span>
                <span className="add-address-text">Add New Address</span>
              </button>
            </div>
          </div>

          {/* PASSWORD PANEL */}
          <div className={`content-panel ${activePanel === 'password' ? 'active' : ''}`} id="panel-password">
            <div className="panel-title">CHANGE PASSWORD</div>
            <div className="panel-subtitle">We'll send an OTP to your registered email</div>
            <div style={{maxWidth: '440px'}}>
              <div className="form-group">
                <label className="form-label">Registered Email</label>
                <input type="email" className="form-input" value={user?.email || "arjun@email.com"} disabled/>
              </div>
              <button className="btn-save" style={{marginBottom: '20px'}} onClick={() => toast.success('OTP Sent!')}>Send OTP to Email</button>
              <div className="form-group">
                <label className="form-label">Enter OTP</label>
                <input type="text" className="form-input" placeholder="6-digit OTP" maxLength="6"/>
              </div>
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input type="password" className="form-input" placeholder="Minimum 8 characters"/>
              </div>
              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input type="password" className="form-input" placeholder="Repeat new password"/>
              </div>
              <button className="btn-save" onClick={() => toast.success('Password Updated!')}>Update Password</button>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Account;
