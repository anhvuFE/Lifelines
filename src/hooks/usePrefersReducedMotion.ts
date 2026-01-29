import { useState, useEffect } from 'react';

const QUERY = '(prefers-reduced-motion: no-preference)';

function getInitialState(): boolean {
  if (typeof window === 'undefined') {
    return true;
  }
  return !window.matchMedia(QUERY).matches;
}

/**
 * Hook to detect if the user prefers reduced motion
 * Returns true if the user prefers reduced motion
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialState);

  useEffect(() => {
    const mediaQuery = window.matchMedia(QUERY);

    const listener = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(!event.matches);
    };

    mediaQuery.addEventListener('change', listener);

    return () => {
      mediaQuery.removeEventListener('change', listener);
    };
  }, []);

  return prefersReducedMotion;
}
