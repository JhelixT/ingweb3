import { LoginPage } from './components/login/LoginPage';

/**
 * Componente raíz de la aplicación.
 * El sistema es independiente y su único propósito es la pantalla de login,
 * por lo que la aplicación renderiza directamente la página de login.
 */
export default function App() {
  return <LoginPage />;
}