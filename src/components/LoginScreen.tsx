import { useState } from 'react';
import { Mail, Lock, Phone, Calendar, Chrome, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface LoginScreenProps {
  onLogin: (email: string) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [isRegister, setIsRegister] = useState(false);
  
  // Email/Password state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Phone state
  const [phone, setPhone] = useState('');
  const [phoneCode, setPhoneCode] = useState('');
  const [showPhoneVerification, setShowPhoneVerification] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onLogin(email);
    }
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showPhoneVerification) {
      setShowPhoneVerification(true);
    } else if (phoneCode) {
      onLogin(phone);
    }
  };

  const handleGoogleLogin = () => {
    onLogin('usuario@gmail.com');
  };

  return (
    <div className="min-h-screen flex flex-col px-6" style={{ backgroundColor: 'var(--background)' }}>
      {/* Header */}
      <div className="pt-16 pb-12 text-center">
        <div className="flex justify-center mb-6">
          <div 
            className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg"
            style={{ 
              backgroundColor: 'var(--primary)',
              background: 'linear-gradient(135deg, var(--primary) 0%, #2563EB 100%)'
            }}
          >
            <Calendar className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 style={{ color: 'var(--text-primary)' }}>NotifyUs</h1>
        <p style={{ color: 'var(--text-secondary)' }} className="mt-3 max-w-sm mx-auto">
          {isRegister ? 'Crea tu cuenta para comenzar' : 'Gestiona tus citas de forma simple'}
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 max-w-md mx-auto w-full">
        
        {/* Tabs for Email/Phone */}
        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="phone">Teléfono</TabsTrigger>
          </TabsList>

          {/* Email Tab */}
          <TabsContent value="email">
            <form onSubmit={handleEmailSubmit} className="space-y-5">
              <div>
                <Label htmlFor="email" className="mb-3 block" style={{ color: 'var(--text-primary)' }}>
                  Email
                </Label>
                <div className="relative">
                  <Mail 
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                    style={{ color: 'var(--text-secondary)' }}
                  />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-14 bg-white border-0 shadow-sm"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <Label htmlFor="password" style={{ color: 'var(--text-primary)' }}>
                    Contraseña
                  </Label>
                  {!isRegister && (
                    <button
                      type="button"
                      className="text-sm"
                      style={{ color: 'var(--primary)' }}
                    >
                      ¿Olvidaste?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock 
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                    style={{ color: 'var(--text-secondary)' }}
                  />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-12 h-14 bg-white border-0 shadow-sm"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-14 mt-8 shadow-lg"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </TabsContent>

          {/* Phone Tab */}
          <TabsContent value="phone">
            <form onSubmit={handlePhoneSubmit} className="space-y-5">
              {!showPhoneVerification ? (
                <>
                  <div>
                    <Label htmlFor="phone" className="mb-3 block" style={{ color: 'var(--text-primary)' }}>
                      Número de teléfono
                    </Label>
                    <div className="relative">
                      <Phone 
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                        style={{ color: 'var(--text-secondary)' }}
                      />
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-12 h-14 bg-white border-0 shadow-sm"
                        placeholder="+54 9 11 1234-5678"
                        required
                      />
                    </div>
                    <small style={{ color: 'var(--text-secondary)' }} className="mt-2 block">
                      Recibirás un código por SMS
                    </small>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 mt-8 shadow-lg"
                    style={{ backgroundColor: 'var(--primary)' }}
                  >
                    Enviar código
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </>
              ) : (
                <>
                  <div>
                    <Label htmlFor="code" className="mb-3 block" style={{ color: 'var(--text-primary)' }}>
                      Código de verificación
                    </Label>
                    <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                      Ingresa el código enviado a {phone}
                    </p>
                    <Input
                      id="code"
                      type="text"
                      value={phoneCode}
                      onChange={(e) => setPhoneCode(e.target.value)}
                      className="h-14 text-center tracking-widest bg-white border-0 shadow-sm"
                      placeholder="000000"
                      maxLength={6}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPhoneVerification(false)}
                      className="text-sm mt-3 block"
                      style={{ color: 'var(--primary)' }}
                    >
                      Cambiar número
                    </button>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 mt-8 shadow-lg"
                    style={{ backgroundColor: 'var(--primary)' }}
                  >
                    Verificar código
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </>
              )}
            </form>
          </TabsContent>
        </Tabs>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t" style={{ borderColor: '#E5E7EB' }}></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 text-sm" style={{ backgroundColor: 'var(--background)', color: 'var(--text-secondary)' }}>
              o
            </span>
          </div>
        </div>

        {/* Google Sign In - At the end */}
        <Button
          onClick={handleGoogleLogin}
          variant="outline"
          className="w-full h-14 bg-white border-0 shadow-sm"
        >
          <Chrome className="w-5 h-5 mr-3" style={{ color: '#4285F4' }} />
          <span style={{ color: 'var(--text-primary)' }}>
            Continuar con Google
          </span>
        </Button>

        {/* Toggle Register/Login */}
        <div className="mt-8 text-center">
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            {isRegister ? (
              <>
                ¿Ya tienes cuenta?{' '}
                <span style={{ color: 'var(--primary)' }}>Inicia sesión</span>
              </>
            ) : (
              <>
                ¿No tienes cuenta?{' '}
                <span style={{ color: 'var(--primary)' }}>Regístrate</span>
              </>
            )}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 pb-12 text-center">
          <small style={{ color: 'var(--text-secondary)' }}>
            Al continuar, aceptas los{' '}
            <a href="#" style={{ color: 'var(--primary)' }}>Términos</a>
            {' y '}
            <a href="#" style={{ color: 'var(--primary)' }}>Privacidad</a>
          </small>
        </div>
      </div>
    </div>
  );
}
