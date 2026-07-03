import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProjectHero() {
  const navigate = useNavigate();

  const scrollToForm = () => {
    navigate('/contact#whatsapp-contact');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 md:pt-32 pb-16 md:pb-20 overflow-hidden">
      {/* Animated Background with Glow Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary glow - top left */}
        <div className="absolute top-40 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        {/* Secondary glow - bottom right */}
        <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        {/* Accent glow - top right */}
        <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-950/50"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        {/* Badge */}
        <div className="mb-6 md:mb-8 animate-fade-in">
          <span className="inline-block px-3 md:px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-full text-blue-300 text-xs md:text-sm font-medium">
            ✨ Let's Create Something Amazing Together
          </span>
        </div>

        {/* Main Headline - Responsive sizing */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 md:mb-6 animate-slide-up leading-tight">
          Let's Build Something <br className="hidden sm:block" />
          <span className="text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text">
            Powerful Together
          </span>
        </h1>

        {/* Subheading - Better mobile spacing */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 md:mb-10 max-w-3xl mx-auto animate-slide-up leading-relaxed px-2" style={{ animationDelay: '0.2s' }}>
          Turn your vision into reality with our premium digital solutions. From websites to apps, we help modern African businesses and creators thrive online.
        </p>

        {/* CTA Buttons - Improved mobile responsiveness */}
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-12 md:mb-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={scrollToForm}
            className="btn-primary flex items-center justify-center gap-2 group px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold active:scale-95 touch-manipulation"
          >
            Start Your Project Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => navigate('/contact#whatsapp-contact')} className="px-6 md:px-8 py-3 md:py-4 bg-transparent text-white border-2 border-blue-500 rounded-lg font-semibold transition-all duration-300 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50 flex items-center justify-center gap-2 text-base md:text-lg active:scale-95 touch-manipulation">
            Book a Call
          </button>
        </div>

        {/* Trust Indicators - Responsive grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 mt-12 md:mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700 rounded-lg p-4 md:p-6 hover:border-blue-500/50 transition-all group">
            <div className="text-2xl md:text-3xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">150+</div>
            <div className="text-xs md:text-sm text-gray-400 mt-2">Projects Delivered</div>
          </div>
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700 rounded-lg p-4 md:p-6 hover:border-blue-500/50 transition-all group">
            <div className="text-2xl md:text-3xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">24h</div>
            <div className="text-xs md:text-sm text-gray-400 mt-2">Response Time</div>
          </div>
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700 rounded-lg p-4 md:p-6 hover:border-blue-500/50 transition-all group col-span-2 md:col-span-1">
            <div className="text-2xl md:text-3xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">98%</div>
            <div className="text-xs md:text-sm text-gray-400 mt-2">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}
