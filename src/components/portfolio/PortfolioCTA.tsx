import { ArrowRight, MessageSquare, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PortfolioCTA() {


  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="cta" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Card */}
        <div className="relative rounded-3xl border border-dark-700 overflow-hidden p-12 md:p-16 text-center animate-slide-up hover:border-blue-500/50 transition-all duration-300">
          {/* Inner Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 pointer-events-none"></div>

          {/* Content */}
          <div className="relative z-10">
            {/* Badge */}
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-full text-blue-300 text-sm font-medium">
                🚀 Ready to Elevate Your Brand?
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Let's Create Something <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text">Extraordinary</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Whether you need a stunning website, powerful mobile app, complete brand refresh, or strategic digital marketing campaign—we have the expertise to bring your vision to life.
            </p>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-10 py-8 border-y border-dark-700">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-400">48h</div>
                <div className="text-gray-400 text-sm">Quick Turnaround</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-400">100%</div>
                <div className="text-gray-400 text-sm">Custom Solutions</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-blue-400">24/7</div>
                <div className="text-gray-400 text-sm">Ongoing Support</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full font-semibold transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 group flex items-center justify-center gap-2"
              >
                <MessageSquare size={20} />
                Start Your Project
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={scrollToTop}
                className="px-8 py-4 border-2 border-blue-500/50 hover:border-blue-400 text-white rounded-full font-semibold transition-all duration-300 hover:bg-blue-500/10 group flex items-center justify-center gap-2"
              >
                <Zap size={20} />
                Explore More Work
              </button>
            </div>
          </div>

          {/* Border Effect */}
          <div className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-purple-600/0 rounded-3xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Bottom CTA Links */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all hover:bg-dark-800/50 text-center cursor-pointer group">
            <div className="text-3xl mb-3">💡</div>
            <h3 className="font-bold text-white mb-2">Strategy Consultation</h3>
            <p className="text-gray-400 text-sm">Free 30-minute strategy call to discuss your goals</p>
          </div>

          <div className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all hover:bg-dark-800/50 text-center cursor-pointer group">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="font-bold text-white mb-2">Project Assessment</h3>
            <p className="text-gray-400 text-sm">We analyze your needs and create a custom proposal</p>
          </div>

          <div className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all hover:bg-dark-800/50 text-center cursor-pointer group">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-bold text-white mb-2">Results-Driven</h3>
            <p className="text-gray-400 text-sm">We focus on measurable outcomes and ROI</p>
          </div>
        </div>
      </div>
    </section>
  );
}
