/**
 * @file         Help.jsx
 * @description  Help center and policies page. Features tabbed navigation for
 *               FAQ, Shipping, Refunds, Privacy, Terms, and Contact forms.
 *               Includes search functionality for FAQs.
 *
 * @module       pages/Help
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (useLocation)
 *   - react-hot-toast
 *
 * @notes
 *   - Reads URL hash (#faq, #contact) to open specific tabs on direct load
 */

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import './Help.css';

const HERO_CONTENT = {
  faq: ['FREQUENTLY ASKED\n<span>QUESTIONS</span>', 'Everything you need to know about Duo Designs'],
  shipping: ['SHIPPING\n<span>POLICY</span>', 'How we pack, print and deliver your orders'],
  refund: ['REFUND &\n<span>RETURN POLICY</span>', 'Our commitment to quality and your satisfaction'],
  privacy: ['PRIVACY\n<span>POLICY</span>', 'How we handle and protect your data'],
  terms: ['TERMS &\n<span>CONDITIONS</span>', 'Rules and guidelines for using Duo Designs'],
  contact: ['GET IN\n<span>TOUCH</span>', 'We\'re here to help you with any questions']
};

const FAQ_DATA = [
  { q: "How do I upload my custom design?", a: "On any product page, scroll to the 'Custom Design' section and click 'Upload My Design.' We accept PNG and JPG files up to 10MB. Once uploaded you'll see a preview before adding to cart.", cat: "Design Upload" },
  { q: "What file formats do you accept?", a: "We accept PNG and JPG/JPEG files only. Maximum file size is 10MB. For best print quality, use high-resolution files (minimum 300 DPI). PNG files with transparent backgrounds are ideal.", cat: "Design Upload" },
  { q: "How long does delivery take?", a: "Orders are dispatched within 2–3 business days after printing. Delivery typically takes 3–7 business days depending on your location. You'll receive a tracking number via email once dispatched.", cat: "Shipping" },
  { q: "Do you offer Cash on Delivery?", a: "No, we do not offer COD. We accept prepaid payments only — UPI, Credit/Debit Cards, Net Banking, and Wallets — all via Razorpay, which is fully secure.", cat: "Payment" },
  { q: "How do I check if delivery is available to my pincode?", a: "On any product page, enter your pincode in the 'Check Delivery' section. If your pincode is serviceable, it will show the estimated delivery date and shipping charge.", cat: "Shipping" },
  { q: "Can I return or exchange my order?", a: "Since all products are custom-printed to order, we do not accept returns or exchanges unless there is a manufacturing defect or print error. Raise a request within 48 hours of delivery with photos.", cat: "Returns" },
  { q: "Will I get a GST invoice?", a: "Yes! A GST-compliant invoice is generated automatically for every order. You can download it from your Order Confirmation page or from My Account → My Orders.", cat: "Orders" },
  { q: "How do I apply a coupon code?", a: "In your cart, look for the 'Have a Coupon?' section and enter your code. Valid codes will instantly show the discount amount. One coupon per order.", cat: "Orders" },
  { q: "What is the print area on T-shirts?", a: "Our standard print area is 12\" × 14\" on the front center. If you need a specific placement (back, sleeve, etc.), mention it in the order notes during checkout and we'll do our best.", cat: "Design Upload" },
  { q: "What print method do you use?", a: "We use DTF (Direct to Film) printing which produces vibrant, long-lasting prints that are wash-resistant. All products are printed to order — no pre-printed stock.", cat: "Design Upload" },
];

const Help = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [faqFilter, setFaqFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  useEffect(() => {
    // Check hash to determine initial tab if navigating from footer
    const hash = location.hash.replace('#', '');
    if (hash && HERO_CONTENT[hash]) {
      setActiveTab(hash);
    }
  }, [location]);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
    e.target.reset();
  };

  const filteredFaqs = FAQ_DATA.filter(faq => {
    const matchesCat = faqFilter === 'All' || faq.cat === faqFilter;
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 150;
      window.scrollTo({top: y, behavior: 'smooth'});
    }
  };

  return (
    <div className="help-page-container">
      <Helmet>
        <title>Help & Contact — Duo Designs</title>
        <meta name="description" content="Get help with your Duo Designs order. Read our FAQs, shipping policy, and contact us." />
      </Helmet>
      {/* PAGE TABS */}
      <div className="page-tabs-wrap">
        <div className="page-tabs">
          <button className={`page-tab ${activeTab === 'faq' ? 'active' : ''}`} onClick={() => {setActiveTab('faq'); window.scrollTo(0,0);}}>❓ FAQ</button>
          <button className={`page-tab ${activeTab === 'shipping' ? 'active' : ''}`} onClick={() => {setActiveTab('shipping'); window.scrollTo(0,0);}}>🚚 Shipping Policy</button>
          <button className={`page-tab ${activeTab === 'refund' ? 'active' : ''}`} onClick={() => {setActiveTab('refund'); window.scrollTo(0,0);}}>↩ Refund Policy</button>
          <button className={`page-tab ${activeTab === 'privacy' ? 'active' : ''}`} onClick={() => {setActiveTab('privacy'); window.scrollTo(0,0);}}>🔒 Privacy Policy</button>
          <button className={`page-tab ${activeTab === 'terms' ? 'active' : ''}`} onClick={() => {setActiveTab('terms'); window.scrollTo(0,0);}}>📄 Terms & Conditions</button>
          <button className={`page-tab ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => {setActiveTab('contact'); window.scrollTo(0,0);}}>📞 Contact Us</button>
        </div>
      </div>

      {/* HERO */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <h1 dangerouslySetInnerHTML={{ __html: HERO_CONTENT[activeTab][0] }}></h1>
          <p>{HERO_CONTENT[activeTab][1]}</p>
        </div>
      </div>

      <div className="content-wrap">
        {/* FAQ PANEL */}
        {activeTab === 'faq' && (
          <div className="panel active" id="panel-faq">
            <div className="faq-search">
              <input 
                type="text" 
                placeholder="Search your question..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button>🔍</button>
            </div>
            <div className="faq-cats">
              {['All', 'Orders', 'Shipping', 'Design Upload', 'Payment', 'Returns'].map(cat => (
                <button 
                  key={cat} 
                  className={`faq-cat ${faqFilter === cat ? 'active' : ''}`}
                  onClick={() => setFaqFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            {filteredFaqs.length > 0 ? (
              <div className="faq-grid">
                {filteredFaqs.map((faq, idx) => (
                  <div key={idx} className={`faq-item ${openFaqIndex === idx ? 'open' : ''}`}>
                    <button className="faq-q" onClick={() => toggleFaq(idx)}>
                      {faq.q} <span className="faq-icon">+</span>
                    </button>
                    <div className="faq-a">{faq.a}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{padding: '40px', textAlign: 'center', color: 'var(--gray)', border: '1.5px dashed var(--black)'}}>
                No questions found matching your search.
              </div>
            )}
          </div>
        )}

        {/* SHIPPING POLICY PANEL */}
        {activeTab === 'shipping' && (
          <div className="panel active" id="panel-shipping">
            <div className="policy-layout">
              <nav className="policy-nav">
                <button className="policy-nav-btn" onClick={() => scrollToSection('ship-processing')}>Processing Time</button>
                <button className="policy-nav-btn" onClick={() => scrollToSection('ship-delivery')}>Delivery Time</button>
                <button className="policy-nav-btn" onClick={() => scrollToSection('ship-charges')}>Shipping Charges</button>
                <button className="policy-nav-btn" onClick={() => scrollToSection('ship-tracking')}>Tracking</button>
                <button className="policy-nav-btn" onClick={() => scrollToSection('ship-delays')}>Delays</button>
              </nav>
              <div className="policy-content">
                <h2>SHIPPING POLICY</h2>
                <div className="policy-highlight">All orders are prepaid only. We do not offer Cash on Delivery.</div>
                
                <h3 id="ship-processing">Processing Time</h3>
                <p>All products at Duo Designs are custom-printed on demand. Once your order is placed and payment confirmed, your order enters our print queue within 1–2 hours.</p>
                <p>Printing and packing typically takes <strong>2–3 business days</strong> (Monday–Saturday, excluding public holidays).</p>
                
                <h3 id="ship-delivery">Delivery Time</h3>
                <p>After dispatch, expected delivery times are:</p>
                <ul>
                  <li>Bengaluru city: 1–2 business days</li>
                  <li>Karnataka (other cities): 2–4 business days</li>
                  <li>South India: 3–5 business days</li>
                  <li>Rest of India: 4–7 business days</li>
                </ul>
                
                <h3 id="ship-charges">Shipping Charges</h3>
                <p>Shipping charges are based on your delivery pincode and are displayed at checkout before payment.</p>
                <p><strong>Free shipping</strong> on all orders above ₹999 (automatically applied).</p>
                
                <h3 id="ship-tracking">Order Tracking</h3>
                <p>Once your order is dispatched, you will receive an email with the courier partner name and tracking number. Use our Track Order page to check status anytime.</p>
                
                <h3 id="ship-delays">Delivery Delays</h3>
                <p>Delivery timelines may be affected during peak seasons, national holidays, or adverse weather conditions. We are not liable for courier delays once the shipment is handed over to the delivery partner.</p>
              </div>
            </div>
          </div>
        )}

        {/* REFUND POLICY PANEL */}
        {activeTab === 'refund' && (
          <div className="panel active" id="panel-refund">
            <div className="policy-content" style={{maxWidth: '800px', margin: '0 auto'}}>
              <h2>REFUND & RETURN POLICY</h2>
              <div className="policy-highlight">⚠️ Since all products are custom-printed to order, we have a strict no-return policy except for defective or damaged items.</div>
              
              <h3>When Can You Claim a Refund?</h3>
              <p>We accept refund/replacement requests only in the following cases:</p>
              <ul>
                <li>Wrong product delivered (different from what was ordered)</li>
                <li>Manufacturing defect in the product</li>
                <li>Print error — significantly different from approved design</li>
                <li>Product damaged during shipping</li>
              </ul>
              
              <h3>How to Raise a Claim</h3>
              <p>Raise a request within <strong>48 hours</strong> of delivery by emailing us at support@duodesigns.in with:</p>
              <ul>
                <li>Your Order ID</li>
                <li>Clear photos of the defective/damaged item</li>
                <li>Brief description of the issue</li>
              </ul>
              
              <h3>Resolution</h3>
              <p>We will review your request within 2–3 business days and offer either a <strong>replacement</strong> or a <strong>full refund</strong> to your original payment method. Refunds typically reflect within 5–7 business days.</p>
              
              <h3>Non-Returnable Cases</h3>
              <ul>
                <li>Change of mind after order placement</li>
                <li>Incorrect size chosen by customer (please use our size chart)</li>
                <li>Slight colour variation due to screen differences</li>
                <li>Claims raised after 48 hours of delivery</li>
              </ul>
            </div>
          </div>
        )}

        {/* PRIVACY POLICY PANEL */}
        {activeTab === 'privacy' && (
          <div className="panel active" id="panel-privacy">
            <div className="policy-content" style={{maxWidth: '800px', margin: '0 auto'}}>
              <h2>PRIVACY POLICY</h2>
              <p>Duo Designs ("we", "us", "our") is committed to protecting your personal information. This policy explains what we collect, how we use it, and your rights.</p>
              
              <h3>Information We Collect</h3>
              <ul>
                <li>Name, email address, and phone number (during signup/checkout)</li>
                <li>Delivery address and pincode</li>
                <li>Order and payment history</li>
                <li>Design files you upload (stored securely, used only for your order)</li>
                <li>Device and browser info for analytics</li>
              </ul>
              
              <h3>How We Use Your Information</h3>
              <ul>
                <li>To process and fulfil your orders</li>
                <li>To send order confirmations, invoices, and shipping updates</li>
                <li>To send promotional offers (only if you opt in)</li>
                <li>To improve our website and services</li>
              </ul>
              
              <h3>Data Security</h3>
              <p>All data is stored securely. Payment information is handled entirely by Razorpay and we never store your card or UPI details. Your uploaded design files are stored securely with restricted access.</p>
              
              <h3>Your Rights</h3>
              <p>You can request to view, edit, or delete your account data at any time by emailing us at support@duodesigns.in.</p>
            </div>
          </div>
        )}

        {/* TERMS PANEL */}
        {activeTab === 'terms' && (
          <div className="panel active" id="panel-terms">
            <div className="policy-content" style={{maxWidth: '800px', margin: '0 auto'}}>
              <h2>TERMS & CONDITIONS</h2>
              <p>By using the Duo Designs website and placing an order, you agree to the following terms.</p>
              
              <h3>Orders & Payment</h3>
              <ul>
                <li>All orders are prepaid — no COD available</li>
                <li>Prices include GST as displayed at checkout</li>
                <li>Orders cannot be cancelled after payment is made</li>
                <li>We reserve the right to cancel orders at our discretion with a full refund</li>
              </ul>
              
              <h3>Custom Designs</h3>
              <ul>
                <li>You are solely responsible for the content of designs you upload</li>
                <li>We do not print offensive, illegal, or copyrighted designs</li>
                <li>By uploading, you confirm you own or have the right to use the design</li>
                <li>We reserve the right to reject any design at our discretion</li>
              </ul>
              
              <h3>Intellectual Property</h3>
              <p>All original content on this website — brand name, logo, pre-made designs — belong to Duo Designs. You may not reproduce or use them without permission.</p>
              
              <h3>Limitation of Liability</h3>
              <p>Duo Designs is not liable for delays caused by courier partners, force majeure events, or incorrect delivery addresses provided by customers.</p>
            </div>
          </div>
        )}

        {/* CONTACT PANEL */}
        {activeTab === 'contact' && (
          <div className="panel active" id="panel-contact">
            <div className="contact-layout">
              <div className="contact-info">
                <h2>GET IN TOUCH</h2>
                <p>Have a question, issue, or just want to say hello? We're here to help — typically respond within 24 hours.</p>
                <div className="contact-cards">
                  <div className="contact-card">
                    <div className="contact-icon">📧</div>
                    <div><div className="contact-card-title">Email Us</div><div className="contact-card-val">support@duodesigns.in</div></div>
                  </div>
                  <div className="contact-card">
                    <div className="contact-icon">📞</div>
                    <div><div className="contact-card-title">Call / WhatsApp</div><div className="contact-card-val">+91 98765 43210</div></div>
                  </div>
                  <div className="contact-card">
                    <div className="contact-icon">⏰</div>
                    <div><div className="contact-card-title">Working Hours</div><div className="contact-card-val">Mon–Sat · 10 AM – 6 PM IST</div></div>
                  </div>
                  <div className="contact-card">
                    <div className="contact-icon">📍</div>
                    <div><div className="contact-card-title">Based In</div><div className="contact-card-val">Bengaluru, Karnataka, India</div></div>
                  </div>
                </div>
              </div>
              
              <div className="contact-form">
                <h2>SEND A MESSAGE</h2>
                <form onSubmit={handleContactSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-input" placeholder="Your name" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-input" placeholder="your@email.com" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Order ID (optional)</label>
                    <input type="text" className="form-input" placeholder="#DD-2025-XXXX" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <select className="form-input" required defaultValue="General Enquiry">
                      <option>Order Issue</option>
                      <option>Design Help</option>
                      <option>Shipping Query</option>
                      <option>Refund Request</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-input" placeholder="Describe your issue or question..." required></textarea>
                  </div>
                  <button type="submit" className="btn-submit">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Help;
