import React from 'react';

export type Language = 'it' | 'en';

export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

export interface Service {
  id: string;
  titleIt: string;
  titleEn: string;
  descriptionIt: string;
  descriptionEn: string;
  priceRange: string;
  icon: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceId: string;
  date: string; // ISO string
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface Translation {
  nav_home: string;
  nav_about: string;
  nav_services: string;
  nav_contact: string;
  nav_book: string;
  nav_admin: string;
  
  hero_title: string;
  hero_subtitle: string;
  hero_emergency: string;
  hero_cta: string;
  
  about_title: string;
  about_desc: string;
  
  services_title: string;
  services_subtitle: string;
  
  book_title: string;
  book_step_1: string;
  book_step_2: string;
  book_step_3: string;
  book_success_title: string;
  book_success_msg: string;
  form_name: string;
  form_email: string;
  form_phone: string;
  form_notes: string;
  form_message: string;
  form_date: string;
  form_submit: string;
  
  footer_address: string;
  footer_hours: string;
  footer_rights: string;
  
  emergency_banner: string;
  testimonials_title: string;

  // Contact Page
  contact_title: string;
  contact_subtitle: string;
  contact_info_title: string;
  contact_whatsapp: string;
  contact_success_msg: string;

  // Admin
  admin_title: string;
  admin_login_title: string;
  admin_password_placeholder: string;
  admin_login_btn: string;
  admin_logout: string;
  admin_stats_total: string;
  admin_stats_pending: string;
  admin_stats_confirmed: string;
  admin_table_date: string;
  admin_table_patient: string;
  admin_table_service: string;
  admin_table_status: string;
  admin_table_actions: string;
  admin_filter_all: string;
  admin_filter_pending: string;
  admin_filter_confirmed: string;
  admin_filter_cancelled: string;
  admin_no_appointments: string;
  admin_confirm_delete: string;
  admin_invalid_password: string;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
}