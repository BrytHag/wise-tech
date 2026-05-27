import { useEffect, useRef, useState } from 'react';

interface ScrollTriggerOptions {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
  onEnter?: () => void;
  onExit?: () => void;
}

/**
 * useScrollTrigger Hook
 * Lightweight scroll-triggered animations using Intersection Observer
 * Perfect for triggering section transitions as users approach
 */
export function useScrollTrigger(options?: ScrollTriggerOptions) {
  const ref = useRef<HTMLDivElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const hasTriggered = useRef(false);

  const {
    threshold = 0.15,
    rootMargin = '50px',
    triggerOnce = false,
    onEnter,
    onExit,
  } = options || {};

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldTrigger = entry.isIntersecting;

        if (shouldTrigger) {
          if (!hasTriggered.current || !triggerOnce) {
            setIsTriggered(true);
            setIsVisible(true);
            onEnter?.();
            if (triggerOnce) {
              hasTriggered.current = true;
            }
          }
        } else {
          setIsVisible(false);
          if (!triggerOnce) {
            setIsTriggered(false);
          }
          onExit?.();
        }
      },
      {
        threshold: Array.isArray(threshold) ? threshold : [threshold],
        rootMargin,
      }
    );

    observer.observe(ref.current);

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, rootMargin, triggerOnce, onEnter, onExit]);

  return { ref, isTriggered, isVisible };
}

/**
 * useScrollProgress Hook
 * Calculates scroll progress within viewport
 * Useful for progressive animations
 */
export function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const elementTop = rect.top;
      const elementBottom = rect.bottom;
      const viewportHeight = window.innerHeight;

      // Calculate progress: 0 when element is below viewport, 1 when above
      let scrollProgress = 0;
      if (elementTop < viewportHeight && elementBottom > 0) {
        scrollProgress = 1 - (elementTop / viewportHeight);
        scrollProgress = Math.max(0, Math.min(1, scrollProgress));
      }

      setProgress(scrollProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { ref, progress };
}
