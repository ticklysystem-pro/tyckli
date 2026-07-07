import React from 'react';
import { Link } from 'react-router-dom';
export function LandingFooter() {
  return (
    <footer className="bg-platform-bg relative pt-20 pb-8 overflow-hidden">
      {/* Animated Gradient Top Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-platform-violet via-platform-violet-soft to-platform-violet bg-[length:200%_auto] animate-shimmer"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div className="lg:col-span-1">
            <img
              src="/Tyckli_logo_White-Photoroom.png"
              alt="Tyckli"
              className="h-8 w-auto mb-6 drop-shadow-[0_0_10px_rgba(255,45,141,0.2)]" />
            
            <p className="text-platform-text-secondary font-inter text-sm mb-8 leading-relaxed">
              El sistema operativo del evento moderno.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3].map((i) =>
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-platform-violet/20 hover:border-platform-violet/50 hover:shadow-[0_0_15px_rgba(255,45,141,0.3)] transition-all duration-300 group">
                
                  <div
                  className="w-4 h-4 bg-platform-text-secondary group-hover:bg-white transition-colors"
                  style={{
                    maskImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E\")",
                    WebkitMaskImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3C/svg%3E\")"
                  }}>
                </div>
                </a>
              )}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-satoshi font-bold mb-6 tracking-wide">
              Producto
            </h4>
            <ul className="space-y-4">
              {['Funcionalidades', 'Pricing', 'Changelog', 'Roadmap'].map(
                (item) =>
                <li key={item}>
                    <a
                    href="#"
                    className="text-platform-text-secondary hover:text-white font-inter text-sm transition-colors relative group inline-block">
                    
                      {item}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-platform-violet transition-all duration-300 group-hover:w-full"></span>
                    </a>
                  </li>

              )}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-satoshi font-bold mb-6 tracking-wide">
              Empresa
            </h4>
            <ul className="space-y-4">
              {['Sobre nosotros', 'Blog', 'Contacto'].map((item) =>
              <li key={item}>
                  <a
                  href="#"
                  className="text-platform-text-secondary hover:text-white font-inter text-sm transition-colors relative group inline-block">
                  
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-platform-violet transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              )}
              <li>
                <Link
                  to="/brand"
                  className="text-platform-text-secondary hover:text-platform-violet font-inter text-sm transition-colors relative group inline-block">
                  
                  Brand Manual
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-platform-violet transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-white font-satoshi font-bold mb-6 tracking-wide">
              Legal
            </h4>
            <ul className="space-y-4">
              {['Términos', 'Privacidad', 'Cookies'].map((item) =>
              <li key={item}>
                  <a
                  href="#"
                  className="text-platform-text-secondary hover:text-white font-inter text-sm transition-colors relative group inline-block">
                  
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-platform-violet transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-platform-text-secondary font-inter text-sm">
            © 2025 Tyckli
          </p>
          <p className="text-platform-text-secondary font-inter text-sm flex items-center gap-2">
            Hecho para organizadores modernos{' '}
            <span className="w-2 h-2 rounded-full bg-platform-violet animate-pulse shadow-[0_0_8px_rgba(255,45,141,0.8)]"></span>
          </p>
        </div>
      </div>
    </footer>);

}