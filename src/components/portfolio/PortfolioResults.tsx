import { Star, MessageCircle } from 'lucide-react';

export default function PortfolioResults() {
  const results = [
    {
      metric: '150+',
      label: 'Projects Delivered',
      description: 'Across 12+ industries and markets',
    },
    {
      metric: '98%',
      label: 'Client Satisfaction',
      description: 'Consistent 5-star feedback and reviews',
    },
    {
      metric: '8+',
      label: 'Years Experience',
      description: 'Building digital solutions since 2016',
    },
    {
      metric: '45%',
      label: 'Average Revenue Growth',
      description: 'For clients implementing our solutions',
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, Fashion Retail Co.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      text: 'Wise Tech transformed our online presence completely. Our sales increased by over 300% after the new website launch. Truly exceptional work.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Marcus Chen',
      role: 'Founder, FitTech Startup',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      text: 'The mobile app developed exceeded all expectations. The team understood our vision perfectly and delivered beyond what we imagined.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Amina Patel',
      role: 'Marketing Director, Global Brand',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      text: 'Their branding work gave us the modern identity we needed. The entire brand refresh has resonated perfectly with our target market.',
      rating: 5,
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Results Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 animate-slide-up">
          {results.map((result, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl border border-dark-700 hover:border-blue-500/50 transition-all duration-300 bg-dark-800/50 backdrop-blur-sm group cursor-pointer hover:shadow-xl hover:shadow-blue-500/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text mb-3 group-hover:from-blue-300 group-hover:to-purple-500 transition-all duration-300">
                {result.metric}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{result.label}</h3>
              <p className="text-gray-400 text-sm">{result.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Client Feedback</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">What Our Clients Say</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Real testimonials from satisfied clients who've experienced Wise Tech's impact
            </p>
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-6 animate-slide-up">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="p-8 rounded-2xl border border-dark-700 hover:border-blue-500/50 transition-all duration-300 bg-dark-800/50 backdrop-blur-sm group hover:shadow-xl hover:shadow-blue-500/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Quote Icon */}
                <MessageCircle size={28} className="text-blue-400 mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />

                {/* Testimonial Text */}
                <p className="text-gray-300 mb-6 leading-relaxed italic">"{testimonial.text}"</p>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Client Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-dark-700">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500/50"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                    <p className="text-gray-400 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center p-8 rounded-2xl border border-dark-700 bg-dark-800/50 backdrop-blur-sm animate-fade-in">
          <h3 className="text-2xl font-bold text-white mb-2">Trusted by Leading Brands</h3>
          <p className="text-gray-400">
            From startups to established corporations, businesses across Africa trust Wise Tech to deliver exceptional digital solutions
          </p>
        </div>
      </div>
    </section>
  );
}
