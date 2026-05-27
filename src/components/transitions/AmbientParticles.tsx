/**
 * Ambient Particles with Scroll Direction
 * Subtle floating particles that respond to scroll direction
 * Creates elegant ambient motion guidance
 */
import { useScrollDirection } from '../../hooks/useScrollDirection';

interface AmbientParticlesProps {
  count?: number;
  intensity?: 'light' | 'medium' | 'strong';
  color?: 'blue' | 'purple' | 'neutral';
  className?: string;
}

export default function AmbientParticles({
  count = 15,
  intensity = 'medium',
  color = 'blue',
  className = '',
}: AmbientParticlesProps) {
  const { direction, velocity } = useScrollDirection();

  const colorConfig = {
    blue: {
      particle: 'bg-blue-400',
      glow: 'shadow-blue-400/30',
    },
    purple: {
      particle: 'bg-purple-400',
      glow: 'shadow-purple-400/30',
    },
    neutral: {
      particle: 'bg-gray-500',
      glow: 'shadow-gray-400/20',
    },
  };

  const intensityConfig = {
    light: { opacity: 0.25, size: 1.5, blur: 'blur-sm' },
    medium: { opacity: 0.35, size: 2, blur: 'blur-md' },
    strong: { opacity: 0.45, size: 2.5, blur: 'blur-lg' },
  };

  const config = colorConfig[color];
  const intensity_val = intensityConfig[intensity];

  // Calculate motion offset based on scroll direction
  const motionIntensity = direction === 'idle' ? 0 : velocity * 0.3;
  const yOffset = direction === 'down' ? motionIntensity * 8 : direction === 'up' ? -motionIntensity * 8 : 0;

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {/* Particles container */}
      <div
        className="absolute inset-0 transition-transform duration-200 ease-out"
        style={{
          transform: `translateY(${yOffset}px)`,
        }}
      >
        {Array.from({ length: count }).map((_, i) => {
          // Pseudo-random positioning (deterministic based on index)
          const xPos = (i * 37) % 100; // Spread across width
          const yPos = (i * 61) % 100; // Spread across height
          const delayMultiplier = (i * 13) % 100;
          const sizeVariation = 0.6 + (i % 5) * 0.1;
          const opacityVariation = intensity_val.opacity * (0.5 + (i % 5) * 0.2);

          return (
            <div
              key={i}
              className={`absolute ${config.particle} rounded-full ${intensity_val.blur} transition-opacity duration-1000`}
              style={{
                left: `${xPos}%`,
                top: `${yPos}%`,
                width: `${intensity_val.size * sizeVariation}px`,
                height: `${intensity_val.size * sizeVariation}px`,
                opacity: opacityVariation,
                boxShadow:
                  direction !== 'idle'
                    ? `0 0 ${4 * sizeVariation}px ${color === 'blue' ? 'rgba(96, 165, 250, 0.4)' : color === 'purple' ? 'rgba(168, 85, 247, 0.4)' : 'rgba(107, 114, 128, 0.3)'}`
                    : 'none',
                transform: `translate(${Math.sin(i) * 2}px, ${Math.cos(i) * 2}px)`,
                animation: `float ${3 + (delayMultiplier / 100) * 2}s ease-in-out infinite`,
                animationDelay: `${(delayMultiplier / 100) * 1}s`,
              }}
            />
          );
        })}
      </div>

      {/* Style for float animation */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-8px) translateX(2px);
          }
          50% {
            transform: translateY(-4px) translateX(-2px);
          }
          75% {
            transform: translateY(-6px) translateX(1px);
          }
        }
      `}</style>
    </div>
  );
}
