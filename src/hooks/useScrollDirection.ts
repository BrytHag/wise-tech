import { useEffect, useRef, useState } from 'react';

interface ScrollDirectionState {
  direction: 'up' | 'down' | 'idle';
  velocity: number;
  isScrolling: boolean;
}

/**
 * useScrollDirection Hook
 * Detects scroll direction and velocity
 */
export function useScrollDirection() {
  const [scrollState, setScrollState] = useState<ScrollDirectionState>({
    direction: 'idle',
    velocity: 0,
    isScrolling: false,
  });

  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTimestamp = useRef(Date.now());

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTimestamp = Date.now();
      const timeDelta = currentTimestamp - lastTimestamp.current;

      const scrollDelta = currentScrollY - lastScrollY.current;
      const direction =
        scrollDelta > 0 ? 'down' : scrollDelta < 0 ? 'up' : 'idle';

      const velocity = timeDelta > 0 ? Math.abs(scrollDelta / timeDelta) : 0;

      setScrollState({
        direction,
        velocity: Math.min(velocity, 2),
        isScrolling: true,
      });

      lastScrollY.current = currentScrollY;
      lastTimestamp.current = currentTimestamp;

      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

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
 */
export function useParticleMotion(
  scrollDirection: 'up' | 'down' | 'idle',
  velocity: number = 1,
  intensity: number = 0.5
) {
  const offset = useRef(0);

  useEffect(() => {
    let animationFrameId = 0;

    const animate = () => {
      if (scrollDirection === 'down') {
        offset.current += velocity * intensity * 0.5;
      } else if (scrollDirection === 'up') {
        offset.current -= velocity * intensity * 0.5;
      } else {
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