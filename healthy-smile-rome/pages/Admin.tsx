import React, { useState, useEffect } from 'react';
import { Appointment, AppointmentStatus, Language } from '../types';
import { getAppointments, updateAppointmentStatus, deleteAppointment } from '../services/storage';
import { SERVICES, TRANSLATIONS } from '../constants';
import { Trash2, Check, X, LogOut, Search, Calendar } from 'lucide-react';

interface AdminProps {
  lang: Language;
}

const Admin: React.FC<AdminProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    // Check local session (mock)
    if (localStorage.getItem('hs_admin_auth') === 'true') {
        setIsAuthenticated(true);
        loadData();
    }
  }, []);

  const loadData = () => {
    setAppointments(getAppointments());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock Password
    if (password === 'admin123') {
        setIsAuthenticated(true);
        localStorage.setItem('hs_admin_auth', 'true');
        loadData();
    } else {
        alert(t.admin_invalid_password);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('hs_admin_auth');
  };

  const handleStatusChange = (id: string, status: AppointmentStatus) => {
    updateAppointmentStatus(id, status);
    loadData();
  };
  
  const handleDelete = (id: string) => {
      if(confirm(t.admin_confirm_delete)) {
          deleteAppointment(id);
          loadData();
      }
  }

  const getServiceTitle = (id: string) => {
    const s = SERVICES.find(ser => ser.id === id);
    if (!s) return 'Unknown Service';
    return lang === 'it' ? s.titleIt : s.titleEn;
  };

  const getFilterLabel = (filterKey: string) => {
    switch (filterKey) {
        case 'ALL': return t.admin_filter_all;
        case 'PENDING': return t.admin_filter_pending;
        case 'CONFIRMED': return t.admin_filter_confirmed;
        case 'CANCELLED': return t.admin_filter_cancelled;
        default: return filterKey;
    }
  };

  const filteredAppointments = appointments.filter(a => filter === 'ALL' ? true : a.status === filter);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-xl shadow-lg w-96">
            <h2 className="text-2xl font-bold mb-6 text-center text-slate-800">{t.admin_login_title}</h2>
            <input 
                type="password" 
                placeholder={t.admin_password_placeholder}
                className="w-full p-3 border border-slate-300 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-teal-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="w-full bg-slate-900 text-white p-3 rounded-lg font-bold hover:bg-slate-800">{t.admin_login_btn}</button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800">{t.admin_title}</h1>
            <button onClick={handleLogout} className="flex items-center gap-2 text-red-600 hover:text-red-800">
                <LogOut size={20}/> {t.admin_logout}
            </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
                <div className="text-slate-500 text-sm font-bold uppercase">{t.admin_stats_total}</div>
                <div className="text-3xl font-bold">{appointments.length}</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
                <div className="text-slate-500 text-sm font-bold uppercase">{t.admin_stats_pending}</div>
                <div className="text-3xl font-bold">{appointments.filter(a => a.status === 'PENDING').length}</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
                <div className="text-slate-500 text-sm font-bold uppercase">{t.admin_stats_confirmed}</div>
                <div className="text-3xl font-bold">{appointments.filter(a => a.status === 'CONFIRMED').length}</div>
            </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center bg-slate-50 overflow-x-auto">
                <h3 className="font-bold flex items-center gap-2 whitespace-nowrap mr-4"><Calendar size={18}/> {t.admin_title}</h3>
                <div className="flex gap-2">
                    {['ALL', 'PENDING', 'CONFIRMED', 'CANCELLED'].map(s => (
                        <button 
                            key={s} 
                            onClick={() => setFilter(s)}
                            className={`px-3 py-1 rounded text-xs font-bold whitespace-nowrap ${filter === s ? 'bg-slate-800 text-white' : 'bg-slate-200 text-slate-600'}`}
                        >
                            {getFilterLabel(s)}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-xs">
                        <tr>
                            <th className="p-4">{t.admin_table_date}</th>
                            <th className="p-4">{t.admin_table_patient}</th>
                            <th className="p-4">{t.admin_table_service}</th>
                            <th className="p-4">{t.admin_table_status}</th>
                            <th className="p-4 text-right">{t.admin_table_actions}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-slate-500">{t.admin_no_appointments}</td>
                            </tr>
                        )}
                        {filteredAppointments.map(appt => (
                            <tr key={appt.id} className="border-b hover:bg-slate-50">
                                <td className="p-4">
                                    <div className="font-bold text-slate-800">{appt.date.split('T')[0]}</div>
                                    <div className="text-slate-500">{appt.date.split('T')[1]}</div>
                                </td>
                                <td className="p-4">
                                    <div className="font-bold">{appt.patientName}</div>
                                    <div className="text-slate-500">{appt.patientPhone}</div>
                                    <div className="text-xs text-slate-400">{appt.patientEmail}</div>
                                </td>
                                <td className="p-4">
                                    <span className="bg-teal-50 text-teal-700 px-2 py-1 rounded border border-teal-100 whitespace-nowrap">
                                        {getServiceTitle(appt.serviceId)}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold whitespace-nowrap
                                        ${appt.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' : 
                                          appt.status === 'CANCELLED' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                        {getFilterLabel(appt.status)}
                                    </span>
                                </td>
                                <td className="p-4 text-right space-x-2 whitespace-nowrap">
                                    {appt.status === 'PENDING' && (
                                        <button onClick={() => handleStatusChange(appt.id, AppointmentStatus.CONFIRMED)} className="text-green-600 hover:bg-green-50 p-1 rounded" title="Confirm">
                                            <Check size={18}/>
                                        </button>
                                    )}
                                    {appt.status !== 'CANCELLED' && (
                                        <button onClick={() => handleStatusChange(appt.id, AppointmentStatus.CANCELLED)} className="text-orange-600 hover:bg-orange-50 p-1 rounded" title="Cancel">
                                            <X size={18}/>
                                        </button>
                                    )}
                                    <button onClick={() => handleDelete(appt.id)} className="text-red-600 hover:bg-red-50 p-1 rounded" title="Delete">
                                        <Trash2 size={18}/>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;