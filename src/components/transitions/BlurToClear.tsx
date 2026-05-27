/**
 * Blur to Clear Transition
 * Progressive clarity transition as user scrolls - elegant vignette effect
 */
import { useScrollTrigger } from '../../hooks/useScrollTrigger';

interface BlurToClearProps {
  intensity?: 'light' | 'medium' | 'strong';
}

export default function BlurToClear({ intensity = 'medium' }: BlurToClearProps) {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.2,
    rootMargin: '100px',
  });

  const intensityConfig = {
    light: {
      blurAmount: 'blur-sm',
      glowIntensity: 'bg-black/5',
    },
    medium: {
      blurAmount: 'blur-md',
      glowIntensity: 'bg-black/10',
    },
    strong: {
      blurAmount: 'blur-lg',
      glowIntensity: 'bg-black/20',
    },
  };

  const config = intensityConfig[intensity];

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-16 pointer-events-none"
    >
      {/* Top blur layer - fades as user scrolls */}
      <div
        className={`absolute inset-0 transition-all duration-1000 pointer-events-none ${
          isTriggered ? 'blur-none opacity-0' : config.blurAmount + ' opacity-60'
        }`}
      />

      {/* Subtle gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5" />

      {/* Center glow element */}
      <div
        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full transition-all duration-1500 pointer-events-none ${
          isTriggered
            ? 'bg-blue-600/5 blur-3xl opacity-80'
            : 'bg-blue-600/0 blur-2xl opacity-0'
        }`}
      />

      {/* Accent line with clarity enhancement */}
      <div
        className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent transition-all duration-1000 ${
          isTriggered ? 'opacity-60' : 'opacity-20'
        }`}
      />

      {/* Text indicator */}
      <div
        className={`relative flex flex-col items-center justify-center gap-3 transition-all duration-700 ${
          isTriggered
            ? 'opacity-100 translate-y-0 blur-none'
            : 'opacity-40 translate-y-2 blur-sm'
        }`}
      >
        <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold">
          Explore further
        </span>
      </div>
    </div>
  );
}
