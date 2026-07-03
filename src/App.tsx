import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AmbientBackground from './components/AmbientBackground';

import ServicesPage from './components/ServicesPage';
import WhyUsPage from './components/WhyUsPage';
import PortfolioPage from './components/PortfolioPage';
import TestimonialsPage from './components/TestimonialsPage';
import StartProject from './components/StartProject';
import ContactPage from './components/ContactPage';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function HomePage() {
  useEffect(() => {
    const scrollTop = document.getElementById('scrollTop');

    if (!scrollTop) return;

    const toggleScrollTop = () => {
      if (window.scrollY > 300) {
        scrollTop.style.opacity = '1';
        scrollTop.style.pointerEvents = 'auto';
      } else {
        scrollTop.style.opacity = '0';
        scrollTop.style.pointerEvents = 'none';
      }
    };

    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (!hash) return;

      const targetId = hash.replace('#', '');
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    };

    handleHashScroll();
    window.addEventListener('scroll', toggleScrollTop);
    window.addEventListener('hashchange', handleHashScroll);

    return () => {
      window.removeEventListener('scroll', toggleScrollTop);
      window.removeEventListener('hashchange', handleHashScroll);
    };
  }, []);

  return (
    <div className="bg-dark-950 text-white relative">
      <AmbientBackground intensity="subtle" />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <CTA />
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="bg-dark-950 text-white min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/why-us" element={<WhyUsPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/start-project" element={<StartProject />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;