import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { scrollToSectionById } from '../utils/smoothScroll';
import AmbientParticles from './transitions/AmbientParticles';

export default function CTA() {
  const navigate = useNavigate();

  const handleGetConsultation = () => {
    navigate('/start-project');
    setTimeout(() => scrollToSectionById('project-form'), 100);
  };

  return (
    <section id="cta" className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20 blur-3xl"></div>
        <div className="absolute top-20 left-1/4 w-80 h-80 bg-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        {/* Ambient particles for upward guidance */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-full h-64 opacity-30">
            <AmbientParticles count={16} intensity="medium" color="blue" />
          </div>
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in">
          Ready to Transform Your Digital Future?
        </h2>

        {/* Subheading */}
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Let's discuss how WISE TECH can help you achieve your business goals. Schedule a free consultation with our team today.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={handleGetConsultation}
            className="btn-primary flex items-center justify-center gap-2 group text-lg px-8 py-4"
          >
            Get Your Free Consultation
            <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">24h</div>
            <div className="text-sm text-gray-400">Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">100%</div>
            <div className="text-sm text-gray-400">Free Consultation</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">150+</div>
            <div className="text-sm text-gray-400">Happy Clients</div>
          </div>
        </div>
      </div>
    </section>
  );
}
