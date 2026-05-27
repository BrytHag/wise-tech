import { ArrowRight, Check } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-16 md:py-28 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20 blur-3xl"></div>
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="text-center animate-fade-in">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
            Your Success Story <br className="hidden sm:block" />Starts Here
          </h2>

          <p className="text-base md:text-xl text-gray-300 max-w-3xl mx-auto mb-6 md:mb-10 leading-relaxed px-2">
            Join 150+ businesses and creators who have transformed their digital presence with Wise Tech. Let's build something extraordinary together.
          </p>

          {/* Quick Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 max-w-3xl mx-auto mb-8 md:mb-12 animate-slide-up">
            <div className="flex items-center gap-2 justify-center text-gray-300 text-sm md:text-base">
              <Check size={18} className="text-blue-400 flex-shrink-0" />
              <span>Free consultation</span>
            </div>
            <div className="flex items-center gap-2 justify-center text-gray-300 text-sm md:text-base">
              <Check size={18} className="text-blue-400 flex-shrink-0" />
              <span>24h response time</span>
            </div>
            <div className="flex items-center gap-2 justify-center text-gray-300 text-sm md:text-base">
              <Check size={18} className="text-blue-400 flex-shrink-0" />
              <span>No hidden fees</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={() => {
                const element = document.getElementById('project-form');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary flex items-center justify-center gap-2 group px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold active:scale-95 touch-manipulation"
            >
              Start Your Project
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="https://wa.me/1234567890?text=Hi%20WISE%20TECH!%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 md:px-8 py-3 md:py-4 bg-transparent text-white border-2 border-blue-500 rounded-lg font-semibold transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50 flex items-center justify-center gap-2 text-base md:text-lg active:scale-95 touch-manipulation"
            >
              Message on WhatsApp
            </a>
          </div>

          {/* Email Signup CTA */}
          <div className="bg-gradient-to-br from-dark-800/50 to-dark-900/50 backdrop-blur-sm border border-dark-700 rounded-xl p-6 md:p-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-lg md:text-xl font-bold text-white mb-3">Stay Updated</h3>
            <p className="text-gray-400 mb-6 text-sm md:text-base">
              Subscribe to our newsletter for digital tips, industry insights, and exclusive case studies. Plus, 10% off your first project!
            </p>
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 bg-dark-900/50 border border-dark-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm md:text-base"
              />
              <button className="btn-primary px-4 md:px-6 py-3 whitespace-nowrap text-sm md:text-base font-semibold active:scale-95 touch-manipulation">
                Subscribe
              </button>
            </div>
          </div>

          {/* Confidence Booster */}
          <p className="mt-10 md:mt-14 text-gray-500 text-xs md:text-sm italic">
            No spam, ever. We respect your inbox. Unsubscribe anytime.
          </p>
        </div>

        {/* Footer Links */}
        <div className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-dark-700 text-center text-gray-500 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <p className="text-xs md:text-sm">
            Ready to transform your business? {' '}
            <button
              onClick={() => {
                const element = document.getElementById('project-form');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              Let's talk
            </button>{' '}
            or reach out on{' '}
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 font-semibold transition-colors"
            >
              WhatsApp
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
