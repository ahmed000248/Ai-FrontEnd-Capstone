import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { LoginForm } from './LoginForm';
import { authService } from '../../services/authService';

describe('LoginForm Component', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });
  it('displays error when role selection is missing', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email address/i), 'tenant@rentease.com');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');

    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(
      await screen.findByText(/please select whether you are a tenant or property owner/i)
    ).toBeInTheDocument();
  });

  it('validates maximum password length of 128 characters', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByLabelText(/tenant/i));
    await user.type(screen.getByLabelText(/email address/i), 'tenant@rentease.com');

    // Type a password that is 129 characters long
    const longPassword = 'a'.repeat(129);
    await user.type(screen.getByLabelText(/^password$/i), longPassword);

    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(
      await screen.findByText(/password cannot exceed 128 characters/i)
    ).toBeInTheDocument();
  });

  it('clears field errors when user modifies input', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    // Trigger validation error on empty submit
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByText(/email address is required/i)).toBeInTheDocument();

    // Type in email input to clear error
    await user.type(screen.getByLabelText(/email address/i), 'test@example.com');

    expect(screen.queryByText(/email address is required/i)).not.toBeInTheDocument();
  });

  it('trims email before submission', async () => {
    const user = userEvent.setup();
    const loginSpy = vi.spyOn(authService, 'login').mockResolvedValue({
      success: true,
      user: { id: '101', email: 'tenant@rentease.com', role: 'tenant' },
    });
    render(<LoginForm />);

    await user.click(screen.getByLabelText(/tenant/i));
    await user.type(screen.getByLabelText(/email address/i), '  tenant@rentease.com  ');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');

    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(loginSpy).toHaveBeenCalledWith({
        email: 'tenant@rentease.com',
        password: 'password123',
        role: 'tenant',
        rememberMe: false,
      });
    });
  });

  it('passes rememberMe preference to authService', async () => {
    const user = userEvent.setup();
    const loginSpy = vi.spyOn(authService, 'login').mockResolvedValue({
      success: true,
      user: { id: '101', email: 'tenant@rentease.com', role: 'tenant' },
    });
    render(<LoginForm />);

    await user.click(screen.getByLabelText(/tenant/i));
    await user.type(screen.getByLabelText(/email address/i), 'tenant@rentease.com');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');
    await user.click(screen.getByLabelText(/remember me/i));

    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(loginSpy).toHaveBeenCalledWith({
        email: 'tenant@rentease.com',
        password: 'password123',
        role: 'tenant',
        rememberMe: true,
      });
    });
  });

  it('prevents duplicate submissions while request is in progress', async () => {
    const user = userEvent.setup();
    // Delay resolution to test submitting state
    vi.spyOn(authService, 'login').mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve({ success: true }), 500))
    );

    render(<LoginForm />);

    await user.click(screen.getByLabelText(/tenant/i));
    await user.type(screen.getByLabelText(/email address/i), 'tenant@rentease.com');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');

    const submitBtn = screen.getByRole('button', { name: /sign in/i });
    await user.click(submitBtn);

    // Button should be disabled during submission
    expect(submitBtn).toBeDisabled();
    expect(screen.getByText(/signing in\.\.\./i)).toBeInTheDocument();
  });

  it('displays an accessible success message on successful login', async () => {
    const user = userEvent.setup();
    vi.spyOn(authService, 'login').mockResolvedValue({
      success: true,
      user: { id: '101', email: 'tenant@rentease.com', role: 'tenant' },
    });
    render(<LoginForm />);

    await user.click(screen.getByLabelText(/tenant/i));
    await user.type(screen.getByLabelText(/email address/i), 'tenant@rentease.com');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');

    await user.click(screen.getByRole('button', { name: /sign in/i }));

    const statusAlert = await screen.findByRole('status');
    expect(statusAlert).toBeInTheDocument();
    expect(statusAlert).toHaveTextContent(/successfully logged in as tenant@rentease\.com/i);
  });
});
