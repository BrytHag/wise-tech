import { Star, Quote } from 'lucide-react';

export default function FeaturedTestimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Ventures',
      category: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      content: 'WISE TECH transformed our vision into reality. Their team\'s expertise and dedication were instrumental in launching our platform. Highly recommended!',
      rating: 5,
      achievement: 'Launched in 4 weeks',
      color: 'from-blue-500/20 to-blue-600/20',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Founder, Digital Innovations',
      category: 'Startup Founder',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      content: 'Working with WISE TECH was seamless. They understood our requirements perfectly and delivered beyond expectations. The quality is exceptional.',
      rating: 5,
      achievement: '300% growth',
      color: 'from-purple-500/20 to-purple-600/20',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Director of Marketing, Global Brands',
      category: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      content: 'Their digital marketing strategies increased our ROI by 300%. The team is professional, creative, and results-driven. A true partner in growth.',
      rating: 5,
      achievement: 'ROI: 340%',
      color: 'from-pink-500/20 to-pink-600/20',
    },
    {
      id: 4,
      name: 'David Park',
      role: 'CTO, Innovation Labs',
      category: 'Tech Leader',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      content: 'Technical excellence combined with creative design. WISE TECH delivered a mobile app that our users absolutely love. Highly professional team.',
      rating: 5,
      achievement: '4.8★ App Rating',
      color: 'from-green-500/20 to-green-600/20',
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      role: 'Owner, Premium Retail Co',
      category: 'Retail Owner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      content: 'The branding work was transformative for our company. They captured our essence and created an identity we\'re proud to showcase.',
      rating: 5,
      achievement: 'Brand refresh complete',
      color: 'from-orange-500/20 to-orange-600/20',
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Product Manager, NextGen Solutions',
      category: 'Product Manager',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      content: 'From concept to deployment, every step was handled professionally. The final product exceeded all our expectations. Fantastic work!',
      rating: 5,
      achievement: 'On-time delivery',
      color: 'from-indigo-500/20 to-indigo-600/20',
    },
    {
      id: 7,
      name: 'Amina Hassan',
      role: 'Creative Director, Sports Brand',
      category: 'Sports Brand',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      content: 'They created an athletic brand identity that resonates with our audience. The design system is clean, modern, and versatile.',
      rating: 5,
      achievement: 'Award-winning design',
      color: 'from-red-500/20 to-red-600/20',
    },
    {
      id: 8,
      name: 'Kofi Mensah',
      role: 'CEO, Restaurant Chain',
      category: 'Restaurant Owner',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      content: 'The restaurant website they built showcases our culinary excellence beautifully. Online bookings increased by 250%!',
      rating: 5,
      achievement: 'Bookings up 250%',
      color: 'from-yellow-500/20 to-yellow-600/20',
    },
    {
      id: 9,
      name: 'Zara Okafor',
      role: 'Founder, Fashion & Lifestyle',
      category: 'Personal Brand',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      content: 'My personal brand was elevated to a whole new level. They understood my vision and created a stunning digital presence.',
      rating: 5,
      achievement: '5K Instagram followers',
      color: 'from-cyan-500/20 to-cyan-600/20',
    },
  ];

  return (
    <section id="testimonials-list" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Client Stories</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Testimonials From Our Partners</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Read what our clients have to say about their experience working with Wise Tech
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative rounded-2xl overflow-hidden p-8 border border-dark-700 hover:border-blue-500/50 transition-all duration-500 h-full flex flex-col hover:shadow-xl hover:shadow-blue-500/20 bg-dark-800/50 backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-40 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none`}></div>

              {/* Quote Icon */}
              <Quote size={24} className="text-blue-400/50 mb-4 relative z-10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-200 mb-6 flex-grow relative z-10 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Achievement Badge */}
              <div className="mb-6 relative z-10">
                <span className="inline-block px-3 py-1 bg-blue-600/20 border border-blue-500/50 rounded-full text-blue-300 text-xs font-semibold">
                  ✓ {testimonial.achievement}
                </span>
              </div>

              {/* Author Section */}
              <div className="flex items-center gap-4 pt-6 border-t border-dark-700/50 relative z-10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-500/50"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{testimonial.name}</h4>
                  <p className="text-gray-400 text-xs">{testimonial.role}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-dark-700/50 rounded text-gray-400 text-xs">
                    {testimonial.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
