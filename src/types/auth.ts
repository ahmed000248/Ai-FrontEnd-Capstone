export type UserRole = 'tenant' | 'owner' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface LoginCredentials {
  email: string;
  password?: string;
  role: UserRole;
  rememberMe: boolean;
}

export interface FormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export interface AuthState {
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  user: User | null;
}
