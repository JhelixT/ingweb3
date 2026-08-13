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
import { LockOutlined, Visibility, VisibilityOff } from '@mui/icons-material';
import { validateLoginForm } from '../../utils/validation';
import type { LoginFormErrors } from '../../utils/validation';

interface LoginFormProps {
  /** Callback que se ejecuta con las credenciales cuando la validación es correcta. */
  onSubmit: (identifier: string, password: string) => void;
  /** Mensaje de error de autenticación (usuario no existe / contraseña incorrecta). */
  errorMessage?: string | null;
  /** Callback para navegar a la pantalla de registro (RF-10). */
  onRegisterClick: () => void;
}

/**
 * Componente de presentación del formulario de login.
 * Gestiona el estado local de los campos y la validación de formato,
 * pero delega la autenticación al componente contenedor.
 */
export function LoginForm({ onSubmit, errorMessage, onRegisterClick }: LoginFormProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateLoginForm({ identifier, password });
    setErrors(validationErrors);

    // Solo se intenta autenticar si no hay errores de validación (RF-04).
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(identifier, password);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 400 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
        <LockOutlined color="primary" sx={{ fontSize: 48, mb: 1 }} />
        <Typography component="h1" variant="h5">
          Iniciar sesión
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
          label="Email o nombre de usuario"
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          error={Boolean(errors.identifier)}
          helperText={errors.identifier}
          autoComplete="username"
        />
        <TextField
          fullWidth
          margin="normal"
          label="Contraseña"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={Boolean(errors.password)}
          helperText={errors.password}
          autoComplete="current-password"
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
          Ingresar
        </Button>
      </Box>

      {/* Enlace de registro siempre visible (RF-10). */}
      <Box sx={{ mt: 2, textAlign: 'center' }}>
        <Typography variant="body2">
          ¿No tienes cuenta?{' '}
          <Link component="button" type="button" onClick={onRegisterClick}>
            Regístrate
          </Link>
        </Typography>
      </Box>
    </Paper>
  );
}