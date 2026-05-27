/**
 * Glow Divider Transition
 * Elegant animated gradient line with soft glow and blur effects
 */
import { useScrollTrigger } from '../../hooks/useScrollTrigger';

interface GlowDividerProps {
  variant?: 'default' | 'intense' | 'subtle';
  showLabel?: boolean;
  label?: string;
}

export default function GlowDivider({
  variant = 'default',
  showLabel = false,
  label = 'Next section',
}: GlowDividerProps) {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.2,
    rootMargin: '80px',
  });

  const variantConfig = {
    default: {
      line: 'via-blue-500/50',
      glow: 'bg-blue-600/20',
      glowSize: 'w-80 h-40',
      particle: 'bg-blue-400/50',
    },
    intense: {
      line: 'via-blue-400/70',
      glow: 'bg-blue-500/30',
      glowSize: 'w-96 h-48',
      particle: 'bg-blue-300/60',
    },
    subtle: {
      line: 'via-gray-600/40',
      glow: 'bg-gray-600/15',
      glowSize: 'w-72 h-32',
      particle: 'bg-gray-500/40',
    },
  };

  const config = variantConfig[variant];

  return (
    <div ref={ref} className="relative overflow-hidden py-8 md:py-12 pointer-events-none">
      {/* Animated gradient line */}
      <div
        className={`h-px bg-gradient-to-r from-transparent ${config.line} to-transparent transition-all duration-1000 ${
          isTriggered ? 'opacity-70' : 'opacity-30'
        }`}
      />

      {/* Glow effect behind line */}
      <div
        className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${config.glowSize} ${config.glow} rounded-full blur-3xl transition-all duration-1500 ${
          isTriggered ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
      />

      {/* Floating particles around divider */}
      {isTriggered && (
        <>
          <div
            className={`absolute top-0 left-1/3 w-0.5 h-0.5 rounded-full ${config.particle} animate-float opacity-60`}
            style={{ animationDelay: '0s' }}
          />
          <div
            className={`absolute top-1 right-1/4 w-1 h-1 rounded-full ${config.particle} animate-float opacity-40`}
            style={{ animationDelay: '0.5s' }}
          />
          <div
            className={`absolute -top-2 left-1/2 w-0.5 h-0.5 rounded-full ${config.particle} animate-float opacity-50`}
            style={{ animationDelay: '1s' }}
          />
        </>
      )}

      {/* Optional label */}
      {showLabel && (
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ${
            isTriggered
              ? 'opacity-70 translate-y-0'
              : 'opacity-0 translate-y-2'
          }`}
        >
          <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold whitespace-nowrap">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
