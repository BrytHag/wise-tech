/**
 * Cinematic Section Transition
 * Elegant divider with glowing accent, particle effects, and scroll indicator
 */
export default function CinematicTransition() {
  return (
    <div className="relative overflow-hidden py-12 pointer-events-none">
      {/* Background blur container */}
      <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-sm transition-all duration-1000"></div>

      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"></div>

      {/* Main glow orb - left */}
      <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>

      {/* Main glow orb - right */}
      <div className="absolute top-1/2 right-1/4 transform translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>

      {/* Light streak - horizontal */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent transform skew-x-12"></div>

      {/* Center content */}
      <div className="relative flex flex-col items-center justify-center z-10">
        {/* Floating particles effect */}
        <div className="absolute -top-4 left-1/4 w-1 h-1 bg-blue-400/30 rounded-full animate-float"></div>
        <div className="absolute -top-2 right-1/4 w-0.5 h-0.5 bg-purple-400/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-2 left-1/3 w-0.5 h-0.5 bg-blue-300/25 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-3 animate-fade-in">
          <div className="text-gray-500 text-xs uppercase tracking-widest font-semibold opacity-50 transition-opacity duration-500 group-hover:opacity-100">Next section</div>

          {/* Animated chevron */}
          <div className="relative h-6 w-6">
            <svg
              className="absolute inset-0 text-blue-400/50 animate-slide-down"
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
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"></div>
      </div>
    </div>
  );
}
