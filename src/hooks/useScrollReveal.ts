import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal Hook
 * Triggers animations when an element enters the viewport
 * Uses Intersection Observer for optimal performance
 */
export function useScrollReveal(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Optional: Stop observing after first reveal for performance
        // observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.1,
      ...options,
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return { ref, isVisible };
}

/**
 * useParallaxScroll Hook
 * Creates subtle parallax effect on elements
 */
export function useParallaxScroll(intensity: number = 0.5) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const elementTop = ref.current.getBoundingClientRect().top;
        const scrollProgress = window.innerHeight - elementTop;
        setOffset(scrollProgress * intensity * 0.1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [intensity]);

  return { ref, offset };
}

/**
 * useSectionReveal Hook
 * Combines scroll reveal with additional state management
 */
export function useSectionReveal() {
  const { ref, isVisible } = useScrollReveal();

  return {
    ref,
    isVisible,
    className: isVisible ? 'opacity-100' : 'opacity-0',
  };
}
