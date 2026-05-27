/**
 * Enhanced Cinematic Transition with Scroll Trigger
 * Premium animated section divider with multiple elegant effects
 */
import { useScrollTrigger } from '../../hooks/useScrollTrigger';

export default function CinematicTransitionEnhanced() {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.3,
    rootMargin: '100px',
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-16 md:py-24 pointer-events-none"
    >
      {/* Animated gradient line - appears on scroll */}
      <div
        className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-all duration-1000 ${
          isTriggered ? 'opacity-60' : 'opacity-0'
        }`}
      />

      {/* Top glow orb - blue */}
      <div
        className={`absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl transition-all duration-1500 ${
          isTriggered ? 'opacity-100 animate-pulse' : 'opacity-0'
        }`}
        style={{
          animationDuration: '4s',
          filter: isTriggered ? 'blur(60px)' : 'blur(80px)',
        }}
      />

      {/* Bottom glow orb - purple */}
      <div
        className={`absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl transition-all duration-2000 ${
          isTriggered ? 'opacity-100 animate-pulse' : 'opacity-0'
        }`}
        style={{
          animationDuration: '5s',
          animationDelay: '1s',
          filter: isTriggered ? 'blur(60px)' : 'blur(80px)',
        }}
      />

      {/* Center content container */}
      <div className="relative flex flex-col items-center justify-center z-10 gap-6">
        {/* Floating particles - appear sequentially */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-blue-400/40 rounded-full ${
              isTriggered ? 'animate-float' : ''
            }`}
            style={{
              left: `${25 + i * 25}%`,
              top: `-${20 + i * 10}px`,
              transitionDelay: isTriggered ? `${i * 0.2}s` : '0s',
            }}
          />
        ))}

        {/* Main text indicator */}
        <div
          className={`flex flex-col items-center gap-3 transition-all duration-700 ${
            isTriggered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-gray-500 text-xs uppercase tracking-widest font-semibold opacity-70 hover:opacity-100 transition-opacity duration-500">
            Continue scrolling
          </div>

          {/* Animated chevron with motion */}
          <div
            className={`relative w-6 h-6 text-blue-400/60 transition-all duration-500 ${
              isTriggered ? 'animate-slide-down' : ''
            }`}
          >
            <svg
              className="w-full h-full"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>

        {/* Bottom accent line */}
        <div
          className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent transition-all duration-1000 ${
            isTriggered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Light streaks effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute top-0 left-1/2 w-64 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent transform -translate-x-1/2 transition-opacity duration-1000 ${
            isTriggered ? 'opacity-40' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}
