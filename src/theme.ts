import { createTheme } from '@mui/material/styles';

// Tema global de la aplicación: define la paleta de colores y tipografía
// para mantener una apariencia consistente en todos los componentes.
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#f4f6f8',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});