/**
 * @file         Login.jsx
 * @description  Authentication page with tabs for Login and Signup.
 *               Implements OTP-based authentication flow.
 *
 * @module       pages/Login
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (useNavigate, useLocation, Navigate)
 *   - store/authStore
 *   - react-hot-toast
 *
 * @notes
 *   - OTP expires in 90 seconds (mock timer)
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import ROUTES from '../constants/routes';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';
import OTPInput from '../components/ui/OTPInput';
import { Helmet } from 'react-helmet-async';
import './Login.css';

/**
 * @component Login
 * @description Tabbed login/signup form with OTP verification.
 *
 * @returns {JSX.Element} Authentication page layout
 *
 * @example
 *   <Login />
 */
const Login = () => {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'signup'
  
  // Login State
  const [loginStep, setLoginStep] = useState(1); // 1 = Email, 2 = OTP, 3 = Success
  const [loginEmail, setLoginEmail] = useState('');
  const [loginEmailErr, setLoginEmailErr] = useState(false);
  const [loginOtp, setLoginOtp] = useState(['', '', '', '', '', '']);
  const [loginOtpErr, setLoginOtpErr] = useState(false);
  
  // Signup State
  const [signupStep, setSignupStep] = useState(1);
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupErrs, setSignupErrs] = useState({ name: false, email: false, phone: false });
  const [signupOtp, setSignupOtp] = useState(['', '', '', '', '', '']);
  const [signupOtpErr, setSignupOtpErr] = useState(false);

  // Timer State
  const [timer, setTimer] = useState(600);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const navigate = useNavigate();
  const loginUser = useAuthStore(state => state.login);

  // Timer Effect
  useEffect(() => {
    let interval;
    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timer]);

  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    setTimer(600);
    setIsTimerRunning(true);
  };

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    setLoginStep(1);
    setSignupStep(1);
    setIsTimerRunning(false);
  };

  // Login Handlers
  const handleLoginSendOTP = () => {
    if (!loginEmail || !/\S+@\S+\.\S+/.test(loginEmail)) {
      setLoginEmailErr(true);
      return;
    }
    setLoginEmailErr(false);
    setLoginStep(2);
    startTimer();
    toast.success('OTP sent to ' + loginEmail);
  };

  const handleLoginVerifyOTP = () => {
    const otpString = loginOtp.join('');
    if (otpString.length < 6) {
      setLoginOtpErr(true);
      return;
    }
    setLoginOtpErr(false);
    setLoginStep(3); // Success
    
    // Authenticate user in Zustand
    loginUser({ name: loginEmail.split('@')[0], email: loginEmail }, 'dummy-jwt-token-123');
    toast.success('Logged in successfully!');
  };

  // Signup Handlers
  const handleSignupSendOTP = () => {
    const errs = { name: false, email: false, phone: false };
    let valid = true;
    if (!signupName) { errs.name = true; valid = false; }
    if (!signupEmail || !/\S+@\S+\.\S+/.test(signupEmail)) { errs.email = true; valid = false; }
    if (!signupPhone || signupPhone.length < 10) { errs.phone = true; valid = false; }
    
    setSignupErrs(errs);
    if (!valid) return;
    
    setSignupStep(2);
    startTimer();
    toast.success('Verification OTP sent to ' + signupEmail);
  };

  const handleSignupVerifyOTP = () => {
    const otpString = signupOtp.join('');
    if (otpString.length < 6) {
      setSignupOtpErr(true);
      return;
    }
    setSignupOtpErr(false);
    setSignupStep(3); // Success

    // Authenticate user in Zustand
    loginUser({ name: signupName, email: signupEmail, phone: signupPhone }, 'dummy-jwt-token-456');
    toast.success('Account created successfully!');
  };

  return (
    <div className="auth-layout" style={{minHeight: 'calc(100vh - 64px)'}}>
      <Helmet>
        <title>Login & Registration — Duo Designs</title>
        <meta name="description" content="Sign in or create an account with Duo Designs to track orders and save designs." />
        <meta property="og:title" content="Login & Registration — Duo Designs" />
      </Helmet>
      {/* LEFT PANEL */}
      <div className="auth-left">
        <span className="auth-left-tag">✦ Welcome to Duo Designs</span>
        <h1>YOUR<br/><span>DESIGN</span><br/>AWAITS</h1>
        <p>Sign in to track orders, save your designs, and get exclusive member offers.</p>
        <div className="perks">
          <div className="perk">
            <div className="perk-icon">🎨</div>
            <div className="perk-text">Save & reuse your custom designs</div>
          </div>
          <div className="perk">
            <div className="perk-icon">📦</div>
            <div className="perk-text">Track all your orders in one place</div>
          </div>
          <div className="perk">
            <div className="perk-icon">🏷️</div>
            <div className="perk-text">Exclusive member discounts & early offers</div>
          </div>
          <div className="perk">
            <div className="perk-icon">🧾</div>
            <div className="perk-text">Download GST invoices anytime</div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="auth-right">
        <div className="auth-box">
          {/* TABS */}
          <div className="tabs">
            <button className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`} onClick={() => handleTabSwitch('login')}>Sign In</button>
            <button className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`} onClick={() => handleTabSwitch('signup')}>Sign Up</button>
          </div>

          {/* LOGIN PANEL */}
          <div className={`form-panel ${activeTab === 'login' ? 'active' : ''}`} id="panel-login">
            {loginStep !== 3 && (
              <>
                <div className="form-title">SIGN IN</div>
                <div className="form-subtitle">Enter your email to receive a one-time password</div>
              </>
            )}

            {/* Step 1: Email */}
            {loginStep === 1 && (
              <div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" className={`form-input ${loginEmailErr ? 'error' : ''}`} placeholder="you@example.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                  <div className={`error-msg ${loginEmailErr ? 'show' : ''}`}>Please enter a valid email</div>
                </div>
                <button className="btn-submit" onClick={handleLoginSendOTP}>Send OTP →</button>
              </div>
            )}

            {/* Step 2: OTP */}
            {loginStep === 2 && (
              <div className="otp-section show">
                <div className="form-group">
                  <label className="form-label">Enter OTP sent to your email</label>
                  <OTPInput length={6} value={loginOtp} onChange={setLoginOtp} />
                  <div className="otp-timer">OTP expires in <span>{formatTimer(timer)}</span> &nbsp;·&nbsp; <button className="resend-btn" disabled={timer > 0} onClick={handleLoginSendOTP}>Resend OTP</button></div>
                  <div className={`error-msg ${loginOtpErr ? 'show' : ''}`}>Invalid OTP. Please try again.</div>
                </div>
                <button className="btn-submit" onClick={handleLoginVerifyOTP}>Verify & Sign In →</button>
                <button style={{width: '100%', marginTop: '10px', background: 'none', border: 'none', fontSize: '13px', fontWeight: 700, cursor: 'pointer', padding: '10px'}} onClick={() => setLoginStep(1)}>← Change email</button>
              </div>
            )}

            {/* Success */}
            {loginStep === 3 && (
              <div className="success-state show">
                <div className="success-icon">✅</div>
                <h3>WELCOME BACK!</h3>
                <p>You're signed in successfully.</p>
                <button className="btn-submit" onClick={() => navigate(ROUTES.ACCOUNT)}>Go to My Account →</button>
              </div>
            )}

            {/* OAuth Login */}
            {loginStep === 1 && (
              <>
                <div className="divider"><span>or</span></div>
                <button className="btn-google">
                  <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.08 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-3.59-13.46-8.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                  Continue with Google
                </button>
              </>
            )}
          </div>

          {/* SIGNUP PANEL */}
          <div className={`form-panel ${activeTab === 'signup' ? 'active' : ''}`} id="panel-signup">
            {signupStep !== 3 && (
              <>
                <div className="form-title">CREATE ACCOUNT</div>
                <div className="form-subtitle">Join Duo Designs and start customizing</div>
              </>
            )}

            {/* Step 1: Details */}
            {signupStep === 1 && (
              <div>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className={`form-input ${signupErrs.name ? 'error' : ''}`} placeholder="Your full name" value={signupName} onChange={(e) => setSignupName(e.target.value)} />
                  <div className={`error-msg ${signupErrs.name ? 'show' : ''}`}>Please enter your name</div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" className={`form-input ${signupErrs.email ? 'error' : ''}`} placeholder="you@example.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
                  <div className={`error-msg ${signupErrs.email ? 'show' : ''}`}>Please enter a valid email</div>
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className={`form-input ${signupErrs.phone ? 'error' : ''}`} placeholder="+91 98765 43210" value={signupPhone} onChange={(e) => setSignupPhone(e.target.value)} />
                  <div className="input-hint">For order updates only</div>
                  <div className={`error-msg ${signupErrs.phone ? 'show' : ''}`}>Please enter a valid phone number</div>
                </div>
                <button className="btn-submit" onClick={handleSignupSendOTP}>Send Verification OTP →</button>
              </div>
            )}

            {/* Step 2: OTP */}
            {signupStep === 2 && (
              <div className="otp-section show">
                <div className="form-group">
                  <label className="form-label">Enter OTP sent to your email</label>
                  <OTPInput length={6} value={signupOtp} onChange={setSignupOtp} />
                  <div className="otp-timer">OTP expires in <span>{formatTimer(timer)}</span> &nbsp;·&nbsp; <button className="resend-btn" disabled={timer > 0} onClick={handleSignupSendOTP}>Resend OTP</button></div>
                  <div className={`error-msg ${signupOtpErr ? 'show' : ''}`}>Invalid OTP. Please try again.</div>
                </div>
                <button className="btn-submit" onClick={handleSignupVerifyOTP}>Verify & Create Account →</button>
                <button style={{width: '100%', marginTop: '10px', background: 'none', border: 'none', fontSize: '13px', fontWeight: 700, cursor: 'pointer', padding: '10px'}} onClick={() => setSignupStep(1)}>← Change details</button>
              </div>
            )}

            {/* Success */}
            {signupStep === 3 && (
              <div className="success-state show">
                <div className="success-icon">🎉</div>
                <h3>ACCOUNT CREATED!</h3>
                <p>Welcome to Duo Designs. Start customizing!</p>
                <button className="btn-submit" onClick={() => navigate(ROUTES.HOME)}>Start Shopping →</button>
              </div>
            )}

            {/* OAuth Signup */}
            {signupStep === 1 && (
              <>
                <div className="divider"><span>or</span></div>
                <button className="btn-google">
                  <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.08 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-3.59-13.46-8.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                  Sign up with Google
                </button>
                <p className="terms-note">By signing up you agree to our <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a></p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
