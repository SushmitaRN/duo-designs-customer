/**
 * @file         gst.js
 * @description  Utility functions for calculating Indian GST (Goods and Service Tax)
 *               dynamically based on whether the sale is intrastate or interstate.
 *
 * @module       utils/gst
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 */

/**
 * @function calculateGST
 * @description Calculates GST based on customer delivery state.
 *              Applies CGST+SGST for Karnataka (intrastate)
 *              and IGST for all other states (interstate).
 *
 * @param {number} amount          - Taxable amount in ₹
 * @param {string} customerState   - Customer's delivery state
 * @param {string} [sellerState]   - Seller state (default: 'Karnataka')
 *
 * @returns {Object} GST breakdown
 * @returns {number} returns.cgst       - CGST amount (intrastate only)
 * @returns {number} returns.sgst       - SGST amount (intrastate only)
 * @returns {number} returns.igst       - IGST amount (interstate only)
 * @returns {number} returns.total      - Total GST amount
 * @returns {string} returns.type       - "intrastate" or "interstate"
 *
 * @example
 *   calculateGST(1000, "Karnataka")
 *   // returns { cgst: 90, sgst: 90, igst: 0, total: 180, type: "intrastate" }
 *
 *   calculateGST(1000, "Tamil Nadu")
 *   // returns { cgst: 0, sgst: 0, igst: 180, total: 180, type: "interstate" }
 */
export const calculateGST = (amount, customerState, sellerState = 'Karnataka') => {
  const taxableAmount = amount; // Renamed from subtotal + shipping - discount to just amount
  if (taxableAmount <= 0) {
    return { cgst: 0, sgst: 0, igst: 0, total: 0, type: "unknown" }; // Changed totalGST to total, added type
  }

  const isIntrastate = customerState?.toLowerCase() === sellerState?.toLowerCase(); // Logic based on sellerState
  
  if (isKarnataka) {
    const cgst = taxableAmount * 0.09;
    const sgst = taxableAmount * 0.09;
    return {
      cgst,
      sgst,
      igst: 0,
      totalGST: cgst + sgst
    };
  } else {
    const igst = taxableAmount * 0.18;
    return {
      cgst: 0,
      sgst: 0,
      igst,
      totalGST: igst
    };
  }
};
