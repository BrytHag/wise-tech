import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Github } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-dark-900 border-t border-dark-700 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-20 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Brand Column */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text mb-4">
              WISE TECH
            </h3>
            <p className="text-gray-400 mb-6">
              Transforming ideas into innovative digital solutions. Your success is our mission.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-dark-800 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-dark-700 transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 bg-dark-800 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-dark-700 transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-dark-800 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-dark-700 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-dark-800 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-dark-700 transition-all">
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h4 className="font-bold text-white mb-6">Services</h4>
            <div className="space-y-4">
              <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Website Development
              </button>
              <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Mobile Apps
              </button>
              <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Digital Marketing
              </button>
              <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Branding & Design
              </button>
            </div>
          </div>

          {/* Company Column */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h4 className="font-bold text-white mb-6">Company</h4>
            <div className="space-y-4">
              <button onClick={() => scrollToSection('hero')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('why')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                About Us
              </button>
              <button onClick={() => scrollToSection('portfolio')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Portfolio
              </button>
              <button onClick={() => scrollToSection('contact')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Contact
              </button>
            </div>
          </div>

          {/* Contact Column */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h4 className="font-bold text-white mb-6">Get In Touch</h4>
            <div className="space-y-4">
              <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors">
                <Phone size={18} />
                <span>+1 (234) 567-890</span>
              </a>
              <a href="mailto:hello@wisetech.com" className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors">
                <Mail size={18} />
                <span>hello@wisetech.com</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>
                  San Francisco, CA<br />
                  United States
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-700 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-gray-500 text-sm">
              © 2026 WISE TECH. All rights reserved.
            </p>

            {/* Links */}
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-3 bg-blue-600 text-white rounded-lg opacity-0 hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50"
        id="scrollTop"
        style={{ pointerEvents: 'none' }}
      ></button>
    </footer>
  );
}
