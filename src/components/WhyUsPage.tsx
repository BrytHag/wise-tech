import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Smartphone, Zap, Users, Globe, Target, Trophy } from 'lucide-react';
import GlowDivider from './transitions/GlowDivider';
import ParticleTransition from './transitions/ParticleTransition';
import MotionIndicator from './transitions/MotionIndicator';
import LightStreak from './transitions/LightStreak';
import BlurToClear from './transitions/BlurToClear';
import AmbientBackground from './AmbientBackground';

export default function WhyUsPage() {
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

  const whyChooseReasons = [
    {
      icon: Sparkles,
      title: 'Creative Modern Designs',
      description: 'We create stunning, innovative designs that capture your brand\'s essence and engage your audience.'
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Development',
      description: 'Every project is built with mobile users in mind, ensuring perfect experiences on all devices.'
    },
    {
      icon: Zap,
      title: 'Fast Communication',
      description: 'We believe in transparent, rapid communication. Your feedback shapes every decision we make.'
    },
    {
      icon: Users,
      title: 'Personalized Solutions',
      description: 'No cookie-cutter templates. We craft bespoke solutions tailored to your unique business needs.'
    },
    {
      icon: Globe,
      title: 'Premium User Experience',
      description: 'Every pixel is intentional. We obsess over details to create interfaces that delight users.'
    },
    {
      icon: Target,
      title: 'Understanding African Markets',
      description: 'We deeply understand the African digital landscape and build solutions that resonate locally.'
    },
    {
      icon: Trophy,
      title: 'Scalable Solutions',
      description: 'Built for growth. Our solutions scale seamlessly as your business expands.'
    },
    {
      icon: Zap,
      title: 'Technical Excellence',
      description: 'We use cutting-edge technologies and best practices to ensure reliability and performance.'
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description: 'We dive deep into understanding your business, goals, market, and target audience through collaborative workshops.'
    },
    {
      number: '02',
      title: 'Planning & Design',
      description: 'Our design team creates wireframes and high-fidelity mockups that bring your vision to life with strategic UX.'
    },
    {
      number: '03',
      title: 'Development & Execution',
      description: 'Our developers build robust, scalable solutions using modern technologies and best practices.'
    },
    {
      number: '04',
      title: 'Testing & Optimization',
      description: 'Rigorous testing ensures every feature works perfectly. We optimize for performance, speed, and user experience.'
    },
    {
      number: '05',
      title: 'Launch & Support',
      description: 'We launch with confidence and provide ongoing support to ensure your success long after launch.'
    }
  ];

  const industries = [
    'Sports & Football Brands',
    'Small Businesses',
    'Startups',
    'Restaurants & Food',
    'Real Estate',
    'Personal Brands',
    'NGOs & Non-Profits',
    'E-commerce'
  ];

  return (
    <div className="bg-dark-950 text-white relative">
      <AmbientBackground intensity="subtle" />
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-purple-900/20 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 via-blue-300 to-purple-400 bg-clip-text">
            Why Choose Wise Tech
          </h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            We're more than a digital agency—we're your strategic partner in building a stronger, more impactful digital presence for African brands ready to grow.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/services')}
              className="btn-primary"
            >
              Explore Our Services <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Transition: Hero to Why Choose */}
      <GlowDivider variant="default" showLabel label="Our advantages" />

      {/* Why Choose Section */}
      <section id="why-choose-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900/50 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">What Makes Us Different</h2>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
            We combine creative excellence with technical precision to deliver digital solutions that drive real business results.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseReasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={index}
                  className="group p-6 rounded-lg bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <div className="mb-4 p-3 w-fit rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-colors">
                    <Icon size={24} className="text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                  <p className="text-gray-400 text-sm">{reason.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transition: Why Choose to Process */}
      <ParticleTransition density="normal" color="blue" />
      <MotionIndicator direction="down" animated />

      {/* Our Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Our Proven Process</h2>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
            We follow a strategic, collaborative approach to ensure every project exceeds expectations.
          </p>

          {/* Desktop Timeline */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-5 gap-2">
              {processSteps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Connector Line */}
                  {index < processSteps.length - 1 && (
                    <div className="absolute top-12 left-[60%] w-[40%] h-0.5 bg-gradient-to-r from-blue-500 to-transparent"></div>
                  )}
                  
                  {/* Step Card */}
                  <div className="text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-500 flex items-center justify-center relative z-10">
                        <span className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {processSteps.map((step, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-2 border-blue-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-blue-400">{step.number}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="w-0.5 h-12 bg-gradient-to-b from-blue-500 to-transparent mt-2"></div>
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transition: Process to Industries */}
      <BlurToClear intensity="medium" />
      <LightStreak direction="horizontal" count={2} />

      {/* Industries Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Industries We Serve</h2>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
            We've worked across diverse industries, bringing tailored digital solutions to businesses of all sizes and sectors.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="group p-6 rounded-lg bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 hover:border-purple-500/50 transition-all duration-300 text-center hover:shadow-lg hover:shadow-purple-500/10 hover:scale-105"
              >
                <p className="font-semibold text-lg group-hover:text-purple-400 transition-colors">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/30 rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              At Wise Tech, we're passionate about helping African brands and businesses build a stronger digital presence. 
              We believe that great digital products aren't just about technology—they're about understanding your market, 
              your customers, and your vision for growth.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Every project we undertake is an opportunity to contribute to the digital transformation of African commerce, 
              culture, and innovation. We're committed to delivering solutions that are not only world-class in quality but 
              also deeply rooted in understanding the unique opportunities and challenges of African markets.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-t border-dark-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Digital Presence?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss how Wise Tech can help your business achieve its digital goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                contactSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              Contact Us Today <ArrowRight size={20} />
            </button>
            <button
              onClick={() => navigate('/services')}
              className="btn-ghost"
            >
              Explore Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}