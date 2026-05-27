import { Briefcase, Target } from 'lucide-react';

export default function SocialProof() {
  const brands = [
    'TechStart',
    'Digital Innovations',
    'Global Brands',
    'Innovation Labs',
    'Premium Retail',
    'NextGen Solutions',
    'Sports Brand Co',
    'Restaurant Group',
    'Fashion & Lifestyle',
  ];

  const projectHighlights = [
    {
      id: 1,
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
      title: 'E-Commerce Platform',
      engagement: '5K+ Daily Users',
    },
    {
      id: 2,
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1512941691920-25bda97c0788?w=400&h=300&fit=crop',
      title: 'Fitness Tracking App',
      engagement: '500K+ Downloads',
    },
    {
      id: 3,
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      title: 'Brand Identity System',
      engagement: '12+ Projects Using',
    },
    {
      id: 4,
      category: 'Digital Marketing',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      title: 'Social Media Campaign',
      engagement: '3.2M Reach',
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Social Proof</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Trusted By Leading Brands</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            See the businesses that have partnered with Wise Tech for digital transformation
          </p>
        </div>

        {/* Brands Grid */}
        <div className="mb-20 animate-slide-up">
          <h3 className="text-xl font-bold text-white mb-8 text-center">Our Client Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all duration-300 bg-dark-800/50 backdrop-blur-sm text-center group hover:shadow-lg hover:shadow-blue-500/10 cursor-pointer"
              >
                <Briefcase size={24} className="text-blue-400 mx-auto mb-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                <p className="text-gray-300 font-medium text-sm">{brand}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Highlights */}
        <div className="animate-fade-in">
          <h3 className="text-xl font-bold text-white mb-8 text-center">Featured Project Outcomes</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectHighlights.map((project, index) => (
              <div
                key={project.id}
                className="group relative rounded-2xl overflow-hidden h-72 cursor-pointer hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent opacity-70 group-hover:opacity-60 transition-opacity duration-300"></div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600/80 backdrop-blur-sm rounded-full text-blue-100 text-xs font-semibold z-10">
                  {project.category}
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <h4 className="text-lg font-bold mb-2">{project.title}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-200">
                    <Target size={14} />
                    {project.engagement}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mt-20 grid md:grid-cols-4 gap-6 animate-slide-up">
          <div className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all text-center group hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-3xl font-bold text-blue-400 mb-2">150+</div>
            <p className="text-gray-400 text-sm">Projects Delivered</p>
          </div>
          <div className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all text-center group hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-3xl font-bold text-purple-400 mb-2">12+</div>
            <p className="text-gray-400 text-sm">Industries Served</p>
          </div>
          <div className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all text-center group hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-3xl font-bold text-green-400 mb-2">98%</div>
            <p className="text-gray-400 text-sm">Client Satisfaction</p>
          </div>
          <div className="p-6 rounded-xl border border-dark-700 hover:border-blue-500/50 transition-all text-center group hover:shadow-lg hover:shadow-blue-500/10">
            <div className="text-3xl font-bold text-pink-400 mb-2">8+</div>
            <p className="text-gray-400 text-sm">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}
