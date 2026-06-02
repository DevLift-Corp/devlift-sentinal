import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook that triggers animation classes when element enters viewport.
 * @param {Object} options - IntersectionObserver options
 * @param {number} options.threshold - Visibility threshold (0-1)
 * @param {string} options.rootMargin - Root margin string
 * @returns {[React.RefObject, boolean]} - ref to attach to element, and visibility state
 */
export function useScrollAnimation({ threshold = 0.15, rootMargin = '0px 0px -50px 0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element); // Only animate once
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}

/**
 * Hook that returns multiple refs and visibility states for staggered animations.
 * @param {number} count - Number of elements to observe
 * @param {Object} options - IntersectionObserver options
 * @returns {Array<[React.RefObject, boolean]>}
 */
export function useStaggeredAnimation(count, options = {}) {
  const results = [];
  for (let i = 0; i < count; i++) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    results.push(useScrollAnimation(options));
  }
  return results;
}
