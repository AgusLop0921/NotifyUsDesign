import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Filter, LayoutGrid, LayoutList } from 'lucide-react';
import { Appointment } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AppointmentDetailSheet } from './AppointmentDetailSheet';

interface DailyAppointmentsViewProps {
  appointments: Appointment[];
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
}

type ViewMode = 'day' | 'week' | 'month';
type StatusFilter = 'all' | 'confirmed' | 'completed' | 'cancelled';

export function DailyAppointmentsView({ appointments, onEdit, onDelete, onComplete }: DailyAppointmentsViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-AR', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long'
    }).format(date);
  };

  const formatShortDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-AR', { 
      day: 'numeric', 
      month: 'short'
    }).format(date);
  };

  const getWeekRange = () => {
    const startOfWeek = new Date(currentDate);
    // Adjust to Monday
    const day = startOfWeek.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    startOfWeek.setDate(currentDate.getDate() + diff);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    const startStr = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short' }).format(startOfWeek);
    const endStr = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short' }).format(endOfWeek);
    
    return `${startStr} - ${endStr}`;
  };

  const getDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (viewMode === 'day') {
      newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    } else if (viewMode === 'week') {
      newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    } else {
      newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
    }
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const getFilteredAppointments = () => {
    let filtered = appointments;

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(apt => apt.status === statusFilter);
    }

    // Filter by date range based on view mode
    if (viewMode === 'day') {
      const dateStr = getDateString(currentDate);
      filtered = filtered.filter(apt => apt.date === dateStr);
    } else if (viewMode === 'week') {
      const startOfWeek = new Date(currentDate);
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      
      filtered = filtered.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= startOfWeek && aptDate <= endOfWeek;
      });
    } else {
      filtered = filtered.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate.getMonth() === currentDate.getMonth() &&
               aptDate.getFullYear() === currentDate.getFullYear();
      });
    }

    return filtered.sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateA.getTime() - dateB.getTime();
    });
  };

  const filteredAppointments = getFilteredAppointments();

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { bg: '#EBF5FF', text: 'var(--primary)' };
      case 'completed':
        return { bg: '#ECFDF5', text: 'var(--secondary)' };
      case 'cancelled':
        return { bg: '#FEF2F2', text: 'var(--error)' };
      default:
        return { bg: 'var(--background)', text: 'var(--text-secondary)' };
    }
  };

  const getWeekDays = () => {
    const startOfWeek = new Date(currentDate);
    // Adjust to Monday
    const day = startOfWeek.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    startOfWeek.setDate(currentDate.getDate() + diff);
    
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const getMonthDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const getAppointmentsForDate = (date: Date) => {
    const dateStr = getDateString(date);
    return appointments.filter(apt => 
      apt.date === dateStr && 
      (statusFilter === 'all' || apt.status === statusFilter)
    );
  };

  return (
    <div className="space-y-4">
      {/* Header with Date Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateDate('prev')}
            className="h-10 w-10 rounded-full"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="min-w-[200px] text-center">
            {viewMode === 'day' && (
              <h2 style={{ color: 'var(--text-primary)' }}>
                {formatDate(currentDate)}
              </h2>
            )}
            {viewMode === 'week' && (
              <div>
                <h2 style={{ color: 'var(--text-primary)' }}>
                  Semana
                </h2>
                <small style={{ color: 'var(--text-secondary)' }}>
                  {getWeekRange()}
                </small>
              </div>
            )}
            {viewMode === 'month' && (
              <h2 style={{ color: 'var(--text-primary)' }}>
                {new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' }).format(currentDate)}
              </h2>
            )}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateDate('next')}
            className="h-10 w-10 rounded-full"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={goToToday}
          className="flex-shrink-0"
        >
          <Calendar className="w-4 h-4 mr-2" />
          Hoy
        </Button>

        <Select value={viewMode} onValueChange={(value) => setViewMode(value as ViewMode)}>
          <SelectTrigger className="w-[130px] h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Día</SelectItem>
            <SelectItem value="week">Semana</SelectItem>
            <SelectItem value="month">Mes</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(true)}
          className="ml-auto"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filtros
          {statusFilter !== 'all' && (
            <Badge className="ml-2 h-5 w-5 rounded-full p-0 flex items-center justify-center" style={{ backgroundColor: 'var(--primary)' }}>
              1
            </Badge>
          )}
        </Button>
      </div>

      {/* Day View */}
      {viewMode === 'day' && (
        <div className="space-y-3">
          {filteredAppointments.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
              <Calendar className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-secondary)' }} />
              <p style={{ color: 'var(--text-secondary)' }}>
                No hay citas para este día
              </p>
            </div>
          ) : (
            filteredAppointments.map((apt) => {
              const colors = getStatusBadgeColor(apt.status);
              return (
                <button
                  key={apt.id}
                  onClick={() => setSelectedAppointment(apt)}
                  className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p style={{ color: 'var(--text-primary)' }}>{apt.clientName}</p>
                      <small style={{ color: 'var(--text-secondary)' }}>{apt.time}</small>
                    </div>
                    <div 
                      className="px-3 py-1 rounded-full text-xs"
                      style={{ 
                        backgroundColor: colors.bg,
                        color: colors.text
                      }}
                    >
                      {apt.status === 'confirmed' && 'Confirmada'}
                      {apt.status === 'completed' && 'Completada'}
                      {apt.status === 'cancelled' && 'Cancelada'}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}

      {/* Week View */}
      {viewMode === 'week' && (
        <div className="space-y-3">
          {getWeekDays().map((day, index) => {
            const dayAppointments = getAppointmentsForDate(day);
            const isToday = getDateString(day) === getDateString(new Date());
            
            return (
              <div key={index} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex flex-col items-center justify-center"
                    style={{ 
                      backgroundColor: isToday ? 'var(--primary)' : 'var(--background)',
                      color: isToday ? 'white' : 'var(--text-primary)'
                    }}
                  >
                    <small className="text-xs">{new Intl.DateTimeFormat('es-AR', { weekday: 'short' }).format(day)}</small>
                    <span>{day.getDate()}</span>
                  </div>
                  <div className="flex-1">
                    <p style={{ color: 'var(--text-secondary)' }}>
                      {dayAppointments.length} {dayAppointments.length === 1 ? 'cita' : 'citas'}
                    </p>
                  </div>
                </div>
                {dayAppointments.length > 0 && (
                  <div className="space-y-2 pl-15">
                    {dayAppointments.map(apt => (
                      <button
                        key={apt.id}
                        onClick={() => setSelectedAppointment(apt)}
                        className="w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span style={{ color: 'var(--text-primary)' }}>{apt.clientName}</span>
                          <small style={{ color: 'var(--text-secondary)' }}>{apt.time}</small>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Month View */}
      {viewMode === 'month' && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="grid grid-cols-7 gap-2">
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
              <div key={day} className="text-center p-2">
                <small style={{ color: 'var(--text-secondary)' }}>{day}</small>
              </div>
            ))}
            {getMonthDays().map((day, index) => {
              const dayAppointments = getAppointmentsForDate(day);
              const isToday = getDateString(day) === getDateString(new Date());
              
              return (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentDate(day);
                    setViewMode('day');
                  }}
                  className="aspect-square p-2 rounded-lg hover:bg-gray-50 transition-colors relative"
                  style={{
                    backgroundColor: isToday ? 'var(--primary)' : 'transparent',
                    color: isToday ? 'white' : 'var(--text-primary)'
                  }}
                >
                  <span className="text-sm">{day.getDate()}</span>
                  {dayAppointments.length > 0 && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                      {dayAppointments.slice(0, 3).map((_, i) => (
                        <div
                          key={i}
                          className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: isToday ? 'white' : 'var(--primary)' }}
                        />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filters Sheet */}
      <Sheet open={showFilters} onOpenChange={setShowFilters}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader>
            <SheetTitle>Filtros</SheetTitle>
          </SheetHeader>
          <div className="py-6 space-y-4">
            <div>
              <Label className="mb-3 block" style={{ color: 'var(--text-primary)' }}>
                Estado de la cita
              </Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant={statusFilter === 'all' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('all')}
                  className="justify-start"
                  style={statusFilter === 'all' ? { backgroundColor: 'var(--primary)' } : {}}
                >
                  Todas
                </Button>
                <Button
                  variant={statusFilter === 'confirmed' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('confirmed')}
                  className="justify-start"
                  style={statusFilter === 'confirmed' ? { backgroundColor: 'var(--primary)' } : {}}
                >
                  Confirmadas
                </Button>
                <Button
                  variant={statusFilter === 'completed' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('completed')}
                  className="justify-start"
                  style={statusFilter === 'completed' ? { backgroundColor: 'var(--secondary)' } : {}}
                >
                  Completadas
                </Button>
                <Button
                  variant={statusFilter === 'cancelled' ? 'default' : 'outline'}
                  onClick={() => setStatusFilter('cancelled')}
                  className="justify-start"
                  style={statusFilter === 'cancelled' ? { backgroundColor: 'var(--error)' } : {}}
                >
                  Canceladas
                </Button>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setStatusFilter('all');
                  setShowFilters(false);
                }}
                className="flex-1"
              >
                Limpiar
              </Button>
              <Button
                onClick={() => setShowFilters(false)}
                className="flex-1"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                Aplicar
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Appointment Detail Sheet */}
      {selectedAppointment && (
        <AppointmentDetailSheet
          appointment={selectedAppointment}
          isOpen={!!selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
          onEdit={onEdit}
          onDelete={onDelete}
          onComplete={onComplete}
        />
      )}
    </div>
  );
}

function Label({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return <label className={className} style={style}>{children}</label>;
}
