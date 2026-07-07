import React from 'react';
import { HeroSection } from '../../components/tyckli/HeroSection';
import { BrandConcept } from '../../components/tyckli/BrandConcept';
import { LogoIdentity } from '../../components/tyckli/LogoIdentity';
import { BrandSymbol } from '../../components/tyckli/BrandSymbol';
import { ColorPalette } from '../../components/tyckli/ColorPalette';
import { TypographySection } from '../../components/tyckli/TypographySection';
import { IconographySection } from '../../components/tyckli/IconographySection';
import { UIComponents } from '../../components/tyckli/UIComponents';
import { UsageRules } from '../../components/tyckli/UsageRules';
import { Footer } from '../../components/tyckli/Footer';
export function BrandManual() {
  return (
    <div className="bg-tyckli-black min-h-screen text-white selection:bg-tyckli-fucsia selection:text-white">
      <HeroSection />
      <BrandConcept />
      <LogoIdentity />
      <BrandSymbol />
      <ColorPalette />
      <TypographySection />
      <IconographySection />
      <UIComponents />
      <UsageRules />
      <Footer />
    </div>);

}
