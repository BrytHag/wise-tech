import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'TechFlow Dashboard',
      category: 'Websites',
      filterTags: ['All', 'Websites'],
      description: 'Enterprise SaaS platform dashboard',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
      tags: ['React', 'TypeScript', 'Node.js'],
      color: 'from-blue-500/20 to-blue-600/20',
    },
    {
      id: 2,
      title: 'FitTrack Pro',
      category: 'Mobile Apps',
      filterTags: ['All', 'Apps'],
      description: 'AI-powered fitness tracking mobile app',
      image: 'https://images.unsplash.com/photo-1512941691920-25bda97c0788?w=800&h=500&fit=crop',
      tags: ['React Native', 'Firebase', 'ML'],
      color: 'from-purple-500/20 to-purple-600/20',
    },
    {
      id: 3,
      title: 'Brand Identity System',
      category: 'Branding',
      filterTags: ['All', 'Branding'],
      description: 'Complete visual identity & guidelines',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
      tags: ['Branding', 'Design', 'Figma'],
      color: 'from-pink-500/20 to-pink-600/20',
    },
    {
      id: 4,
      title: 'E-Commerce Platform',
      category: 'Websites',
      filterTags: ['All', 'Websites'],
      description: 'Modern e-commerce store with payments',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4198c838d?w=800&h=500&fit=crop',
      tags: ['Next.js', 'Stripe', 'PostgreSQL'],
      color: 'from-green-500/20 to-green-600/20',
    },
    {
      id: 5,
      title: 'Digital Marketing Campaign',
      category: 'Marketing',
      filterTags: ['All', 'Marketing'],
      description: 'Multi-channel social media campaign',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop',
      tags: ['Social Media', 'Analytics', 'Content'],
      color: 'from-orange-500/20 to-orange-600/20',
    },
    {
      id: 6,
      title: 'Corporate Video Production',
      category: 'Video',
      filterTags: ['All', 'Video'],
      description: 'Professional branded video content',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
      tags: ['Video', 'Editing', 'Motion Graphics'],
      color: 'from-red-500/20 to-red-600/20',
    },
    {
      id: 7,
      title: 'Restaurant Website',
      category: 'Websites',
      filterTags: ['All', 'Websites'],
      description: 'Interactive restaurant showcase site',
      image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&h=500&fit=crop',
      tags: ['React', 'Tailwind', 'Animation'],
      color: 'from-yellow-500/20 to-yellow-600/20',
    },
    {
      id: 8,
      title: 'Sports Brand Design',
      category: 'Branding',
      filterTags: ['All', 'Branding'],
      description: 'Athletic brand visual identity',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop',
      tags: ['Branding', 'Logo', 'Design System'],
      color: 'from-indigo-500/20 to-indigo-600/20',
    },
    {
      id: 9,
      title: 'Social Media Strategy',
      category: 'Marketing',
      filterTags: ['All', 'Marketing'],
      description: 'Influencer & content marketing campaign',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=500&fit=crop',
      tags: ['Strategy', 'Content', 'Analytics'],
      color: 'from-cyan-500/20 to-cyan-600/20',
    },
  ];

  const filters = ['All', 'Websites', 'Apps', 'Branding', 'Marketing', 'Video'];

  const filteredProjects = projects.filter(
    (project) => activeFilter === 'All' || project.filterTags.includes(activeFilter)
  );

  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Featured Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Our Best Projects</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our portfolio of innovative digital solutions spanning websites, apps, branding, and digital campaigns
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 animate-slide-up">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/50'
                  : 'bg-dark-800 text-gray-300 hover:border-blue-500/50 border border-dark-700 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden h-96 cursor-pointer hover:shadow-2xl transition-all duration-500 hover:shadow-blue-500/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-multiply`}></div>
              </div>

              {/* Dark Overlay - appears on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Content Container */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
                {/* Category Badge */}
                <div className="flex justify-between items-start">
                  <span className="inline-block px-3 py-1 bg-blue-600/80 backdrop-blur-sm rounded-full text-blue-100 text-xs font-semibold">
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight size={20} className="text-white" />
                  </div>
                </div>

                {/* Title and Description */}
                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-200 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-white/10 backdrop-blur-sm rounded text-gray-200 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full font-semibold transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 group flex items-center gap-2 mx-auto">
            View Complete Portfolio
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
