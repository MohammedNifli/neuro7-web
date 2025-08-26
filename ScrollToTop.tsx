import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * This component handles scroll restoration behavior for the application.
 * - On a new page navigation (pathname changes), it scrolls the window to the top.
 * - It specifically ignores navigations with a hash link, allowing the browser
 *   to handle scrolling to the designated anchor.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Only scroll to top if the navigation is to a new page without a hash.
    if (hash === '') {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;