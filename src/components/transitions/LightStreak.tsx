/**
 * Soft Light Streak Transition
 * Elegant animated light rays suggesting movement and direction
 */

import { useScrollTrigger } from '../../hooks/useScrollTrigger';

interface LightStreakProps {
  count?: number;
  direction?: 'horizontal' | 'vertical';
}

export default function LightStreak({
  count = 3,
  direction = 'horizontal',
}: LightStreakProps) {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.25,
    rootMargin: '100px',
  });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-12 pointer-events-none"
    >
      {/* Background guide line */}
      {direction === 'horizontal' ? (
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-gray-700/20 to-transparent" />
      ) : (
        <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-gray-700/20 to-transparent" />
      )}

      {/* Light streaks */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-1000 ${
              isTriggered ? 'opacity-40' : 'opacity-0'
            }`}
            style={
              direction === 'horizontal'
                ? {
                    top: `${20 + i * 30}%`,
                    left: '-100%',
                    width: '100%',
                    height: '1px',
                    background: isTriggered
                      ? `linear-gradient(to right, transparent, rgba(59,130,246,${
                          0.3 - i * 0.08
                        }), transparent)`
                      : 'transparent',
                    animation: isTriggered
                      ? `streakSlideHorizontal ${
                          2.5 + i * 0.5
                        }s ease-in-out infinite`
                      : 'none',
                  }
                : {
                    left: `${20 + i * 30}%`,
                    top: '-100%',
                    width: '1px',
                    height: '100%',
                    background: isTriggered
                      ? `linear-gradient(to bottom, transparent, rgba(59,130,246,${
                          0.3 - i * 0.08
                        }), transparent)`
                      : 'transparent',
                    animation: isTriggered
                      ? `streakSlideVertical ${
                          2.5 + i * 0.5
                        }s ease-in-out infinite`
                      : 'none',
                  }
            }
          />
        ))}
      </div>

      {/* Glow */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-40 rounded-full transition-all duration-1500 ${
          isTriggered
            ? 'bg-blue-600/10 blur-3xl opacity-60'
            : 'bg-blue-600/0 blur-2xl opacity-0'
        }`}
      />

      {/* Label */}
      <div
        className={`relative flex items-center justify-center transition-all duration-700 ${
          isTriggered ? 'opacity-80' : 'opacity-30'
        }`}
      >
        <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold">
          Keep scrolling
        </span>
      </div>

      <style>{`
        @keyframes streakSlideHorizontal {
          0% {
            left: -100%;
            opacity: 0;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            left: 100%;
            opacity: 0;
          }
        }

        @keyframes streakSlideVertical {
          0% {
            top: -100%;
            opacity: 0;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}