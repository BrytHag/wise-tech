/**
 * Ambient Background with Elegant Blue Falling Particles
 * Subtle cinematic digital atmosphere
 * Consistent blue particle aesthetic across all pages
 */

interface AmbientBackgroundProps {
  intensity?: 'subtle' | 'moderate';
  className?: string;
}

export default function AmbientBackground({
  intensity = 'subtle',
  className = '',
}: AmbientBackgroundProps) {
  const particleConfig = {
    subtle: { count: 25, opacity: 0.35, duration: 12 },
    moderate: { count: 40, opacity: 0.45, duration: 10 },
  };

  const config = particleConfig[intensity];

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${className}`}>
      <style>{`
        @keyframes falling-particle {
          0% {
            transform: translateY(-10px) translateX(0);
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          95% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) translateX(20px);
            opacity: 0;
          }
        }
      `}</style>

      {/* Particles container */}
      <div className="absolute inset-0">
        {Array.from({ length: config.count }).map((_, i) => {
          // Deterministic positioning based on index
          const xPos = (i * 37) % 100;
          const yPos = (i * 61) % 100;
          const sizeIndex = i % 3;
          const sizeMap = [1, 1.5, 2];
          const size = sizeMap[sizeIndex];

          // Staggered animation delays
          const duration = config.duration + (i % 4) * 0.5;
          const delay = (i * 0.2) % 3;

          return (
            <div
              key={i}
              className="absolute rounded-full bg-blue-400"
              style={{
                left: `${xPos}%`,
                top: `${yPos}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity: config.opacity * (0.7 + (i % 3) * 0.1),
                boxShadow: `0 0 ${size * 2.5}px rgba(96, 165, 250, 0.6), 0 0 ${size * 4}px rgba(96, 165, 250, 0.3)`,
                animation: `falling-particle ${duration}s linear infinite`,
                animationDelay: `${delay}s`,
                filter: 'blur(0.5px)',
                willChange: 'transform',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
