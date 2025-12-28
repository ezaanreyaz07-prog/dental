import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const About: React.FC<{ lang: Language }> = ({ lang }) => {
    const t = TRANSLATIONS[lang];
    
    return (
        <div className="bg-white min-h-screen">
            <div className="relative h-64 bg-slate-900 flex items-center justify-center">
                 <div className="absolute inset-0 opacity-30">
                     <img src="https://picsum.photos/1200/400?grayscale" alt="Team" className="w-full h-full object-cover" />
                 </div>
                 <h1 className="relative z-10 text-4xl font-bold text-white">{t.nav_about}</h1>
            </div>
            
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl font-bold mb-6 text-slate-800">{t.about_title}</h2>
                    <p className="text-lg text-slate-600 leading-relaxed">{t.about_desc}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <img src="https://picsum.photos/600/400" alt="Doctor" className="rounded-xl shadow-lg" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Dr. Alessandro Rossi</h3>
                        <p className="text-slate-600 mb-4">
                            {lang === 'it' 
                            ? 'Specialista in Implantologia e Chirurgia Orale. Con oltre 15 anni di esperienza, il Dr. Rossi guida il nostro team con passione e dedizione alla tecnologia moderna.'
                            : 'Specialist in Implantology and Oral Surgery. With over 15 years of experience, Dr. Rossi leads our team with passion and dedication to modern technology.'}
                        </p>
                        <h3 className="text-2xl font-bold mb-4 mt-8">Dr. Sarah Smith</h3>
                        <p className="text-slate-600 mb-6">
                            {lang === 'it' 
                            ? 'Ortodonzista certificata Invisalign. Si occupa di restituire sorrisi perfetti a bambini e adulti utilizzando le tecniche meno invasive.'
                            : 'Certified Invisalign Orthodontist. She focuses on restoring perfect smiles to children and adults using the least invasive techniques.'}
                        </p>
                        <a href="#/booking" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-teal-700">
                            {t.nav_book}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About;