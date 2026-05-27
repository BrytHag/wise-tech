import { CheckCircle, Zap, Users, Lightbulb, Rocket, Globe } from 'lucide-react';

export default function WhyChooseSection() {
  const reasons = [
    {
      id: 1,
      icon: Lightbulb,
      title: 'Creative Excellence',
      description: 'We bring fresh, innovative ideas that set your brand apart from the competition',
      color: 'from-yellow-500/20 to-yellow-600/20',
    },
    {
      id: 2,
      icon: Rocket,
      title: 'Fast Execution',
      description: 'Quick turnarounds without compromising on quality. Average project launch in 48 hours',
      color: 'from-red-500/20 to-red-600/20',
    },
    {
      id: 3,
      icon: Users,
      title: 'Personalized Approach',
      description: 'We understand your unique needs and create tailored solutions that fit your brand',
      color: 'from-blue-500/20 to-blue-600/20',
    },
    {
      id: 4,
      icon: Globe,
      title: 'African Market Experts',
      description: 'Deep understanding of African markets, cultures, and business landscapes',
      color: 'from-green-500/20 to-green-600/20',
    },
    {
      id: 5,
      icon: Zap,
      title: 'Modern Technology',
      description: 'Using cutting-edge tech stack and best practices for future-proof solutions',
      color: 'from-purple-500/20 to-purple-600/20',
    },
    {
      id: 6,
      icon: CheckCircle,
      title: 'Results-Driven',
      description: 'Every project is focused on delivering measurable results and business growth',
      color: 'from-cyan-500/20 to-cyan-600/20',
    },
  ];

  const whyTrust = [
    {
      category: 'Communication',
      benefits: [
        'Clear, transparent updates',
        'Regular progress reports',
        'Responsive support team',
        'Open feedback channels',
      ],
    },
    {
      category: 'Quality',
      benefits: [
        'Rigorous testing protocols',
        'Industry best practices',
        'Premium design standards',
        'Performance optimization',
      ],
    },
    {
      category: 'Support',
      benefits: [
        'Post-launch assistance',
        'Ongoing maintenance',
        '24/7 emergency support',
        'Training & documentation',
      ],
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">What Makes Us Different</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our clients trust us because of our commitment to excellence, innovation, and results
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 animate-slide-up">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={reason.id}
                className="group relative p-8 rounded-2xl border border-dark-700 hover:border-blue-500/50 transition-all duration-500 overflow-hidden hover:shadow-xl hover:shadow-blue-500/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-40 group-hover:opacity-70 transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/20 transition-all duration-300">
                    <IconComponent size={28} className="text-blue-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>

                  {/* Description */}
                  <p className="text-gray-300 text-sm leading-relaxed">{reason.description}</p>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-2xl transition-all duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Trust Breakdown */}
        <div className="grid md:grid-cols-3 gap-8 animate-fade-in">
          {whyTrust.map((item, index) => (
            <div
              key={item.category}
              className="p-8 rounded-2xl border border-dark-700 hover:border-blue-500/50 transition-all duration-300 bg-dark-800/50 backdrop-blur-sm group hover:shadow-xl hover:shadow-blue-500/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">{item.category}</h3>
              <ul className="space-y-4">
                {item.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
