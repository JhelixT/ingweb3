import { mockUsers } from '../data/mockUsers';
import type { User } from '../types/user';

/**
 * Resultado de la autenticación: éxito con el usuario autenticado,
 * o error con el mensaje específico a mostrar al usuario.
 */
export type LoginResult =
  | { success: true; user: User }
  | { success: false; error: string };

/**
 * Resultado del registro: éxito con el usuario creado (y autenticado),
 * o error con el mensaje específico a mostrar al usuario.
 */
export type RegisterResult =
  | { success: true; user: User }
  | { success: false; error: string };

/**
 * Datos necesarios para crear un usuario nuevo en el registro.
 */
export interface RegisterData {
  name: string;
  email: string;
  username: string;
  password: string;
}

/**
 * Usuarios registrados durante la sesión actual.
 * Decisión de implementación (RF-16): se almacenan en memoria (variable de
 * módulo) de forma temporal, por lo que se pierden al recargar la página.
 * Esto cumple con el alcance del sistema, que no incluye persistencia.
 */
const registeredUsers: User[] = [];

/**
 * Devuelve la lista completa de usuarios válidos: los simulados (mock)
 * más los registrados en memoria durante la sesión (RF-05, RF-16).
 */
function getAllUsers(): User[] {
  return [...mockUsers, ...registeredUsers];
}

/**
 * Autentica al usuario contra la lista de usuarios válidos.
 *
 * Reglas de negocio implementadas (RF-05, RF-06, RF-07):
 * - El identificador puede ser email o nombre de usuario (comparación sin
 *   distinguir mayúsculas/minúsculas).
 * - Si el usuario no existe se devuelve "El usuario no existe".
 * - Si la contraseña no coincide se devuelve "Contraseña incorrecta".
 */
export function authenticate(identifier: string, password: string): LoginResult {
  const normalizedIdentifier = identifier.trim().toLowerCase();

  const user = getAllUsers().find(
    (u) =>
      u.email.toLowerCase() === normalizedIdentifier ||
      u.username.toLowerCase() === normalizedIdentifier,
  );

  if (!user) {
    return { success: false, error: 'El usuario no existe' };
  }

  if (user.password !== password) {
    return { success: false, error: 'Contraseña incorrecta' };
  }

  return { success: true, user };
}

/**
 * Registra un nuevo usuario en memoria.
 *
 * Reglas de negocio implementadas (RF-14):
 * - Se impide el registro si el email o el nombre de usuario ya existen,
 *   devolviendo un mensaje de error específico para cada caso.
 * - El email y el nombre de usuario se comparan sin distinguir mayúsculas.
 */
export function registerUser(data: RegisterData): RegisterResult {
  const email = data.email.trim().toLowerCase();
  const username = data.username.trim().toLowerCase();

  const emailExists = getAllUsers().some((u) => u.email.toLowerCase() === email);
  if (emailExists) {
    return { success: false, error: 'El email ya está registrado' };
  }

  const usernameExists = getAllUsers().some(
    (u) => u.username.toLowerCase() === username,
  );
  if (usernameExists) {
    return { success: false, error: 'El nombre de usuario ya existe' };
  }

  // Se genera un id único simple basado en el timestamp para evitar colisiones
  // entre usuarios registrados durante la misma sesión.
  const newUser: User = {
    id: `registered-${Date.now()}`,
    username: data.username.trim(),
    email: data.email.trim(),
    password: data.password,
    name: data.name.trim(),
  };

  registeredUsers.push(newUser);

  return { success: true, user: newUser };
}