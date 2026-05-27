import { Zap, Palette, Users, Smartphone, Globe, Rocket } from 'lucide-react';

export default function WhyWorkWithUs() {
  const reasons = [
    {
      icon: Zap,
      title: 'Fast Communication',
      description: 'We respond within 24 hours. Your questions are important to us and we prioritize quick turnaround.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Palette,
      title: 'Modern Premium Design',
      description: 'Stunning, award-quality visuals that represent your brand and impress your clients.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Users,
      title: 'Personalized Solutions',
      description: 'We tailor every project to your unique business needs, goals, and market context.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Development',
      description: 'All projects are optimized for mobile, tablet, and desktop. Performance is guaranteed.',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      icon: Globe,
      title: 'African Market Experts',
      description: 'We understand your market intimately and build solutions that work for your people.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Rocket,
      title: 'Results-Driven Approach',
      description: 'Every solution is built to deliver measurable growth and real business impact.',
      color: 'from-red-500 to-pink-500',
    },
  ];

  return (
    <section className="py-12 md:py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-purple-600/5"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="section-title text-3xl md:text-4xl">Why Work With Wise Tech?</h2>
          <p className="section-subtitle text-base md:text-lg mt-4">We're not just another agency. Here's what makes us different.</p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-6"></div>
        </div>

        {/* Trust Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={index}
                className="group card p-6 md:p-8 animate-slide-up hover:shadow-xl hover:shadow-blue-500/10 hover:scale-105 transition-all duration-300 active:scale-95"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Icon Background with glow */}
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${reason.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <IconComponent size={24} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors line-clamp-2">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-300 transition-colors">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
