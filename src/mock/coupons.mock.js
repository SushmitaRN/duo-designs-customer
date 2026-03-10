/**
 * @file         coupons.mock.js
 * @description  Mock data for discount coupons.
 */

export const mockCoupons = [
  { code: "FIRST10", discountPercent: 10, maxDiscount: 200, minOrder: 0, desc: "10% off your first order up to ₹200.", active: true },
  { code: "DUO50", discountAmount: 50, minOrder: 500, desc: "Flat ₹50 off on orders above ₹500.", active: true },
  { code: "SUMMER25", discountPercent: 25, maxDiscount: 500, minOrder: 1500, desc: "Summer Sale: 25% off on bulk orders.", active: false, expired: true }
];
