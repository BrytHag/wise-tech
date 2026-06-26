import { useEffect } from 'react';
import TestimonialHero from './testimonials/TestimonialHero';
import FeaturedTestimonials from './testimonials/FeaturedTestimonials';
import VideoTestimonials from './testimonials/VideoTestimonials';
import ResultsImpact from './testimonials/ResultsImpact';
import WhyChooseSection from './testimonials/WhyChooseSection';
import SocialProof from './testimonials/SocialProof';
import TestimonialsCTA from './testimonials/TestimonialsCTA';
import CinematicTransitionEnhanced from './transitions/CinematicTransitionEnhanced';
import GlowDivider from './transitions/GlowDivider';
import LightStreak from './transitions/LightStreak';
import BlurToClear from './transitions/BlurToClear';
import AmbientBackground from './AmbientBackground';

export default function TestimonialsPage() {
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
      <TestimonialHero />
      
      {/* Transition: Hero to Featured Testimonials */}
      <CinematicTransitionEnhanced />
      
      <div id="featured-testimonials" className="scroll-mt-20">
        <FeaturedTestimonials />
      </div>
      
      {/* Transition: Featured to Video Testimonials */}
      <GlowDivider variant="default" showLabel label="Watch testimonials" />
      
      <VideoTestimonials />
      
      {/* Transition: Video to Results Impact */}
      <LightStreak direction="horizontal" count={2} />
      
      <ResultsImpact />
      
      {/* Transition: Results to Why Choose */}
      <BlurToClear intensity="light" />
      
      <WhyChooseSection />
      
      {/* Transition: Why Choose to Social Proof */}
      <GlowDivider variant="subtle" showLabel />
      
      <SocialProof />
      
      {/* Transition: Social Proof to CTA */}
      <GlowDivider variant="intense" showLabel label="Let's work together" />
      
      <TestimonialsCTA />
    </div>
  );
}
