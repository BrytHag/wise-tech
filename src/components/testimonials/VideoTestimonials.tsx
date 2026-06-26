export default function VideoTestimonials() {
  const videos = [
    {
      id: 1,
      title: "Sarah's Success Story",
      subtitle: "CEO, TechStart Ventures",
      youtubeId: "dQw4w9WgXcQ",
    },
    {
      id: 2,
      title: "Michael's Project Journey",
      subtitle: "Founder, Digital Innovations",
      youtubeId: "dQw4w9WgXcQ",
    },
    {
      id: 3,
      title: "Emily's ROI Results",
      subtitle: "Director of Marketing, Global Brands",
      youtubeId: "dQw4w9WgXcQ",
    },
  ];

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
            Video Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            See It In Their Words
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Hear directly from clients about their experience working with Wise
            Tech.
          </p>
        </div>

        {/* Videos */}
        <div className="grid md:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-dark-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-dark-700"
            >
              <div className="h-[350px]">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="p-5">
                <h3 className="text-white font-bold text-lg">
                  {video.title}
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  {video.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">
            Want to share your success story? We'd love to hear from you.
          </p>

          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-semibold">
            Submit Your Video
          </button>
        </div>
      </div>
    </section>
  );
}