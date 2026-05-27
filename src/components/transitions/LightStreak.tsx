/**
 * Soft Light Streak Transition
 * Elegant animated light rays suggesting movement and direction
 */
import { useScrollTrigger } from '../../hooks/useScrollTrigger';

interface LightStreakProps {
  count?: number;
}

export default function LightStreak({
  count = 3,
}: LightStreakProps) {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.25,
    rootMargin: '100px',
  });

  return (
    <div ref={ref} className="relative overflow-hidden py-12 pointer-events-none">
      {/* Background line */}
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-gray-700/20 to-transparent" />

      {/* Light streaks */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-1000 ${
              isTriggered ? 'opacity-40' : 'opacity-0'
            }`}
            style={{
              top: `${20 + i * 30}%`,
              left: '-100%',
              width: '100%',
              height: '1px',
              background: isTriggered
                ? `linear-gradient(to right, transparent, rgba(59, 130, 246, ${0.3 - i * 0.08}), transparent)`
                : 'transparent',
              animation: isTriggered
                ? `streakSlide ${2.5 + i * 0.5}s ease-in-out infinite`
                : 'none',
            }}
          />
        ))}
      </div>

      {/* Center glow */}
      <div
        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-40 rounded-full transition-all duration-1500 ${
          isTriggered
            ? 'bg-blue-600/10 blur-3xl opacity-60'
            : 'bg-blue-600/0 blur-2xl opacity-0'
        }`}
      />

      {/* Center label */}
      <div
        className={`relative flex items-center justify-center transition-all duration-700 ${
          isTriggered ? 'opacity-80' : 'opacity-30'
        }`}
      >
        <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold">
          Keep scrolling
        </span>
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes streakSlide {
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
      `}</style>
    </div>
  );
}
