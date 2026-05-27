/**
 * Section Overlap Transition
 * Creates subtle layered effect suggesting next section emerging
 */
import { useScrollTrigger } from '../../hooks/useScrollTrigger';

interface SectionOverlapProps {
  nextSectionColor?: 'blue' | 'purple' | 'dark';
}

export default function SectionOverlap({
  nextSectionColor = 'blue',
}: SectionOverlapProps) {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.3,
    rootMargin: '120px',
  });

  const colorConfig = {
    blue: {
      gradient: 'from-blue-600/20 to-blue-600/0',
      glow: 'bg-blue-600/15',
      secondaryGlow: 'bg-blue-600/10',
    },
    purple: {
      gradient: 'from-purple-600/15 to-purple-600/0',
      glow: 'bg-purple-600/15',
      secondaryGlow: 'bg-purple-600/5',
    },
    dark: {
      gradient: 'from-gray-700/20 to-gray-700/0',
      glow: 'bg-blue-600/15',
      secondaryGlow: 'bg-gray-700/10',
    },
  };

  const config = colorConfig[nextSectionColor];

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-16 pointer-events-none"
    >
      {/* Top divider line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-700/40 to-transparent" />

      {/* Emerging section overlay - slides up as user scrolls */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${config.gradient} transition-all duration-1000 ${
          isTriggered ? 'opacity-60 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      />

      {/* Soft glowing elements */}
      <div
        className={`absolute top-1/2 left-1/3 w-96 h-96 rounded-full blur-3xl transition-all duration-1500 ${
          isTriggered
            ? `${config.glow} opacity-80`
            : `${config.glow} opacity-0`
        }`}
      />

      <div
        className={`absolute top-1/2 right-1/3 w-72 h-72 rounded-full blur-3xl transition-all duration-1500 ${
          isTriggered
            ? `${config.secondaryGlow} opacity-60`
            : `${config.secondaryGlow} opacity-0`
        }`}
      />

      {/* Center accent line revealing */}
      <div className="relative flex flex-col items-center justify-center gap-4 z-10">
        <div
          className={`w-32 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent transition-all duration-1000 ${
            isTriggered ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
          }`}
        />

        {/* Subtle text */}
        <div
          className={`transition-all duration-700 ${
            isTriggered ? 'opacity-70' : 'opacity-30'
          }`}
        >
          <span className="text-gray-600 text-xs uppercase tracking-widest font-semibold">
            New section
          </span>
        </div>
      </div>

      {/* Bottom divider line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-700/40 to-transparent" />
    </div>
  );
}
