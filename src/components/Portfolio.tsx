import { ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AmbientParticles from './transitions/AmbientParticles';

export default function Portfolio() {
  const navigate = useNavigate();
  const projects = [
    {
      id: 1,
      title: 'CloudFlow Pro',
      category: 'Web Development',
      description: 'Enterprise cloud management platform with real-time analytics and dashboard',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop',
      tags: ['React', 'Node.js', 'AWS'],
    },
    {
      id: 2,
      title: 'FitTrack Mobile',
      category: 'Mobile App',
      description: 'Comprehensive fitness tracking app with AI-powered workout recommendations',
      image: 'https://images.unsplash.com/photo-1512941691920-25bda97c0788?w=500&h=300&fit=crop',
      tags: ['React Native', 'Firebase', 'ML'],
    },
    {
      id: 3,
      title: 'RetailHub Dashboard',
      category: 'Web Development',
      description: 'Advanced e-commerce dashboard for inventory and sales management',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4198c838d?w=500&h=300&fit=crop',
      tags: ['Next.js', 'PostgreSQL', 'Stripe'],
    },
    {
      id: 4,
      title: 'DesignStudio Branding',
      category: 'Branding',
      description: 'Complete brand identity including logo, guidelines, and marketing materials',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=300&fit=crop',
      tags: ['Branding', 'Design', 'Strategy'],
    },
    {
      id: 5,
      title: 'MarketPulse Analytics',
      category: 'Web Development',
      description: 'Real-time market analysis tool with predictive algorithms',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
      tags: ['Vue.js', 'Python', 'Tableau'],
    },
    {
      id: 6,
      title: 'SocialSync Platform',
      category: 'Web Development',
      description: 'Social media management platform for multi-channel campaigns',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop',
      tags: ['React', 'GraphQL', 'MongoDB'],
    },
  ];

  return (
    <section id="portfolio" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background ambient particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 opacity-20">
          <AmbientParticles count={14} intensity="light" color="blue" />
        </div>
      </div>
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-32 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Recent Work</span>
          <h2 className="section-title mt-2">Our Latest Projects</h2>
          <p className="section-subtitle">
            Showcase of our recent work across various industries and technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden bg-dark-800 h-64">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="relative bg-dark-800 border border-dark-700 group-hover:border-blue-500/50 transition-all duration-300 p-6">
                <span className="inline-block px-3 py-1 bg-blue-600/20 border border-blue-500/50 rounded-full text-blue-300 text-xs font-medium mb-3">
                  {project.category}
                </span>

                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs text-gray-500 bg-dark-900/50 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <button onClick={() => navigate('/portfolio')} className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-semibold group/link">
                  View Project <ExternalLink size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <button onClick={() => navigate('/portfolio')} className="btn-secondary">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
