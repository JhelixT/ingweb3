/**
 * Validación del formulario de login.
 * Se separa en un módulo propio para mantener la lógica de validación
 * desacoplada de la UI y poder reutilizarla/testearla fácilmente.
 */

export interface LoginFormValues {
  identifier: string;
  password: string;
}

export interface LoginFormErrors {
  identifier?: string;
  password?: string;
}

// Expresión regular para validar el formato de un email (RF-03).
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Valida los campos del formulario antes de intentar la autenticación.
 * Reglas de negocio implementadas (RF-03, RF-04):
 * - Los campos obligatorios no pueden estar vacíos.
 * - Si el identificador parece un email (contiene "@"), se valida su formato.
 */
export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};

  if (!values.identifier.trim()) {
    errors.identifier = 'El identificador es obligatorio';
  } else if (
    values.identifier.includes('@') &&
    !EMAIL_REGEX.test(values.identifier.trim())
  ) {
    errors.identifier = 'El formato del email no es válido';
  }

  if (!values.password) {
    errors.password = 'La contraseña es obligatoria';
  }

  return errors;
}

export interface RegisterFormValues {
  name: string;
  email: string;
  username: string;
  password: string;
}

export interface RegisterFormErrors {
  name?: string;
  email?: string;
  username?: string;
  password?: string;
}

/**
 * Valida los campos del formulario de registro.
 * Reglas de negocio implementadas (RF-12, RF-13):
 * - Todos los campos son obligatorios y no pueden estar vacíos.
 * - El email debe tener un formato válido.
 * Nota: la verificación de duplicados (RF-14) no se hace aquí porque
 * requiere consultar la lista de usuarios, responsabilidad del servicio.
 */
export function validateRegisterForm(values: RegisterFormValues): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'El nombre completo es obligatorio';
  }

  if (!values.email.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'El formato del email no es válido';
  }

  if (!values.username.trim()) {
    errors.username = 'El nombre de usuario es obligatorio';
  }

  if (!values.password) {
    errors.password = 'La contraseña es obligatoria';
  }

  return errors;
}