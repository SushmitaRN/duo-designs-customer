/**
 * @file         products.mock.js
 * @description  Mock data for products.
 */

export const mockProducts = [
  { id: "p1", name: "Classic Custom Tee", category: "tshirt", price: 499, oldPrice: 699, discount: "28%", imageIcon: "👕", badge: "HOT", badgeClass: "badge-hot", stock: 15, colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#f5f5f0', name: 'White'}, {hex: '#e8ff3b', name: 'Yellow'}, {hex: '#e05050', name: 'Red'}] },
  { id: "p2", name: "Oversized Drop Tee", category: "oversized", price: 699, oldPrice: 999, discount: "30%", imageIcon: "🧥", badge: "NEW", badgeClass: "badge-new", stock: 2, stockWarning: "Only 2 left in Grey/L", colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#888', name: 'Grey'}, {hex: '#4a7c59', name: 'Olive'}] },
  { id: "p3", name: "Custom Print Mug", category: "mugs", price: 349, imageIcon: "☕", stock: 100, colors: [{hex: '#f5f5f0', name: 'White'}, {hex: '#0a0a0a', name: 'Black'}] },
  { id: "p4", name: "Keychain — Double Print", category: "keychains", price: 199, oldPrice: 299, discount: "33%", imageIcon: "🔑", badge: "SALE", badgeClass: "badge-sale", stock: 6, stockWarning: "Only 6 left", colors: [{hex: '#c0a060', name: 'Gold'}, {hex: '#888', name: 'Silver'}] },
  { id: "p5", name: "Custom Trackpants", category: "trackpants", price: 899, oldPrice: 1199, discount: "25%", imageIcon: "👖", badge: "NEW", badgeClass: "badge-new", stock: 20, colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#888', name: 'Grey'}, {hex: '#3a5fa0', name: 'Navy'}] },
  { id: "p6", name: "Keychain — Single Print", category: "keychains", price: 149, oldPrice: 199, imageIcon: "🗝️", stock: 50, colors: [{hex: '#c0a060', name: 'Gold'}, {hex: '#888', name: 'Silver'}] },
  { id: "p7", name: "Polo Custom Tee", category: "tshirt", price: 599, imageIcon: "👕", stock: 30, colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#f5f5f0', name: 'White'}, {hex: '#3a5fa0', name: 'Navy'}] },
  { id: "p8", name: "Boxy Crop Tee", category: "oversized", price: 749, imageIcon: "🧥", outOfStock: true, stock: 0, colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#888', name: 'Grey'}] },
  { id: "p9", name: "Magic Colour Mug", category: "mugs", price: 449, oldPrice: 599, discount: "25%", imageIcon: "☕", badge: "NEW", badgeClass: "badge-new", stock: 8, stockWarning: "Only 8 left", colors: [{hex: '#0a0a0a', name: 'Black'}] },
  { id: "p10", name: "Premium Hoodie", category: "oversized", price: 1299, oldPrice: 1999, discount: "35%", imageIcon: "🧥", badge: "WINTER", badgeClass: "badge-new", stock: 12, colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#f5f5f0', name: 'White'}] },
  { id: "p11", name: "Basic Gym Vest", category: "tshirt", price: 299, imageIcon: "👕", stock: 40, colors: [{hex: '#0a0a0a', name: 'Black'}, {hex: '#888', name: 'Grey'}] },
  { id: "p12", name: "Acrylic Keychain", category: "keychains", price: 99, imageIcon: "🔑", stock: 200, colors: [{hex: '#f5f5f0', name: 'Clear'}] }
];
