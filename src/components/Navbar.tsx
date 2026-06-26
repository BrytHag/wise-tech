import { Link, useNavigate, useLocation } from 'react-router-dom';
import { navigateToSection } from '../utils/smoothScroll';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const NAVBAR_HEIGHT = 72; // px

  // Handle navigation to specific sections
  const handleNavigation = (path: string, sectionId: string) => {
    navigate(path);
    if (sectionId) {
      navigateToSection(sectionId);
    }
  };

  // Handle Home navigation with scroll to top
  const handleHome = () => {
    navigate('/');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-dark-950/80 border-b border-dark-800/60 shadow-lg transition-all duration-300"
      style={{ height: NAVBAR_HEIGHT }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-18">
        {/* Logo - Home Navigation */}
        <button
          onClick={handleHome}
          className="text-2xl font-bold text-white tracking-tight hover:text-blue-400 transition-colors bg-none border-none cursor-pointer"
        >
          Wise Tech
        </button>

        {/* Nav Links - Minimal and Premium */}
        <div className="flex gap-8 items-center">
          {/* Home */}
          <button
            onClick={handleHome}
            className="nav-link text-gray-300 hover:text-blue-400 transition-colors font-medium"
          >
            Home
          </button>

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

          {/* Contact */}
          <button
            onClick={() => navigate('/contact')}
            className="nav-link text-gray-300 hover:text-blue-400 transition-colors font-medium"
          >
            Contact
          </button>

          {/* Get Started CTA */}
          <button
            onClick={() => navigate('/contact')}
            className="btn-primary px-5 py-2 rounded-lg text-white font-semibold ml-2 transition-all hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}