/**
 * @file         breakpoints.js
 * @description  Responsive breakpoint constants.
 *
 * @module       styles/breakpoints
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 */

export const BREAKPOINTS = {
  xs: '320px',   // small phones
  sm: '480px',   // phones
  md: '768px',   // tablets
  lg: '1024px',  // laptops
  xl: '1280px',  // desktops
  xxl: '1400px'  // wide screens
};

export const DEVICES = {
  xs: `(min-width: ${BREAKPOINTS.xs})`,
  sm: `(min-width: ${BREAKPOINTS.sm})`,
  md: `(min-width: ${BREAKPOINTS.md})`,
  lg: `(min-width: ${BREAKPOINTS.lg})`,
  xl: `(min-width: ${BREAKPOINTS.xl})`,
  xxl: `(min-width: ${BREAKPOINTS.xxl})`,
};
