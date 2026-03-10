/**
 * @file         Footer.jsx
 * @description  Shared application footer component containing links to
 *               policies, help, shop categories, and social media.
 *
 * @module       components/layout/Footer
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - react-router-dom (Link)
 *   - constants/routes
 */

import React from 'react';
import { Link } from 'react-router-dom';
import ROUTES from '../../constants/routes';

/**
 * @component Footer
 * @description Main application footer.
 *
 * @returns {JSX.Element} Global footer layout
 *
 * @example
 *   <Footer />
 */
const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-heading text-2xl mb-4 text-accent">Duo Designs</h3>
          <p className="text-sm text-gray-400">
            Premium custom printed apparel and accessories. Bring your designs to life with our high-quality printing services.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to={ROUTES.HOME} className="hover:text-accent transition-colors">Home</Link></li>
            <li><Link to={ROUTES.SHOP} className="hover:text-accent transition-colors">Shop</Link></li>
            <li><Link to={ROUTES.OFFERS} className="hover:text-accent transition-colors">Offers & Coupons</Link></li>
            <li><Link to={ROUTES.TRACK_ORDER} className="hover:text-accent transition-colors">Track Order</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">Customer Service</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to={ROUTES.HELP} className="hover:text-accent transition-colors">Help & FAQs</Link></li>
            <li><Link to={ROUTES.HELP} className="hover:text-accent transition-colors">Shipping Policy</Link></li>
            <li><Link to={ROUTES.HELP} className="hover:text-accent transition-colors">Return Policy</Link></li>
            <li><Link to={ROUTES.HELP} className="hover:text-accent transition-colors">Contact Us</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">Connect With Us</h4>
          <p className="text-sm text-gray-400 mb-4">
            Follow us on social media for updates and exclusive offers.
          </p>
          <div className="flex space-x-4">
            {/* Social Icons Placeholders */}
            <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
              IN
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
              FB
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
              TW
            </a>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Duo Designs. All rights reserved. Registered in Karnataka, India.
      </div>
    </footer>
  );
};

export default Footer;
