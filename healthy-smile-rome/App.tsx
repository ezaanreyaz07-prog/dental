import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Admin from './pages/Admin';
import About from './pages/About';
import Contact from './pages/Contact';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('it');
  const [path, setPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setPath(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    // Basic SEO update on lang change
    document.documentElement.lang = lang;
    document.title = lang === 'it' 
      ? 'Healthy Smile Rome - Dentista e Urgenze' 
      : 'Healthy Smile Rome - Dentist & Emergency';
  }, [lang]);

  const renderPage = () => {
    const cleanPath = path.split('?')[0];
    switch (cleanPath) {
      case '#/':
      case '':
        return <Home lang={lang} />;
      case '#/services':
        return <Services lang={lang} />;
      case '#/about':
        return <About lang={lang} />;
      case '#/booking':
        return <Booking lang={lang} />;
      case '#/contact':
        return <Contact lang={lang} />;
      case '#/admin':
        return <Admin lang={lang} />;
      default:
        return <Home lang={lang} />;
    }
  };

  return (
    <Layout lang={lang} setLang={setLang}>
      {renderPage()}
    </Layout>
  );
};

export default App;