/**
 * Minimal Section Divider
 * Clean, elegant divider for smooth section transitions
 */
interface MinimalDividerProps {
  showIndicator?: boolean;
  variant?: 'default' | 'subtle' | 'glow';
}

export default function MinimalDivider({
  showIndicator = true,
  variant = 'default',
}: MinimalDividerProps) {
  const variantStyles = {
    default: {
      line: 'h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent',
      glow: 'w-96 h-32 bg-blue-600/15 blur-3xl',
    },
    subtle: {
      line: 'h-px bg-gradient-to-r from-transparent via-gray-600/30 to-transparent',
      glow: 'w-96 h-24 bg-gray-600/10 blur-3xl',
    },
    glow: {
      line: 'h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent',
      glow: 'w-96 h-40 bg-blue-600/25 blur-3xl',
    },
  };

  const style = variantStyles[variant];

  return (
    <div className="relative overflow-hidden py-6 pointer-events-none">
      {/* Gradient line */}
      <div className={style.line}></div>

      {/* Glow effect */}
      <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 ${style.glow} -translate-y-1/2`}></div>

      {/* Optional scroll indicator */}
      {showIndicator && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
          <svg className="w-3 h-3 text-blue-400/60 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      )}
    </div>
  );
}
