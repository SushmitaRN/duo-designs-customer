/**
 * @file         ScrollToTop.jsx
 * @description  Invisible component to auto-scroll viewport on route changes.
 */

import { useScrollToTop } from '../../hooks/useScrollToTop';

const ScrollToTop = () => {
  useScrollToTop();
  return null;
};

export default ScrollToTop;
