import { Calendar, Mail, Phone, MapPin, MessageCircle, Edit, Trash2, CheckCircle } from 'lucide-react';
import { Appointment } from '../types';
import { Button } from './ui/button';

interface AppointmentsListProps {
  appointments: Appointment[];
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
}

export function AppointmentsList({ appointments, onEdit, onDelete, onComplete }: AppointmentsListProps) {
  const sortedAppointments = [...appointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateB.getTime() - dateA.getTime();
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-AR', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short' 
    }).format(date);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'var(--primary)';
      case 'completed':
        return 'var(--secondary)';
      case 'cancelled':
        return 'var(--error)';
      default:
        return 'var(--text-secondary)';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmada';
      case 'completed':
        return 'Completada';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-4">
      <h2 style={{ color: 'var(--text-primary)' }}>Todas las citas</h2>

      {sortedAppointments.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
          <Calendar className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-secondary)' }} />
          <p style={{ color: 'var(--text-secondary)' }}>
            No hay citas agendadas
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedAppointments.map((apt) => (
            <div key={apt.id} className="bg-white rounded-2xl p-4 shadow-sm">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p style={{ color: 'var(--text-primary)' }}>{apt.clientName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                    <small style={{ color: 'var(--text-secondary)' }}>
                      {formatDate(apt.date)} • {apt.time}
                    </small>
                  </div>
                </div>
                <div 
                  className="px-3 py-1 rounded-full text-xs"
                  style={{ 
                    backgroundColor: getStatusColor(apt.status),
                    color: 'white',
                    opacity: 0.9
                  }}
                >
                  {getStatusText(apt.status)}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                  <small style={{ color: 'var(--text-secondary)' }}>{apt.clientPhone}</small>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                  <small style={{ color: 'var(--text-secondary)' }}>{apt.clientEmail}</small>
                </div>
                {apt.address && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                    <small style={{ color: 'var(--text-secondary)' }}>{apt.address}</small>
                  </div>
                )}
              </div>

              {/* Reminders */}
              <div className="flex gap-2 mb-3">
                {apt.reminderWhatsApp && (
                  <div 
                    className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs"
                    style={{ backgroundColor: 'var(--background)' }}
                  >
                    <MessageCircle className="w-3 h-3" style={{ color: 'var(--secondary)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>WhatsApp</span>
                  </div>
                )}
                {apt.reminderEmail && (
                  <div 
                    className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs"
                    style={{ backgroundColor: 'var(--background)' }}
                  >
                    <Mail className="w-3 h-3" style={{ color: 'var(--secondary)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>Email</span>
                  </div>
                )}
              </div>

              {/* Actions */}
              {apt.status === 'confirmed' && (
                <div className="flex gap-2 pt-3 border-t" style={{ borderColor: 'var(--background)' }}>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => onComplete(apt.id)}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Completar
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onEdit(apt)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onDelete(apt.id)}
                    style={{ color: 'var(--error)', borderColor: 'var(--error)' }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
