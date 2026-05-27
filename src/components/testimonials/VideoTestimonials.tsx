import { Play, VideoIcon } from 'lucide-react';

export default function VideoTestimonials() {
  const videos = [
    {
      id: 1,
      title: 'Sarah\'s Success Story',
      subtitle: 'CEO, TechStart Ventures',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop',
      duration: '2:34',
    },
    {
      id: 2,
      title: 'Michael\'s Project Journey',
      subtitle: 'Founder, Digital Innovations',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=450&fit=crop',
      duration: '3:12',
    },
    {
      id: 3,
      title: 'Emily\'s ROI Results',
      subtitle: 'Director of Marketing, Global Brands',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4198c838d?w=800&h=450&fit=crop',
      duration: '2:45',
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Video Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">See It In Their Words</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Premium video testimonials from our most satisfied clients
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 animate-slide-up">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-80"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Video Background */}
              <div className="absolute inset-0">
                <img
                  src={video.image}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-70 group-hover:opacity-60 transition-opacity duration-300"></div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-xl shadow-blue-600/50 group-hover:scale-110 transition-transform duration-300">
                  <Play size={32} className="text-white fill-white ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-dark-950/80 backdrop-blur-sm rounded-full text-white text-sm font-semibold flex items-center gap-1 z-10">
                <VideoIcon size={14} />
                {video.duration}
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-bold mb-1">{video.title}</h3>
                <p className="text-gray-200 text-sm">{video.subtitle}</p>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-blue-500/0 group-hover:border-blue-500/50 rounded-2xl transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <p className="text-gray-400 mb-6">
            Want to share your success story? We'd love to feature your testimonial!
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full font-semibold transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50">
            Submit Your Video
          </button>
        </div>
      </div>
    </section>
  );
}
