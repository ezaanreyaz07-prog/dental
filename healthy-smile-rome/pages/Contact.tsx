import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { Mail, Phone, MapPin, MessageCircle, CheckCircle } from 'lucide-react';

interface ContactProps {
  lang: Language;
}

const Contact: React.FC<ContactProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 py-16 text-center text-white">
        <h1 className="text-4xl font-bold mb-4">{t.contact_title}</h1>
        <p className="text-slate-300 text-lg">{t.contact_subtitle}</p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">{t.contact_info_title}</h2>
            
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
              <div className="p-3 bg-teal-100 text-teal-600 rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">{t.nav_contact}</h3>
                <p className="text-slate-600">{t.footer_address}</p>
                <div className="mt-4 aspect-video w-full rounded-lg overflow-hidden bg-slate-200">
                     <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.854584285741!2d12.476686315446076!3d41.90231597922055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f6050b1275661%3A0xc66c192661502444!2sPiazza%20di%20Spagna%2C%2000187%20Roma%20RM!5e0!3m2!1sit!2sit!4v1625667000000!5m2!1sit!2sit" 
                        width="100%" 
                        height="100%" 
                        style={{border:0}} 
                        loading="lazy"
                        title="Clinic Location"
                    ></iframe>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
               <div className="p-3 bg-teal-100 text-teal-600 rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                 <h3 className="font-bold text-lg mb-1">Phone & Emergency</h3>
                 <p className="text-slate-600 mb-1">+39 06 1234 5678</p>
                 <p className="text-red-500 font-bold text-sm">Available 24/7</p>
                 <a 
                    href="https://wa.me/390612345678" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 mt-4 bg-green-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 transition"
                >
                    <MessageCircle size={20} /> {t.contact_whatsapp}
                 </a>
              </div>
            </div>

             <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
               <div className="p-3 bg-teal-100 text-teal-600 rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                 <h3 className="font-bold text-lg mb-1">Email</h3>
                 <p className="text-slate-600">info@healthysmileinrome.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg animate-fade-in h-fit">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">{t.book_success_title}</h3>
                <p className="text-slate-600 mb-6">{t.contact_success_msg}</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-teal-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Send us a message</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">{t.form_name}</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">{t.form_email}</label>
                    <input 
                      type="email" 
                      required 
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">{t.form_phone}</label>
                    <input 
                      type="tel" 
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>

                   <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">{t.form_message}</label>
                    <textarea 
                      required 
                      rows={4}
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full bg-teal-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-teal-700 transition shadow-md"
                  >
                    {t.form_submit}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;