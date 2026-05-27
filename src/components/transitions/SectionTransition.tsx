export default function SectionTransition() {
  return (
    <div className="relative overflow-hidden pointer-events-none">
      {/* Gradient divider line */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-32 bg-blue-600/20 blur-3xl -translate-y-1/2"></div>

      {/* Scroll indicator animation */}
      <div className="flex justify-center py-8">
        <div className="flex flex-col items-center gap-2 animate-fade-in">
          <div className="text-gray-500 text-xs uppercase tracking-widest font-semibold opacity-60">Explore more</div>
          <svg
            className="w-4 h-4 text-blue-400/60 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
