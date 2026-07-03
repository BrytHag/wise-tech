import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "Why Us", href: "/why-us" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark-950/95 backdrop-blur-lg border-b border-dark-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="text-3xl font-bold text-white leading-none"
          >
            Wise
            <span className="block text-blue-500">Tech</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => {
              const isSectionLink = item.href.startsWith('/#');

              return isSectionLink ? (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link
              to="/contact#whatsapp-contact"
              className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white z-[60]"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
{/* Mobile Menu */}
<div
  className={`lg:hidden fixed top-20 left-0 w-full h-[calc(100vh-80px)] overflow-y-auto bg-dark-950 border-t border-dark-800 shadow-xl z-50 transition-all duration-300 ${
    isOpen ? "block" : "hidden"
  }`}
>
  <div className="px-6 py-6 space-y-5">

    {navLinks.map((item) => {
      const isSectionLink = item.href.startsWith('/#');

      return isSectionLink ? (
        <a
          key={item.name}
          href={item.href}
          onClick={() => setIsOpen(false)}
          className="block text-lg text-gray-300 hover:text-blue-400 transition-colors duration-300"
        >
          {item.name}
        </a>
      ) : (
        <Link
          key={item.name}
          to={item.href}
          onClick={() => setIsOpen(false)}
          className="block text-lg text-gray-300 hover:text-blue-400 transition-colors duration-300"
        >
          {item.name}
        </Link>
      );
    })}

    <Link
      to="/contact#whatsapp-contact"
      onClick={() => setIsOpen(false)}
      className="block w-full text-center mt-4 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
    >
      Get Started
    </Link>

  </div>
</div>
    </header>
  );
}