import { TrendingUp } from 'lucide-react';

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      title: 'E-Commerce Transformation',
      client: 'Fashion Retail Brand',
      challenge: 'Legacy system was slow, outdated, and losing market share to competitors',
      solution: 'Built modern React-based e-commerce platform with AI recommendations',
      results: [
        { metric: '340%', label: 'Sales Increase' },
        { metric: '85%', label: 'Cart Completion Rate' },
        { metric: '2.1s', label: 'Page Load Time' },
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-adf4198c838d?w=800&h=600&fit=crop',
      color: 'from-green-500/10 to-emerald-600/10',
    },
    {
      id: 2,
      title: 'Mobile App Launch',
      client: 'Fitness Startup',
      challenge: 'Needed cross-platform app to reach iOS and Android users simultaneously',
      solution: 'Developed React Native app with Firebase backend and machine learning features',
      results: [
        { metric: '500K+', label: 'App Downloads' },
        { metric: '4.8★', label: 'App Store Rating' },
        { metric: '45%', label: 'Daily Active Users' },
      ],
      image: 'https://images.unsplash.com/photo-1512941691920-25bda97c0788?w=800&h=600&fit=crop',
      color: 'from-purple-500/10 to-pink-600/10',
    },
    {
      id: 3,
      title: 'Brand Repositioning',
      client: 'Tech Company',
      challenge: 'Outdated brand identity was not resonating with target market',
      solution: 'Created comprehensive brand strategy with new visual identity and guidelines',
      results: [
        { metric: '156%', label: 'Brand Awareness' },
        { metric: '92%', label: 'Brand Preference' },
        { metric: '3.2M', label: 'Social Reach' },
      ],
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      color: 'from-blue-500/10 to-indigo-600/10',
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Success Stories</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Premium Case Studies</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real results from real clients. See how we've transformed their digital presence
          </p>
        </div>

        {/* Case Studies */}
        <div className="space-y-12 animate-slide-up">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className={`group relative grid md:grid-cols-2 gap-8 items-center p-8 md:p-12 rounded-2xl border border-dark-700 hover:border-blue-500/50 transition-all duration-500 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
              style={{
                background: `linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(30, 41, 59, 0.5))`,
              }}
            >
              {/* Image */}
              <div className={`relative overflow-hidden rounded-xl h-72 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 mix-blend-multiply"></div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="mb-4">
                  <span className="text-blue-400 text-sm font-semibold">Case Study {index + 1}</span>
                  <h3 className="text-3xl font-bold text-white mt-2 mb-2">{study.title}</h3>
                  <p className="text-gray-400 font-medium">{study.client}</p>
                </div>

                {/* Challenge */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-2">The Challenge</h4>
                  <p className="text-gray-300 leading-relaxed">{study.challenge}</p>
                </div>

                {/* Solution */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-2">Our Solution</h4>
                  <p className="text-gray-300 leading-relaxed">{study.solution}</p>
                </div>

                {/* Results */}
                <div>
                  <h4 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-4">Results</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="bg-dark-800/50 border border-dark-700 rounded-lg p-4 hover:border-blue-500/50 transition-all">
                        <div className="text-2xl font-bold text-blue-400 flex items-center gap-2">
                          <TrendingUp size={20} />
                          {result.metric}
                        </div>
                        <div className="text-gray-400 text-sm mt-1">{result.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
