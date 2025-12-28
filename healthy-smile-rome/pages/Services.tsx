import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, SERVICES } from '../constants';
import { Sparkles, Sun, Anchor, Smile, Zap, Grid, ArrowRight } from 'lucide-react';

interface ServicesProps {
  lang: Language;
}

const iconMap: Record<string, React.FC<any>> = {
  Sparkles, Sun, Anchor, Smile, Zap, Grid
};

const Services: React.FC<ServicesProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-teal-700 py-20 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">{t.services_title}</h1>
        <p className="text-teal-100 text-lg max-w-2xl mx-auto px-4">{t.services_subtitle}</p>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="grid gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <div key={service.id} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 items-start md:items-center transition hover:shadow-lg">
                <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon size={32} />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">
                    {lang === 'it' ? service.titleIt : service.titleEn}
                  </h3>
                  <p className="text-slate-600 text-lg mb-2">
                    {lang === 'it' ? service.descriptionIt : service.descriptionEn}
                  </p>
                  <p className="text-teal-600 font-semibold">{service.priceRange}</p>
                </div>
                <div className="flex-shrink-0 mt-4 md:mt-0">
                    <a 
                        href={`#/booking?service=${service.id}`}
                        className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-600 transition"
                    >
                        {t.nav_book} <ArrowRight size={18} />
                    </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;