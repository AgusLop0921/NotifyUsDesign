import { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Clock, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Appointment } from '../types';

interface AppointmentFormProps {
  onSubmit: (appointment: Omit<Appointment, 'id' | 'status' | 'cancelToken'>) => void;
  onCancel: () => void;
  initialData?: Appointment;
}

export function AppointmentForm({ onSubmit, onCancel, initialData }: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    clientName: initialData?.clientName || '',
    clientEmail: initialData?.clientEmail || '',
    clientPhone: initialData?.clientPhone || '',
    address: initialData?.address || '',
    date: initialData?.date || '',
    time: initialData?.time || '',
    reminderWhatsApp: initialData?.reminderWhatsApp ?? true,
    reminderEmail: initialData?.reminderEmail ?? true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="space-y-4">
      <h2 style={{ color: 'var(--text-primary)' }}>
        {initialData ? 'Editar cita' : 'Nueva cita'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          {/* Client Name */}
          <div>
            <Label htmlFor="clientName">Nombre del cliente</Label>
            <div className="relative mt-2">
              <User 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                style={{ color: 'var(--text-secondary)' }}
              />
              <Input
                id="clientName"
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                className="pl-10"
                placeholder="María García"
                required
              />
            </div>
          </div>

          {/* Client Email */}
          <div>
            <Label htmlFor="clientEmail">Email</Label>
            <div className="relative mt-2">
              <Mail 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                style={{ color: 'var(--text-secondary)' }}
              />
              <Input
                id="clientEmail"
                type="email"
                value={formData.clientEmail}
                onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                className="pl-10"
                placeholder="maria@email.com"
                required
              />
            </div>
          </div>

          {/* Client Phone */}
          <div>
            <Label htmlFor="clientPhone">Teléfono</Label>
            <div className="relative mt-2">
              <Phone 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                style={{ color: 'var(--text-secondary)' }}
              />
              <Input
                id="clientPhone"
                type="tel"
                value={formData.clientPhone}
                onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                className="pl-10"
                placeholder="+54 9 11 1234-5678"
                required
              />
            </div>
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="address">Dirección (opcional)</Label>
            <div className="relative mt-2">
              <MapPin 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                style={{ color: 'var(--text-secondary)' }}
              />
              <Input
                id="address"
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="pl-10"
                placeholder="Av. Santa Fe 1234"
              />
            </div>
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Fecha</Label>
              <div className="relative mt-2">
                <Calendar 
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'var(--text-secondary)' }}
                />
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="time">Hora</Label>
              <div className="relative mt-2">
                <Clock 
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'var(--text-secondary)' }}
                />
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Reminders */}
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            <h3 style={{ color: 'var(--text-primary)' }}>Recordatorios</h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p style={{ color: 'var(--text-primary)' }}>WhatsApp</p>
              <small style={{ color: 'var(--text-secondary)' }}>
                Enviar recordatorio 24h antes
              </small>
            </div>
            <Switch
              checked={formData.reminderWhatsApp}
              onCheckedChange={(checked) => 
                setFormData({ ...formData, reminderWhatsApp: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p style={{ color: 'var(--text-primary)' }}>Email</p>
              <small style={{ color: 'var(--text-secondary)' }}>
                Enviar recordatorio 24h antes
              </small>
            </div>
            <Switch
              checked={formData.reminderEmail}
              onCheckedChange={(checked) => 
                setFormData({ ...formData, reminderEmail: checked })
              }
            />
          </div>

          <div 
            className="mt-4 p-3 rounded-xl"
            style={{ backgroundColor: 'var(--background)' }}
          >
            <small style={{ color: 'var(--text-secondary)' }}>
              El recordatorio incluirá un enlace para que el cliente pueda cancelar o reprogramar la cita
            </small>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            className="flex-1"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            {initialData ? 'Guardar cambios' : 'Crear cita'}
          </Button>
        </div>
      </form>
    </div>
  );
}
