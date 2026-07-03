import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Mail, ArrowRight, CheckCircle, ChevronDown } from 'lucide-react';
import AmbientBackground from './AmbientBackground';
import { GlowDivider, ParticleTransition, MotionIndicator, BlurToClear } from './transitions';

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}</span>;
}

export default function ContactPage() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    description: '',
    contactMethod: 'whatsapp',
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (!hash) return;

    const targetId = hash === 'email-contact' ? 'project-form' : hash;
    const timeoutId = window.setTimeout(() => {
      const element = document.getElementById(targetId);
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);

    return () => window.clearTimeout(timeoutId);
  }, [location.hash]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactMethodChange = (method: 'whatsapp' | 'email' | 'phone') => {
    setFormData((prev) => ({
      ...prev,
      contactMethod: method,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');

    try {
      if (formData.contactMethod === 'whatsapp') {
        // Generate WhatsApp message
        const message = encodeURIComponent(
          `Hello Wise Tech,\n\n` +
          `I'm ${formData.fullName} from ${formData.company}.\n\n` +
          `I'm interested in: ${formData.service}\n\n` +
          `Project Details: ${formData.description}\n\n` +
          `Contact Me:\nEmail: ${formData.email}\nPhone: ${formData.phone}`
        );
        const whatsappUrl = `https://wa.me/1234567890?text=${message}`;
        window.open(whatsappUrl, '_blank');
        setSubmitStatus('success');
      } else if (formData.contactMethod === 'email') {
        // In production, this would call your backend API
        console.log('Email submission:', formData);
        setTimeout(() => {
          setSubmitStatus('success');
        }, 1500);
      } else {
        // Phone call confirmation
        console.log('Phone call request:', formData);
        setTimeout(() => {
          setSubmitStatus('success');
        }, 1500);
      }

      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          description: '',
          contactMethod: 'whatsapp',
        });
        setSubmitStatus('idle');
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 2000);
    }
  };

  const services = [
    'Website Design & Development',
    'Mobile App Development',
    'Digital Marketing',
    'Branding & Graphic Design',
    'Social Media Management',
    'SEO Optimization',
    'Video Production & Content Creation',
    'Business Automation Solutions',
  ];

  const whatsappNumber = '+256766401066';
  const phoneNumber = '+256766401066';

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-dark-950 text-white relative">
      <AmbientBackground intensity="subtle" />

      {/* ======================================== */}
      {/* SECTION 1: HERO */}
      {/* ======================================== */}
      <section className="relative min-h-[70vh] flex items-center justify-center pt-32 pb-16 md:pb-24 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-blue-400/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in">
            Let's Talk About Your <span className="text-transparent bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text">Project</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 mb-12 animate-fade-in max-w-3xl mx-auto" style={{ animationDelay: '0.1s' }}>
            Whether you need a website, mobile application, branding, digital marketing, content creation, SEO, or business automation solution, our team is ready to help.
          </p>
        </div>
      </section>

      {/* ======================================== */}
      {/* SECTION 2: CONTACT OPTIONS */}
      {/* ======================================== */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 animate-slide-up">
            {/* Card 1: WhatsApp */}
            <button
              onClick={() => scrollToSection('whatsapp-contact')}
              className="group card p-8 hover:border-blue-400/50 transition-all duration-300 cursor-pointer text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors">
                  <MessageCircle className="text-green-400" size={32} />
                </div>
                <ArrowRight size={20} className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">WhatsApp Us</h3>
              <p className="text-gray-400">Chat directly with our team for fast responses, project discussions, and support.</p>
            </button>

            {/* Card 2: Phone */}
            <button
              onClick={() => scrollToSection('phone-contact')}
              className="group card p-8 hover:border-blue-400/50 transition-all duration-300 cursor-pointer text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                  <Phone className="text-blue-400" size={32} />
                </div>
                <ArrowRight size={20} className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Call Us</h3>
              <p className="text-gray-400">Speak directly with our team regarding your project requirements and business goals.</p>
            </button>

            {/* Card 3: Email */}
            <button
              onClick={() => scrollToSection('project-form')}
              className="group card p-8 hover:border-blue-400/50 transition-all duration-300 cursor-pointer text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                  <Mail className="text-purple-400" size={32} />
                </div>
                <ArrowRight size={20} className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Email Us</h3>
              <p className="text-gray-400">Send detailed project requirements and receive a tailored solution.</p>
            </button>
          </div>
        </div>
      </section>

      {/* Transition */}
      <div className="py-6 md:py-8">
        <GlowDivider variant="default" showLabel label="Why trust us" />
      </div>

      {/* ======================================== */}
      {/* SECTION 3: TRUST SECTION */}
      {/* ======================================== */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Stat 1 */}
            <div className="card p-8 text-center hover:border-blue-400/50 transition-all animate-fade-in" style={{ animationDelay: '0s' }}>
              <div className="text-5xl md:text-6xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text mb-4">
                <AnimatedCounter end={150} />
                +
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Projects Completed</h3>
              <p className="text-gray-400">We've successfully delivered projects for businesses across Africa</p>
            </div>

            {/* Stat 2 */}
            <div className="card p-8 text-center hover:border-blue-400/50 transition-all animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="text-5xl md:text-6xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text mb-4">
                <AnimatedCounter end={98} />%
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Client Satisfaction</h3>
              <p className="text-gray-400">Our clients consistently rate us highly for quality and professionalism</p>
            </div>

            {/* Stat 3 */}
            <div className="card p-8 text-center hover:border-blue-400/50 transition-all animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-5xl md:text-6xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text mb-4">
                <AnimatedCounter end={8} />
                +
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Years Experience</h3>
              <p className="text-gray-400">Over a decade of expertise in digital solutions and innovation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Transition */}
      <div className="py-8 md:py-12">
        <ParticleTransition density="normal" color="blue" />
        <MotionIndicator direction="down" animated />
      </div>

      {/* ======================================== */}
      {/* SECTION 4: PROJECT REQUEST FORM */}
      {/* ======================================== */}
      <section id="project-form" className="relative py-16 md:py-24 overflow-hidden scroll-mt-20">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Form Header */}
          <div className="mb-12 text-center animate-fade-in">
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">Lead Generation</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">Tell Us About Your Project</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Share your requirements and we'll recommend the best solution for your business.
            </p>
          </div>

          {/* Form Container */}
          <div className="card p-8 md:p-12 animate-slide-up">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Row 1: Name and Email */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              {/* Row 2: Phone and Company */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">Company Name *</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Service Needed *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all"
                >
                  <option value="">Select a service...</option>
                  {services.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Project Description */}
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Project Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/20 transition-all resize-none"
                  placeholder="Tell us about your project, goals, target audience, timeline, budget, and any specific requirements..."
                />
              </div>

              {/* Contact Method Selection */}
              <div>
                <label className="block text-sm font-semibold text-white mb-4">Preferred Contact Method *</label>
                <div className="grid md:grid-cols-3 gap-4">
                  {/* WhatsApp Option */}
                  <label className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="whatsapp"
                      checked={formData.contactMethod === 'whatsapp'}
                      onChange={() => handleContactMethodChange('whatsapp')}
                      className="sr-only"
                    />
                    <div className={`p-4 rounded-lg border-2 transition-all ${
                      formData.contactMethod === 'whatsapp'
                        ? 'border-green-400 bg-green-400/10'
                        : 'border-dark-700 bg-dark-800 hover:border-green-400/50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <MessageCircle size={20} className={formData.contactMethod === 'whatsapp' ? 'text-green-400' : 'text-gray-400'} />
                        <span className={formData.contactMethod === 'whatsapp' ? 'text-white font-semibold' : 'text-gray-400'}>WhatsApp</span>
                      </div>
                    </div>
                  </label>

                  {/* Email Option */}
                  <label className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="email"
                      checked={formData.contactMethod === 'email'}
                      onChange={() => handleContactMethodChange('email')}
                      className="sr-only"
                    />
                    <div className={`p-4 rounded-lg border-2 transition-all ${
                      formData.contactMethod === 'email'
                        ? 'border-blue-400 bg-blue-400/10'
                        : 'border-dark-700 bg-dark-800 hover:border-blue-400/50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Mail size={20} className={formData.contactMethod === 'email' ? 'text-blue-400' : 'text-gray-400'} />
                        <span className={formData.contactMethod === 'email' ? 'text-white font-semibold' : 'text-gray-400'}>Email</span>
                      </div>
                    </div>
                  </label>

                  {/* Phone Option */}
                  <label className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="phone"
                      checked={formData.contactMethod === 'phone'}
                      onChange={() => handleContactMethodChange('phone')}
                      className="sr-only"
                    />
                    <div className={`p-4 rounded-lg border-2 transition-all ${
                      formData.contactMethod === 'phone'
                        ? 'border-purple-400 bg-purple-400/10'
                        : 'border-dark-700 bg-dark-800 hover:border-purple-400/50'
                    }`}>
                      <div className="flex items-center gap-3">
                        <Phone size={20} className={formData.contactMethod === 'phone' ? 'text-purple-400' : 'text-gray-400'} />
                        <span className={formData.contactMethod === 'phone' ? 'text-white font-semibold' : 'text-gray-400'}>Phone</span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitStatus === 'loading'}
                className="btn-primary w-full flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed py-4 text-lg font-semibold transition-all"
              >
                {submitStatus === 'loading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : submitStatus === 'success' ? (
                  <>
                    <CheckCircle size={20} />
                    Message Sent Successfully!
                  </>
                ) : submitStatus === 'error' ? (
                  <>
                    <span>✗</span>
                    Error Sending Message
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Transition: Form to WhatsApp - Enhanced CTA */}
      <div className="py-12 md:py-16 relative">
        <div className="flex flex-col items-center justify-center gap-6">
          <GlowDivider variant="subtle" />
          <div className="text-center px-4 animate-fade-in">
            <p className="text-lg text-gray-300 mb-4">Need a faster response?</p>
            <p className="text-sm text-gray-500 mb-6">Chat with us instantly on WhatsApp below</p>
            <button
              onClick={() => {
                const element = document.getElementById('whatsapp-contact');
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-blue-500/20 to-blue-400/10 border border-blue-400/50 rounded-full hover:border-blue-400 transition-all group hover:shadow-lg hover:shadow-blue-500/20"
            >
              <ChevronDown size={24} className="text-blue-400 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* ======================================== */}
      {/* SECTION 5: WHATSAPP CONTACT */}
      {/* ======================================== */}
      <section id="whatsapp-contact" className="relative py-16 md:py-24 overflow-hidden scroll-mt-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-8 animate-slide-up">
              <div>
                <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">Direct Communication</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">Chat With Us On WhatsApp</h2>
                <p className="text-xl text-gray-400">
                  Get quick responses and discuss your project directly with our team. Perfect for asking questions, discussing ideas, and getting started fast.
                </p>
              </div>

              {/* WhatsApp Details */}
              <div className="space-y-4">
                {/* Phone Number */}
                <div className="flex items-start gap-4 p-6 bg-dark-800/50 border border-dark-700/50 rounded-lg hover:border-green-400/30 transition-colors">
                  <div className="p-3 bg-green-500/20 rounded-lg flex-shrink-0">
                    <MessageCircle className="text-green-400" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">WhatsApp Number</h4>
                    <p className="text-gray-400">{whatsappNumber}</p>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-start gap-4 p-6 bg-dark-800/50 border border-dark-700/50 rounded-lg hover:border-blue-400/30 transition-colors">
                  <div className="p-3 bg-blue-500/20 rounded-lg flex-shrink-0">
                    <Clock size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Availability</h4>
                    <p className="text-gray-400">Monday - Friday, 9 AM - 6 PM (WAT)</p>
                  </div>
                </div>

                {/* Response Time */}
                <div className="flex items-start gap-4 p-6 bg-dark-800/50 border border-dark-700/50 rounded-lg hover:border-purple-400/30 transition-colors">
                  <div className="p-3 bg-purple-500/20 rounded-lg flex-shrink-0">
                    <Lightning size={24} className="text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Response Time</h4>
                    <p className="text-gray-400">Usually responds within 2 hours</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => {
                  const message = encodeURIComponent(
                    'Hi Wise Tech,\n\nI\'m interested in learning more about your services. Can we discuss my project?'
                  );
                  window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
                }}
                className="btn-primary inline-flex items-center gap-3 px-8 py-4 text-lg group"
              >
                <MessageCircle size={24} />
                Start WhatsApp Chat
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right: Visual */}
            <div className="relative h-80 md:h-96 bg-gradient-to-br from-green-600/20 to-emerald-600/10 rounded-2xl overflow-hidden flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-green-600/5 via-transparent to-emerald-600/5"></div>
              <div className="relative z-10">
                <MessageCircle size={120} className="text-green-400/20 mb-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transition */}
      <div className="py-8 md:py-12">
        <GlowDivider variant="subtle" />
      </div>

      {/* ======================================== */}
      {/* SECTION 6: PHONE CONTACT */}
      {/* ======================================== */}
      <section id="phone-contact" className="relative py-16 md:py-24 overflow-hidden scroll-mt-20">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Visual */}
            <div className="relative h-80 md:h-96 bg-gradient-to-br from-blue-600/20 to-cyan-600/10 rounded-2xl overflow-hidden flex items-center justify-center animate-fade-in order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-transparent to-cyan-600/5"></div>
              <div className="relative z-10">
                <Phone size={120} className="text-blue-400/20" />
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-8 animate-slide-up order-1 md:order-2">
              <div>
                <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">Voice Communication</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">Speak With Our Team</h2>
                <p className="text-xl text-gray-400">
                  Talk directly with us about your project, requirements, goals, and ideas. Our team is ready to answer all your questions.
                </p>
              </div>

              {/* Phone Details */}
              <div className="space-y-4">
                {/* Phone Number */}
                <div className="flex items-start gap-4 p-6 bg-dark-800/50 border border-dark-700/50 rounded-lg hover:border-blue-400/30 transition-colors">
                  <div className="p-3 bg-blue-500/20 rounded-lg flex-shrink-0">
                    <Phone className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Phone Number</h4>
                    <p className="text-gray-400">{phoneNumber}</p>
                  </div>
                </div>

                {/* Availability */}
                <div className="flex items-start gap-4 p-6 bg-dark-800/50 border border-dark-700/50 rounded-lg hover:border-blue-400/30 transition-colors">
                  <div className="p-3 bg-blue-500/20 rounded-lg flex-shrink-0">
                    <Clock size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Business Hours</h4>
                    <p className="text-gray-400">Monday - Friday, 9 AM - 6 PM (WAT)</p>
                  </div>
                </div>

                {/* Quick Response */}
                <div className="flex items-start gap-4 p-6 bg-dark-800/50 border border-dark-700/50 rounded-lg hover:border-blue-400/30 transition-colors">
                  <div className="p-3 bg-blue-500/20 rounded-lg flex-shrink-0">
                    <CheckCircle size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Request a Call</h4>
                    <p className="text-gray-400">Submit your details below and we'll call you at your preferred time</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => {
                  const formElement = document.getElementById('project-form');
                  formElement?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary inline-flex items-center gap-3 px-8 py-4 text-lg group"
              >
                <Phone size={24} />
                Request a Call
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Transition */}
      <div className="py-8 md:py-12">
        <GlowDivider variant="subtle" />
        <BlurToClear />
      </div>

      {/* Final CTA */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative card p-12 text-center overflow-hidden animate-slide-up">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                Choose your preferred way to reach out and let's begin your digital transformation journey today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    const message = encodeURIComponent(
                      'Hi Wise Tech,\n\nI\'m ready to discuss my project. When can we talk?'
                    );
                    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
                  }}
                  className="btn-secondary inline-flex items-center justify-center gap-2 group px-8 py-3 text-lg"
                >
                  <MessageCircle size={20} />
                  Chat Now
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => {
                    const phoneNumber = '+1 (555) 000-0001';
                    window.location.href = `tel:${phoneNumber}`;
                  }}
                  className="btn-primary inline-flex items-center justify-center gap-2 group px-8 py-3 text-lg"
                >
                  <Phone size={20} />
                  Call Us Today
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Helper icon components
function Clock(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}

function Lightning(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );
}
