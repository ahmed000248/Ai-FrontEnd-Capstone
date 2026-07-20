import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { UserRole } from '../../types/auth';

export const LoginForm: React.FC = () => {
  const {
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
  } = useAuth();

  const roles: { key: UserRole; label: string; description: string }[] = [
    { key: 'tenant', label: 'Tenant', description: 'Renting properties' },
    { key: 'owner', label: 'Owner', description: 'Listing properties' },
    { key: 'admin', label: 'Admin', description: 'Platform management' },
  ];

  return (
    <div className="w-full space-y-6">
      {/* Role Selection Tabs */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
          Account Type
        </label>
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-950/60 rounded-xl border border-slate-800">
          {roles.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => handleRoleChange(r.key)}
              className={`py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 text-center ${
                credentials.role === r.key
                  ? 'bg-blue-600 text-white shadow-md font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Demo Quick-Fill Buttons */}
      <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400">⚡ Demo Quick Fill:</span>
          <span className="text-[11px] text-blue-400 font-medium capitalize">
            Selected: {credentials.role}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {roles.map((r) => (
            <button
              key={r.key}
              type="button"
              onClick={() => handleQuickFill(r.key)}
              className="text-xs px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80 transition-colors"
            >
              Fill as {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Alert Notifications */}
      {authState.error && (
        <Alert
          type="error"
          title="Authentication Failed"
          message={authState.error}
          onClose={dismissAlert}
        />
      )}

      {authState.successMessage && (
        <Alert
          type="success"
          title="Login Successful"
          message={authState.successMessage}
          onClose={dismissAlert}
        />
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Email Input */}
        <Input
          id="email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="name@example.com"
          value={credentials.email}
          onChange={handleInputChange}
          error={errors.email}
          required
          isLoading={authState.isLoading}
          leftIcon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
            </svg>
          }
        />

        {/* Password Input */}
        <Input
          id="password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          placeholder="••••••••"
          value={credentials.password}
          onChange={handleInputChange}
          error={errors.password}
          required
          isLoading={authState.isLoading}
          leftIcon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          }
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-400 hover:text-slate-200 transition-colors p-1"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.03 10.03 0 013.682-.793c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          }
        />

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              id="rememberMe"
              name="rememberMe"
              checked={credentials.rememberMe}
              onChange={handleInputChange}
              className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500 focus:ring-offset-slate-900"
            />
            <span className="text-xs text-slate-300">Remember me</span>
          </label>

          <a
            href="#forgot-password"
            className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            Forgot password?
          </a>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={authState.isLoading}
          className="mt-2"
        >
          Sign In as {credentials.role.charAt(0).toUpperCase() + credentials.role.slice(1)}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative flex items-center justify-center py-1">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-800"></div>
        </div>
        <span className="relative px-3 bg-slate-900 text-xs font-medium text-slate-500 uppercase tracking-wider">
          Or continue with
        </span>
      </div>

      {/* Social Login Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="social"
          size="md"
          fullWidth
          disabled={authState.isLoading}
          onClick={() => handleSocialLogin('google')}
          leftIcon={
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" />
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.4 0 15.3s.7 5.6 1.9 8l3.7-2.9c-.7-.9-1.2-2.1-1.2-3.6z" />
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z" />
            </svg>
          }
        >
          Google
        </Button>

        <Button
          type="button"
          variant="social"
          size="md"
          fullWidth
          disabled={authState.isLoading}
          onClick={() => handleSocialLogin('apple')}
          leftIcon={
            <svg className="w-4 h-4 fill-current text-slate-100" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.86c.61-.74 1.03-1.77.91-2.81-.89.04-1.98.6-2.61 1.34-.56.65-.97 1.71-.84 2.73 1 .08 2.01-.52 2.54-1.26z" />
            </svg>
          }
        >
          Apple
        </Button>
      </div>

      {/* Register Link */}
      <p className="text-center text-xs text-slate-400 pt-2">
        Don't have an account?{' '}
        <a
          href="#register"
          className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          Create an account
        </a>
      </p>
    </div>
  );
};
