/**
 * @file         ProductCard.jsx
 * @description  Reusable UI component for displaying a product.
 *               Used in Home, Category, and anywhere products are listed.
 *
 * @module       components/ui/ProductCard
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-10
 *
 * @dependencies
 *   - react-router-dom (Link)
 */

import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * @component ProductCard
 * @description Product card displaying image, info, variations, and add to cart action.
 *
 * @param {Object} props
 * @param {Object} props.product - The product data to display
 * @param {Function} props.onAddToCart - Callback triggered when add to cart is clicked
 *
 * @returns {JSX.Element} Product card layout
 */
const ProductCard = ({ product, onAddToCart }) => {
  const {
    id,
    name,
    category,
    price,
    oldPrice,
    discount,
    imageIcon,
    badge,
    badgeClass,
    colors,
    stockWarning,
    outOfStock
  } = product;

  const handleAdd = (e) => {
    e.preventDefault();
    if (onAddToCart && !outOfStock) {
      onAddToCart(product);
    }
  };

  return (
    <Link to={`/product/${id}`} className="product-card" style={{textDecoration: 'none', color: 'inherit'}}>
      <div className="product-img">
        {imageIcon || '👕'}
        {badge && <span className={`product-badge ${badgeClass || ''}`}>{badge}</span>}
        {outOfStock && <span className="product-badge badge-out">OUT OF STOCK</span>}
        <button className="wishlist-btn" onClick={(e) => e.preventDefault()}>♡</button>
      </div>
      <div className="product-info">
        {category && <div className="product-cat">{category}</div>}
        <div className="product-name">{name}</div>
        
        {colors && colors.length > 0 && (
          <div className="product-colors">
            {colors.map((c, i) => (
              <div key={i} className="color-dot" style={{ background: c.hex, borderColor: c.hex === '#f5f5f0' || c.hex === '#e8ff3b' ? '#ccc' : 'transparent' }} title={c.name}></div>
            ))}
          </div>
        )}
        
        <div className="product-price">
          <span className="price">₹{price}</span>
          {oldPrice && <span className="price-old">₹{oldPrice}</span>}
          {discount && <span className="price-save">{discount} OFF</span>}
        </div>
        
        {outOfStock ? (
          <div className="stock-out">Currently out of stock</div>
        ) : stockWarning ? (
          <div className="stock-warn">⚡ {stockWarning}</div>
        ) : null}
        
        <button 
          className={category ? 'add-cart' : 'add-to-cart'} 
          style={(!colors || colors.length === 0) ? { marginTop: '28px' } : (category && colors && colors.length > 0 && !oldPrice) ? { marginTop: '28px' } : category ? { marginTop: '14px' } : {}} 
          disabled={outOfStock} 
          onClick={handleAdd}
        >
          {outOfStock ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </Link>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string,
    price: PropTypes.number.isRequired,
    oldPrice: PropTypes.number,
    discount: PropTypes.string,
    imageIcon: PropTypes.string,
    badge: PropTypes.string,
    badgeClass: PropTypes.string,
    colors: PropTypes.array,
    stockWarning: PropTypes.string,
    outOfStock: PropTypes.bool
  }).isRequired,
  onAddToCart: PropTypes.func
};

export default ProductCard;
