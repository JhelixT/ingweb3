/**
 * Modelo de datos de un usuario del sistema.
 * Representa tanto los usuarios simulados (mock) como el usuario autenticado.
 */
export interface User {
  id: string;
  /** Nombre de usuario (alternativa al email para identificarse). */
  username: string;
  /** Correo electrónico del usuario. */
  email: string;
  /** Contraseña en texto plano (solo para la simulación mock). */
  password: string;
  /** Nombre completo mostrado en el mensaje de bienvenida. */
  name: string;
}