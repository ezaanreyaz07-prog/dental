import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, SERVICES } from '../constants';
import { createAppointment } from '../services/storage';
import { CheckCircle, Calendar, User, ClipboardList, ChevronRight, ChevronLeft } from 'lucide-react';

interface BookingProps {
  lang: Language;
}

const Booking: React.FC<BookingProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  
  // Custom Hook-like logic for query params from hash
  const getQueryParam = (param: string) => {
      const parts = window.location.hash.split('?');
      if (parts.length > 1) {
          const params = new URLSearchParams(parts[1]);
          return params.get(param);
      }
      return null;
  };

  const initialService = getQueryParam('service') || '';

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceId: initialService,
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  // Update form if URL param changes (optional, but good for direct links)
  useEffect(() => {
    const s = getQueryParam('service');
    if (s && s !== formData.serviceId) {
        setFormData(prev => ({ ...prev, serviceId: s }));
    }
  }, []);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    createAppointment({
        patientName: formData.name,
        patientEmail: formData.email,
        patientPhone: formData.phone,
        serviceId: formData.serviceId,
        date: `${formData.date}T${formData.time}`,
        notes: formData.notes
    });
    setIsSuccess(true);
    window.scrollTo(0, 0);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center animate-fade-in">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={48} />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">{t.book_success_title}</h2>
        <p className="text-slate-600 max-w-md mb-8">{t.book_success_msg}</p>
        <a href="#/" className="bg-teal-600 text-white px-8 py-3 rounded-full font-bold hover:bg-teal-700 transition">
          {t.nav_home}
        </a>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-teal-700 p-6 text-white text-center">
            <h1 className="text-2xl font-bold">{t.book_title}</h1>
            <div className="flex justify-center gap-2 mt-4 text-sm font-medium opacity-80">
                <span className={step >= 1 ? "text-white" : "text-teal-300"}>1. Service</span>
                <span>&rarr;</span>
                <span className={step >= 2 ? "text-white" : "text-teal-300"}>2. Date</span>
                <span>&rarr;</span>
                <span className={step >= 3 ? "text-white" : "text-teal-300"}>3. Details</span>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          {step === 1 && (
            <div className="animate-fade-in">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ClipboardList className="text-teal-600"/> {t.book_step_1}
              </h3>
              <div className="grid gap-3">
                {SERVICES.map(s => (
                  <label key={s.id} className={`flex items-center p-4 border rounded-xl cursor-pointer hover:bg-slate-50 transition ${formData.serviceId === s.id ? 'border-teal-500 bg-teal-50 ring-1 ring-teal-500' : 'border-slate-200'}`}>
                    <input 
                      type="radio" 
                      name="serviceId" 
                      value={s.id} 
                      checked={formData.serviceId === s.id}
                      onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
                      className="w-5 h-5 text-teal-600 focus:ring-teal-500"
                    />
                    <div className="ml-4">
                      <div className="font-bold text-slate-800">{lang === 'it' ? s.titleIt : s.titleEn}</div>
                      <div className="text-sm text-slate-500">{s.priceRange}</div>
                    </div>
                  </label>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <button 
                  type="button" 
                  onClick={handleNext} 
                  disabled={!formData.serviceId}
                  className="bg-teal-600 text-white px-6 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-700 transition flex items-center gap-2"
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="text-teal-600"/> {t.book_step_2}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t.form_date}</label>
                    <input 
                        type="date" 
                        required
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        min={new Date().toISOString().split('T')[0]}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Time</label>
                    <select 
                        required
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                    >
                        <option value="">Select Time</option>
                        <option value="09:00">09:00</option>
                        <option value="10:00">10:00</option>
                        <option value="11:00">11:00</option>
                        <option value="12:00">12:00</option>
                        <option value="14:00">14:00</option>
                        <option value="15:00">15:00</option>
                        <option value="16:00">16:00</option>
                        <option value="17:00">17:00</option>
                    </select>
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <button type="button" onClick={handleBack} className="text-slate-500 font-medium px-4 py-2 hover:text-slate-800 flex items-center gap-2">
                    <ChevronLeft size={18} /> Back
                </button>
                <button 
                  type="button" 
                  onClick={handleNext} 
                  disabled={!formData.date || !formData.time}
                  className="bg-teal-600 text-white px-6 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-700 transition flex items-center gap-2"
                >
                  Next <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fade-in">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <User className="text-teal-600"/> {t.book_step_3}
              </h3>
              <div className="grid gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t.form_name}</label>
                    <input type="text" required className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" 
                        value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t.form_email}</label>
                    <input type="email" required className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" 
                        value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t.form_phone}</label>
                    <input type="tel" required className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" 
                        value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t.form_notes}</label>
                    <textarea className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" rows={3}
                        value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})}></textarea>
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <button type="button" onClick={handleBack} className="text-slate-500 font-medium px-4 py-2 hover:text-slate-800 flex items-center gap-2">
                    <ChevronLeft size={18} /> Back
                </button>
                <button 
                  type="submit" 
                  className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-teal-700 transition shadow-lg shadow-teal-500/30"
                >
                  {t.form_submit}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Booking;