import { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Clock, Bell, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Progress } from './ui/progress';
import { Appointment } from '../types';

interface AppointmentFormStepperProps {
  onSubmit: (appointment: Omit<Appointment, 'id' | 'status' | 'cancelToken'>) => void;
  onCancel: () => void;
  initialData?: Appointment;
}

export function AppointmentFormStepper({ onSubmit, onCancel, initialData }: AppointmentFormStepperProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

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

  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep === totalSteps) {
      onSubmit(formData);
    } else {
      handleNext();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.clientName.trim() !== '';
      case 2:
        return formData.clientEmail.trim() !== '' && formData.clientPhone.trim() !== '';
      case 3:
        return formData.date !== '' && formData.time !== '';
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 style={{ color: 'var(--text-primary)' }}>
          {initialData ? 'Editar cita' : 'Nueva cita'}
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
          Paso {currentStep} de {totalSteps}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <div className="flex justify-between">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className="flex items-center justify-center w-8 h-8 rounded-full transition-all"
              style={{
                backgroundColor: step < currentStep ? 'var(--secondary)' : step === currentStep ? 'var(--primary)' : 'var(--background)',
                color: step <= currentStep ? 'white' : 'var(--text-secondary)'
              }}
            >
              {step < currentStep ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="text-sm">{step}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Client Name */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center py-4">
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <User className="w-8 h-8" style={{ color: 'var(--primary)' }} />
              </div>
              <h3 style={{ color: 'var(--text-primary)' }}>¿Quién es el cliente?</h3>
              <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                Ingresa el nombre completo del cliente
              </p>
            </div>

            <div>
              <Label htmlFor="clientName" className="mb-3 block">Nombre completo</Label>
              <Input
                id="clientName"
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                className="h-14 bg-white border-0 shadow-sm text-center"
                placeholder="María García"
                autoFocus
                required
              />
            </div>
          </div>
        )}

        {/* Step 2: Contact Info */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center py-4">
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <Mail className="w-8 h-8" style={{ color: 'var(--primary)' }} />
              </div>
              <h3 style={{ color: 'var(--text-primary)' }}>Datos de contacto</h3>
              <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                ¿Cómo nos comunicamos con {formData.clientName}?
              </p>
            </div>

            <div>
              <Label htmlFor="clientEmail" className="mb-3 block">Email</Label>
              <div className="relative">
                <Mail 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'var(--text-secondary)' }}
                />
                <Input
                  id="clientEmail"
                  type="email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                  className="pl-12 h-14 bg-white border-0 shadow-sm"
                  placeholder="maria@email.com"
                  autoFocus
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="clientPhone" className="mb-3 block">Teléfono</Label>
              <div className="relative">
                <Phone 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'var(--text-secondary)' }}
                />
                <Input
                  id="clientPhone"
                  type="tel"
                  value={formData.clientPhone}
                  onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                  className="pl-12 h-14 bg-white border-0 shadow-sm"
                  placeholder="+54 9 11 1234-5678"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address" className="mb-3 block">Dirección (opcional)</Label>
              <div className="relative">
                <MapPin 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'var(--text-secondary)' }}
                />
                <Input
                  id="address"
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="pl-12 h-14 bg-white border-0 shadow-sm"
                  placeholder="Av. Santa Fe 1234"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Date and Time */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center py-4">
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <Calendar className="w-8 h-8" style={{ color: 'var(--primary)' }} />
              </div>
              <h3 style={{ color: 'var(--text-primary)' }}>¿Cuándo es la cita?</h3>
              <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                Selecciona el día y la hora
              </p>
            </div>

            <div>
              <Label htmlFor="date" className="mb-3 block">Fecha</Label>
              <div className="relative">
                <Calendar 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'var(--text-secondary)' }}
                />
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="pl-12 h-14 bg-white border-0 shadow-sm"
                  autoFocus
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="time" className="mb-3 block">Hora</Label>
              <div className="relative">
                <Clock 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'var(--text-secondary)' }}
                />
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="pl-12 h-14 bg-white border-0 shadow-sm"
                  required
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Reminders */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="text-center py-4">
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--background)' }}
              >
                <Bell className="w-8 h-8" style={{ color: 'var(--primary)' }} />
              </div>
              <h3 style={{ color: 'var(--text-primary)' }}>Recordatorios</h3>
              <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                ¿Cómo quieres recordarle al cliente?
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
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
            </div>

            <div 
              className="p-4 rounded-xl"
              style={{ backgroundColor: 'var(--background)' }}
            >
              <small style={{ color: 'var(--text-secondary)' }}>
                💡 El recordatorio incluirá un enlace para que el cliente pueda cancelar o reprogramar la cita
              </small>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            onClick={currentStep === 1 ? onCancel : handleBack}
            variant="outline"
            className="flex-1 h-14"
          >
            {currentStep === 1 ? (
              'Cancelar'
            ) : (
              <>
                <ArrowLeft className="w-5 h-5 mr-2" />
                Atrás
              </>
            )}
          </Button>
          <Button
            type="submit"
            className="flex-1 h-14"
            style={{ backgroundColor: 'var(--primary)' }}
            disabled={!canProceed()}
          >
            {currentStep === totalSteps ? (
              initialData ? 'Guardar cambios' : 'Crear cita'
            ) : (
              <>
                Continuar
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
