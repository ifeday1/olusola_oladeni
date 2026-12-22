import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Scroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Start each new page at the top
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
