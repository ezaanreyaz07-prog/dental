import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, SERVICES } from '../constants';
import { ShieldCheck, Clock, Award, Star } from 'lucide-react';

interface HomeProps {
  lang: Language;
}

const Home: React.FC<HomeProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-slate-900 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
           <img 
            src="https://picsum.photos/1920/1080?grayscale" 
            alt="Dental Clinic Interior" 
            className="w-full h-full object-cover"
           />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            {t.hero_title}
          </h1>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto drop-shadow-md">
            {t.hero_subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#/booking" 
              className="bg-teal-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-teal-400 transition transform hover:-translate-y-1 shadow-lg"
            >
              {t.hero_cta}
            </a>
            <a 
              href="#/services" 
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition"
            >
              {t.nav_services}
            </a>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition">
              <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Emergency</h3>
              <p className="text-slate-600">Sempre disponibili per le tue urgenze, anche festivi.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition">
              <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Sicurezza</h3>
              <p className="text-slate-600">Protocolli di sterilizzazione ospedalieri per la tua sicurezza.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl shadow-sm text-center hover:shadow-md transition">
              <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Eccellenza</h3>
              <p className="text-slate-600">Team multilingue esperto e tecnologie digitali.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-slate-100">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-800 mb-4">{t.services_title}</h2>
                <p className="text-slate-600">{t.services_subtitle}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICES.slice(0, 3).map((service) => (
                    <div key={service.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{lang === 'it' ? service.titleIt : service.titleEn}</h3>
                        <p className="text-slate-600 mb-4 h-12">{lang === 'it' ? service.descriptionIt : service.descriptionEn}</p>
                        <a href="#/services" className="text-teal-600 font-semibold hover:underline text-sm">Scopri di più &rarr;</a>
                    </div>
                ))}
            </div>
            <div className="text-center mt-10">
                <a href="#/services" className="inline-block border-2 border-teal-600 text-teal-600 px-8 py-3 rounded-full font-bold hover:bg-teal-600 hover:text-white transition">
                    Vedi tutti i servizi
                </a>
            </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-0 h-96 relative bg-slate-300">
        {/* Placeholder for Google Maps - In production use real Embed API */}
        <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.854584285741!2d12.476686315446076!3d41.90231597922055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f6050b1275661%3A0xc66c192661502444!2sPiazza%20di%20Spagna%2C%2000187%20Roma%20RM!5e0!3m2!1sit!2sit!4v1625667000000!5m2!1sit!2sit" 
            width="100%" 
            height="100%" 
            style={{border:0}} 
            loading="lazy"
            title="Clinic Location"
        ></iframe>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-10">{t.testimonials_title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="p-6 border rounded-xl bg-slate-50">
                        <div className="flex justify-center mb-4 text-yellow-400">
                            <Star fill="currentColor" size={20}/><Star fill="currentColor" size={20}/><Star fill="currentColor" size={20}/><Star fill="currentColor" size={20}/><Star fill="currentColor" size={20}/>
                        </div>
                        <p className="italic text-slate-600 mb-4">"Service was amazing. Dr. Rossi is the best dentist I found in Rome. Highly recommended!"</p>
                        <p className="font-bold text-slate-900">- Sarah Jenkins</p>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;