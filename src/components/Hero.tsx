import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();
  // The navbar is 72px tall, add a bit more for spacing
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="mb-8 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-full text-blue-300 text-sm font-medium">
            Welcome to the Future of Digital Solutions
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up leading-tight">
          Elevate Your <span className="text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text">Digital Presence</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
         "Building Digital Experiences for Modern African Brands - Wise Tech helps businesses grow through modern websites, apps, and digital marketing.”.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={() => navigate('/contact#whatsapp-contact')}
            className="btn-primary flex items-center justify-center gap-2 group"
          >
            Start Your Project
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => navigate('/portfolio')} className="btn-secondary">
            View Our Work
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="bg-dark-800/50 border border-dark-700 rounded-lg p-6 hover:border-blue-500/50 transition-all">
            <div className="text-3xl md:text-4xl font-bold text-blue-400">150+</div>
            <div className="text-gray-400 mt-2">Projects Completed</div>
          </div>
          <div className="bg-dark-800/50 border border-dark-700 rounded-lg p-6 hover:border-blue-500/50 transition-all">
            <div className="text-3xl md:text-4xl font-bold text-blue-400">98%</div>
            <div className="text-gray-400 mt-2">Client Satisfaction</div>
          </div>
          <div className="bg-dark-800/50 border border-dark-700 rounded-lg p-6 hover:border-blue-500/50 transition-all">
            <div className="text-3xl md:text-4xl font-bold text-blue-400">8+</div>
            <div className="text-gray-400 mt-2">Years Experience</div>
          </div>
        </div>
      </div>




    </section>
  );
}
