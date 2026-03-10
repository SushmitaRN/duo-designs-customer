/**
 * @file         Product.jsx
 * @description  Product detail page allowing users to view product images,
 *               select options (color, size), upload custom designs,
 *               check pincode delivery, and add to cart.
 *
 * @module       pages/Product
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (useNavigate)
 *   - react-hot-toast
 *   - store/cartStore
 *   - constants/routes
 *
 * @notes
 *   - Custom design upload accepts images up to 10MB
 */

import React, { useState, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ROUTES from '../constants/routes';
import toast from 'react-hot-toast';
import useCartStore from '../store/cartStore';
import DesignUpload from '../components/ui/DesignUpload';
import { Helmet } from 'react-helmet-async';
import './Product.css';

/**
 * @component Product
 * @description Detailed product view with configuration options.
 *
 * @returns {JSX.Element} Product detail page layout
 *
 * @example
 *   <Product />
 */
const Product = () => {
  const { id } = useParams();
  const [qty, setQty] = useState(1);
  const basePrice = 699;
  
  const [activeThumb, setActiveThumb] = useState('🧥');
  const [activeColor, setActiveColor] = useState('Black');
  const [activeSize, setActiveSize] = useState('M');
  const [addedPrice, setAddedPrice] = useState(0);

  // Design Upload State
  const [designPreview, setDesignPreview] = useState(null);

  // Accordion State
  const [openAcc, setOpenAcc] = useState('details');

  // Pincode State
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null); // 'ok' or 'fail'

  const { addItem } = useCartStore();

  const handleSizeChange = (size, extra) => {
    setActiveSize(size);
    setAddedPrice(extra === '+₹0' ? 0 : 50);
  };

  const handleQtyChange = (d) => {
    setQty((prev) => Math.max(1, Math.min(10, prev + d)));
  };

  const checkPincode = () => {
    if (pincode.length === 6) {
      if (pincode.startsWith('56') || pincode.startsWith('60') || pincode.startsWith('40')) {
        setPincodeStatus('ok');
      } else {
        setPincodeStatus('fail');
      }
    } else {
      setPincodeStatus(null);
      toast.error('Enter a valid 6-digit pincode');
    }
  };

  const addToCart = () => {
    addItem({
      id: id || 'P001',
      name: 'Oversized Drop Tee',
      price: basePrice + addedPrice,
      qty: qty,
      size: activeSize,
      color: activeColor,
      image: 'https://via.placeholder.com/150', // Replace later
      customDesign: designPreview ? designPreview.name : null
    });
    toast.success('Added to Cart!');
  };

  const toggleSizeChart = (e) => {
    e.preventDefault();
    alert('Size Chart:\nS: Chest 40"\nM: Chest 42"\nL: Chest 44"\nXL: Chest 46" (+₹50)\nXXL: Chest 48" (+₹50)');
  };

  return (
    <div className="product-page-container">
      <Helmet>
        <title>Oversized Drop Tee — Duo Designs</title>
        <meta name="description" content="Buy Oversized Drop Tee online at Duo Designs. Premium quality and custom designs available." />
        <meta property="og:title" content="Oversized Drop Tee — Duo Designs" />
      </Helmet>
      <div className="breadcrumb">
        <Link to={ROUTES.HOME}>Home</Link> › <Link to={ROUTES.SHOP}>T-Shirts</Link> › <Link to={ROUTES.SHOP}>Oversized</Link> › <span>Oversized Drop Tee</span>
      </div>

      <div className="product-layout">
        {/* GALLERY */}
        <div className="gallery">
          <div className="thumbs">
            <div className={`thumb ${activeThumb === '🧥' ? 'active' : ''}`} onClick={() => setActiveThumb('🧥')}>🧥</div>
            <div className={`thumb ${activeThumb === '👕' ? 'active' : ''}`} onClick={() => setActiveThumb('👕')}>👕</div>
            <div className={`thumb ${activeThumb === '🔍' ? 'active' : ''}`} onClick={() => setActiveThumb('🔍')}>🔍</div>
            <div className={`thumb ${activeThumb === '📐' ? 'active' : ''}`} onClick={() => setActiveThumb('📐')}>📐</div>
          </div>
          <div>
            <div className="main-img" id="main-img">
              {activeThumb}
              <span className="img-badge">NEW ARRIVAL</span>
            </div>
          </div>
        </div>

        {/* PRODUCT INFO */}
        <div className="product-info">
          <div className="product-category">Oversized T-Shirt</div>
          <div className="product-name">OVERSIZED<br/>DROP TEE</div>
          <div className="product-rating">
            <span className="stars">★★★★★</span>
            <span style={{fontWeight: 700, fontSize: '14px'}}>4.9</span>
            <a href="#" className="rating-count" onClick={(e) => e.preventDefault()}>24 reviews</a>
          </div>

          <div className="product-price">
            <span className="price-main">₹{basePrice + addedPrice}</span>
            <span className="price-old">₹999</span>
            <span className="price-save">30% OFF</span>
          </div>
          <div className="price-note">Incl. GST · <span>Free shipping above ₹999</span></div>
          <div className="divider-line"></div>

          {/* COLOR */}
          <div className="option-label">Color: <span style={{fontWeight: 400, color: 'var(--gray)', textTransform: 'none', letterSpacing: 0}}>{activeColor}</span></div>
          <div className="color-options">
            <div className={`color-swatch ${activeColor === 'Black' ? 'active' : ''}`} style={{background: '#0a0a0a'}} title="Black" onClick={() => setActiveColor('Black')}></div>
            <div className={`color-swatch ${activeColor === 'White' ? 'active' : ''}`} style={{background: '#f5f5f0', border: '1.5px solid #ccc'}} title="White" onClick={() => setActiveColor('White')}></div>
            <div className={`color-swatch ${activeColor === 'Grey' ? 'active' : ''}`} style={{background: '#888'}} title="Grey" onClick={() => setActiveColor('Grey')}></div>
            <div className={`color-swatch ${activeColor === 'Olive Green' ? 'active' : ''}`} style={{background: '#4a7c59'}} title="Olive Green" onClick={() => setActiveColor('Olive Green')}></div>
            <div className={`color-swatch ${activeColor === 'Navy Blue' ? 'active' : ''}`} style={{background: '#3a5fa0'}} title="Navy Blue" onClick={() => setActiveColor('Navy Blue')}></div>
          </div>

          {/* SIZE */}
          <div className="option-label">Size <a href="#" onClick={toggleSizeChart}>Size Chart</a></div>
          <div className="size-options">
            <button className={`size-btn ${activeSize === 'S' ? 'active' : ''}`} onClick={() => handleSizeChange('S', '+₹0')}>S</button>
            <button className={`size-btn ${activeSize === 'M' ? 'active' : ''}`} onClick={() => handleSizeChange('M', '+₹0')}>M</button>
            <button className={`size-btn ${activeSize === 'L' ? 'active' : ''}`} onClick={() => handleSizeChange('L', '+₹0')}>L</button>
            <button className={`size-btn ${activeSize === 'XL' ? 'active' : ''}`} onClick={() => handleSizeChange('XL', '+₹50')}>XL</button>
            <button className={`size-btn ${activeSize === 'XXL' ? 'active' : ''}`} onClick={() => handleSizeChange('XXL', '+₹50')}>XXL</button>
            <button className="size-btn out" disabled>XXXL</button>
          </div>
          <div className="stock-msg" id="stock-msg">⚡ Only 2 left in Grey / L</div>

          <div className="divider-line"></div>

          {/* DESIGN UPLOAD */}
          <DesignUpload 
            designPreview={designPreview} 
            onDesignUpload={setDesignPreview} 
            onRemoveDesign={() => setDesignPreview(null)} 
          />

          {/* QUANTITY */}
          <div className="qty-row">
            <div className="qty-label">Quantity</div>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => handleQtyChange(-1)}>−</button>
              <div className="qty-num">{qty}</div>
              <button className="qty-btn" onClick={() => handleQtyChange(1)}>+</button>
            </div>
            <div style={{fontSize: '13px', color: 'var(--gray)'}}>Max 10 per order</div>
          </div>

          {/* CTA */}
          <div className="cta-row">
            <button className="btn-cart" onClick={addToCart}>🛒 Add to Cart</button>
            <button className="btn-buy" onClick={() => { addToCart(); window.location.href = ROUTES.CART; }}>⚡ Buy Now</button>
          </div>

          {/* PINCODE */}
          <div className="pincode-check">
            <div style={{fontWeight: 800, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px'}}>📍 Check Delivery</div>
            <div className="pincode-row">
              <input 
                type="text" 
                className="pincode-input" 
                placeholder="Enter pincode" 
                maxLength="6" 
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
              />
              <button className="pincode-btn" onClick={checkPincode}>Check</button>
            </div>
            {pincodeStatus === 'ok' && <div className="pincode-result ok">✅ Delivery available · Shipping: ₹80 · Est. 3–5 days</div>}
            {pincodeStatus === 'fail' && <div className="pincode-result fail">❌ Sorry, we don't deliver to this pincode yet</div>}
          </div>

          {/* TRUST BADGES */}
          <div className="trust-row">
            <div className="trust-item"><div className="trust-icon">🔒</div><div className="trust-text">Secure Payment</div></div>
            <div className="trust-item"><div className="trust-icon">🧾</div><div className="trust-text">GST Invoice</div></div>
            <div className="trust-item"><div className="trust-icon">📦</div><div className="trust-text">Prepaid Only</div></div>
          </div>

          {/* ACCORDION */}
          <div className="accordion">
            <div className={`acc-item ${openAcc === 'details' ? 'open' : ''}`}>
              <button className="acc-header" onClick={() => setOpenAcc(openAcc === 'details' ? '' : 'details')}>
                Product Details <span className="acc-icon">+</span>
              </button>
              <div className="acc-body">
                Premium 240 GSM cotton blend · Oversized drop-shoulder fit · Ribbed crew neck · Double-stitched hem · Pre-shrunk fabric · Machine washable cold. Available in sizes S to XXL. XXXL currently out of stock.
              </div>
            </div>
            <div className={`acc-item ${openAcc === 'sizing' ? 'open' : ''}`}>
              <button className="acc-header" onClick={() => setOpenAcc(openAcc === 'sizing' ? '' : 'sizing')}>
                Sizing Guide <span className="acc-icon">+</span>
              </button>
              <div className="acc-body">
                S: Chest 40" · M: Chest 42" · L: Chest 44" · XL: Chest 46" (+₹50) · XXL: Chest 48" (+₹50). Our oversized fit runs 2 sizes larger — we recommend going by your usual size for the drop-shoulder look.
              </div>
            </div>
            <div className={`acc-item ${openAcc === 'print' ? 'open' : ''}`}>
              <button className="acc-header" onClick={() => setOpenAcc(openAcc === 'print' ? '' : 'print')}>
                Design & Print Info <span className="acc-icon">+</span>
              </button>
              <div className="acc-body">
                We use DTF (Direct to Film) printing for vibrant, long-lasting colours. Upload PNG or JPG (max 10MB). We'll print on the front-center by default. Need a specific placement? Add a note during checkout. Print area: 12" × 14".
              </div>
            </div>
            <div className={`acc-item ${openAcc === 'shipping' ? 'open' : ''}`}>
              <button className="acc-header" onClick={() => setOpenAcc(openAcc === 'shipping' ? '' : 'shipping')}>
                Shipping & Returns <span className="acc-icon">+</span>
              </button>
              <div className="acc-body">
                Orders dispatched within 2–3 business days. Delivery in 3–7 business days depending on location. Shipping charges calculated at checkout by pincode. Since all products are custom-printed, we do not accept returns unless there is a print defect or damage. Raise a request within 48 hours of delivery.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
