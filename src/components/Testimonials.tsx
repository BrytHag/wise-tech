import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AmbientParticles from './transitions/AmbientParticles';

import client1 from '../assets/testimonials/client1.jpeg';
import client2 from '../assets/testimonials/client2.jfif';
import client3 from '../assets/testimonials/client3.webp';
import client4 from '../assets/testimonials/client4.webp';
import client5 from '../assets/testimonials/client5.jpg';
import client6 from '../assets/testimonials/founder.png';

export default function Testimonials() {
  const navigate = useNavigate();

  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'CEO, TechStart Ventures',
      image: client1,
      content:
        "WISE TECH transformed our vision into reality. Their team's expertise and dedication were instrumental in launching our platform. Highly recommended!",
      rating: 5,
    },
    {
      name: 'Michael Chen',
      title: 'Founder, Digital Innovations',
      image: client2,
      content:
        'Working with WISE TECH was seamless. They understood our requirements perfectly and delivered beyond expectations. The quality is exceptional.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      title: 'Director of Marketing, Global Brands',
      image: client3,
      content:
        'Their digital marketing strategies increased our ROI by 300%. The team is professional, creative, and results-driven. A true partner in growth.',
      rating: 5,
    },
    {
      name: 'David Park',
      title: 'CTO, Innovation Labs',
      image: client4,
      content:
        'Technical excellence combined with creative design. WISE TECH delivered a mobile app that our users absolutely love. Highly professional team.',
      rating: 5,
    },
    {
      name: 'Lisa Anderson',
      title: 'Owner, Premium Retail Co',
      image: client5,
      content:
        "The branding work was transformative for our company. They captured our essence and created an identity we're proud to showcase.",
      rating: 5,
    },
    {
      name: 'James Wilson',
      title: 'Product Manager, NextGen Solutions',
      image: client6,
      content:
        'From concept to deployment, every step was handled professionally. The final product exceeded all our expectations. Fantastic work!',
      rating: 5,
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative py-20 md:py-32 bg-gradient-to-b from-dark-900 to-dark-950 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 right-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

        <div className="absolute bottom-0 left-1/4 w-80 h-80 opacity-20">
          <AmbientParticles
            count={12}
            intensity="light"
            color="purple"
          />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
            Client Success
          </span>

          <h2 className="section-title mt-2">
            What Our Clients Say
          </h2>

          <p className="section-subtitle">
            Hear from companies we've partnered with to transform their digital
            presence
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 mb-6 flex-grow leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-dark-700">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <div className="font-semibold text-white">
                      {testimonial.name}
                    </div>

                    <div className="text-sm text-gray-500">
                      {testimonial.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div
          className="text-center mt-16 animate-fade-in"
          style={{ animationDelay: '0.6s' }}
        >
          <button
            onClick={() => navigate('/testimonials')}
            className="btn-secondary"
          >
            See More Reviews
          </button>
        </div>
      </div>
    </section>
  );
}