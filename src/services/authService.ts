import { LoginCredentials, AuthResponse } from '../types/auth';

/**
 * Simulated authentication service for RentEase.
 * Performs asynchronous credential verification with artificial network delay.
 */
export const authService = {
  async login(credentials: LoginCredentials, delayMs = 500): Promise<AuthResponse> {
    const trimmedEmail = credentials.email.trim();

    return new Promise((resolve) => {
      setTimeout(() => {
        if (trimmedEmail.toLowerCase() === 'fail@rentease.com' || credentials.password === 'wrongpassword') {
          resolve({
            success: false,
            error: 'Invalid email or password.',
          });
        } else {
          resolve({
            success: true,
            user: {
              id: 'user_101',
              email: trimmedEmail,
              role: credentials.role,
            },
          });
        }
      }, delayMs);
    });
  },
};
