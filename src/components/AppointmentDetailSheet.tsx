import { Mail, Phone, MapPin, Calendar, Clock, MessageCircle, Edit, Trash2, CheckCircle, X } from 'lucide-react';
import { Appointment } from '../types';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Separator } from './ui/separator';

interface AppointmentDetailSheetProps {
  appointment: Appointment;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
}

export function AppointmentDetailSheet({ 
  appointment, 
  isOpen, 
  onClose, 
  onEdit, 
  onDelete, 
  onComplete 
}: AppointmentDetailSheetProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-AR', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { text: 'Confirmada', bg: '#EBF5FF', color: 'var(--primary)' };
      case 'completed':
        return { text: 'Completada', bg: '#ECFDF5', color: 'var(--secondary)' };
      case 'cancelled':
        return { text: 'Cancelada', bg: '#FEF2F2', color: 'var(--error)' };
      default:
        return { text: status, bg: 'var(--background)', color: 'var(--text-secondary)' };
    }
  };

  const statusInfo = getStatusInfo(appointment.status);

  const handleEdit = () => {
    onEdit(appointment);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que quieres cancelar esta cita?')) {
      onDelete(appointment.id);
      onClose();
    }
  };

  const handleComplete = () => {
    onComplete(appointment.id);
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="rounded-t-3xl h-[90vh]">
        <SheetHeader className="text-left">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <SheetTitle style={{ color: 'var(--text-primary)' }}>
                {appointment.clientName}
              </SheetTitle>
              <div 
                className="inline-block px-3 py-1 rounded-full text-xs mt-2"
                style={{ 
                  backgroundColor: statusInfo.bg,
                  color: statusInfo.color
                }}
              >
                {statusInfo.text}
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </SheetHeader>

        <div className="py-6 space-y-6">
          {/* Date and Time */}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <Calendar className="w-5 h-5" style={{ color: 'var(--primary)' }} />
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Fecha</p>
                <p style={{ color: 'var(--text-primary)' }}>{formatDate(appointment.date)}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <Clock className="w-5 h-5" style={{ color: 'var(--primary)' }} />
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Hora</p>
                <p style={{ color: 'var(--text-primary)' }}>{appointment.time}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 style={{ color: 'var(--text-primary)' }}>Información de contacto</h3>
            
            <div className="flex items-start gap-4">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <Phone className="w-5 h-5" style={{ color: 'var(--primary)' }} />
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Teléfono</p>
                <a 
                  href={`tel:${appointment.clientPhone}`}
                  style={{ color: 'var(--primary)' }}
                >
                  {appointment.clientPhone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <Mail className="w-5 h-5" style={{ color: 'var(--primary)' }} />
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Email</p>
                <a 
                  href={`mailto:${appointment.clientEmail}`}
                  style={{ color: 'var(--primary)' }}
                >
                  {appointment.clientEmail}
                </a>
              </div>
            </div>

            {appointment.address && (
              <div className="flex items-start gap-4">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: 'var(--background)' }}
                >
                  <MapPin className="w-5 h-5" style={{ color: 'var(--primary)' }} />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Dirección</p>
                  <p style={{ color: 'var(--text-primary)' }}>{appointment.address}</p>
                </div>
              </div>
            )}
          </div>

          <Separator />

          {/* Reminders */}
          <div className="space-y-4">
            <h3 style={{ color: 'var(--text-primary)' }}>Recordatorios</h3>
            
            <div className="flex flex-wrap gap-2">
              {appointment.reminderWhatsApp && (
                <div 
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ backgroundColor: 'var(--background)' }}
                >
                  <MessageCircle className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-primary)' }}>WhatsApp activado</span>
                </div>
              )}
              {appointment.reminderEmail && (
                <div 
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ backgroundColor: 'var(--background)' }}
                >
                  <Mail className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Email activado</span>
                </div>
              )}
              {!appointment.reminderWhatsApp && !appointment.reminderEmail && (
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Sin recordatorios configurados
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          {appointment.status === 'confirmed' && (
            <>
              <Separator />
              <div className="space-y-2">
                <Button
                  onClick={handleComplete}
                  className="w-full h-12"
                  style={{ backgroundColor: 'var(--secondary)' }}
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Marcar como completada
                </Button>
                
                <div className="flex gap-2">
                  <Button
                    onClick={handleEdit}
                    variant="outline"
                    className="flex-1 h-12"
                  >
                    <Edit className="w-5 h-5 mr-2" />
                    Editar
                  </Button>
                  <Button
                    onClick={handleDelete}
                    variant="outline"
                    className="flex-1 h-12"
                    style={{ color: 'var(--error)', borderColor: 'var(--error)' }}
                  >
                    <Trash2 className="w-5 h-5 mr-2" />
                    Cancelar
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
