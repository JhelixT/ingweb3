import { useState } from 'react';
import type { User } from '../types/user';

/**
 * Hook que gestiona el estado de autenticación de la sesión.
 * Decisión de implementación: se usa estado local de React (sin librerías
 * externas) porque el alcance del sistema es solo la pantalla de login y
 * no se requiere persistencia entre visitas (fuera de alcance).
 */
export function useAuth() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const login = (user: User) => setCurrentUser(user);
  const logout = () => setCurrentUser(null);

  return { currentUser, login, logout };
}