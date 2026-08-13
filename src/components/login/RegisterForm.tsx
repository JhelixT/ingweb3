import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Link,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import { PersonAddAlt, Visibility, VisibilityOff } from '@mui/icons-material';
import { validateRegisterForm } from '../../utils/validation';
import type { RegisterFormErrors, RegisterFormValues } from '../../utils/validation';

interface RegisterFormProps {
  /** Callback que se ejecuta con los datos cuando la validación es correcta. */
  onSubmit: (values: RegisterFormValues) => void;
  /** Mensaje de error del servicio (email o nombre de usuario duplicados). */
  errorMessage?: string | null;
  /** Callback para volver a la pantalla de login. */
  onBackToLogin: () => void;
}

/**
 * Componente de presentación del formulario de registro (RF-11).
 * Gestiona el estado local de los campos y la validación de formato,
 * pero delega la creación del usuario al componente contenedor.
 */
export function RegisterForm({ onSubmit, errorMessage, onBackToLogin }: RegisterFormProps) {
  const [values, setValues] = useState<RegisterFormValues>({
    name: '',
    email: '',
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<RegisterFormErrors>({});

  // Actualiza un campo concreto del formulario manteniendo el resto intacto.
  const handleChange =
    (field: keyof RegisterFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateRegisterForm(values);
    setErrors(validationErrors);

    // Solo se intenta registrar si no hay errores de validación (RF-12, RF-13).
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(values);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 400 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
        <PersonAddAlt color="primary" sx={{ fontSize: 48, mb: 1 }} />
        <Typography component="h1" variant="h5">
          Crear cuenta
        </Typography>
      </Box>

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          fullWidth
          margin="normal"
          label="Nombre completo"
          value={values.name}
          onChange={handleChange('name')}
          error={Boolean(errors.name)}
          helperText={errors.name}
          autoComplete="name"
        />
        <TextField
          fullWidth
          margin="normal"
          label="Email"
          type="email"
          value={values.email}
          onChange={handleChange('email')}
          error={Boolean(errors.email)}
          helperText={errors.email}
          autoComplete="email"
        />
        <TextField
          fullWidth
          margin="normal"
          label="Nombre de usuario"
          value={values.username}
          onChange={handleChange('username')}
          error={Boolean(errors.username)}
          helperText={errors.username}
          autoComplete="username"
        />
        <TextField
          fullWidth
          margin="normal"
          label="Contraseña"
          type={showPassword ? 'text' : 'password'}
          value={values.password}
          onChange={handleChange('password')}
          error={Boolean(errors.password)}
          helperText={errors.password}
          autoComplete="new-password"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label="Mostrar u ocultar contraseña"
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 3 }}>
          Registrarse
        </Button>
      </Box>

      <Box sx={{ mt: 2, textAlign: 'center' }}>
        <Typography variant="body2">
          ¿Ya tienes cuenta?{' '}
          <Link component="button" type="button" onClick={onBackToLogin}>
            Inicia sesión
          </Link>
        </Typography>
      </Box>
    </Paper>
  );
}