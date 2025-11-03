import { Appointment } from '../types';

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    clientName: 'María García',
    clientEmail: 'maria.garcia@email.com',
    clientPhone: '+54 9 11 2345-6789',
    address: 'Av. Santa Fe 1234, CABA',
    date: '2025-11-03',
    time: '10:00',
    reminderWhatsApp: true,
    reminderEmail: true,
    status: 'confirmed',
    cancelToken: 'abc123'
  },
  {
    id: '2',
    clientName: 'Juan Pérez',
    clientEmail: 'juan.perez@email.com',
    clientPhone: '+54 9 11 3456-7890',
    date: '2025-11-03',
    time: '14:30',
    reminderWhatsApp: true,
    reminderEmail: false,
    status: 'confirmed',
    cancelToken: 'def456'
  },
  {
    id: '3',
    clientName: 'Ana Rodríguez',
    clientEmail: 'ana.rodriguez@email.com',
    clientPhone: '+54 9 11 4567-8901',
    address: 'Calle Corrientes 567',
    date: '2025-11-04',
    time: '09:00',
    reminderWhatsApp: false,
    reminderEmail: true,
    status: 'confirmed',
    cancelToken: 'ghi789'
  },
  {
    id: '4',
    clientName: 'Carlos Martínez',
    clientEmail: 'carlos.martinez@email.com',
    clientPhone: '+54 9 11 5678-9012',
    date: '2025-11-04',
    time: '16:00',
    reminderWhatsApp: true,
    reminderEmail: true,
    status: 'confirmed',
    cancelToken: 'jkl012'
  },
  {
    id: '5',
    clientName: 'Laura Fernández',
    clientEmail: 'laura.fernandez@email.com',
    clientPhone: '+54 9 11 6789-0123',
    date: '2025-11-01',
    time: '11:00',
    reminderWhatsApp: true,
    reminderEmail: false,
    status: 'completed',
    cancelToken: 'mno345'
  }
];
