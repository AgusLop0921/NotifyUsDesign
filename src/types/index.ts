export interface Appointment {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  address?: string;
  date: string;
  time: string;
  reminderWhatsApp: boolean;
  reminderEmail: boolean;
  status: 'confirmed' | 'cancelled' | 'completed';
  cancelToken?: string;
}

export interface User {
  id: string;
  email: string;
  businessName: string;
}
