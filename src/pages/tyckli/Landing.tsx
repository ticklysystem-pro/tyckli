import React from 'react';
import { Navbar } from '../../components/tyckli/landing/Navbar';
import { LandingHero } from '../../components/tyckli/landing/LandingHero';
import { ProblemSection } from '../../components/tyckli/landing/ProblemSection';
import { SolutionSection } from '../../components/tyckli/landing/SolutionSection';
import { Features } from '../../components/tyckli/landing/Features';
import { SocialProof } from '../../components/tyckli/landing/SocialProof';
import { PricingPreview } from '../../components/tyckli/landing/PricingPreview';
import { CTASection } from '../../components/tyckli/landing/CTASection';
import { LandingFooter } from '../../components/tyckli/landing/LandingFooter';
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
