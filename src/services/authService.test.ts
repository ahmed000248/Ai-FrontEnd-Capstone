import { describe, it, expect } from 'vitest';
import { authService } from './authService';

describe('authService', () => {
  it('should successfully authenticate tenant credentials', async () => {
    const result = await authService.login({
      email: 'tenant@rentease.com',
      password: 'password123',
      role: 'tenant',
      rememberMe: true,
    }, 0);

    expect(result.success).toBe(true);
    expect(result.user).toBeDefined();
    expect(result.user?.email).toBe('tenant@rentease.com');
    expect(result.user?.role).toBe('tenant');
  });

  it('should successfully authenticate owner credentials', async () => {
    const result = await authService.login({
      email: 'owner@rentease.com',
      password: 'password123',
      role: 'owner',
    }, 0);

    expect(result.success).toBe(true);
    expect(result.user).toBeDefined();
    expect(result.user?.email).toBe('owner@rentease.com');
    expect(result.user?.role).toBe('owner');
  });

  it('should trim email whitespace before authentication', async () => {
    const result = await authService.login({
      email: '   tenant@rentease.com   ',
      password: 'password123',
      role: 'tenant',
    }, 0);

    expect(result.success).toBe(true);
    expect(result.user?.email).toBe('tenant@rentease.com');
  });

  it('should reject invalid credentials', async () => {
    const result = await authService.login({
      email: 'wrong@example.com',
      password: 'wrongpassword',
      role: 'tenant',
    }, 0);

    expect(result.success).toBe(false);
    expect(result.error).toBe('Invalid email or password.');
    expect(result.user).toBeUndefined();
  });
});
