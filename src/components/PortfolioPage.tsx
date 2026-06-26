import { useEffect } from 'react';
import PortfolioHero from './portfolio/PortfolioHero';
import FeaturedProjects from './portfolio/FeaturedProjects';
import CaseStudies from './portfolio/CaseStudies';
import TechnologiesSection from './portfolio/TechnologiesSection';
import PortfolioResults from './portfolio/PortfolioResults';
import PortfolioCTA from './portfolio/PortfolioCTA';
import GlowDivider from './transitions/GlowDivider';
import ParticleTransition from './transitions/ParticleTransition';
import MotionIndicator from './transitions/MotionIndicator';
import SectionOverlap from './transitions/SectionOverlap';
import BlurToClear from './transitions/BlurToClear';
import AmbientBackground from './AmbientBackground';

export default function PortfolioPage() {
  // Handle hash-based scrolling for section targeting
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);
  return (
    <div className="bg-dark-950 text-white relative">
      <AmbientBackground intensity="subtle" />
      <PortfolioHero />
      
      {/* Transition: Hero to Featured Projects */}
      <GlowDivider variant="default" showLabel />
      
      <div id="featured-projects" className="scroll-mt-20">
        <FeaturedProjects />
      </div>
      
      {/* Transition: Featured Projects to Case Studies */}
      <ParticleTransition density="normal" color="blue" />
      
      <CaseStudies />
      
      {/* Transition: Case Studies to Technologies */}
      <MotionIndicator direction="down" animated />
      
      <TechnologiesSection />
      
      {/* Transition: Technologies to Results */}
      <BlurToClear intensity="medium" />
      
      <PortfolioResults />
      
      {/* Transition: Results to CTA */}
      <SectionOverlap nextSectionColor="blue" />
      
      <PortfolioCTA />
    </div>
  );
}
