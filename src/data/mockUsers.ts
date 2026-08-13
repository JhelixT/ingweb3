import type { User } from '../types/user';

/**
 * Lista de usuarios simulados (mock) contra la que se validan las credenciales.
 * Decisión de implementación: al no existir backend, los usuarios válidos se
 * definen en el código. Se incluyen 3 usuarios de ejemplo con datos de prueba.
 */
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'juan',
    email: 'juan@example.com',
    password: '123456',
    name: 'Juan Pérez',
  },
  {
    id: '2',
    username: 'maria',
    email: 'maria@example.com',
    password: 'abcdef',
    name: 'María López',
  },
  {
    id: '3',
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Administrador',
  },
];