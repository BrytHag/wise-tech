import { ArrowRight, Globe, Smartphone, TrendingUp, Palette, Share2, SearchIcon, Film, Zap, Check } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GlowDivider from './transitions/GlowDivider';
import ParticleTransition from './transitions/ParticleTransition';
import AmbientBackground from './AmbientBackground';

export default function ServicesPage() {
  const navigate = useNavigate();

  // Handle hash-based scrolling for section targeting
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  const services = [
    {
      id: 1,
      icon: Globe,
      title: 'Website Design & Development',
      shortDesc: 'Custom responsive websites that convert',
      description: 'We craft stunning, high-performance websites that not only look beautiful but also drive real business results. From responsive design to SEO optimization, every element is built for success.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Analytics Integration', 'Mobile-First Approach', 'Security & Compliance'],
      benefits: ['Increased Conversions', 'Better User Experience', 'Improved Search Rankings', 'Professional Online Presence'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      icon: Smartphone,
      title: 'Mobile App Development',
      shortDesc: 'Native and cross-platform apps',
      description: 'Transform your ideas into powerful mobile applications. We develop both native iOS/Android apps and progressive web apps that engage users and deliver measurable results.',
      features: ['iOS & Android', 'Cross-Platform Solutions', 'User-Focused Design', 'App Store Optimization', 'Real-Time Performance', 'Push Notifications'],
      benefits: ['Wider Market Reach', 'Higher User Engagement', 'Increased Revenue', 'Brand Loyalty'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 3,
      icon: TrendingUp,
      title: 'Digital Marketing',
      shortDesc: 'Strategic growth through digital channels',
      description: 'Maximize your online presence with our data-driven digital marketing strategies. From content marketing to paid advertising, we deliver campaigns that generate real ROI.',
      features: ['Content Strategy', 'Paid Advertising', 'Email Marketing', 'Performance Tracking', 'Audience Targeting', 'Campaign Optimization'],
      benefits: ['Higher Visibility', 'Quality Leads', 'Better ROI', 'Measurable Results'],
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      icon: Palette,
      title: 'Branding & Graphic Design',
      shortDesc: 'Visual identity that stands out',
      description: 'Build a powerful brand identity that resonates with your target audience. We create comprehensive branding solutions that elevate your business and create lasting impressions.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Design', 'Marketing Materials', 'Color Strategy', 'Typography'],
      benefits: ['Brand Recognition', 'Professional Image', 'Customer Trust', 'Market Differentiation'],
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 5,
      icon: Share2,
      title: 'Social Media Management',
      shortDesc: 'Engagement and growth on social platforms',
      description: 'Build and nurture a thriving community on social media. We create compelling content, manage engagement, and drive growth across all major platforms.',
      features: ['Content Creation', 'Community Management', 'Engagement Growth', 'Analytics & Insights', 'Influencer Partnerships', 'Social Listening'],
      benefits: ['Community Building', 'Brand Awareness', 'Lead Generation', 'Customer Loyalty'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 6,
      icon: SearchIcon,
      title: 'SEO Optimization',
      shortDesc: 'Get found by your ideal customers',
      description: 'Improve your search rankings and drive organic traffic. Our SEO strategies are backed by data and focused on sustainable, long-term growth.',
      features: ['Technical SEO', 'Keyword Strategy', 'Content Optimization', 'Link Building', 'Mobile SEO', 'Local SEO'],
      benefits: ['Organic Traffic Growth', 'Lower Acquisition Costs', 'Sustained Rankings', 'Brand Authority'],
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      id: 7,
      icon: Film,
      title: 'Video Production & Content Creation',
      shortDesc: 'Compelling visual storytelling',
      description: 'Engage your audience with high-quality video content. From concept development to post-production, we create videos that tell your story and drive action.',
      features: ['Video Production', 'Content Strategy', 'Animation', 'Social Media Videos', 'Live Streaming', 'Editing & Post-Production'],
      benefits: ['Higher Engagement Rates', 'Better Storytelling', 'Viral Potential', 'Improved Conversions'],
      color: 'from-red-500 to-red-600'
    },
    {
      id: 8,
      icon: Zap,
      title: 'Business Automation Solutions',
      shortDesc: 'Streamline operations and boost efficiency',
      description: 'Automate repetitive tasks and streamline your business processes. We implement solutions that save time, reduce costs, and improve productivity.',
      features: ['Workflow Automation', 'CRM Integration', 'Data Processing', 'Custom Solutions', 'API Integration', 'Process Optimization'],
      benefits: ['Time Savings', 'Cost Reduction', 'Error Reduction', 'Scalability'],
      color: 'from-yellow-500 to-yellow-600'
    },
  ];

  const industriesServed = [
    'E-Commerce & Retail',
    'Healthcare & Wellness',
    'Technology & Startups',
    'Financial Services',
    'Media & Entertainment',
    'Real Estate',
    'Education',
    'Food & Beverage',
    'Hospitality & Tourism',
    'Non-Profits',
    'Manufacturing',
    'Logistics & Supply Chain',
  ];

  return (
    <div className="bg-dark-950 text-white relative">
      <AmbientBackground intensity="subtle" />
      {/* Page Header */}
      <section className="relative min-h-[50vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in">
            Our <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text">Digital Services</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Comprehensive solutions designed to help African businesses succeed in the digital economy. From web and mobile development to marketing and automation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services-list" className="relative py-20 md:py-32 overflow-hidden scroll-mt-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Service Offerings</h2>
            <p className="text-gray-400">Eight comprehensive services to transform your business</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className="group relative rounded-xl overflow-hidden card hover:border-blue-500/50 transition-all duration-500 cursor-pointer"
                  onClick={() => document.getElementById(`service-${service.id}`)?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                  {/* Content */}
                  <div className="relative z-10 p-6">
                    {/* Icon */}
                    <div className={`mb-4 p-3 bg-gradient-to-br ${service.color} rounded-lg w-fit group-hover:scale-110 transition-transform duration-500`}>
                      <Icon size={28} className="text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{service.title}</h3>

                    {/* Short Description */}
                    <p className="text-sm text-gray-400 mb-4">{service.shortDesc}</p>

                    {/* Arrow Icon */}
                    <div className="text-blue-400 group-hover:translate-x-2 transition-transform duration-500">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={service.id}
                id={`service-${service.id}`}
                className={`${index === services.length - 1 ? 'mb-0' : 'mb-20 md:mb-32'} scroll-mt-32`}
              >
                <div className={`grid md:grid-cols-2 gap-12 items-center animate-fade-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                  {/* Image/Visual Side */}
                  <div className={`order-2 ${isEven ? 'md:order-1' : ''}`}>
                    <div className={`relative rounded-xl overflow-hidden h-80 bg-gradient-to-br ${service.color} opacity-20`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon size={120} className="text-white/30" />
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={`order-1 ${isEven ? 'md:order-2' : ''}`}>
                    <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">Service {index + 1}</span>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4">{service.title}</h3>
                    <p className="text-lg text-gray-400 mb-6">{service.description}</p>

                    {/* Features */}
                    <div className="mb-8">
                      <h4 className="font-semibold text-white mb-4">Key Features</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-gray-400">
                            <Check size={16} className="text-blue-400 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="mb-8">
                      <h4 className="font-semibold text-white mb-4">Key Benefits</h4>
                      <div className="space-y-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="text-gray-400 text-sm">
                            ✓ {benefit}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={() => navigate('/contact#whatsapp-contact')}
                      className="btn-primary inline-flex items-center gap-2 group"
                    >
                      Get Started
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Transition after Detailed Services */}
      <GlowDivider variant="default" showLabel label="Service showcase" />
      <ParticleTransition density="normal" color="blue" />

      {/* Industries We Serve */}
      <section className="relative py-16 md:py-24 overflow-hidden -mt-8">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Background gradient that flows from above */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/3 to-transparent pointer-events-none"></div>

          <div className="relative text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-gray-400">Our expertise spans diverse sectors across the African continent</p>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 animate-slide-up">
            {industriesServed.map((industry, index) => (
              <div 
                key={index}
                className="card p-6 text-center hover:border-blue-500/50 transition-all duration-500 group cursor-pointer animate-fade-in hover:shadow-lg hover:shadow-blue-500/10"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors">{industry}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative py-16 md:py-24 overflow-hidden">
        {/* Background transition gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-purple-600/5 pointer-events-none"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative card p-12 text-center overflow-hidden animate-slide-up">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
              <p className="text-lg text-gray-400 mb-8">
                Let's discuss which services are right for your business and create a custom plan for your success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate('/')}
                  className="btn-secondary inline-flex items-center justify-center gap-2 group"
                >
                  Back to Home
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => navigate('/contact#whatsapp-contact')}
                  className="btn-primary inline-flex items-center justify-center gap-2 group"
                >
                  Contact Us Today
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
