import { useEffect } from 'react';
import ProjectHero from './start-project/ProjectHero';
import ProjectIntro from './start-project/ProjectIntro';
import ProjectForm from './start-project/ProjectForm';
import WhatsAppCTA from './start-project/WhatsAppCTA';
import WhyWorkWithUs from './start-project/WhyWorkWithUs';
import ProjectFAQ from './start-project/ProjectFAQ';
import FinalCTA from './start-project/FinalCTA';
import GlowDivider from './transitions/GlowDivider';
import ParticleTransition from './transitions/ParticleTransition';
import MotionIndicator from './transitions/MotionIndicator';
import BlurToClear from './transitions/BlurToClear';
import LightStreak from './transitions/LightStreak';
import AmbientBackground from './AmbientBackground';

export default function StartProject() {
  useEffect(() => {
    // Handle hash-based scrolling for section targeting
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
      {/* Hero Section */}
      <ProjectHero />
      
      {/* Transition: Hero to Intro - Premium cinematic feel */}
      <div className="py-6 md:py-8">
        <GlowDivider variant="default" showLabel />
      </div>
      
      {/* Intro Section */}
      <ProjectIntro />
      
      {/* Transition: Intro to Form - Energetic and engaging */}
      <div className="py-8 md:py-12">
        <ParticleTransition density="normal" color="blue" />
        <MotionIndicator direction="down" animated />
      </div>
      
      {/* Form Section */}
      <ProjectForm />
      
      {/* Transition: Form to WhatsApp - Smooth and seamless */}
      <div className="py-6 md:py-8">
        <GlowDivider variant="subtle" />
      </div>
      
      {/* WhatsApp CTA - Premium conversion opportunity */}
      <WhatsAppCTA />
      
      {/* Transition: WhatsApp to Why Work - Clear visual separation */}
      <div className="py-8 md:py-10">
        <BlurToClear intensity="light" />
        <LightStreak direction="horizontal" />
      </div>
      
      {/* Why Work With Us Section - Trust builder */}
      <WhyWorkWithUs />
      
      {/* Transition: Why to FAQ - Informative flow */}
      <div className="py-6 md:py-8">
        <GlowDivider variant="subtle" />
      </div>
      
      {/* FAQ Section - Removes objections */}
      <ProjectFAQ />
      
      {/* Transition: FAQ to Final CTA - Energetic and motivating */}
      <div className="py-8 md:py-12">
        <MotionIndicator direction="down" animated />
      </div>
      
      {/* Final CTA Section - Strong conversion push */}
      <FinalCTA />
    </div>
  );
}
