import { useState } from 'react';
import { Box } from '@mui/material';
import { useAuth } from '../../hooks/useAuth';
import { authenticate, registerUser } from '../../services/authService';
import type { RegisterData } from '../../services/authService';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { WelcomeScreen } from './WelcomeScreen';

/**
 * Vista actual de la pantalla de autenticación: login o registro.
 */
type AuthView = 'login' | 'register';

/**
 * Componente contenedor de la pantalla de autenticación.
 * Orquesta el estado de autenticación y decide qué vista mostrar:
 * el formulario de login, el de registro o la pantalla de bienvenida.
 */
export function LoginPage() {
  const { currentUser, login, logout } = useAuth();
  const [view, setView] = useState<AuthView>('login');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (identifier: string, password: string) => {
    const result = authenticate(identifier, password);

    if (result.success) {
      setErrorMessage(null);
      login(result.user);
    } else {
      // Se muestra el mensaje específico devuelto por el servicio (RF-06, RF-07).
      setErrorMessage(result.error);
    }
  };

  const handleRegister = (data: RegisterData) => {
    const result = registerUser(data);

    if (result.success) {
      // Auto-login tras un registro exitoso (RF-15).
      setErrorMessage(null);
      login(result.user);
    } else {
      // Mensaje específico de duplicados (RF-14).
      setErrorMessage(result.error);
    }
  };

  // Al cambiar de vista se limpia el mensaje de error para no arrastrar
  // errores de la vista anterior.
  const switchView = (nextView: AuthView) => {
    setErrorMessage(null);
    setView(nextView);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      {currentUser ? (
        <WelcomeScreen user={currentUser} onLogout={logout} />
      ) : view === 'login' ? (
        <LoginForm
          onSubmit={handleSubmit}
          errorMessage={errorMessage}
          onRegisterClick={() => switchView('register')}
        />
      ) : (
        <RegisterForm
          onSubmit={handleRegister}
          errorMessage={errorMessage}
          onBackToLogin={() => switchView('login')}
        />
      )}
    </Box>
  );
}