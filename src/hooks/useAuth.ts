import { useState, ChangeEvent, FormEvent } from 'react';
import { AuthState, FormErrors, LoginCredentials, UserRole } from '../types/auth';
import { authService, DEMO_CREDENTIALS } from '../services/authService';

export const useAuth = () => {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
    role: 'tenant',
    rememberMe: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);

  const [authState, setAuthState] = useState<AuthState>({
    isLoading: false,
    error: null,
    successMessage: null,
    user: null,
  });

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!credentials.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!credentials.password) {
      newErrors.password = 'Password is required.';
    } else if (credentials.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;

    setCredentials((prev) => ({
      ...prev,
      [name]: val,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleRoleChange = (role: UserRole) => {
    setCredentials((prev) => ({
      ...prev,
      role,
    }));
  };

  const handleQuickFill = (role: UserRole) => {
    const demo = DEMO_CREDENTIALS[role];
    setCredentials(demo);
    setErrors({});
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setAuthState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      successMessage: null,
    }));

    try {
      const user = await authService.login(credentials);
      setAuthState({
        isLoading: false,
        error: null,
        successMessage: `Welcome back, ${user.name}! Accessing your ${user.role} dashboard...`,
        user,
      });
    } catch (err: any) {
      setAuthState({
        isLoading: false,
        error: err.message || 'An error occurred during authentication.',
        successMessage: null,
        user: null,
      });
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'apple') => {
    setAuthState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      successMessage: null,
    }));

    try {
      const user = await authService.socialLogin(provider);
      setAuthState({
        isLoading: false,
        error: null,
        successMessage: `Logged in via ${provider.toUpperCase()}. Welcome back, ${user.name}!`,
        user,
      });
    } catch (err: any) {
      setAuthState({
        isLoading: false,
        error: `Failed to authenticate with ${provider}.`,
        successMessage: null,
        user: null,
      });
    }
  };

  const dismissAlert = () => {
    setAuthState((prev) => ({
      ...prev,
      error: null,
      successMessage: null,
    }));
  };

  return {
    credentials,
    authState,
    errors,
    showPassword,
    setShowPassword,
    handleInputChange,
    handleRoleChange,
    handleQuickFill,
    handleSubmit,
    handleSocialLogin,
    dismissAlert,
  };
};
