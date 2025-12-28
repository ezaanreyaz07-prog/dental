import { Appointment, AppointmentStatus } from '../types';

// In a real app, these would be API calls to the Node.js backend
const STORAGE_KEY = 'healthy_smile_appointments';

export const getAppointments = (): Appointment[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const createAppointment = (appt: Omit<Appointment, 'id' | 'status' | 'createdAt'>): Appointment => {
  const current = getAppointments();
  const newAppt: Appointment = {
    ...appt,
    id: Math.random().toString(36).substring(7),
    status: AppointmentStatus.PENDING,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([newAppt, ...current]));
  return newAppt;
};

export const updateAppointmentStatus = (id: string, status: AppointmentStatus): void => {
  const current = getAppointments();
  const updated = current.map(appt => 
    appt.id === id ? { ...appt, status } : appt
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteAppointment = (id: string): void => {
    const current = getAppointments();
    const updated = current.filter(appt => appt.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}