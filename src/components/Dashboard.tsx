import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Appointment } from '../types';

interface DashboardProps {
  appointments: Appointment[];
}

export function Dashboard({ appointments }: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];
  
  const todayAppointments = appointments.filter(apt => apt.date === today && apt.status === 'confirmed');
  const upcomingAppointments = appointments.filter(apt => apt.date > today && apt.status === 'confirmed');
  const completedToday = appointments.filter(apt => apt.date === today && apt.status === 'completed');

  return (
    <div className="space-y-4">
      <h2 style={{ color: 'var(--text-primary)' }}>Dashboard</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            <small style={{ color: 'var(--text-secondary)' }}>Hoy</small>
          </div>
          <p className="text-2xl" style={{ color: 'var(--text-primary)' }}>
            {todayAppointments.length}
          </p>
          <small style={{ color: 'var(--text-secondary)' }}>citas programadas</small>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5" style={{ color: 'var(--secondary)' }} />
            <small style={{ color: 'var(--text-secondary)' }}>Próximas</small>
          </div>
          <p className="text-2xl" style={{ color: 'var(--text-primary)' }}>
            {upcomingAppointments.length}
          </p>
          <small style={{ color: 'var(--text-secondary)' }}>esta semana</small>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5" style={{ color: 'var(--secondary)' }} />
            <small style={{ color: 'var(--text-secondary)' }}>Completadas</small>
          </div>
          <p className="text-2xl" style={{ color: 'var(--text-primary)' }}>
            {completedToday.length}
          </p>
          <small style={{ color: 'var(--text-secondary)' }}>hoy</small>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            <small style={{ color: 'var(--text-secondary)' }}>Recordatorios</small>
          </div>
          <p className="text-2xl" style={{ color: 'var(--text-primary)' }}>
            {appointments.filter(a => a.reminderWhatsApp || a.reminderEmail).length}
          </p>
          <small style={{ color: 'var(--text-secondary)' }}>activados</small>
        </div>
      </div>

      {/* Today's Appointments */}
      {todayAppointments.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-3" style={{ color: 'var(--text-primary)' }}>Citas de hoy</h3>
          <div className="space-y-3">
            {todayAppointments.map(apt => (
              <div key={apt.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p style={{ color: 'var(--text-primary)' }}>{apt.clientName}</p>
                    <small style={{ color: 'var(--text-secondary)' }}>{apt.clientPhone}</small>
                  </div>
                  <div 
                    className="px-3 py-1 rounded-full"
                    style={{ backgroundColor: 'var(--primary)', opacity: 0.1 }}
                  >
                    <small style={{ color: 'var(--primary)' }}>{apt.time}</small>
                  </div>
                </div>
                {apt.address && (
                  <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {apt.address}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
