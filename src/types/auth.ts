export type UserRole = 'tenant' | 'owner';

export interface LoginCredentials {
  email: string;
  password: string;
  role: UserRole;
  rememberMe?: boolean;
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

export interface FormErrors {
  email?: string;
  password?: string;
  role?: string;
}
