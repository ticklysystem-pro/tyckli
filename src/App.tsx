import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { Caminata5KPage } from './pages/Caminata5KPage';
import { DeportesPage } from './pages/DeportesPage';
import { ExpositoresPage } from './pages/ExpositoresPage';
import { PatrocinadoresPage } from './pages/PatrocinadoresPage';
import { GraciasPage } from './pages/GraciasPage';
import { SubirDocumentoPage } from './pages/SubirDocumentoPage';
import { TerminosPage } from './pages/TerminosPage';
import { NovoeiaModal } from './components/NovoeiaModal';
import { DiverxoModal } from './components/DiverxoModal';
import { Dashboard } from './pages/Dashboard';
import { ContratoPage } from './pages/ContratoPage';
import { ECardPage } from './pages/ECardPage';
import { Landing } from './pages/tyckli/Landing';
import { BrandManual } from './pages/tyckli/BrandManual';
import { AppShell } from './pages/AppShell';
import { CommandCenter } from './pages/CommandCenter';

function LegacyEventLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/brand" element={<BrandManual />} />
      <Route path="/app" element={<AppShell />} />
      <Route path="/command" element={<CommandCenter />} />
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/*" element={<Dashboard />} />
      <Route path="/contrato/:token" element={<ContratoPage />} />
      <Route path="/ecard/:id" element={<ECardPage />} />
      <Route path="/e/latido-y-huella" element={<div className="min-h-screen bg-white overflow-x-hidden"><Navbar /><main><HomePage /></main><Footer /><WhatsAppButton /><NovoeiaModal /><DiverxoModal /></div>} />
      <Route path="/e/latido-y-huella/caminata-5k" element={<LegacyEventLayout><Caminata5KPage /></LegacyEventLayout>} />
      <Route path="/e/latido-y-huella/deportes" element={<LegacyEventLayout><DeportesPage /></LegacyEventLayout>} />
      <Route path="/e/latido-y-huella/expositores" element={<LegacyEventLayout><ExpositoresPage /></LegacyEventLayout>} />
      <Route path="/e/latido-y-huella/patrocinadores" element={<LegacyEventLayout><PatrocinadoresPage /></LegacyEventLayout>} />
      <Route path="/e/latido-y-huella/gracias" element={<LegacyEventLayout><GraciasPage /></LegacyEventLayout>} />
      <Route path="/e/latido-y-huella/subir-documento" element={<LegacyEventLayout><SubirDocumentoPage /></LegacyEventLayout>} />
      <Route path="/e/latido-y-huella/terminos" element={<LegacyEventLayout><TerminosPage /></LegacyEventLayout>} />
    </Routes>
  );
}
