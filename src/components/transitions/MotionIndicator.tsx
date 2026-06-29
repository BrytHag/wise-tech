/**
 * Motion Indicator Transition
 * Subtle directional animation guiding users
 */

import { useScrollTrigger } from '../../hooks/useScrollTrigger';

interface MotionIndicatorProps {
  animated?: boolean;
  direction?: 'down' | 'up' | 'left' | 'right';
}

export default function MotionIndicator({
  animated = true,
  direction = 'down',
}: MotionIndicatorProps) {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.2,
    rootMargin: '80px',
  });

  const arrowPath = {
    down: 'M19 14l-7 7m0 0l-7-7m7 7V3',
    up: 'M5 10l7-7m0 0l7 7m-7-7v18',
    left: 'M10 5l-7 7m0 0l7 7m-7-7h18',
    right: 'M14 5l7 7m0 0l-7 7m7-7H3',
  };

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-10 pointer-events-none flex items-center justify-center"
    >
      {/* Background accent line */}
      <div
        className={`absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-blue-600/30 to-transparent transition-all duration-1000 ${
          isTriggered ? 'opacity-100' : 'opacity-30'
        }`}
      />

      {/* Glow */}
      <div
        className={`absolute left-1/4 top-1/2 w-48 h-48 bg-blue-600/15 rounded-full blur-3xl transition-opacity duration-1000 ${
          isTriggered ? 'opacity-60' : 'opacity-0'
        }`}
      />

      <div
        className={`absolute right-1/4 top-1/2 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl transition-opacity duration-1000 ${
          isTriggered ? 'opacity-60' : 'opacity-0'
        }`}
      />

      {/* Motion Indicator */}
      <div
        className={`relative z-10 flex flex-col items-center gap-2 transition-all duration-700 ${
          isTriggered ? 'opacity-100' : 'opacity-30'
        }`}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`transition-all duration-500 ${
              animated && isTriggered ? 'animate-slide-down' : ''
            }`}
            style={{
              animationDelay: `${i * 0.2}s`,
            }}
          >
            <svg
              className="w-4 h-4 text-blue-400/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={arrowPath[direction]}
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Label */}
      <div
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 transition-all duration-700 ${
          isTriggered
            ? 'opacity-70 translate-y-0'
            : 'opacity-0 translate-y-2'
        }`}
      >
        <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold whitespace-nowrap">
          Scroll to discover
        </span>
      </div>
    </div>
  );
}