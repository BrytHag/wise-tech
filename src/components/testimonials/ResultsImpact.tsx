import { TrendingUp, Users, Zap, Award } from 'lucide-react';

export default function ResultsImpact() {
  const results = [
    {
      id: 1,
      icon: TrendingUp,
      metric: '340%',
      label: 'Average Growth',
      description: 'Increase in online visibility and engagement',
      color: 'from-green-500/20 to-green-600/20',
    },
    {
      id: 2,
      icon: Users,
      metric: '250+',
      label: 'Active Clients',
      description: 'Businesses transformed across Africa',
      color: 'from-blue-500/20 to-blue-600/20',
    },
    {
      id: 3,
      icon: Zap,
      metric: '48h',
      label: 'Avg Launch',
      description: 'Fast turnaround on projects',
      color: 'from-purple-500/20 to-purple-600/20',
    },
    {
      id: 4,
      icon: Award,
      metric: '12+',
      label: 'Awards Won',
      description: 'Industry recognition and accolades',
      color: 'from-orange-500/20 to-orange-600/20',
    },
  ];

  const impactAreas = [
    {
      category: 'Visibility',
      results: [
        'Increased Google Rankings',
        'Better Social Media Presence',
        'Improved Brand Awareness',
        'Higher Website Traffic',
      ],
    },
    {
      category: 'Engagement',
      results: [
        'More Customer Interactions',
        'Higher Conversion Rates',
        'Better User Experience',
        'Improved Customer Retention',
      ],
    },
    {
      category: 'Business',
      results: [
        'Increased Revenue',
        'More Sales Leads',
        'Better ROI',
        'Competitive Advantage',
      ],
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Real Results</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Measurable Impact</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See the tangible results we deliver for our clients
          </p>
        </div>

        {/* Main Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 animate-slide-up">
          {results.map((result, index) => {
            const IconComponent = result.icon;
            return (
              <div
                key={result.id}
                className={`group relative p-8 rounded-2xl border border-dark-700 hover:border-blue-500/50 transition-all duration-500 overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-blue-500/20`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${result.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/20 transition-all duration-300">
                    <IconComponent size={24} className="text-blue-300" />
                  </div>

                  {/* Metric */}
                  <div className="text-4xl font-bold text-white mb-2">{result.metric}</div>
                  <h3 className="text-lg font-bold text-white mb-1">{result.label}</h3>
                  <p className="text-gray-400 text-sm">{result.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Impact Areas */}
        <div className="grid md:grid-cols-3 gap-8 animate-fade-in">
          {impactAreas.map((area, index) => (
            <div
              key={area.category}
              className="p-8 rounded-2xl border border-dark-700 hover:border-blue-500/50 transition-all duration-300 bg-dark-800/50 backdrop-blur-sm group hover:shadow-xl hover:shadow-blue-500/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">{area.category}</h3>
              <ul className="space-y-4">
                {area.results.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 p-8 rounded-2xl border border-dark-700 bg-dark-800/50 backdrop-blur-sm text-center animate-fade-in">
          <h3 className="text-2xl font-bold text-white mb-3">Your Success Is Our Mission</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We don't just deliver projects—we partner with you to achieve real, measurable business growth and digital transformation
          </p>
        </div>
      </div>
    </section>
  );
}
