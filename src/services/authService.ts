import { LoginCredentials, User, UserRole } from '../types/auth';

const DEMO_USERS: Record<UserRole, User> = {
  tenant: {
    id: 'usr_tenant_01',
    email: 'tenant@rentease.com',
    name: 'Sarah Connor',
    role: 'tenant',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
  },
  owner: {
    id: 'usr_owner_01',
    email: 'owner@rentease.com',
    name: 'Marcus Vance',
    role: 'owner',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
  },
  admin: {
    id: 'usr_admin_01',
    email: 'admin@rentease.com',
    name: 'Alexandra Chen',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
  },
};

export const DEMO_CREDENTIALS: Record<UserRole, LoginCredentials> = {
  tenant: {
    email: 'tenant@rentease.com',
    password: 'password123',
    role: 'tenant',
    rememberMe: true,
  },
  owner: {
    email: 'owner@rentease.com',
    password: 'password123',
    role: 'owner',
    rememberMe: true,
  },
  admin: {
    email: 'admin@rentease.com',
    password: 'password123',
    role: 'admin',
    rememberMe: true,
  },
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    if (!credentials.email || !credentials.password) {
      throw new Error('Please enter both email and password.');
    }

    if (!credentials.email.includes('@')) {
      throw new Error('Invalid email address format.');
    }

    if (credentials.password === 'fail') {
      throw new Error('Invalid email or password. Please try again.');
    }

    const matchedDemo = DEMO_USERS[credentials.role];
    if (credentials.email.toLowerCase() === matchedDemo.email.toLowerCase()) {
      return matchedDemo;
    }

    return {
      id: `usr_${Date.now()}`,
      email: credentials.email,
      name: credentials.email.split('@')[0].replace('.', ' '),
      role: credentials.role,
    };
  },

  async socialLogin(provider: 'google' | 'apple'): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      id: `usr_${provider}_${Date.now()}`,
      email: `user.${provider}@example.com`,
      name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
      role: 'tenant',
    };
  },
};
