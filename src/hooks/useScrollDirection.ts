import { useEffect, useRef, useState } from 'react';

interface ScrollDirectionState {
  direction: 'up' | 'down' | 'idle';
  velocity: number;
  isScrolling: boolean;
}

/**
 * useScrollDirection Hook
 * Detects scroll direction and velocity
 * Perfect for directional particle animations
 */
export function useScrollDirection() {
  const [scrollState, setScrollState] = useState<ScrollDirectionState>({
    direction: 'idle',
    velocity: 0,
    isScrolling: false,
  });

  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastTimestamp = useRef(Date.now());

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTimestamp = Date.now();
      const timeDelta = currentTimestamp - lastTimestamp.current;

      const scrollDelta = currentScrollY - lastScrollY.current;
      const direction = scrollDelta > 0 ? 'down' : scrollDelta < 0 ? 'up' : 'idle';

      // Calculate velocity (pixels per millisecond)
      const velocity = timeDelta > 0 ? Math.abs(scrollDelta / timeDelta) : 0;

      setScrollState({
        direction: direction as 'up' | 'down' | 'idle',
        velocity: Math.min(velocity, 2), // Cap velocity at 2
        isScrolling: true,
      });

      lastScrollY.current = currentScrollY;
      lastTimestamp.current = currentTimestamp;

      // Clear existing timeout
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      // Set idle state after scrolling stops
      scrollTimeout.current = setTimeout(() => {
        setScrollState((prev) => ({
          ...prev,
          direction: 'idle',
          isScrolling: false,
        }));
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  return scrollState;
}

/**
 * useParticleMotion Hook
 * Calculates particle movement based on scroll direction
 */
export function useParticleMotion(
  scrollDirection: 'up' | 'down' | 'idle',
  velocity: number = 1,
  intensity: number = 0.5
) {
  const offset = useRef(0);

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      if (scrollDirection === 'down') {
        offset.current += velocity * intensity * 0.5;
      } else if (scrollDirection === 'up') {
        offset.current -= velocity * intensity * 0.5;
      } else {
        // Gradually return to 0 when idle
        offset.current *= 0.95;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [scrollDirection, velocity, intensity]);

  return offset.current;
}
