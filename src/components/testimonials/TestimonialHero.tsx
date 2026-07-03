import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TestimonialHero() {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="mb-8 animate-fade-in">
          <span className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-500/50 rounded-full text-blue-300 text-sm font-medium">
            💬 Real Client Stories
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up leading-tight">
          Trusted By <span className="text-transparent bg-gradient-to-r from-blue-400 via-blue-500 to-purple-600 bg-clip-text">Businesses, Creators</span> & <span className="text-transparent bg-gradient-to-r from-purple-600 to-blue-400 bg-clip-text">Growing Brands</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Discover how Wise Tech has partnered with companies across Africa to transform their digital presence and drive real business growth
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button onClick={() => document.getElementById('testimonials-list')?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary flex items-center justify-center gap-2 group">
            Read Success Stories
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => navigate('/contact#whatsapp-contact')} className="btn-secondary">
            Start Your Project
          </button>
        </div>

        {/* Trust Stats */}
        <div className="grid grid-cols-3 gap-6 mt-20 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700 hover:border-blue-500/50 transition-all duration-300 rounded-lg p-4">
            <div className="text-3xl font-bold text-blue-400">150+</div>
            <div className="text-gray-400 text-sm mt-1">Happy Clients</div>
          </div>
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700 hover:border-blue-500/50 transition-all duration-300 rounded-lg p-4">
            <div className="text-3xl font-bold text-purple-400">98%</div>
            <div className="text-gray-400 text-sm mt-1">Satisfaction Rate</div>
          </div>
          <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700 hover:border-blue-500/50 transition-all duration-300 rounded-lg p-4">
            <div className="text-3xl font-bold text-blue-400">5★</div>
            <div className="text-gray-400 text-sm mt-1">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
