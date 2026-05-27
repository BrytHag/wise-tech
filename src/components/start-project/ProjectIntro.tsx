export default function ProjectIntro() {
  return (
    <section className="py-12 md:py-20 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="section-title text-3xl md:text-4xl">Who We Are</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-4"></div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-start md:items-center">
          {/* Left - Text */}
          <div className="animate-slide-up">
            <p className="text-base md:text-lg text-gray-300 mb-6 leading-relaxed">
              <span className="text-blue-400 font-semibold">WISE TECH</span> is a premium digital agency dedicated to helping modern African businesses and creators succeed in the digital space.
            </p>
            
            <p className="text-base md:text-lg text-gray-300 mb-6 leading-relaxed">
              We specialize in building:
            </p>

            <ul className="space-y-3 md:space-y-4 mb-8">
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">→</span>
                <span className="text-gray-300"><span className="font-semibold text-white">Modern Websites</span> that convert visitors into clients</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">→</span>
                <span className="text-gray-300"><span className="font-semibold text-white">Powerful Apps</span> that solve real business problems</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">→</span>
                <span className="text-gray-300"><span className="font-semibold text-white">Digital Marketing Strategies</span> that drive real growth</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-1 flex-shrink-0">→</span>
                <span className="text-gray-300"><span className="font-semibold text-white">Brand Identities</span> that resonate with your audience</span>
              </li>
            </ul>

            <p className="text-gray-400 italic text-sm md:text-base">
              We understand the African tech landscape and build solutions that work for your market and your people.
            </p>
          </div>

          {/* Right - Stats Grid */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/10 backdrop-blur-sm border border-blue-500/30 rounded-lg p-4 md:p-6 hover:border-blue-400/60 transition-all group">
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text group-hover:from-blue-300 group-hover:to-blue-500 transition-colors">8+</div>
              <p className="text-xs md:text-sm text-gray-400 mt-2">Years in Business</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/10 backdrop-blur-sm border border-purple-500/30 rounded-lg p-4 md:p-6 hover:border-purple-400/60 transition-all group">
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-600 bg-clip-text group-hover:from-purple-300 group-hover:to-blue-500 transition-colors">150+</div>
              <p className="text-xs md:text-sm text-gray-400 mt-2">Happy Clients</p>
            </div>
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/10 backdrop-blur-sm border border-blue-500/30 rounded-lg p-4 md:p-6 hover:border-blue-400/60 transition-all group">
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text group-hover:from-blue-300 group-hover:to-purple-500 transition-colors">500+</div>
              <p className="text-xs md:text-sm text-gray-400 mt-2">Projects Completed</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/10 backdrop-blur-sm border border-purple-500/30 rounded-lg p-4 md:p-6 hover:border-purple-400/60 transition-all group">
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text group-hover:from-purple-300 group-hover:to-blue-300 transition-colors">24/7</div>
              <p className="text-xs md:text-sm text-gray-400 mt-2">Support Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
