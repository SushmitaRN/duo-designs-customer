/**
 * @file         useAnalytics.js
 * @description  Custom hook for tracking user events and analytics.
 */

import { useCallback } from 'react';

/**
 * @hook useAnalytics
 * @returns {Object} Methods to track various events
 */
export const useAnalytics = () => {
  
  // Internal tracking function (in a real app, this would send to GA/Mixpanel)
  const track = (eventName, data = {}) => {
    // console.log(`[ANALYTICS] ${eventName}`, data);
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({ event: eventName, ...data });
    }
  };

  const trackPageView = useCallback((pageName) => {
    track('page_view', { page_name: pageName, url: window.location.href });
  }, []);

  const trackAddToCart = useCallback((product) => {
    track('add_to_cart', { 
      product_id: product.id, 
      product_name: product.name, 
      price: product.price,
      quantity: product.qty || 1
    });
  }, []);

  const trackCheckoutStarted = useCallback((cartTotal, itemsCount) => {
    track('checkout_started', { total_value: cartTotal, item_count: itemsCount });
  }, []);

  const trackPaymentInitiated = useCallback((amount, method) => {
    track('payment_initiated', { amount, payment_method: method });
  }, []);

  const trackOrderPlaced = useCallback((orderId, total, items) => {
    track('order_placed', { order_id: orderId, total_value: total, items_ordered: items });
  }, []);

  const trackCouponApplied = useCallback((code, status) => {
    track('coupon_applied', { coupon_code: code, status });
  }, []);

  const trackDesignUploaded = useCallback((fileName, size) => {
    track('design_uploaded', { file_name: fileName, file_size: size });
  }, []);

  const trackPincodeChecked = useCallback((pincode, isServiceable) => {
    track('pincode_checked', { pincode, is_serviceable: isServiceable });
  }, []);

  return {
    trackPageView,
    trackAddToCart,
    trackCheckoutStarted,
    trackPaymentInitiated,
    trackOrderPlaced,
    trackCouponApplied,
    trackDesignUploaded,
    trackPincodeChecked
  };
};
