import React from 'react';
import { Navbar } from '../components/landing/Navbar';
import { LandingHero } from '../components/landing/LandingHero';
import { ProblemSection } from '../components/landing/ProblemSection';
import { SolutionSection } from '../components/landing/SolutionSection';
import { Features } from '../components/landing/Features';
import { SocialProof } from '../components/landing/SocialProof';
import { PricingPreview } from '../components/landing/PricingPreview';
import { CTASection } from '../components/landing/CTASection';
import { LandingFooter } from '../components/landing/LandingFooter';
export function Landing() {
  return (
    <div className="bg-platform-bg min-h-screen text-platform-text selection:bg-platform-violet selection:text-white font-inter">
      <Navbar />
      <main>
        <LandingHero />
        <ProblemSection />
        <SolutionSection />
        <Features />
        <SocialProof />
        <PricingPreview />
        <CTASection />
      </main>
      <LandingFooter />
    </div>);

}