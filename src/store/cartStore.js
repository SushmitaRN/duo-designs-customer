/**
 * @file         cartStore.js
 * @description  Zustand store for managing the shopping cart state.
 *               Handles item additions, removals, quantity updates,
 *               coupon application, shipping charges, and GST calculation.
 *               Persists cart data to localStorage.
 *
 * @module       store/cartStore
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 *
 * @dependencies
 *   - zustand
 *   - zustand/middleware
 *   - utils/gst
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateGST } from '../utils/gst';

/**
 * @store cartStore
 * @description Global cart state using Zustand.
 *              Persisted to localStorage automatically.
 *
 * @state {Array}   items           - Cart items array
 * @state {Object}  appliedCoupon   - Active coupon { code, discountAmount } or null
 * @state {number}  shippingCharge  - Shipping cost derived from pincode
 * @state {string}  deliveryState   - Customer state used for GST calculation
 *
 * @computed {number} totalItems    - Total quantity of all items in cart
 * @computed {number} totalAmount   - Sum of (item price * quantity) for all items
 * @computed {Object} gstDetails    - Result of calculateGST(totalAmount - discount, deliveryState)
 * @computed {number} finalTotal    - TotalAmount - discount + shipping + totalGST
 *
 * @action addItem(item)            - Adds new item or increments qty if identical item exists
 * @action removeItem(id)           - Removes item from cart by exact id/hash
 * @action updateQuantity(id, qty)  - Updates quantity for a specific item
 * @action applyCoupon(coupon)      - Sets appliedCoupon
 * @action removeCoupon()           - Clears appliedCoupon
 * @action setDeliveryState(state)  - Sets customer delivery state for GST
 * @action setShippingCharge(charge)- Sets shipping charge based on pincode API
 * @action clearCart()              - Resets cart to initial state
 */
const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,
      shippingCharge: 0,
      customerState: null, // used for IGST vs CGST/SGST

      setCustomerState: (stateName) => {
        set({ customerState: stateName });
      },

      addItem: (item) => set((state) => {
        const existingItem = state.items.find(i => 
          i.productId === item.productId && 
          i.variantId === item.variantId &&
          i.designUrl === item.designUrl
        );

        if (existingItem) {
          return {
            items: state.items.map(i => 
              i.productId === item.productId && i.variantId === item.variantId 
                ? { ...i, qty: i.qty + (item.qty || 1) } 
                : i
            )
          };
        }

        return { items: [...state.items, { ...item, qty: item.qty || 1 }] };
      }),

      removeItem: (productId, variantId) => set((state) => ({
        items: state.items.filter(i => !(i.productId === productId && i.variantId === variantId))
      })),

      updateQty: (productId, variantId, qty) => set((state) => ({
        items: state.items.map(i => 
          (i.productId === productId && i.variantId === variantId) ? { ...i, qty } : i
        )
      })),

      clearCart: () => set({ items: [], appliedCoupon: null, shippingCharge: 0 }),

      applyCoupon: (coupon) => set({ appliedCoupon: coupon }),
      removeCoupon: () => set({ appliedCoupon: null }),
      
      setShippingCharge: (amount) => set({ shippingCharge: amount }),

      // Computed Selectors
      getTotals: () => {
        const state = get();
        
        const totalItems = state.items.reduce((sum, item) => sum + item.qty, 0);
        const subtotal = state.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
        
        const discount = state.appliedCoupon ? state.appliedCoupon.discountAmount : 0;
        
        const gst = calculateGST(subtotal, state.shippingCharge, discount, state.customerState);
        
        const finalTotal = subtotal + state.shippingCharge + gst.totalGST - discount;

        return {
          totalItems,
          subtotal,
          discount,
          shippingCharge: state.shippingCharge,
          gst,
          finalTotal
        };
      }
    }),
    {
      name: 'cart-storage', // persists cart across refreshes
    }
  )
);

export default useCartStore;
