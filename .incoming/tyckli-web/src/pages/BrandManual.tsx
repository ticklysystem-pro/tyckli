import React, { Component } from 'react';
import { HeroSection } from '../components/HeroSection';
import { BrandConcept } from '../components/BrandConcept';
import { LogoIdentity } from '../components/LogoIdentity';
import { BrandSymbol } from '../components/BrandSymbol';
import { ColorPalette } from '../components/ColorPalette';
import { TypographySection } from '../components/TypographySection';
import { IconographySection } from '../components/IconographySection';
import { UIComponents } from '../components/UIComponents';
import { UsageRules } from '../components/UsageRules';
import { Footer } from '../components/Footer';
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