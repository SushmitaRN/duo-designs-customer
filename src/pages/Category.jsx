/**
 * @file         Category.jsx
 * @description  Shop/Category page for Duo Designs.
 *               Displays product grid with filtering, sorting,
 *               and grid view toggles.
 *
 * @module       pages/Category
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link)
 *   - constants/routes
 *
 * @notes
 *   - Supports 3-col and 4-col grid views
 *   - Includes mobile filter sidebar
 */

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ROUTES from '../constants/routes';
import ProductCard from '../components/ui/ProductCard';
import { Helmet } from 'react-helmet-async';
import './Category.css';

/**
 * @component Category
 * @description Product listing page with filters and sorting.
 *
 * @returns {JSX.Element} Category page layout
 *
 * @example
 *   <Category />
 */
const Category = () => {
  const { category } = useParams();
  const categoryName = category ? category.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'All Products';
  const [activeCategory, setActiveCategory] = useState(category || 'all');
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeColor, setActiveColor] = useState(null);

  const filterCat = (cat) => {
    setActiveCategory(cat);
  };

  const clearAll = () => {
    // Logic to clear filters can be handled here, e.g. state unsets
    setActiveColor(null);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    console.log("Add to cart clicked");
  };

  return (
    <div className="category-page-container">
      <Helmet>
        <title>{categoryName} — Duo Designs</title>
        <meta name="description" content={`Shop the latest ${categoryName} at Duo Designs. Premium quality custom prints.`} />
        <meta property="og:title" content={`${categoryName} — Duo Designs`} />
      </Helmet>
      {/* CATEGORY TABS */}
      <div className="cat-tabs-wrap">
        <div className="cat-tabs">
          <button className={`cat-tab ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => filterCat('all')}>All Products</button>
          <button className={`cat-tab ${activeCategory === 'tshirt' ? 'active' : ''}`} onClick={() => filterCat('tshirt')}>👕 Regular T-Shirts</button>
          <button className={`cat-tab ${activeCategory === 'oversized' ? 'active' : ''}`} onClick={() => filterCat('oversized')}>🧥 Oversized</button>
          <button className={`cat-tab ${activeCategory === 'trackpants' ? 'active' : ''}`} onClick={() => filterCat('trackpants')}>👖 Trackpants</button>
          <button className={`cat-tab ${activeCategory === 'mugs' ? 'active' : ''}`} onClick={() => filterCat('mugs')}>☕ Mugs</button>
          <button className={`cat-tab ${activeCategory === 'keychains' ? 'active' : ''}`} onClick={() => filterCat('keychains')}>🔑 Keychains</button>
        </div>
      </div>

      {/* SHOP HERO */}
      <div className="shop-hero">
        <div className="shop-hero-inner">
          <div>
            <h1>SHOP <span>ALL</span><br/>PRODUCTS</h1>
            <p>Custom print everything — upload your design or pick from ours.</p>
          </div>
          <div className="result-count">24<span>Products Found</span></div>
        </div>
      </div>

      <div className="shop-layout">

        {/* FILTERS */}
        <aside className={`filters ${filtersOpen ? 'open' : ''}`} id="filters-sidebar">
          <div style={{fontFamily: "'Bebas Neue', sans-serif", fontSize: '28px', letterSpacing: '2px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            FILTERS
            <button className="clear-filters" style={{width: 'auto', padding: '6px 14px', fontSize: '11px'}} onClick={clearAll}>Clear All</button>
          </div>

          <div className="filter-section">
            <div className="filter-title">Category <span>−</span></div>
            <div className="filter-options">
              <div className="filter-option"><input type="checkbox" id="f-tshirt"/><label htmlFor="f-tshirt">Regular T-Shirts</label><span className="count">(8)</span></div>
              <div className="filter-option"><input type="checkbox" id="f-oversized"/><label htmlFor="f-oversized">Oversized</label><span className="count">(6)</span></div>
              <div className="filter-option"><input type="checkbox" id="f-trackpants"/><label htmlFor="f-trackpants">Trackpants</label><span className="count">(4)</span></div>
              <div className="filter-option"><input type="checkbox" id="f-mugs"/><label htmlFor="f-mugs">Mugs</label><span className="count">(3)</span></div>
              <div className="filter-option"><input type="checkbox" id="f-keychains"/><label htmlFor="f-keychains">Keychains</label><span className="count">(3)</span></div>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-title">Color <span>−</span></div>
            <div className="color-filter">
              <div className={`color-filter-dot ${activeColor === 'black' ? 'active' : ''}`} style={{background: '#0a0a0a'}} title="Black" onClick={() => setActiveColor(activeColor === 'black' ? null : 'black')}></div>
              <div className={`color-filter-dot ${activeColor === 'white' ? 'active' : ''}`} style={{background: '#f5f5f0', border: '1.5px solid #ccc'}} title="White" onClick={() => setActiveColor(activeColor === 'white' ? null : 'white')}></div>
              <div className={`color-filter-dot ${activeColor === 'grey' ? 'active' : ''}`} style={{background: '#888'}} title="Grey" onClick={() => setActiveColor(activeColor === 'grey' ? null : 'grey')}></div>
              <div className={`color-filter-dot ${activeColor === 'olive' ? 'active' : ''}`} style={{background: '#4a7c59'}} title="Olive" onClick={() => setActiveColor(activeColor === 'olive' ? null : 'olive')}></div>
              <div className={`color-filter-dot ${activeColor === 'navy' ? 'active' : ''}`} style={{background: '#3a5fa0'}} title="Navy" onClick={() => setActiveColor(activeColor === 'navy' ? null : 'navy')}></div>
              <div className={`color-filter-dot ${activeColor === 'red' ? 'active' : ''}`} style={{background: '#e05050'}} title="Red" onClick={() => setActiveColor(activeColor === 'red' ? null : 'red')}></div>
              <div className={`color-filter-dot ${activeColor === 'yellow' ? 'active' : ''}`} style={{background: '#e8ff3b', border: '1.5px solid #ccc'}} title="Yellow" onClick={() => setActiveColor(activeColor === 'yellow' ? null : 'yellow')}></div>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-title">Size <span>−</span></div>
            <div className="filter-options">
              <div className="filter-option"><input type="checkbox"/><label>S</label></div>
              <div className="filter-option"><input type="checkbox"/><label>M</label></div>
              <div className="filter-option"><input type="checkbox"/><label>L</label></div>
              <div className="filter-option"><input type="checkbox"/><label>XL (+₹50)</label></div>
              <div className="filter-option"><input type="checkbox"/><label>XXL (+₹50)</label></div>
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-title">Price Range <span>−</span></div>
            <div className="price-range">
              <input type="number" className="price-input" placeholder="₹ Min" defaultValue="0" />
              <span style={{color: 'var(--gray)', fontWeight: 700}}>–</span>
              <input type="number" className="price-input" placeholder="₹ Max" defaultValue="2000" />
            </div>
          </div>

          <div className="filter-section">
            <div className="filter-title">Availability <span>−</span></div>
            <div className="filter-options">
              <div className="filter-option"><input type="checkbox" defaultChecked /><label>In Stock</label></div>
              <div className="filter-option"><input type="checkbox"/><label>Out of Stock</label></div>
            </div>
          </div>
        </aside>

        {/* PRODUCTS AREA */}
        <div>
          {/* SORT BAR */}
          <div className="results-bar">
            <div>
              <div className="results-text">Showing <strong>24 products</strong></div>
              <div className="active-filters" id="active-filters"></div>
            </div>
            <div className="sort-wrap">
              <span className="sort-label">Sort:</span>
              <select className="sort-select">
                <option value="popular">Most Popular</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
              <div className="view-toggle">
                <button className={`view-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')} title="Grid">⊞</button>
                <button className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')} title="List">☰</button>
              </div>
              <button style={{background: 'var(--black)', color: 'var(--white)', border: 'none', padding: '8px 14px', fontFamily: "'Barlow', sans-serif", fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', cursor: 'pointer', display: 'none'}} id="filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}>⚙ Filters</button>
            </div>
          </div>

          {/* PRODUCT GRID */}
          <div className={`products-grid ${view === 'list' ? 'list-view' : ''}`} id="products-grid">
            {[
              { id: "1", type: "tshirt", category: "Regular T-Shirt", imageIcon: "👕", badge: "HOT", badgeClass: "badge-hot", name: "Classic Custom Tee", colors: [{hex: '#0a0a0a'}, {hex: '#f5f5f0', name: 'White'}, {hex: '#e8ff3b', name: 'Yellow'}, {hex: '#e05050'}], price: 499, oldPrice: 699, discount: "28%", stockWarning: "Only 4 left in Black/M" },
              { id: "2", type: "oversized", category: "Oversized", imageIcon: "🧥", badge: "NEW", badgeClass: "badge-new", name: "Oversized Drop Tee", colors: [{hex: '#0a0a0a'}, {hex: '#888'}, {hex: '#4a7c59'}], price: 699, oldPrice: 999, discount: "30%", stockWarning: "Only 2 left in Grey/L" },
              { id: "3", type: "mugs", category: "Mugs", imageIcon: "☕", name: "Custom Print Mug", colors: [{hex: '#f5f5f0', name: 'White'}, {hex: '#0a0a0a'}], price: 349 },
              { id: "4", type: "keychains", category: "Keychains", imageIcon: "🔑", badge: "SALE", badgeClass: "badge-sale", name: "Keychain — Double Print", colors: [{hex: '#c0a060'}, {hex: '#888'}], price: 199, oldPrice: 299, discount: "33%", stockWarning: "Only 6 left" },
              { id: "5", type: "trackpants", category: "Trackpants", imageIcon: "👖", badge: "NEW", badgeClass: "badge-new", name: "Custom Trackpants", colors: [{hex: '#0a0a0a'}, {hex: '#888'}, {hex: '#3a5fa0'}], price: 899, oldPrice: 1199, discount: "25%" },
              { id: "6", type: "keychains", category: "Keychains", imageIcon: "🗝️", name: "Keychain — Single Print", colors: [{hex: '#c0a060'}, {hex: '#888'}], price: 149, oldPrice: 199 },
              { id: "7", type: "tshirt", category: "Regular T-Shirt", imageIcon: "👕", name: "Polo Custom Tee", colors: [{hex: '#0a0a0a'}, {hex: '#f5f5f0', name: 'White'}, {hex: '#3a5fa0'}], price: 599 },
              { id: "8", type: "oversized", category: "Oversized", imageIcon: "🧥", outOfStock: true, name: "Boxy Crop Tee", colors: [{hex: '#0a0a0a'}, {hex: '#888'}], price: 749 },
              { id: "9", type: "mugs", category: "Mugs", imageIcon: "☕", badge: "NEW", badgeClass: "badge-new", name: "Magic Colour Mug", colors: [{hex: '#0a0a0a'}], price: 449, oldPrice: 599, discount: "25%", stockWarning: "Only 8 left" }
            ].filter(p => activeCategory === 'all' || activeCategory === p.type).map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={(p) => console.log('Add to cart clicked', p)} 
              />
            ))}
          </div>

          {/* PAGINATION */}
          <div className="pagination">
            <button className="page-btn">‹</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
            <button className="page-btn">›</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
