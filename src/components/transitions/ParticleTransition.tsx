/**
 * Particle Transition
 * Subtle floating particles that guide the eye downward
 */
import { useScrollTrigger } from '../../hooks/useScrollTrigger';

interface ParticleTransitionProps {
  density?: 'sparse' | 'normal' | 'dense';
  color?: 'blue' | 'purple' | 'neutral';
}

export default function ParticleTransition({
  density = 'normal',
  color = 'blue',
}: ParticleTransitionProps) {
  const { ref, isTriggered } = useScrollTrigger({
    threshold: 0.25,
    rootMargin: '60px',
  });

  const particleCount = {
    sparse: 8,
    normal: 12,
    dense: 18,
  }[density];

  const colorConfig = {
    blue: {
      particle: 'bg-blue-400/50',
      glow: 'shadow-blue-400/30',
    },
    purple: {
      particle: 'bg-purple-400/50',
      glow: 'shadow-purple-400/30',
    },
    neutral: {
      particle: 'bg-gray-500/40',
      glow: 'shadow-gray-500/20',
    },
  };

  const config = colorConfig[color];

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-12 pointer-events-none"
    >
      {/* Top dividing line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-700/30 to-transparent" />

      {/* Particle container */}
      <div className="absolute inset-0">
        {Array.from({ length: particleCount }).map((_, i) => {
          const xPos = Math.random() * 100;
          const duration = 3 + Math.random() * 2;
          const delay = Math.random() * 1.5;

          return (
            <div
              key={i}
              className={`absolute ${config.particle} rounded-full transition-opacity duration-1000 ${
                isTriggered ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                left: `${xPos}%`,
                top: `${-20 - Math.random() * 20}px`,
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                animation: isTriggered
                  ? `fall ${duration}s linear ${delay}s infinite`
                  : 'none',
              }}
            />
          );
        })}
      </div>

      {/* Bottom dividing line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-700/30 to-transparent" />

      {/* CSS for falling animation */}
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(180px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
