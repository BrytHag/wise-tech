import { Globe, Smartphone, TrendingUp, Palette } from 'lucide-react';
import AmbientParticles from './transitions/AmbientParticles';

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Custom, responsive websites built with the latest technologies. From concept to launch, we create digital experiences that convert visitors into customers.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'CMS Integration'],
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications that engage users and deliver results. We build apps for iOS, Android, and progressive web platforms.',
      features: ['iOS & Android', 'Cross-Platform', 'User-Focused UX', 'App Store Ready'],
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Strategic digital marketing campaigns that drive growth. From SEO to paid advertising, we maximize your online visibility and ROI.',
      features: ['SEO Strategy', 'Paid Ads', 'Social Media', 'Analytics & Reporting'],
    },
    {
      icon: Palette,
      title: 'Branding & Design',
      description: 'Creative branding and design services that make your business stand out. We craft compelling visual identities that resonate with your audience.',
      features: ['Logo Design', 'Brand Strategy', 'UI/UX Design', 'Brand Guidelines'],
    },
  ];

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        {/* Ambient particles at bottom for directional guidance */}
        <div className="absolute bottom-0 right-0 w-96 h-96 opacity-30">
          <AmbientParticles count={12} intensity="light" color="blue" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Our Services</span>
          <h2 className="section-title mt-2">What We Offer</h2>
          <p className="section-subtitle">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="card group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-4 p-3 bg-blue-600/20 rounded-lg w-fit group-hover:bg-blue-600/40 transition-colors">
                  <Icon size={28} className="text-blue-400" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 text-left">{service.title}</h3>

                {/* Description */}
                <p className="text-gray-400 mb-4 text-left text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="border-t border-dark-700 pt-4 mt-4">
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="text-xs text-gray-500 text-left">
                        ✓ {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
