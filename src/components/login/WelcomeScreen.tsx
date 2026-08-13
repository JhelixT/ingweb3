import { Box, Button, Paper, Typography } from '@mui/material';
import { Logout } from '@mui/icons-material';
import type { User } from '../../types/user';

interface WelcomeScreenProps {
  /** Usuario autenticado cuyo nombre se muestra en la bienvenida. */
  user: User;
  /** Callback para cerrar sesión (RF-09). */
  onLogout: () => void;
}

/**
 * Componente de presentación que se muestra tras un login exitoso (RF-08).
 * Muestra el mensaje de bienvenida con el nombre del usuario y permite
 * cerrar sesión.
 */
export function WelcomeScreen({ user, onLogout }: WelcomeScreenProps) {
  return (
    <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 400, textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom>
        ¡Bienvenido, {user.name}!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Has iniciado sesión correctamente.
      </Typography>
      <Box>
        <Button
          variant="outlined"
          color="primary"
          startIcon={<Logout />}
          onClick={onLogout}
        >
          Cerrar sesión
        </Button>
      </Box>
    </Paper>
  );
}