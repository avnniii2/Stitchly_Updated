import React from 'react';
import { HeroSection } from './HeroSection';
import { HowItWorksSection } from './HowItWorksSection';
import { TailorSpotlightSection } from './TailorSpotlightSection';
import { CtaFooterSection } from './CtaFooterSection';

export const LandingPage = () => {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <HowItWorksSection />
      <TailorSpotlightSection />
      <CtaFooterSection />
    </div>
  );
};
