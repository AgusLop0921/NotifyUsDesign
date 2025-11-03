import { Home, Calendar, Plus, List, LogOut } from 'lucide-react';

type View = 'dashboard' | 'new' | 'appointments';

interface NavigationProps {
  currentView: View;
  onNavigate: (view: View) => void;
  onLogout: () => void;
}

export function Navigation({ currentView, onNavigate, onLogout }: NavigationProps) {
  return (
    <>
      {/* Top Bar */}
      <div 
        className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between bg-white shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <p style={{ color: 'var(--text-primary)' }}>NotifyUs</p>
            <small style={{ color: 'var(--text-secondary)' }}>Gestión de citas</small>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-lg"
          style={{ color: 'var(--text-secondary)' }}
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Navigation */}
      <div 
        className="fixed bottom-0 left-0 right-0 bg-white border-t px-2 py-3 safe-area-bottom"
        style={{ borderColor: 'var(--background)' }}
      >
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all"
            style={{
              color: currentView === 'dashboard' ? 'var(--primary)' : 'var(--text-secondary)',
              backgroundColor: currentView === 'dashboard' ? 'var(--background)' : 'transparent'
            }}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Inicio</span>
          </button>

          <button
            onClick={() => onNavigate('new')}
            className="flex flex-col items-center gap-1 relative"
          >
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg -mt-6"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <Plus className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs mt-1" style={{ color: 'var(--primary)' }}>
              Nueva
            </span>
          </button>

          <button
            onClick={() => onNavigate('appointments')}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all"
            style={{
              color: currentView === 'appointments' ? 'var(--primary)' : 'var(--text-secondary)',
              backgroundColor: currentView === 'appointments' ? 'var(--background)' : 'transparent'
            }}
          >
            <List className="w-6 h-6" />
            <span className="text-xs">Citas</span>
          </button>
        </div>
      </div>
    </>
  );
}
