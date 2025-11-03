import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { AppointmentFormStepper } from './components/AppointmentFormStepper';
import { DailyAppointmentsView } from './components/DailyAppointmentsView';
import { mockAppointments } from './lib/mockData';
import { Appointment } from './types';
import { toast, Toaster } from 'sonner@2.0.3';

type View = 'dashboard' | 'new' | 'appointments';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);

  const handleLogin = (email: string) => {
    setIsLoggedIn(true);
    toast.success('¡Bienvenido a NotifyUs!');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('dashboard');
    toast.success('Sesión cerrada');
  };

  const handleCreateAppointment = (appointmentData: Omit<Appointment, 'id' | 'status' | 'cancelToken'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Date.now().toString(),
      status: 'confirmed',
      cancelToken: Math.random().toString(36).substring(7)
    };
    
    setAppointments([...appointments, newAppointment]);
    setCurrentView('dashboard');
    toast.success('Cita creada exitosamente');
  };

  const handleUpdateAppointment = (appointmentData: Omit<Appointment, 'id' | 'status' | 'cancelToken'>) => {
    if (!editingAppointment) return;

    setAppointments(appointments.map(apt => 
      apt.id === editingAppointment.id 
        ? { ...apt, ...appointmentData }
        : apt
    ));
    setEditingAppointment(null);
    setCurrentView('list');
    toast.success('Cita actualizada');
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: 'cancelled' as const } : apt
    ));
    toast.success('Cita cancelada');
  };

  const handleCompleteAppointment = (id: string) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: 'completed' as const } : apt
    ));
    toast.success('Cita completada');
  };

  const handleEditAppointment = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setCurrentView('new');
  };

  const handleCancelForm = () => {
    setEditingAppointment(null);
    setCurrentView('dashboard');
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--background)' }}>
      <Toaster position="top-center" />
      
      <Navigation 
        currentView={currentView} 
        onNavigate={(view) => {
          setCurrentView(view);
          setEditingAppointment(null);
        }}
        onLogout={handleLogout}
      />

      <div className="px-6 py-6">
        {currentView === 'dashboard' && (
          <Dashboard appointments={appointments} />
        )}

        {currentView === 'new' && (
          <AppointmentFormStepper 
            onSubmit={editingAppointment ? handleUpdateAppointment : handleCreateAppointment}
            onCancel={handleCancelForm}
            initialData={editingAppointment || undefined}
          />
        )}

        {currentView === 'appointments' && (
          <DailyAppointmentsView 
            appointments={appointments}
            onEdit={handleEditAppointment}
            onDelete={handleDeleteAppointment}
            onComplete={handleCompleteAppointment}
          />
        )}
      </div>
    </div>
  );
}
