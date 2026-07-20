import React from 'react';

export interface AlertProps {
  variant: 'error' | 'success' | 'info';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  variant,
  title,
  children,
  className = '',
}) => {
  const isError = variant === 'error';
  const role = isError ? 'alert' : 'status';
  const ariaLive = isError ? undefined : 'polite';

  const variantStyles = {
    error: 'bg-red-50 border-red-200 text-red-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  return (
    <div
      role={role}
      aria-live={ariaLive}
      className={`rounded-lg border p-4 text-sm ${variantStyles[variant]} ${className}`}
    >
      {title && <h4 className="font-semibold mb-1">{title}</h4>}
      <div>{children}</div>
    </div>
  );
};
