import { Link, useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { navigateToSection } from '../utils/smoothScroll';

export default function Navbar() {
  const navigate = useNavigate();
  const NAVBAR_HEIGHT = 72; // px

  // Handle navigation to specific sections
  const handleNavigation = (path: string, sectionId: string) => {
    navigate(path);
    if (sectionId) {
      navigateToSection(sectionId);
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-dark-950/80 border-b border-dark-800/60 shadow-lg transition-all duration-300"
      style={{ height: NAVBAR_HEIGHT }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-18">
        {/* Logo - Home Navigation */}
        <Link to="/" className="text-2xl font-bold text-white tracking-tight hover:text-blue-400 transition-colors">
          Wise Tech
        </Link>

        {/* Nav Links - Minimal and Premium */}
        <div className="flex gap-8 items-center">
          {/* Services */}
          <button
            onClick={() => handleNavigation('/services', 'services-list')}
            className="nav-link text-gray-300 hover:text-blue-400 transition-colors font-medium"
          >
            Services
          </button>

          {/* Why Us */}
          <button
            onClick={() => handleNavigation('/why-us', 'why-choose-section')}
            className="nav-link text-gray-300 hover:text-blue-400 transition-colors font-medium"
          >
            Why Us
          </button>

          {/* Portfolio */}
          <button
            onClick={() => handleNavigation('/portfolio', 'featured-projects')}
            className="nav-link text-gray-300 hover:text-blue-400 transition-colors font-medium"
          >
            Portfolio
          </button>

          {/* Testimonials */}
          <button
            onClick={() => handleNavigation('/testimonials', 'featured-testimonials')}
            className="nav-link text-gray-300 hover:text-blue-400 transition-colors font-medium"
          >
            Testimonials
          </button>

          {/* WhatsApp Icon Button */}
          <button
            onClick={() => handleNavigation('/start-project', 'whatsapp-contact')}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500/20 hover:bg-green-500/40 text-green-400 hover:text-green-300 transition-all duration-300"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={20} />
          </button>

          {/* Get Started CTA */}
          <button
            onClick={() => handleNavigation('/start-project', 'project-form')}
            className="btn-primary px-5 py-2 rounded-lg text-white font-semibold ml-2 transition-all hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}