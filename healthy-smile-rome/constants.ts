import { Language, Service, Translation } from './types';

export const TRANSLATIONS: Record<Language, Translation> = {
  it: {
    nav_home: "Home",
    nav_about: "Chi Siamo",
    nav_services: "Servizi",
    nav_contact: "Contatti",
    nav_book: "Prenota Ora",
    nav_admin: "Area Riservata",

    hero_title: "Il Tuo Sorriso, La Nostra Passione",
    hero_subtitle: "Healthy Smile in Rome. Cure dentali d'eccellenza nel cuore di Roma. Aperti anche per urgenze.",
    hero_emergency: "Emergenza 24/7: +39 06 1234 5678",
    hero_cta: "Prenota una Visita",

    about_title: "La Nostra Clinica",
    about_desc: "Situati vicino a Piazza di Spagna, offriamo trattamenti all'avanguardia con un team di specialisti internazionali. La tua salute dentale è la nostra priorità assoluta.",

    services_title: "I Nostri Trattamenti",
    services_subtitle: "Tecnologie moderne per ogni esigenza",

    book_title: "Prenota il tuo appuntamento",
    book_step_1: "Scegli il Servizio",
    book_step_2: "Scegli Data e Ora",
    book_step_3: "I Tuoi Dati",
    book_success_title: "Prenotazione Inviata!",
    book_success_msg: "Grazie. Ti abbiamo inviato un'email di conferma. Il nostro staff ti contatterà a breve.",
    form_name: "Nome e Cognome",
    form_email: "Indirizzo Email",
    form_phone: "Numero di Telefono",
    form_notes: "Note aggiuntive (facoltativo)",
    form_message: "Il tuo messaggio",
    form_date: "Data preferita",
    form_submit: "Conferma Prenotazione",

    footer_address: "Via del Corso, 123 - 00186 Roma (RM)",
    footer_hours: "Lun - Ven: 09:00 - 19:00 | Sab: 09:00 - 13:00",
    footer_rights: "Tutti i diritti riservati.",

    emergency_banner: "Hai dolore? Servizio di pronto soccorso dentistico attivo 24 ore su 24.",
    testimonials_title: "Cosa dicono i nostri pazienti",

    contact_title: "Contattaci",
    contact_subtitle: "Hai domande? Il nostro team è a tua disposizione.",
    contact_info_title: "Recapiti",
    contact_whatsapp: "Scrivici su WhatsApp",
    contact_success_msg: "Grazie per averci contattato. Ti risponderemo il prima possibile.",

    admin_title: "Dashboard Amministratore",
    admin_login_title: "Accesso Staff",
    admin_password_placeholder: "Password (admin123)",
    admin_login_btn: "Accedi",
    admin_logout: "Esci",
    admin_stats_total: "TOTALE",
    admin_stats_pending: "IN ATTESA",
    admin_stats_confirmed: "CONFERMATI",
    admin_table_date: "Data / Ora",
    admin_table_patient: "Paziente",
    admin_table_service: "Servizio",
    admin_table_status: "Stato",
    admin_table_actions: "Azioni",
    admin_filter_all: "TUTTI",
    admin_filter_pending: "IN ATTESA",
    admin_filter_confirmed: "CONFERMATI",
    admin_filter_cancelled: "CANCELLATI",
    admin_no_appointments: "Nessun appuntamento trovato.",
    admin_confirm_delete: "Sei sicuro di voler eliminare questo appuntamento?",
    admin_invalid_password: "Password non valida (prova: admin123)"
  },
  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_services: "Services",
    nav_contact: "Contact",
    nav_book: "Book Now",
    nav_admin: "Staff Area",

    hero_title: "Your Smile, Our Passion",
    hero_subtitle: "Healthy Smile in Rome. Excellence in dental care in the heart of Rome. Open for emergencies.",
    hero_emergency: "Emergency 24/7: +39 06 1234 5678",
    hero_cta: "Book an Appointment",

    about_title: "Our Clinic",
    about_desc: "Located near the Spanish Steps, we offer state-of-the-art treatments with a team of international specialists. Your dental health is our top priority.",

    services_title: "Our Treatments",
    services_subtitle: "Modern technologies for every need",

    book_title: "Book your appointment",
    book_step_1: "Choose Service",
    book_step_2: "Choose Date & Time",
    book_step_3: "Your Details",
    book_success_title: "Booking Sent!",
    book_success_msg: "Thank you. We have sent you a confirmation email. Our staff will contact you shortly.",
    form_name: "Full Name",
    form_email: "Email Address",
    form_phone: "Phone Number",
    form_notes: "Additional Notes (optional)",
    form_message: "Your Message",
    form_date: "Preferred Date",
    form_submit: "Confirm Booking",

    footer_address: "Via del Corso, 123 - 00186 Rome (RM)",
    footer_hours: "Mon - Fri: 09:00 - 19:00 | Sat: 09:00 - 13:00",
    footer_rights: "All rights reserved.",

    emergency_banner: "In pain? Dental emergency service active 24 hours a day.",
    testimonials_title: "What our patients say",

    contact_title: "Contact Us",
    contact_subtitle: "Have questions? Our team is at your disposal.",
    contact_info_title: "Contact Details",
    contact_whatsapp: "Chat on WhatsApp",
    contact_success_msg: "Thank you for contacting us. We will reply as soon as possible.",

    admin_title: "Admin Dashboard",
    admin_login_title: "Staff Login",
    admin_password_placeholder: "Password (admin123)",
    admin_login_btn: "Login",
    admin_logout: "Logout",
    admin_stats_total: "TOTAL",
    admin_stats_pending: "PENDING",
    admin_stats_confirmed: "CONFIRMED",
    admin_table_date: "Date / Time",
    admin_table_patient: "Patient",
    admin_table_service: "Service",
    admin_table_status: "Status",
    admin_table_actions: "Actions",
    admin_filter_all: "ALL",
    admin_filter_pending: "PENDING",
    admin_filter_confirmed: "CONFIRMED",
    admin_filter_cancelled: "CANCELLED",
    admin_no_appointments: "No appointments found.",
    admin_confirm_delete: "Are you sure you want to delete this appointment?",
    admin_invalid_password: "Invalid Password (try: admin123)"
  }
};

export const SERVICES: Service[] = [
  {
    id: '1',
    titleIt: 'Igiene Dentale',
    titleEn: 'Dental Hygiene',
    descriptionIt: 'Pulizia profonda e prevenzione.',
    descriptionEn: 'Deep cleaning and prevention.',
    priceRange: '€50 - €90',
    icon: 'Sparkles'
  },
  {
    id: '2',
    titleIt: 'Sbiancamento',
    titleEn: 'Whitening',
    descriptionIt: 'Per un sorriso più luminoso in una seduta.',
    descriptionEn: 'For a brighter smile in one session.',
    priceRange: '€150 - €300',
    icon: 'Sun'
  },
  {
    id: '3',
    titleIt: 'Implantologia',
    titleEn: 'Implantology',
    descriptionIt: 'Soluzioni fisse per denti mancanti.',
    descriptionEn: 'Fixed solutions for missing teeth.',
    priceRange: '€800+',
    icon: 'Anchor'
  },
  {
    id: '4',
    titleIt: 'Ortodonzia Invisibile',
    titleEn: 'Invisible Orthodontics',
    descriptionIt: 'Allineamento dentale con mascherine trasparenti.',
    descriptionEn: 'Dental alignment with clear aligners.',
    priceRange: '€2000 - €4000',
    icon: 'Smile'
  },
  {
    id: '5',
    titleIt: 'Urgenza / Dolore',
    titleEn: 'Emergency / Pain',
    descriptionIt: 'Intervento immediato per dolore acuto.',
    descriptionEn: 'Immediate intervention for acute pain.',
    priceRange: '€100 - €200',
    icon: 'Zap'
  },
  {
    id: '6',
    titleIt: 'Protesi Dentale',
    titleEn: 'Dental Prosthetics',
    descriptionIt: 'Corone, ponti e protesi mobili.',
    descriptionEn: 'Crowns, bridges and removable dentures.',
    priceRange: '€400+',
    icon: 'Grid'
  }
];