import React, { useState } from 'react';
import { UserRole, FormErrors, User } from '../../types/auth';
import { authService } from '../../services/authService';
import { RoleSelector } from './RoleSelector';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { Checkbox } from '../ui/Checkbox';

export interface LoginFormProps {
  onSuccess?: (user: User) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [successUser, setSuccessUser] = useState<User | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // 1. Role validation
    if (!role) {
      newErrors.role = 'Please select whether you are a Tenant or Property Owner.';
    }

    // 2. Email validation
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        newErrors.email = 'Please enter a valid email address.';
      }
    }

    // 3. Password validation
    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.';
    } else if (password.length > 128) {
      newErrors.password = 'Password cannot exceed 128 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (errors.role) {
      setErrors((prev) => ({ ...prev, role: undefined }));
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate submission while already submitting
    if (status === 'submitting') {
      return;
    }

    setServerError(null);

    if (!validate()) {
      return;
    }

    setStatus('submitting');

    try {
      const trimmedEmail = email.trim();
      const response = await authService.login({
        email: trimmedEmail,
        password,
        role: role!,
        rememberMe,
      });

      if (response.success && response.user) {
        setStatus('success');
        setSuccessUser(response.user);
        if (onSuccess) {
          onSuccess(response.user);
        }
      } else {
        setStatus('error');
        setServerError(response.error || 'Authentication failed. Please try again.');
      }
    } catch {
      setStatus('error');
      setServerError('An unexpected error occurred. Please try again later.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 w-full">
      {/* Form Error Alert */}
      {status === 'error' && serverError && (
        <Alert variant="error" title="Login Failed">
          {serverError}
        </Alert>
      )}

      {/* Form Success Alert */}
      {status === 'success' && successUser && (
        <Alert variant="success" title="Welcome back!">
          Successfully logged in as <span className="font-semibold">{successUser.email}</span> (
          {successUser.role === 'owner' ? 'Property Owner' : 'Tenant'}).
        </Alert>
      )}

      {/* Role Selector */}
      <RoleSelector
        value={role}
        onChange={handleRoleChange}
        error={errors.role}
        disabled={status === 'submitting'}
      />

      {/* Email Input */}
      <Input
        label="Email Address"
        id="email"
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email}
        disabled={status === 'submitting'}
      />

      {/* Password Input */}
      <Input
        label="Password"
        id="password"
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={handlePasswordChange}
        placeholder="••••••••"
        autoComplete="current-password"
        error={errors.password}
        disabled={status === 'submitting'}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="text-slate-500 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded p-1 text-xs font-medium cursor-pointer"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            disabled={status === 'submitting'}
          >
            {showPassword ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.046 10.046 0 012.122-.363c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18"
                />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            )}
          </button>
        }
      />

      {/* Controls row: Remember me & Forgot Password */}
      <div className="flex items-center justify-between gap-2">
        <Checkbox
          label="Remember me"
          id="rememberMe"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          disabled={status === 'submitting'}
        />

        <a
          href="#forgot-password"
          onClick={(e) => e.preventDefault()}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1"
        >
          Forgot password?
        </a>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="md"
        fullWidth
        isLoading={status === 'submitting'}
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Signing in...' : 'Sign In'}
      </Button>

      {/* Create Account Link Footer */}
      <p className="text-center text-xs text-slate-500 mt-2">
        Don&apos;t have an account?{' '}
        <a
          href="#signup"
          onClick={(e) => e.preventDefault()}
          className="font-semibold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-1"
        >
          Create an account
        </a>
      </p>
    </form>
  );
};
