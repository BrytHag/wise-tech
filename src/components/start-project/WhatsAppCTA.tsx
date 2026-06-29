import { MessageCircle, ArrowRight, Smartphone, MessageSquare, Clock } from 'lucide-react';

export default function WhatsAppCTA() {
  const whatsappLink = 'https://wa.me/1234567890?text=Hi%20WISE%20TECH!%20I%20am%20interested%20in%20learning%20more%20about%20your%20services.';

  return (
    <section id="whatsapp-contact" className="py-16 md:py-28 relative overflow-hidden">
      {/* Animated Background - Premium gradients */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/25 rounded-full blur-3xl animate-pulse"></div>
        {/* Secondary glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-600/5 to-dark-950/20"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Premium WhatsApp Card */}
        <div className="group relative bg-gradient-to-br from-green-500/15 via-dark-800/50 to-dark-900/60 backdrop-blur-sm border border-green-500/40 rounded-2xl overflow-hidden p-6 md:p-10 lg:p-14 hover:border-green-400/70 transition-all duration-500 animate-slide-up shadow-2xl">
          {/* Animated border glow on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
          {/* Animated top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative z-10 grid md:grid-cols-12 gap-8 md:gap-10 items-center">
            {/* Left Content - Larger on mobile */}
            <div className="md:col-span-6 text-center md:text-left">
              {/* Icon with animation */}
              <div className="flex md:block justify-center mb-6">
                <div className="relative inline-block">
                  <div className="absolute -inset-4 bg-green-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div className="relative w-16 h-16 bg-green-500/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-green-500/40">
                    <MessageCircle size={32} className="text-white transition-colors" />
                  </div>
                </div>
              </div>

              <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight group-hover:text-green-100 transition-colors duration-300">
                Chat With Wise Tech
              </h3>

              <p className="text-base md:text-lg text-gray-300 mb-6 md:mb-8 leading-relaxed">
                Prefer instant communication? Start a conversation on WhatsApp and get real-time answers about your project, pricing, and timeline. <span className="text-green-300 font-semibold">Usually reply in minutes!</span>
              </p>

              {/* Benefits with icons */}
              <ul className="space-y-3 mb-8 md:mb-10">
                <li className="flex items-center gap-3 justify-center md:justify-start group/item">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center group-hover/item:bg-green-500/50 transition-colors">
                    <MessageSquare size={14} className="text-green-300" />
                  </div>
                  <span className="text-gray-300 group-hover/item:text-gray-200 transition-colors">Quick project quotes</span>
                </li>
                <li className="flex items-center gap-3 justify-center md:justify-start group/item">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center group-hover/item:bg-green-500/50 transition-colors">
                    <Clock size={14} className="text-green-300" />
                  </div>
                  <span className="text-gray-300 group-hover/item:text-gray-200 transition-colors">Available 24/7 support</span>
                </li>
                <li className="flex items-center gap-3 justify-center md:justify-start group/item">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center group-hover/item:bg-green-500/50 transition-colors">
                    <Smartphone size={14} className="text-green-300" />
                  </div>
                  <span className="text-gray-300 group-hover/item:text-gray-200 transition-colors">Mobile-friendly and easy to use</span>
                </li>
              </ul>

              {/* Testimonial */}
              <p className="text-sm text-gray-400 italic border-l-2 border-green-500/50 pl-4">
                "They responded to my WhatsApp message within 10 minutes. Super responsive and helpful team!" — Jane K., Uganda
              </p>
            </div>

            {/* Right CTA Section - Optimized for mobile */}
            <div className="md:col-span-6 flex flex-col gap-4">
              {/* Main WhatsApp Button */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative overflow-hidden bg-gradient-to-r from-green-500 via-green-600 to-emerald-600 text-white px-6 md:px-8 py-4 md:py-5 rounded-xl font-bold flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/40 hover:scale-105 active:scale-95 touch-manipulation"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-green-400 via-transparent to-transparent opacity-0 group-hover/btn:opacity-30 transition-opacity duration-300"></span>
                <span className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366]/95">
                  <MessageCircle size={18} className="text-white" />
                </span>
                <span className="relative z-10 text-base md:text-lg">Start Chat</span>
                <ArrowRight size={20} className="relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
              </a>

              {/* Alternative CTA */}
              <button
                onClick={() => {
                  const element = document.getElementById('project-form');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group/btn2 px-6 md:px-8 py-4 md:py-5 rounded-xl font-semibold text-green-300 border-2 border-green-500/50 hover:border-green-400 transition-all duration-300 hover:bg-green-500/10 active:scale-95 touch-manipulation"
              >
                <span className="flex items-center justify-center gap-2">
                  Or Fill Out The Form
                  <ArrowRight size={18} className="group-hover/btn2:translate-x-1 transition-transform duration-300" />
                </span>
              </button>

              {/* Trust indicators */}
              <div className="flex items-center gap-2 justify-center text-sm text-gray-400 mt-2">
                <span className="flex items-center gap-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  Active now
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicator Section */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12 md:mt-16 text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div>
            <p className="text-xl md:text-2xl font-bold text-green-400">1000+</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">WhatsApp Conversations</p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-bold text-green-400">&lt;5min</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Avg Response Time</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-xl md:text-2xl font-bold text-green-400">24/7</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Always Available</p>
          </div>
        </div>

        {/* Bottom CTA for mobile emphasizing the channel */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-sm md:text-base text-gray-400 mb-4">
            <span className="text-green-300 font-semibold">Prefer email?</span> Use the form above and we'll get back to you within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}
