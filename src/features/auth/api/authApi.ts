/**
 * API Client pour Auth
 * Feature isolée - Gère uniquement l'authentification
 */

import type { User, LoginCredentials, RegisterData } from '../types/auth.types';

// Simulation d'une API
const MOCK_USERS: User[] = [
  { id: '1', email: 'admin@example.com', name: 'Admin User' },
];

export const authApi = {
  /**
   * Connexion
   */
  login: async (credentials: LoginCredentials): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const user = MOCK_USERS.find((u) => u.email === credentials.email);
    if (!user || credentials.password !== 'password') {
      throw new Error('Invalid credentials');
    }
    return user;
  },

  /**
   * Inscription
   */
  register: async (data: RegisterData): Promise<User> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      email: data.email,
      name: data.name,
    };
    MOCK_USERS.push(newUser);
    return newUser;
  },

  /**
   * Déconnexion
   */
  logout: async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
  },
};
