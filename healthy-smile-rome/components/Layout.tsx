import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { Menu, X, Globe, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

interface LayoutProps {
  lang: Language;
  setLang: (lang: Language) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ lang, setLang, children }) => {
  const t = TRANSLATIONS[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => setCurrentHash(window.location.hash || '#/');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleLang = () => setLang(lang === 'it' ? 'en' : 'it');

  const isActive = (path: string) => {
    const cleanHash = currentHash.split('?')[0];
    if (path === '#/' && cleanHash === '#/') return true;
    if (path !== '#/' && cleanHash.startsWith(path)) return true;
    return false;
  };

  const NavLink = ({ to, label, className = '' }: { to: string, label: string, className?: string }) => (
    <a 
      href={to} 
      className={`${className} hover:text-teal-600 ${isActive(to) ? 'text-teal-600 font-bold' : ''}`}
      onClick={closeMenu}
    >
      {label}
    </a>
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Emergency Banner */}
      <div className="bg-red-600 text-white text-center py-2 px-4 text-sm font-bold flex justify-center items-center gap-2">
        <Phone size={16} />
        <span>{t.hero_emergency}</span>
      </div>

      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <a href="#/" className="flex items-center gap-2" onClick={closeMenu}>
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              HS
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-teal-800 text-lg leading-tight">Healthy Smile</span>
              <span className="text-xs text-slate-500 uppercase tracking-wider">in Rome</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <NavLink to="#/" label={t.nav_home} />
            <NavLink to="#/services" label={t.nav_services} />
            <NavLink to="#/about" label={t.nav_about} />
            <NavLink to="#/contact" label={t.nav_contact} />
            
            <a 
              href="#/booking" 
              className="bg-teal-600 text-white px-5 py-2 rounded-full hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20"
            >
              {t.nav_book}
            </a>

            <button onClick={toggleLang} className="flex items-center gap-1 text-slate-500 hover:text-teal-600">
              <Globe size={18} />
              <span className="uppercase">{lang}</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-slate-700" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 flex flex-col gap-4 text-center shadow-xl">
            <NavLink to="#/" label={t.nav_home} />
            <NavLink to="#/services" label={t.nav_services} />
            <NavLink to="#/about" label={t.nav_about} />
            <NavLink to="#/contact" label={t.nav_contact} />
            <a href="#/booking" onClick={closeMenu} className="py-3 bg-teal-600 text-white rounded-lg">{t.nav_book}</a>
            <a href="#/admin" onClick={closeMenu} className="py-2 text-sm text-slate-400">{t.nav_admin}</a>
            <button onClick={() => { toggleLang(); closeMenu(); }} className="py-2 flex justify-center items-center gap-2 text-slate-500">
              <Globe size={16} /> Change Language ({lang.toUpperCase()})
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Healthy Smile</h3>
            <p className="mb-4 text-slate-400">{t.hero_subtitle}</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-teal-400"><Facebook /></a>
              <a href="#" className="hover:text-teal-400"><Instagram /></a>
            </div>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">{t.nav_contact}</h3>
            <p className="flex items-start gap-2 mb-2">
              <MapPin size={18} className="mt-1 flex-shrink-0 text-teal-500" />
              <span>{t.footer_address}</span>
            </p>
            <p className="flex items-center gap-2 mb-2">
              <Phone size={18} className="text-teal-500" />
              <span>+39 06 1234 5678</span>
            </p>
            <p className="text-sm mt-4 text-teal-500 font-semibold">{t.hero_emergency}</p>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Orari / Hours</h3>
            <p className="mb-2">{t.footer_hours}</p>
            <p className="text-red-400 font-bold mb-4">Emergency 24/7</p>
            <a href="#/admin" className="text-xs text-slate-600 hover:text-slate-400">Staff Login</a>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Healthy Smile in Rome. {t.footer_rights}
        </div>
      </footer>
    </div>
  );
};

export default Layout;