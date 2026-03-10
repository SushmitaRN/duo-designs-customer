/**
 * @file         routes.js
 * @description  Constant definitions for all application route paths.
 *               Always use these constants — never hardcode paths.
 *
 * @module       constants/routes
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-09
 */

/**
 * @constant ROUTES
 * @description All application route paths.
 *
 * PUBLIC ROUTES (accessible without login)
 * @property {string} HOME              - /
 * @property {string} SHOP              - /shop
 * @property {string} CATEGORY          - /shop/:category
 * @property {string} PRODUCT           - /product/:id
 * @property {string} CART              - /cart
 * @property {string} CHECKOUT          - /checkout
 * @property {string} LOGIN             - /login
 * @property {string} TRACK_ORDER       - /track
 * @property {string} OFFERS            - /offers
 * @property {string} HELP              - /help
 * @property {string} ORDER_SUCCESS     - /order-success/:id
 * @property {string} NOT_FOUND         - *
 *
 * PROTECTED ROUTES (login required)
 * @property {object} ACCOUNT           - Object containing account-related routes.
 * @property {string} ACCOUNT.ROOT      - /account
 * @property {string} ACCOUNT.ORDERS    - /account/orders
 * @property {string} ACCOUNT.PROFILE   - /account/profile
 * @property {string} ACCOUNT.ADDRESSES - /account/addresses
 */
const ROUTES = {
  // Public Routes
  HOME: '/',
  SHOP: '/shop',
  CATEGORY: '/shop/:category',
  PRODUCT: '/product/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  LOGIN: '/login',
  TRACK_ORDER: '/track',
  OFFERS: '/offers',
  HELP: '/help',
  ORDER_SUCCESS: '/order-success/:id',
  NOT_FOUND: '*',

  // Protected Routes
  ACCOUNT: {
    ROOT: '/account',
    ORDERS: '/account/orders',
    PROFILE: '/account/profile',
    ADDRESSES: '/account/addresses',
  }
};

export default ROUTES;
