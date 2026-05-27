import { Code2, Smartphone, Palette, Cloud, Database, Zap } from 'lucide-react';

export default function TechnologiesSection() {
  const technologies = [
    {
      category: 'Frontend',
      icon: Code2,
      tools: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vue.js', 'Vite'],
      color: 'from-blue-500/20 to-blue-600/20',
      borderColor: 'border-blue-500/30',
    },
    {
      category: 'Mobile',
      icon: Smartphone,
      tools: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo', 'Firebase'],
      color: 'from-purple-500/20 to-purple-600/20',
      borderColor: 'border-purple-500/30',
    },
    {
      category: 'Design & Creative',
      icon: Palette,
      tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro'],
      color: 'from-pink-500/20 to-pink-600/20',
      borderColor: 'border-pink-500/30',
    },
    {
      category: 'Backend',
      icon: Cloud,
      tools: ['Node.js', 'Python', 'Express', 'Django', 'GraphQL', 'REST APIs'],
      color: 'from-green-500/20 to-green-600/20',
      borderColor: 'border-green-500/30',
    },
    {
      category: 'Database & Storage',
      icon: Database,
      tools: ['PostgreSQL', 'MongoDB', 'Firebase', 'AWS S3', 'Redis', 'Supabase'],
      color: 'from-orange-500/20 to-orange-600/20',
      borderColor: 'border-orange-500/30',
    },
    {
      category: 'DevOps & Tools',
      icon: Zap,
      tools: ['AWS', 'Docker', 'GitHub', 'CI/CD', 'Google Analytics', 'Stripe'],
      color: 'from-red-500/20 to-red-600/20',
      borderColor: 'border-red-500/30',
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Our Toolkit</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Modern Tech Stack</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We use cutting-edge technologies and industry-leading tools to build premium digital solutions
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {technologies.map((tech, index) => {
            const IconComponent = tech.icon;
            return (
              <div
                key={tech.category}
                className={`group relative p-8 rounded-2xl border ${tech.borderColor} hover:border-opacity-100 transition-all duration-500 overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-blue-500/20`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:bg-white/20 transition-all duration-300">
                    <IconComponent size={24} className="text-blue-300" />
                  </div>

                  {/* Category Title */}
                  <h3 className="text-xl font-bold text-white mb-4">{tech.category}</h3>

                  {/* Tools */}
                  <div className="flex flex-wrap gap-2">
                    {tech.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 text-xs font-medium text-gray-200 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 cursor-default"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 rounded-2xl transition-all duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Info */}
        <div className="mt-16 p-8 rounded-2xl border border-dark-700 bg-dark-800/50 backdrop-blur-sm text-center animate-fade-in">
          <h3 className="text-2xl font-bold text-white mb-3">Always Learning</h3>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our team stays current with emerging technologies and industry trends to deliver cutting-edge solutions that keep your business ahead of the competition
          </p>
        </div>
      </div>
    </section>
  );
}
