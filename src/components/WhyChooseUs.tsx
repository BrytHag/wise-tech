import { CheckCircle2, Award, Users, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AmbientParticles from './transitions/AmbientParticles';

export default function WhyChooseUs() {
  const navigate = useNavigate();
  const reasons = [
    {
      icon: Award,
      title: 'Award-Winning Team',
      description: 'Our team consists of industry veterans with decades of combined experience in web and mobile development.',
    },
    {
      icon: Users,
      title: 'Client-Centric Approach',
      description: 'We partner with our clients to understand their unique needs and deliver solutions that exceed expectations.',
    },
    {
      icon: Zap,
      title: 'Cutting-Edge Technology',
      description: 'We stay ahead of the curve with the latest technologies and best practices in digital development.',
    },
    {
      icon: CheckCircle2,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality checks ensure your project is delivered flawlessly and on time.',
    },
    {
      icon: Award,
      title: 'Transparent Communication',
      description: 'Regular updates and open communication keep you informed every step of the development process.',
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: 'Beyond launch, we provide ongoing support and maintenance to ensure your success.',
    },
  ];

  return (
    <section id="why" className="relative py-20 md:py-32 bg-gradient-to-b from-dark-950 to-dark-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>
        {/* Ambient particles for scroll direction guidance */}
        <div className="absolute bottom-0 left-0 w-80 h-80 opacity-25">
          <AmbientParticles count={10} intensity="light" color="purple" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
          <h2 className="section-title mt-2">Partner With Excellence</h2>
          <p className="section-subtitle">
            Here's what sets us apart in the digital industry
          </p>
        </div>

        {/* Grid of Reasons */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/10 to-purple-600/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></div>

                {/* Card */}
                <div className="relative bg-dark-800/50 border border-dark-700 rounded-xl p-8 group-hover:border-blue-500/50 transition-all duration-300">
                  {/* Icon */}
                  <div className="mb-4 p-3 bg-blue-600/20 rounded-lg w-fit group-hover:bg-blue-600/40 transition-colors">
                    <Icon size={28} className="text-blue-400" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed">{reason.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <p className="text-gray-400 mb-6">Ready to transform your digital presence?</p>
          <button onClick={() => navigate('/contact#whatsapp-contact')} className="btn-primary">
            Schedule a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
